import { describe, expect, it } from "vitest";
import {
  EDITION_CATALOG,
  EDITION_FILTER_CATALOG,
  GRADE_CATALOG,
  LESSONS,
  VISIBLE_LESSONS,
  getLessonMetaForEdition,
  getLessonsByGrade,
  getMatchingEditionsForLesson,
} from "../data/lessons";
import type { EditionId } from "../types/lesson";

function parameterCorners(
  variant: (typeof LESSONS)[number]["variants"][number],
) {
  return variant.paramDefs.reduce<Record<string, number>[]>(
    (corners, def) =>
      corners.flatMap((params) => [
        { ...params, [def.key]: def.min },
        { ...params, [def.key]: def.max },
      ]),
    [{ ...variant.defaultParams }],
  );
}

describe("FigMath core curriculum & 5-edition mapping integrity", () => {
  it("contains 24 core multi-step Olympiad lessons covering Grades 1-6 with >= 3 variants each", () => {
    expect(LESSONS.length).toBe(24);
    expect(VISIBLE_LESSONS.length).toBe(24);
    const ids = new Set(LESSONS.map((l) => l.id));
    expect(ids.size).toBe(24);
    for (const expectedId of [
      "equal-share",
      "odd-even",
      "count-figures",
      "chicken-rabbit",
      "profit-loss",
      "sum-diff",
      "sum-multiple",
      "age-problem",
      "restore-half",
      "tree-planting",
      "well-climb",
      "queue-overlap",
      "venn-overlap",
      "substitution",
      "cycle-pattern",
      "gauss-series",
      "motion-meet",
      "perimeter-shift",
      "boat-current",
      "work-coop",
      "cow-grass",
      "concentration-mix",
      "pigeonhole",
      "profit-discount",
    ]) {
      expect(ids.has(expectedId)).toBe(true);
    }
  });

  it("maps every core lesson to all 5 textbooks with >= 2 lessons in every (grade 1..6, textbook) cell", () => {
    const editionIds: EditionId[] = [
      "doubanjiang",
      "xueersi",
      "gaosi",
      "juyifansan",
      "keben",
    ];
    expect(EDITION_CATALOG.map((e) => e.id)).toEqual(editionIds);
    expect(EDITION_FILTER_CATALOG.map((e) => e.value)).toEqual([
      "all",
      ...editionIds,
    ]);
    for (const ed of EDITION_CATALOG) {
      expect(ed.ready).toBe(true);
    }
    expect(GRADE_CATALOG.map((g) => g.value)).toEqual([
      "all",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ]);

    // Default "all" edition covers EVERY single grade from 1 to 6!
    expect(getLessonsByGrade("all").length).toBe(24);
    for (const g of ["1", "2", "3", "4", "5", "6"] as const) {
      expect(getLessonsByGrade(g).length, `all G${g}`).toBeGreaterThanOrEqual(3);
    }

    const chickenRabbit = LESSONS.find((l) => l.id === "chicken-rabbit")!;
    expect(
      getMatchingEditionsForLesson(chickenRabbit, "3").map((e) => e.id),
    ).toEqual(["doubanjiang", "gaosi"]);
    expect(
      getMatchingEditionsForLesson(chickenRabbit, "4").map((e) => e.id),
    ).toEqual(["xueersi", "juyifansan", "keben"]);

    for (const ed of editionIds) {
      const list = getLessonsByGrade("all", ed);
      expect(list.length).toBe(24);
      for (const g of ["1", "2", "3", "4", "5", "6"] as const) {
        expect(
          getLessonsByGrade(g, ed).length,
          `${ed} G${g}`,
        ).toBeGreaterThanOrEqual(2);
      }
      for (let i = 1; i < list.length; i++) {
        const prev = getLessonMetaForEdition(list[i - 1], ed);
        const curr = getLessonMetaForEdition(list[i], ed);
        const prevKey = prev.grade * 100 + (prev.order ?? 99);
        const currKey = curr.grade * 100 + (curr.order ?? 99);
        expect(currKey).toBeGreaterThanOrEqual(prevKey);
      }
    }
  });

  it("upgrades all 8 Grade 2 lessons to 5+ variant trees and relocates oil barrel to restore-half", () => {
    const grade2Core = LESSONS.filter((l) => l.grade === 2);
    expect(grade2Core.length).toBe(8);
    for (const lesson of grade2Core) {
      expect(lesson.variants.length, `${lesson.id} G2 variant tree`).toBeGreaterThanOrEqual(5);
      expect(lesson.variants.some((v) => v.tier === "base")).toBe(true);
      expect(lesson.variants.some((v) => v.tier === "standard")).toBe(true);
      expect(lesson.variants.some((v) => v.tier === "challenge")).toBe(true);

      // Step 1 must faithfully show uncut original problem state (no premature bar slicing or top-band splitting)
      for (const variant of lesson.variants) {
        const step1Scene = variant.build(variant.defaultParams).steps[0].sceneState;
        if (step1Scene.kind === "segment-bar" && (!step1Scene.visualMode || step1Scene.visualMode === "bars")) {
          for (const row of step1Scene.rows) {
            expect(row.extraValue ?? 0, `${lesson.id}/${variant.id} Step 1 should not pre-slice bar`).toBe(0);
          }
        }
        if (step1Scene.kind === "well-climb") {
          expect(step1Scene.reserveTopBand ?? false, `${lesson.id}/${variant.id} Step 1 should not pre-draw sprint band`).toBe(false);
        }
        if (step1Scene.kind === "combo-visual" && step1Scene.cycleSpec) {
          expect(step1Scene.cycleSpec.showGrouping ?? false, `${lesson.id}/${variant.id} Step 1 should not pre-group cycle`).toBe(false);
          expect(step1Scene.cycleSpec.highlightRemainder ?? false, `${lesson.id}/${variant.id} Step 1 should not pre-highlight remainder`).toBe(false);
        }
        if (step1Scene.kind === "venn-set" && step1Scene.stickerRow) {
          expect(step1Scene.stickerRow.stageMode, `${lesson.id}/${variant.id} Step 1 should start in raw problem mode before introducing stickers`).toBe("raw");
          expect(step1Scene.stickerRow.leftPlaced, `${lesson.id}/${variant.id} Step 1 should not pre-place left stickers`).toBe(0);
          expect(step1Scene.stickerRow.rightPlaced, `${lesson.id}/${variant.id} Step 1 should not pre-place right stickers`).toBe(0);
          expect(step1Scene.stickerRow.focus ?? "none", `${lesson.id}/${variant.id} Step 1 should not pre-highlight focus`).toBe("none");
        }
      }
    }
    const venn = LESSONS.find((l) => l.id === "venn-overlap")!;
    expect(venn.variants.some((v) => v.title.includes("油桶"))).toBe(false);
    expect(venn.variants.some((v) => v.modeLabel.includes("三集合"))).toBe(true);
    expect(venn.variants.some((v) => v.modeLabel.includes("至少几人都会"))).toBe(true);
    expect(venn.variants.some((v) => v.modeLabel.includes("至多几人都会"))).toBe(true);

    const restore = LESSONS.find((l) => l.id === "restore-half")!;
    expect(restore.variants.some((v) => v.title.includes("油桶"))).toBe(true);
    expect(restore.variants.some((v) => v.modeLabel.includes("三人互相给"))).toBe(true);
  });

  it("enforces >= 3 variants, >= 5 detailed steps, >= 2 middle checkpoints, non-spoiler Step 1, and boundary safety for ALL lessons", () => {
    for (const lesson of LESSONS) {
      expect(lesson.variants.length, `${lesson.id} variants`).toBeGreaterThanOrEqual(3);
      expect(lesson.variants.some((v) => v.tier === "challenge")).toBe(true);

      for (const variant of lesson.variants) {
        expect(variant.modeLabel).not.toMatch(/^★/);
        const corners = parameterCorners(variant);
        for (const params of [variant.defaultParams, ...corners]) {
          const built = variant.build(params);
          expect(built.problemStatement.length).toBeGreaterThan(10);
          expect(built.problemStatement).not.toContain("${");
          expect(built.formulas.length).toBeGreaterThan(0);
          expect(
            built.steps.length,
            `${lesson.id}/${variant.id} steps`,
          ).toBeGreaterThanOrEqual(5);

          expect(built.steps[0].activeFormulaIndices).toEqual([]);
          expect(built.steps[0].title + built.steps[0].narration).toMatch(
            /[？?]/,
          );
          expect(built.steps.at(-1)?.tipBody).toBeTruthy();
          expect(
            new Set(built.steps.at(-1)?.activeFormulaIndices).size,
          ).toBe(built.formulas.length);

          const middleCheckpoints = built.steps
            .slice(1, -1)
            .filter((s) => Boolean(s.checkpoint));
          expect(
            middleCheckpoints.length,
            `${lesson.id}/${variant.id} middle checkpoints`,
          ).toBeGreaterThanOrEqual(2);

          built.steps.forEach((step, idx) => {
            expect(step.step).toBe(idx + 1);
            expect(step.title).not.toContain("${");
            expect(step.narration).not.toContain("${");
            expect(step.liveStats.length).toBeGreaterThanOrEqual(2);
            for (const stat of step.liveStats) {
              expect(stat.label).not.toContain("${");
              expect(String(stat.value)).not.toContain("${");
            }
            expect(
              step.activeFormulaIndices.every(
                (fIdx) => fIdx >= 0 && fIdx < built.formulas.length,
              ),
            ).toBe(true);
            if (step.checkpoint) {
              const { options, correctIndex } = step.checkpoint;
              expect(options.length).toBeGreaterThanOrEqual(2);
              expect(options.length).toBeLessThanOrEqual(3);
              expect(new Set(options).size).toBe(options.length);
              expect(correctIndex).toBeGreaterThanOrEqual(0);
              expect(correctIndex).toBeLessThan(options.length);
              expect(options[correctIndex]).toBeTruthy();
            }
          });
        }
      }
    }
  });
});
