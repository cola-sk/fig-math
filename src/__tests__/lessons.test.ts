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
  it("contains 37 core multi-step Olympiad lessons covering Grades 1-6 with >= 3 variants each", () => {
    expect(LESSONS.length).toBe(37);
    expect(VISIBLE_LESSONS.length).toBe(37);
    const ids = new Set(LESSONS.map((l) => l.id));
    expect(ids.size).toBe(37);
    for (const expectedId of [
      "equal-share",
      "odd-even",
      "count-figures",
      "chicken-rabbit",
      "profit-loss",
      "sum-diff",
      "sum-multiple",
      "age-problem",
      "average-problem",
      "unit-rate",
      "counting-principle",
      "restore-half",
      "tree-planting",
      "well-climb",
      "queue-overlap",
      "venn-overlap",
      "substitution",
      "cycle-pattern",
      "vertical-puzzle",
      "sequence-pattern",
      "solid-mirror",
      "smart-calc",
      "gauss-series",
      "motion-meet",
      "perimeter-shift",
      "gcd-lcm",
      "area-cut-shift",
      "grid-path",
      "boat-current",
      "work-coop",
      "cow-grass",
      "fraction-unit",
      "remainder-crt",
      "geometry-models",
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
    expect(getLessonsByGrade("all").length).toBe(37);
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
      expect(list.length).toBe(37);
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

  it("upgrades all 12 Grade 2 lessons to 5+ variant trees and relocates oil barrel to restore-half", () => {
    const grade2Core = LESSONS.filter((l) => l.grade === 2);
    expect(grade2Core.length).toBe(12);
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

    const queue = LESSONS.find((l) => l.id === "queue-overlap")!;
    for (const v of queue.variants) {
      const phases = v.build(v.defaultParams).steps.map((s) =>
        s.sceneState.kind === "early-book" ? s.sceneState.phase : -1,
      );
      expect(phases, `queue-overlap/${v.id} distinct progressive phases`).toEqual([0, 1, 2, 3, 4]);
    }

    // Regression checks: vertical-puzzle uses column-aligned verticalGrid; sequence-pattern Step 1 has no circled-index clutter or color spoilers
    const vp = LESSONS.find((l) => l.id === "vertical-puzzle")!;
    for (const v of vp.variants) {
      for (const s of v.build(v.defaultParams).steps) {
        expect(s.sceneState.kind).toBe("balance-puzzle");
        if (s.sceneState.kind === "balance-puzzle") {
          expect(s.sceneState.verticalGrid, `vertical-puzzle/${v.id} step ${s.step} must use verticalGrid`).toBeTruthy();
        }
      }
    }
    const sp = LESSONS.find((l) => l.id === "sequence-pattern")!;
    for (const v of sp.variants) {
      const s1 = v.build(v.defaultParams).steps[0].sceneState;
      if (s1.kind === "combo-visual" && s1.cards) {
        for (const c of s1.cards) {
          expect(c.text, `sequence-pattern/${v.id} Step 1 card should not prefix circled index`).not.toMatch(/[①②③④⑤⑥⑦⑧⑨⑩]/);
          if (c.text !== "?") {
            expect(c.tone, `sequence-pattern/${v.id} Step 1 card should stay neutral to avoid grouping spoiler`).toBe("muted");
          }
        }
      }
    }
  });

  it("verifies all 9 new Grade 3-5 lessons (5-variant trees, grade floors) and classic variant additions to existing lessons", () => {
    const newIds = [
      "average-problem",
      "unit-rate",
      "counting-principle",
      "gcd-lcm",
      "area-cut-shift",
      "grid-path",
      "fraction-unit",
      "remainder-crt",
      "geometry-models",
    ];
    for (const id of newIds) {
      const lesson = LESSONS.find((l) => l.id === id);
      expect(lesson, `missing lesson ${id}`).toBeTruthy();
      expect(lesson!.variants.length, `${id} variant count`).toBeGreaterThanOrEqual(5);
      expect(lesson!.variants.some((v) => v.tier === "base")).toBe(true);
      expect(lesson!.variants.some((v) => v.tier === "standard")).toBe(true);
      expect(lesson!.variants.some((v) => v.tier === "challenge")).toBe(true);
    }

    // Grade floor check: 5-model geometry (bird-head / butterfly / swallowtail) must only map to Grade 5-6
    const geoModels = LESSONS.find((l) => l.id === "geometry-models")!;
    for (const m of geoModels.editionMappings) {
      expect(m.grade, `geometry-models ${m.edition} grade floor`).toBeGreaterThanOrEqual(5);
    }

    // P0 fix: work-coop now includes standard tier + alternate turns
    const workCoop = LESSONS.find((l) => l.id === "work-coop")!;
    expect(workCoop.variants.some((v) => v.tier === "standard")).toBe(true);
    expect(workCoop.variants.some((v) => v.id === "alternate-turns")).toBe(true);

    // Classic missing variants added across existing lessons
    const requiredVariants: Array<[string, string]> = [
      ["chicken-rabbit", "scoring-deduct"],
      ["sum-multiple", "transfer-change-multiple"],
      ["profit-loss", "double-loss"],
      ["age-problem", "time-shift-age"],
      ["count-figures", "grid-rectangles"],
      ["count-figures", "grid-squares"],
      ["motion-meet", "circular-track-meet-chase"],
      ["motion-meet", "multi-meet-roundtrip"],
      ["boat-current", "drifting-bottle"],
      ["boat-current", "two-boats-meet"],
      ["cow-grass", "wither-grass-decrease"],
      ["cow-grass", "ticket-gate-queue"],
      ["pigeonhole", "left-right-gloves"],
      ["pigeonhole", "remainder-drawers"],
      ["odd-even", "ferry-odd-even"],
      ["odd-even", "sum-diff-same-parity"],
      ["equal-share", "give-and-overtake"],
      ["equal-share", "three-kids-equal-share"],
    ];
    for (const [lessonId, variantId] of requiredVariants) {
      const lesson = LESSONS.find((l) => l.id === lessonId)!;
      expect(
        lesson.variants.some((v) => v.id === variantId),
        `missing ${lessonId}/${variantId}`,
      ).toBe(true);
    }
  });

  it("keeps Grade 1-2 variant entrances and Step 1 from leaking the key method or answer", () => {
    const variant = (lessonId: string, variantId: string) => {
      const lesson = LESSONS.find((l) => l.id === lessonId)!;
      const found = lesson.variants.find((v) => v.id === variantId)!;
      return {
        entry: `${found.modeLabel} ${found.title} ${found.subtitle}`,
        step1: found.build(found.defaultParams).steps[0],
      };
    };

    // Entry cards should describe the change, not announce ★ = 1 or the rule.
    const goldenTriangle = variant("vertical-puzzle", "golden-triangle-puzzle");
    expect(goldenTriangle.entry).not.toMatch(/必为\s*1|最大只能是\s*1/);

    // Sequence titles should not reveal "add the previous two" or square-number rules.
    const fibonacci = variant("sequence-pattern", "fibonacci-rabbits");
    expect(fibonacci.entry).not.toContain("前两项相加");
    expect(fibonacci.entry).not.toContain("前面两个好朋友相加");
    const squareTower = variant("sequence-pattern", "square-number-tower");
    expect(squareTower.entry).not.toContain("相邻奇数差");
    expect(squareTower.entry).not.toContain("自己乘自己");

    // The bridge question must leave the bridge value as ?.
    const substitutionStep1 = variant("substitution", "var-1").step1;
    const bridgeStat = substitutionStep1.liveStats.find((s) => s.label === "中间桥梁");
    expect(bridgeStat?.value).toBe("?");

    // Step 1 observes the raw repeating sequence; grouping and per-group counts start later.
    const cycleStep1 = variant("cycle-pattern", "example").step1;
    expect(cycleStep1.narration).not.toContain("点画布");
    expect(cycleStep1.narration).not.toContain("按钮");
    const beadStep1 = variant("cycle-pattern", "var-1").step1;
    expect(beadStep1.title).not.toContain("每组里藏着 2 颗红珠子");
    expect(
      beadStep1.liveStats.map((s) => `${s.label}:${s.value}`).join(" "),
    ).not.toContain("5 颗（含2红）");
    if (beadStep1.sceneState.kind === "combo-visual") {
      expect(beadStep1.sceneState.annotation).not.toContain("每 5 颗");
    }

    // Grade 1 Step 1 stays observational and avoids parity/size color-category spoilers.
    const oddEvenLesson = LESSONS.find((l) => l.id === "odd-even")!;
    for (const v of oddEvenLesson.variants) {
      const step1 = v.build(v.defaultParams).steps[0];
      expect(
        `${step1.title}${step1.narration}`,
        `odd-even/${v.id} Step 1 should not classify key numbers as odd/even`,
      ).not.toMatch(/\(单数\)|\(双数\)/);
      if (step1.sceneState.kind === "combo-visual") {
        expect(
          step1.sceneState.annotation ?? "",
          `odd-even/${v.id} Step 1 annotation should not classify key numbers`,
        ).not.toMatch(/\(单数\)|\(双数\)/);
      }
      if (step1.sceneState.kind === "combo-visual" && step1.sceneState.oddEvenSpec) {
        expect(
          step1.sceneState.oddEvenSpec.showPairs,
          `odd-even/${v.id} Step 1 should not pre-group pairs`,
        ).toBeFalsy();
        expect(
          step1.sceneState.oddEvenSpec.hideResult,
          `odd-even/${v.id} Step 1 should hide the result`,
        ).toBe(true);
      }
      if (step1.sceneState.kind === "combo-visual") {
        for (const card of step1.sceneState.cards ?? []) {
          expect(card.text, `odd-even/${v.id} Step 1 cards should not label odd/even`).not.toMatch(
            /单数|双数/,
          );
        }
      }
    }

    const countFiguresLesson = LESSONS.find((l) => l.id === "count-figures")!;
    for (const v of countFiguresLesson.variants) {
      const step1 = v.build(v.defaultParams).steps[0];
      if (step1.sceneState.kind === "count-diagram") {
        expect(
          step1.sceneState.highlightSpan,
          `count-figures/${v.id} Step 1 should not highlight a size category`,
        ).toBe(0);
      }
    }

    // Equal-share Step 1 shows only the raw two rows: no alignment/surplus guide or trial-move button.
    for (const equalVariantId of ["example", "var-1", "var-2"]) {
      const step1 = variant("equal-share", equalVariantId).step1;
      expect(
        `${step1.title}${step1.narration}${step1.tipBody ?? ""}`,
        `equal-share/${equalVariantId} Step 1 should not reveal the surplus`,
      ).not.toContain("多出");
      expect(step1.narration, `equal-share/${equalVariantId} Step 1 should stay observational`)
        .not.toContain("按钮");
      if (step1.sceneState.kind === "segment-bar" && step1.sceneState.dotVisual) {
        expect(
          step1.sceneState.dotVisual.showAlignmentGuide,
          `equal-share/${equalVariantId} Step 1 alignment guide must be hidden`,
        ).toBe(false);
        expect(
          step1.sceneState.dotVisual.interactive,
          `equal-share/${equalVariantId} Step 1 trial-move interaction must be hidden`,
        ).toBe(false);
        expect(
          step1.sceneState.dotVisual.showSurplusColor,
          `equal-share/${equalVariantId} Step 1 surplus tokens must stay neutral`,
        ).toBe(false);
      }
    }

    // Step 1 only restates climb/slide amounts; net climb is revealed from Step 2.
    const wellStep1 = variant("well-climb", "example").step1;
    expect(`${wellStep1.title}${wellStep1.narration}${wellStep1.tipBody ?? ""}`)
      .not.toContain("8 ÷ 1");
    expect(`${wellStep1.title}${wellStep1.narration}${wellStep1.tipBody ?? ""}`)
      .not.toContain("净爬 1 米");
    const raceStep1 = variant("well-climb", "var-3").step1;
    expect(`${raceStep1.title}${raceStep1.narration}`).not.toContain("每天净爬");

    // Grid-square Step 1 shows the raw grid without pre-classifying 1×1/2×2/3×3.
    const squareStep1 = variant("count-figures", "grid-squares").step1;
    expect(`${squareStep1.title}${squareStep1.narration}`)
      .not.toContain("1×1、2×2、3×3");
    if (squareStep1.sceneState.kind === "count-diagram") {
      expect(squareStep1.sceneState.annotation).not.toContain("1×1、2×2、3×3");
    }
    const squareSteps = LESSONS.find((l) => l.id === "count-figures")!
      .variants.find((v) => v.id === "grid-squares")!
      .build({}).steps;
    expect(squareSteps[3].narration).not.toContain("m 列 n 行");
    expect(squareSteps[3].narration).not.toContain("平方和");
  });

  it("expands well-climb into one animation step per day", () => {
    const well = LESSONS.find((l) => l.id === "well-climb")!;

    const dailyTags = (variantId: string) => {
      const variant = well.variants.find((v) => v.id === variantId)!;
      return variant
        .build(variant.defaultParams)
        .steps.map((step) => step.tag)
        .filter((tag) => /^第 \d+ 天$/.test(tag));
    };

    // Base example walks days 1-6 individually, including the final escape day.
    expect(dailyTags("example")).toEqual([
      "第 1 天",
      "第 2 天",
      "第 3 天",
      "第 4 天",
      "第 5 天",
      "第 6 天",
    ]);

    // Var-1 has five complete days before the final climbing day.
    expect(dailyTags("var-1")).toEqual([
      "第 1 天",
      "第 2 天",
      "第 3 天",
      "第 4 天",
      "第 5 天",
    ]);

    // Var-2 reverse-derivation still animates each complete day first.
    expect(dailyTags("var-2")).toEqual([
      "第 1 天",
      "第 2 天",
      "第 3 天",
      "第 4 天",
    ]);

    // Var-3 race walks the three shared days before the decisive day.
    expect(dailyTags("var-3")).toEqual([
      "第 1 天",
      "第 2 天",
      "第 3 天",
    ]);

    // Var-4 decreasing-climb variant walks all four actual days.
    expect(dailyTags("var-4")).toEqual([
      "第 1 天",
      "第 2 天",
      "第 3 天",
      "第 4 天",
    ]);

    // No variant may collapse several days into a grouped step such as “第 2–4 天”.
    for (const variant of well.variants) {
      const tags = variant.build(variant.defaultParams).steps.map((s) => s.tag);
      expect(
        tags.some((tag) => /第\s*\d+\s*[–-]\s*\d+\s*天/.test(tag)),
        `${variant.id} still groups multiple days`,
      ).toBe(false);
    }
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
