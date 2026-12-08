import { act, render, screen, waitFor } from "@testing-library/react";
import { createAgent } from "@ui-sdk/react/agent";
import { beforeEach, describe, expect, it } from "vitest";
import { FigMathApp } from "../App";
import { AuthProvider } from "../auth/AuthContext";
import type { AuthUser } from "../auth/types";
import { StepNarrativeCard } from "../components/StepNarrativeCard";
import { LESSONS, getLessonsByGrade } from "../data/lessons";
import { SceneRenderer } from "../engines/SceneRenderer";

const agent = createAgent();

const TEST_USER: AuthUser = { id: 1, username: "teacher" };

function renderAuthenticatedApp() {
  return render(
    <AuthProvider initialUser={TEST_USER}>
      <FigMathApp />
    </AuthProvider>,
  );
}

function visibleControls() {
  const controls = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more");
  const labels = controls.map((entry) => entry.label);
  expect(
    labels.every((label) => Boolean(label?.trim())),
    `Empty label found in ${JSON.stringify(labels)}`,
  ).toBe(true);
  expect(
    new Set(labels).size,
    `Duplicate label found in ${JSON.stringify(labels)}`,
  ).toBe(labels.length);
  return controls;
}

describe("FigMath agent-ready flows (jsdom)", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", "#/queue-overlap/example/1");
  });

  it("exposes grade-first ui-sdk controls and defaults to 全部教材 in snapshot()", () => {
    renderAuthenticatedApp();
    const controls = visibleControls();
    const labels = controls.map((entry) => entry.label);
    for (const expected of [
      "选择年级",
      "选择教材版本",
      "切换本年级专题",
      "切换例题与举一反三变式",
      "进入授课模式",
      "下一步",
      "上一步",
    ]) {
      expect(labels, `${expected} is missing from snapshot`).toContain(
        expected,
      );
    }
    // Grade selector MUST appear before Edition selector
    expect(labels.indexOf("选择年级")).toBeLessThan(
      labels.indexOf("选择教材版本"),
    );
    // Defaults to 全部教材 across all 5 textbooks
    expect(screen.getAllByText(/全部教材/).length).toBeGreaterThan(0);
    expect(screen.getByText("五大教材全收录")).toBeTruthy();
  });

  it("filters grade-first with default all editions and covers Grade 1 & 2 in 高斯数学 too", async () => {
    renderAuthenticatedApp();

    // 1. Select Grade 1 first (keeps default 全部教材)
    const g1Res = await act(() =>
      agent.act({
        steps: [{ ref: "选择年级", action: "setValue", args: ["1"] }],
      }),
    );
    expect(g1Res.ok, g1Res.error?.message).toBe(true);
    expect(localStorage.getItem("figmath-selected-grade")).toBe("1");
    expect(screen.getAllByText("一年级 · 全部教材").length).toBeGreaterThan(0);

    // 2. Narrow Grade 1 to 高斯数学 (now covers Grade 1 via 高思课本!)
    const gsG1 = await act(() =>
      agent.act({
        steps: [{ ref: "选择教材版本", action: "setValue", args: ["gaosi"] }],
      }),
    );
    expect(gsG1.ok, gsG1.error?.message).toBe(true);
    expect(localStorage.getItem("figmath-selected-edition")).toBe("gaosi");
    expect(localStorage.getItem("figmath-selected-grade")).toBe("1");
    expect(screen.getAllByText(/一年级 · 高斯数学/).length).toBeGreaterThan(0);

    // 3. Switch to Grade 2 under 高斯数学 (also has 5 lessons!)
    const gsG2 = await act(() =>
      agent.act({
        steps: [{ ref: "选择年级", action: "setValue", args: ["2"] }],
      }),
    );
    expect(gsG2.ok, gsG2.error?.message).toBe(true);
    expect(localStorage.getItem("figmath-selected-grade")).toBe("2");
    expect(localStorage.getItem("figmath-selected-edition")).toBe("gaosi");
    expect(screen.getAllByText(/二年级 · 高斯数学/).length).toBeGreaterThan(0);

    // 4. Switch across 学而思, 举一反三, 从课本到奥数, and back to 全部教材 ("all")
    for (const ed of ["xueersi", "juyifansan", "keben", "all"] as const) {
      const res = await act(() =>
        agent.act({
          steps: [{ ref: "选择教材版本", action: "setValue", args: [ed] }],
        }),
      );
      expect(res.ok, res.error?.message).toBe(true);
      expect(localStorage.getItem("figmath-selected-edition")).toBe(ed);
    }
  });

  it("switches lesson, variant, and steps via agent.act()", async () => {
    renderAuthenticatedApp();

    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "排队与方阵问题",
    );

    const resNext = await act(() =>
      agent.act({
        steps: [{ ref: "下一步", action: "press" }],
      }),
    );
    expect(resNext.ok, resNext.error?.message).toBe(true);
    expect(window.location.hash).toBe("#/queue-overlap/example/2");
    expect(screen.getByText(/第 2 步 \/ 共/)).toBeTruthy();

    const resPrev = await act(() =>
      agent.act({
        steps: [{ ref: "上一步", action: "press" }],
      }),
    );
    expect(resPrev.ok, resPrev.error?.message).toBe(true);
    expect(window.location.hash).toBe("#/queue-overlap/example/1");

    const resVariant = await act(() =>
      agent.act({
        steps: [
          { ref: "切换例题与举一反三变式", action: "setValue", args: ["var-2"] },
        ],
      }),
    );
    expect(resVariant.ok, resVariant.error?.message).toBe(true);
    expect(window.location.hash).toBe("#/queue-overlap/var-2/1");
    expect(screen.getByText(/做广播操/)).toBeTruthy();

    const resLesson = await act(() =>
      agent.act({
        steps: [
          { ref: "切换本年级专题", action: "setValue", args: ["chicken-rabbit"] },
        ],
      }),
    );
    expect(resLesson.ok, resLesson.error?.message).toBe(true);
    expect(window.location.hash).toBe("#/chicken-rabbit/example/1");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "鸡兔同笼",
    );
  });

  it("covers Grade 1 with interactive 移多补少 (hands-on candy moving) via agent.act()", async () => {
    renderAuthenticatedApp();
    const g1 = await act(() =>
      agent.act({
        steps: [{ ref: "选择年级", action: "setValue", args: ["1"] }],
      }),
    );
    expect(g1.ok, g1.error?.message).toBe(true);
    expect(localStorage.getItem("figmath-selected-grade")).toBe("1");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      "移多补少",
    );

    // Step 1 stays observational: no special-colored surplus tokens or trial-move button.
    const stage = screen.getByRole("region", { name: /实物移多补少动态舞台/ });
    expect(
      stage.querySelectorAll('circle[fill="var(--accent-coral)"]'),
    ).toHaveLength(0);
    expect(visibleControls().map((c) => c.label)).not.toContain(
      "试着从第一行移 1 个到第二行",
    );
    const next = await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(next.ok, next.error?.message).toBe(true);

    // The surplus highlight is introduced only when Step 2 begins the comparison.
    expect(
      stage.querySelectorAll('circle[fill="var(--accent-coral)"]').length,
    ).toBeGreaterThan(0);

    // Hands-on interactive candy-moving button works and shrinks gap by 2 per click
    const controls = visibleControls();
    expect(controls.map((c) => c.label)).toContain(
      "试着从第一行移 1 个到第二行",
    );
    const move1 = await act(() =>
      agent.act({
        steps: [{ ref: "试着从第一行移 1 个到第二行", action: "press" }],
      }),
    );
    expect(move1.ok, move1.error?.message).toBe(true);
    expect(screen.getByText(/每移 1 个，差距缩小 2 个/)).toBeTruthy();

    const reset = await act(() =>
      agent.act({
        steps: [{ ref: "复位重新移一移", action: "press" }],
      }),
    );
    expect(reset.ok, reset.error?.message).toBe(true);
  });

  it("enters teaching mode, steps to formula reveal, and exits via agent.act()", async () => {
    window.history.replaceState(null, "", "#/profit-loss/example/1");
    renderAuthenticatedApp();

    const enter = await act(() =>
      agent.act({
        steps: [{ ref: "进入授课模式", action: "press" }],
      }),
    );
    expect(enter.ok, enter.error?.message).toBe(true);
    expect(screen.getByText("授课模式")).toBeTruthy();

    const reveal = await act(() =>
      agent.act({
        steps: [{ ref: "显示算式", action: "setPressed", args: [true] }],
      }),
    );
    expect(reveal.ok, reveal.error?.message).toBe(true);
    expect(screen.getByText("隐藏算式")).toBeTruthy();

    const next = await act(() =>
      agent.act({
        steps: [{ ref: "下一步", action: "press" }],
      }),
    );
    expect(next.ok, next.error?.message).toBe(true);
    expect(window.location.hash).toBe("#/profit-loss/example/2");

    const exit = await act(() =>
      agent.act({
        steps: [{ ref: "退出授课模式", action: "press" }],
      }),
    );
    expect(exit.ok, exit.error?.message).toBe(true);
    expect(screen.queryByText("退出授课")).toBeNull();
  });

  it("expands parameter collapsible panel and resets via agent.act()", async () => {
    window.history.replaceState(null, "", "#/sum-multiple/example/1");
    renderAuthenticatedApp();

    const openPanel = await act(() =>
      agent.act({
        steps: [
          {
            ref: "换个数字试一试（自己出题玩一玩）",
            action: "setOpen",
            args: [true],
          },
        ],
      }),
    );
    expect(openPanel.ok, openPanel.error?.message).toBe(true);
    expect(screen.getByText("恢复原题")).toBeTruthy();

    const closePanel = await act(() =>
      agent.act({
        steps: [
          {
            ref: "换个数字试一试（自己出题玩一玩）",
            action: "setOpen",
            args: [false],
          },
        ],
      }),
    );
    expect(closePanel.ok, closePanel.error?.message).toBe(true);
    expect(screen.queryByText("恢复原题")).toBeNull();
  });
});

describe("all 37 core lessons full journey via agent.act()", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  for (const lesson of LESSONS) {
    it(`${lesson.id} base example walks all steps, answers quizzes, and reveals formulas`, async () => {
      const variant = lesson.variants[0];
      window.history.replaceState(null, "", `#/${lesson.id}/${variant.id}/1`);
      const view = renderAuthenticatedApp();
      const built = variant.build(variant.defaultParams);

      expect(view.container.querySelector(".katex")).toBeNull();
      expect(
        screen.getByRole("heading", { level: 2, name: built.steps[0].title }),
      ).toBeTruthy();

      for (let index = 0; index < built.steps.length; index++) {
        const step = built.steps[index];
        const controls = visibleControls();
        expect(window.location.hash).toBe(
          `#/${lesson.id}/${variant.id}/${index + 1}`,
        );
        expect(
          screen.getByRole("heading", { level: 2, name: step.title }),
        ).toBeTruthy();

        if (step.checkpoint) {
          const checkpoint = step.checkpoint;
          const group = controls.find((entry) => entry.component === "radio");
          expect(group).toBeDefined();
          const item = group?.items?.find(
            (option) =>
              option.label === checkpoint.options[checkpoint.correctIndex],
          );
          expect(item).toBeDefined();
          const result = await act(() =>
            agent.act({
              steps: [
                { ref: group!.ref, action: "setValue", args: [item!.value] },
              ],
            }),
          );
          expect(result.ok, result.error?.message).toBe(true);
          expect(screen.getByText(checkpoint.feedbackCorrect)).toBeTruthy();
        }

        if (index < built.steps.length - 1) {
          const next = visibleControls().find(
            (entry) => entry.label === "下一步",
          );
          const result = await act(() =>
            agent.act({ steps: [{ ref: next!.ref, action: "press" }] }),
          );
          expect(result.ok, result.error?.message).toBe(true);
        }
      }

      expect(view.container.querySelectorAll(".katex").length).toBe(
        built.formulas.length,
      );
      const lastLabels = visibleControls().map((c) => c.label);
      expect(lastLabels).toContain("已是最后一步");
    });
  }
});

describe("diagram quantities and quiz reset behavior", () => {
  it("shows intact uncut bars on Step 1 and draws equal quantities at the same width after splitting in sum-diff", () => {
    const lesson = getLessonsByGrade("all").find(
      (item) => item.id === "sum-diff",
    )!;
    for (const params of [
      { small: 8, diff: 12 },
      { small: 16, diff: 4 },
    ]) {
      const built = lesson.variants[0].build(params);
      // Step 1 shows uncut problem bars (exactly 2 bar rects, brother wider than Xiao Ai)
      const step1View = render(
        <SceneRenderer scene={built.steps[0].sceneState} />,
      );
      visibleControls();
      const step1Parts = step1View.container.querySelectorAll('rect[rx="8"]');
      expect(step1Parts.length).toBe(2);
      expect(Number(step1Parts[0].getAttribute("width"))).toBeGreaterThan(
        Number(step1Parts[1].getAttribute("width")),
      );
      step1View.unmount();

      // After splitting (Step 2, Step 3, Step 5), equal parts share the exact same width
      for (const index of [1, 2, 4]) {
        const view = render(
          <SceneRenderer scene={built.steps[index].sceneState} />,
        );
        visibleControls();
        const parts = view.container.querySelectorAll('rect[rx="8"]');
        const first = Number(parts[0].getAttribute("width"));
        const last = Number(parts[parts.length - 1].getAttribute("width"));
        expect(first).toBeCloseTo(last, 6);
        view.unmount();
      }
    }
  });

  it("clears a quiz answer when new parameters rebuild the same step", async () => {
    const variant = LESSONS.find(
      (lesson) => lesson.id === "profit-loss",
    )!.variants[0];
    const original = variant.build({ kids: 4, perDiff: 2, surplus: 5 }).steps[2];
    const changed = variant.build({ kids: 5, perDiff: 2, surplus: 5 }).steps[2];
    const props = {
      totalSteps: 5,
      isYoungLearner: false,
      isLastStep: false,
      onPrev: () => {},
      onNext: () => {},
    };
    const view = render(<StepNarrativeCard {...props} step={original} />);
    const quiz = visibleControls().find((entry) => entry.component === "radio")!;
    const correct = quiz.items!.find(
      (item) =>
        item.label ===
        original.checkpoint!.options[original.checkpoint!.correctIndex],
    )!;
    await act(() =>
      agent.act({
        steps: [{ ref: quiz.ref, action: "setValue", args: [correct.value] }],
      }),
    );
    expect(screen.getByText(original.checkpoint!.feedbackCorrect)).toBeTruthy();
    view.rerender(<StepNarrativeCard {...props} step={changed} />);
    visibleControls();
    expect(screen.queryByText(original.checkpoint!.feedbackCorrect)).toBeNull();
    expect(
      view.container.querySelector('[role="radio"][aria-checked="true"]'),
    ).toBeNull();
  });

  it("walks the 6-step 7yo oil barrel cognitive bridge without spoiling lower half weight (now in restore-half)", async () => {
    window.history.replaceState(null, "", "#/restore-half/var-3/1");
    const view = renderAuthenticatedApp();

    // Step 1: no formulas yet
    expect(view.container.querySelector(".katex")).toBeNull();
    visibleControls();

    // Step 2: answer upper half = 14 千克
    await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(window.location.hash).toBe("#/restore-half/var-3/2");
    const step2Quiz = visibleControls().find((e) => e.component === "radio")!;
    const step2Ans = step2Quiz.items!.find((o) => o.label === "14 千克")!;
    await act(() =>
      agent.act({
        steps: [{ ref: step2Quiz.ref, action: "setValue", args: [step2Ans.value] }],
      }),
    );

    // Step 3 (phase 2): lower half must NOT be spoiled ("下半桶油 = ?") and interactive compare button works
    await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(window.location.hash).toBe("#/restore-half/var-3/3");
    expect(screen.getAllByText("下半桶油 = ?").length).toBeGreaterThan(0);
    const step3Controls = visibleControls();
    expect(step3Controls.map((c) => c.label)).toContain("把上半桶油移下来比一比");

    await act(() =>
      agent.act({
        steps: [{ ref: "把上半桶油移下来比一比", action: "press" }],
      }),
    );
    expect(screen.getByText(/高度一样、桶身一样粗/)).toBeTruthy();

    const step3Quiz = visibleControls().find((e) => e.component === "radio")!;
    const step3Ans = step3Quiz.items!.find((o) =>
      o.label.includes("也是 14 千克"),
    )!;
    await act(() =>
      agent.act({
        steps: [{ ref: step3Quiz.ref, action: "setValue", args: [step3Ans.value] }],
      }),
    );
    expect(screen.getByText(/上半桶和下半桶一模一样重/)).toBeTruthy();

    // Step 4 -> Step 5 (phase 4): pour out oil button + empty barrel quiz
    await act(() =>
      agent.act({
        steps: [
          { ref: "下一步", action: "press" },
          { ref: "下一步", action: "press" },
        ],
      }),
    );
    expect(window.location.hash).toBe("#/restore-half/var-3/5");
    const step5Controls = visibleControls();
    expect(step5Controls.map((c) => c.label)).toContain("把下半桶油倒出来看空桶");
    await act(() =>
      agent.act({
        steps: [{ ref: "把下半桶油倒出来看空桶", action: "press" }],
      }),
    );
    expect(screen.getByText("空油桶 = ? 千克")).toBeTruthy();

    const step5Quiz = visibleControls().find((e) => e.component === "radio")!;
    const step5Ans = step5Quiz.items!.find((o) => o.label === "12 千克")!;
    await act(() =>
      agent.act({
        steps: [{ ref: step5Quiz.ref, action: "setValue", args: [step5Ans.value] }],
      }),
    );

    // Step 6: all 3 formulas revealed
    await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(window.location.hash).toBe("#/restore-half/var-3/6");
    expect(view.container.querySelectorAll(".katex").length).toBe(3);
  });

  it("renders chicken-rabbit Step 1 mystery cage with 8 `?` heads, 22 exposed legs, and interactive counting", async () => {
    window.history.replaceState(null, "", "#/chicken-rabbit/example/1");
    const view = renderAuthenticatedApp();

    // Exact 1-to-1 mystery heads (8) and exposed legs (22)
    const heads = view.container.querySelectorAll("[data-mystery-head]");
    const legs = view.container.querySelectorAll("[data-mystery-part]");
    expect(heads.length).toBe(8);
    expect(legs.length).toBe(22);
    for (const head of heads) {
      expect(head.textContent).toContain("?");
    }
    expect(screen.getByText("一共 8 只，鸡和兔各有多少？")).toBeTruthy();
    expect(heads[0].textContent).not.toContain("#1");
    expect(legs[0].textContent).not.toContain("1");
    expect(screen.getByText("从下面数：一共露出 22 只脚")).toBeTruthy();

    // Interactive buttons discoverable with unique labels via agent.snapshot()
    const controls = visibleControls();
    expect(controls.map((c) => c.label)).toContain("数一数上面的头");
    expect(controls.map((c) => c.label)).toContain("数一数露出的脚");

    const countHeads = await act(() =>
      agent.act({ steps: [{ ref: "数一数上面的头", action: "press" }] }),
    );
    expect(countHeads.ok, countHeads.error?.message).toBe(true);
    expect(screen.getByText(/一共露出 8 个神秘「\?」头/)).toBeTruthy();

    const countLegs = await act(() =>
      agent.act({ steps: [{ ref: "数一数露出的脚", action: "press" }] }),
    );
    expect(countLegs.ok, countLegs.error?.message).toBe(true);
    expect(screen.getByText(/笼子底下齐刷刷一共露出 22 只脚/)).toBeTruthy();

    // Verify dynamic params & variants 1-to-1 counts
    const crLesson = LESSONS.find((l) => l.id === "chicken-rabbit")!;
    const maxBuilt = crLesson.variants[0].build({ total: 10, rabbits: 3 });
    const maxView = render(
      <SceneRenderer scene={maxBuilt.steps[0].sceneState} />,
    );
    expect(maxView.container.querySelectorAll("[data-mystery-head]").length).toBe(10);
    expect(maxView.container.querySelectorAll("[data-mystery-part]").length).toBe(26);

    const var1Built = crLesson.variants[1].build(crLesson.variants[1].defaultParams);
    const var1View = render(
      <SceneRenderer scene={var1Built.steps[0].sceneState} />,
    );
    expect(var1View.container.querySelectorAll("[data-mystery-head]").length).toBe(9);
    expect(var1View.container.querySelectorAll("[data-mystery-part]").length).toBe(22);
    // 车轮 Step 2：假设全是自行车，不再显示容易误解的虚线“未来轮子”圆圈。
    const var1Step2View = render(
      <SceneRenderer scene={var1Built.steps[1].sceneState} />,
    );
    expect(
      var1Step2View.container.querySelectorAll(
        'circle[strokeDasharray="2.5 2"]',
      ).length,
    ).toBe(0);

    const var2Built = crLesson.variants[2].build(crLesson.variants[2].defaultParams);
    const var2View = render(
      <SceneRenderer scene={var2Built.steps[0].sceneState} />,
    );
    expect(var2View.container.querySelectorAll("[data-mystery-head]").length).toBe(7);
    expect(var2View.container.querySelectorAll("[data-mystery-part]").length).toBe(34);
    // 租船 Step 2：假设全租小船，也不再显示容易误解的虚线“未来座位”圆圈。
    const var2Step2View = render(
      <SceneRenderer scene={var2Built.steps[1].sceneState} />,
    );
    expect(
      var2Step2View.container.querySelectorAll(
        'circle[strokeDasharray="2.5 2"]',
      ).length,
    ).toBe(0);
  });

  it("replays well-climb day-up and night-down actions with agent.act()", async () => {
    window.history.replaceState(null, "", "#/well-climb/example/2");
    renderAuthenticatedApp();

    // Step 2 contains the first day trail. The engine exposes separate
    // day/night actions and a continuous one-cycle action.
    const controls = visibleControls();
    for (const expected of [
      "演示白天上爬动作",
      "演示晚上下滑动作",
      "连续演示一昼夜上爬和下滑",
      "重播爬井完整过程",
    ]) {
      expect(controls.map((c) => c.label), `${expected} is missing`).toContain(
        expected,
      );
    }

    const day = await act(() =>
      agent.act({ steps: [{ ref: "演示白天上爬动作", action: "press" }] }),
    );
    expect(day.ok, day.error?.message).toBe(true);
    expect(screen.getByText(/白天向上爬到达 3 米/)).toBeTruthy();

    const night = await act(() =>
      agent.act({ steps: [{ ref: "演示晚上下滑动作", action: "press" }] }),
    );
    expect(night.ok, night.error?.message).toBe(true);
    expect(screen.getByText(/最终停在 1 米/)).toBeTruthy();

    const cycle = await act(() =>
      agent.act({
        steps: [{ ref: "连续演示一昼夜上爬和下滑", action: "press" }],
      }),
    );
    expect(cycle.ok, cycle.error?.message).toBe(true);
    await waitFor(
      () => expect(screen.getByText(/最终停在 1 米/)).toBeTruthy(),
      { timeout: 1000 },
    );
  });

  it("verifies interactive process-animation buttons across upgraded and new engines via agent.act()", async () => {
    const interactiveChecks: Array<{
      hash: string;
      buttonLabel: string;
      expectedCaption: RegExp;
    }> = [
      {
        hash: "#/perimeter-shift/var-2/1",
        buttonLabel: "演示把正方形拼在一起",
        expectedCaption: /拼成一个大长方形/,
      },
      {
        hash: "#/venn-overlap/example/1",
        buttonLabel: "观察中间重叠部分",
        expectedCaption: /各被数了 1 次/,
      },
      {
        hash: "#/cycle-pattern/example/1",
        buttonLabel: "演示按周期打包分组",
        expectedCaption: /这就是 1 个周期/,
      },
      {
        hash: "#/gauss-series/example/1",
        buttonLabel: "倒扣一座一模一样的阶梯配对",
        expectedCaption: /倒扣拼成一个大长方形/,
      },
      {
        hash: "#/cow-grass/example/1",
        buttonLabel: "把队伍拆成两支小队分工",
        expectedCaption: /专心去吃原来的老草/,
      },
      {
        hash: "#/concentration-mix/example/1",
        buttonLabel: "标出变化前后没变的量",
        expectedCaption: /完全没变/,
      },
      {
        hash: "#/odd-even/example/1",
        buttonLabel: "拉一下台灯开关试一试",
        expectedCaption: /已经拉了 1 下/,
      },
      {
        hash: "#/count-figures/example/1",
        buttonLabel: "点亮由 2 个基本小段拼成的图形",
        expectedCaption: /由 2 个基本小段拼成的图形/,
      },
      {
        hash: "#/pigeonhole/example/1",
        buttonLabel: "按最倒霉方式再放 1 个球",
        expectedCaption: /最倒霉/,
      },
      {
        hash: "#/queue-overlap/var-3/1",
        buttonLabel: "点亮新增的一行、一列与交角",
        expectedCaption: /交角还差 1 人/,
      },
      {
        hash: "#/queue-overlap/var-4/1",
        buttonLabel: "演示空心方阵分层观察",
        expectedCaption: /中间虚线框是空心/,
      },
      {
        hash: "#/venn-overlap/var-3/1",
        buttonLabel: "观察最中间三圈交集",
        expectedCaption: /最中心的小三角同时被 3 个圈覆盖/,
      },
      {
        hash: "#/venn-overlap/var-4/1",
        buttonLabel: "看会游泳的人数条件",
        expectedCaption: /会游泳的有 22 人/,
      },
      {
        hash: "#/venn-overlap/var-4/2",
        buttonLabel: "点亮手里空着的同学",
        expectedCaption: /全班 30 人手里都还空着/,
      },
      {
        hash: "#/cycle-pattern/var-3/1",
        buttonLabel: "拨动时间轴对比两个周期",
        expectedCaption: /上面每 3 秒亮一次/,
      },
    ];

    for (const check of interactiveChecks) {
      localStorage.clear();
      window.history.replaceState(null, "", check.hash);
      const view = renderAuthenticatedApp();
      const controls = visibleControls();
      expect(
        controls.map((c) => c.label),
        `${check.hash} missing ${check.buttonLabel}`,
      ).toContain(check.buttonLabel);

      const res = await act(() =>
        agent.act({ steps: [{ ref: check.buttonLabel, action: "press" }] }),
      );
      expect(res.ok, `${check.hash}: ${res.error?.message}`).toBe(true);
      const caption = view.container.querySelector('[aria-live="polite"]');
      expect(caption?.textContent ?? "").toMatch(check.expectedCaption);
      view.unmount();
    }
  });

  it("walks sticker-row extremum overlap variants (至少 & 至多) with 1:1 classmate count and non-spoiler checks via agent.act()", async () => {
    const verifyUniqueLabels = () => {
      const labels = visibleControls().map((c) => c.label ?? "");
      expect(labels.every((l) => l.trim().length > 0)).toBe(true);
      expect(new Set(labels).size).toBe(labels.length);
    };

    // 1. 至少几人都会 (var-4, 6 steps: Step 1 raw problem -> Step 2 introduce stickers -> Step 6 verify)
    localStorage.clear();
    window.history.replaceState(null, "", "#/venn-overlap/var-4/1");
    const minView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(minView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(30);
    // Step 1 canvas & stage caption must stay purely in raw problem conditions (no sticker metaphor yet)
    const stageSvgText = (root: HTMLElement) =>
      root.querySelector('svg[role="img"]')?.textContent ?? "";
    expect(stageSvgText(minView.container)).toContain("会游泳");
    expect(stageSvgText(minView.container)).not.toContain("贴纸");
    expect(minView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").not.toContain("贴纸");

    // Step 2: introduce sticker piles (still 0 placed)
    const toStep2 = await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(toStep2.ok).toBe(true);
    expect(window.location.hash).toBe("#/venn-overlap/var-4/2");
    expect(stageSvgText(minView.container)).toContain("贴纸");
    expect(minView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(30);

    // Step 3: blue stickers handed out, empty count stays hidden (non-spoiler)
    const toStep3 = await act(() =>
      agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
    );
    expect(toStep3.ok).toBe(true);
    expect(window.location.hash).toBe("#/venn-overlap/var-4/3");
    expect(minView.container.querySelectorAll('[data-sticker-kid="blue"]').length).toBe(22);
    expect(minView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(8);
    const inspectEmpty = await act(() =>
      agent.act({ steps: [{ ref: "点亮手里空着的同学", action: "press" }] }),
    );
    expect(inspectEmpty.ok).toBe(true);
    expect(minView.container.querySelector('[aria-live="polite"]')?.textContent).toContain("数一数有几人");
    expect(minView.container.querySelector('[aria-live="polite"]')?.textContent).not.toContain("8 人");

    // Walk remaining steps to Step 6 (final verification: 10 blue + 12 double + 8 green = 30)
    for (let s = 4; s <= 6; s += 1) {
      const next = await act(() =>
        agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
      );
      expect(next.ok).toBe(true);
      expect(window.location.hash).toBe(`#/venn-overlap/var-4/${s}`);
      verifyUniqueLabels();
    }
    expect(minView.container.querySelectorAll('[data-sticker-kid="blue"]').length).toBe(10);
    expect(minView.container.querySelectorAll('[data-sticker-kid="double"]').length).toBe(12);
    expect(minView.container.querySelectorAll('[data-sticker-kid="green"]').length).toBe(8);
    expect(minView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(0);
    minView.unmount();

    // 2. 至多几人都会 (var-5, 5 steps: Step 1 raw problem -> Step 2 introduce stickers -> Step 5 verify)
    localStorage.clear();
    window.history.replaceState(null, "", "#/venn-overlap/var-5/1");
    const maxView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(maxView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(30);
    expect(stageSvgText(maxView.container)).toContain("会游泳");
    expect(stageSvgText(maxView.container)).not.toContain("贴纸");

    for (let s = 2; s <= 5; s += 1) {
      const next = await act(() =>
        agent.act({ steps: [{ ref: "下一步", action: "press" }] }),
      );
      expect(next.ok).toBe(true);
      expect(window.location.hash).toBe(`#/venn-overlap/var-5/${s}`);
      verifyUniqueLabels();
    }
    expect(maxView.container.querySelectorAll('[data-sticker-kid="blue"]').length).toBe(2);
    expect(maxView.container.querySelectorAll('[data-sticker-kid="double"]').length).toBe(20);
    expect(maxView.container.querySelectorAll('[data-sticker-kid="green"]').length).toBe(0);
    expect(maxView.container.querySelectorAll('[data-sticker-kid="empty"]').length).toBe(8);
    maxView.unmount();
  });

  it("verifies upgraded queue-overlap multi-stage process animations (bidirectional ghost removal, between step-out/curtain, matrix corner & hollow pinwheel) via agent.act()", async () => {
    const verifyUniqueLabels = () => {
      const labels = visibleControls().map((c) => c.label ?? "");
      expect(labels.every((l) => l.trim().length > 0)).toBe(true);
      expect(new Set(labels).size).toBe(labels.length);
    };

    // 1. Bidirectional (example): Step 1 non-spoiler -> Step 2 wave buttons -> Step 3 ghost twin -> Step 4 remove twin -> Step 5 verify
    localStorage.clear();
    window.history.replaceState(null, "", "#/queue-overlap/example/1");
    const biView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(biView.container.querySelectorAll("[data-queue-kid]").length).toBe(15);
    expect(biView.container.querySelector('svg[role="img"]')?.textContent ?? "").not.toContain("前段");

    await act(() => agent.act({ steps: [{ ref: "下一步", action: "press" }] }));
    expect(window.location.hash).toBe("#/queue-overlap/example/2");
    verifyUniqueLabels();
    const frontWaveRes = await act(() =>
      agent.act({ steps: [{ ref: "演示从前数到主角", action: "press" }] }),
    );
    expect(frontWaveRes.ok).toBe(true);
    expect(biView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").toContain("从前往后逐个报数");

    await act(() => agent.act({ steps: [{ ref: "下一步", action: "press" }] }));
    expect(biView.container.querySelector('[data-queue-ghost="shown"]')).toBeTruthy();

    await act(() => agent.act({ steps: [{ ref: "下一步", action: "press" }] }));
    expect(biView.container.querySelector("[data-queue-ghost]")).toBeTruthy();
    const removeRes = await act(() =>
      agent.act({ steps: [{ ref: "演示去掉多算的主角", action: "press" }] }),
    );
    expect(removeRes.ok).toBe(true);
    biView.unmount();

    // 2. Between (var-1): curtain stays closed until Step 5, then opens to 8 real middle kids
    localStorage.clear();
    window.history.replaceState(null, "", "#/queue-overlap/var-1/1");
    const btwView = renderAuthenticatedApp();
    expect(btwView.container.querySelector('[data-queue-curtain="closed"]')).toBeTruthy();
    for (let s = 2; s <= 5; s += 1) {
      await act(() => agent.act({ steps: [{ ref: "下一步", action: "press" }] }));
      verifyUniqueLabels();
    }
    expect(btwView.container.querySelector('[data-queue-curtain="open"]')).toBeTruthy();
    expect(btwView.container.querySelector('[data-queue-front-group="out"]')).toBeTruthy();
    expect(btwView.container.querySelector('[data-queue-second="out"]')).toBeTruthy();
    btwView.unmount();

    // 3. Expand-one (var-3): Step 3 shows missing corner gap, Step 4 fills corner
    localStorage.clear();
    window.history.replaceState(null, "", "#/queue-overlap/var-3/3");
    const expView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(expView.container.querySelector('[data-expand-cell="gap"]')).toBeTruthy();
    await act(() => agent.act({ steps: [{ ref: "下一步", action: "press" }] }));
    expect(window.location.hash).toBe("#/queue-overlap/var-3/4");
    expView.unmount();

    // 4. Hollow (var-4): Step 5 reveals ghost center verification
    localStorage.clear();
    window.history.replaceState(null, "", "#/queue-overlap/var-4/5");
    const holView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(holView.container.querySelector('[data-hollow-verify="ghosts"]')).toBeTruthy();
    holView.unmount();
  });

  it("verifies interactive controls on new AreaModel, GridPath, tile-cut, and grid-square engines via agent.act()", async () => {
    const verifyUniqueLabels = () => {
      const controls = agent
        .snapshot()
        .filter((entry) => !entry.offPage && entry.component !== "more");
      const labels = controls.map((entry) => entry.label);
      expect(labels.every((l) => Boolean(l?.trim()))).toBe(true);
      expect(new Set(labels).size).toBe(labels.length);
    };

    // 1. AreaModel: cross-road shift button & geometry-models bird-head aux line button
    localStorage.clear();
    window.history.replaceState(null, "", "#/area-cut-shift/cross-road-lawn/1");
    const areaView = renderAuthenticatedApp();
    verifyUniqueLabels();
    const shiftRes = await act(() =>
      agent.act({ steps: [{ ref: "演示把四块草坪平移拼拢", action: "press" }] }),
    );
    expect(shiftRes.ok, shiftRes.error?.message).toBe(true);
    expect(areaView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").toContain("合成了");
    areaView.unmount();

    // 2. AreaModel: bird-head auxiliary line toggle
    localStorage.clear();
    window.history.replaceState(null, "", "#/geometry-models/bird-head-model/1");
    const bhView = renderAuthenticatedApp();
    verifyUniqueLabels();
    const bhRes = await act(() =>
      agent.act({ steps: [{ ref: "连一条辅助线 BE 搭桥", action: "press" }] }),
    );
    expect(bhRes.ok, bhRes.error?.message).toBe(true);
    expect(bhView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").toContain("两步连乘");
    bhView.unmount();

    // 3. GridPath: blocked intersection & stairs recursion
    localStorage.clear();
    window.history.replaceState(null, "", "#/grid-path/blocked-intersection/2");
    const gpView = renderAuthenticatedApp();
    verifyUniqueLabels();
    expect(gpView.container.querySelector('svg[role="img"]')?.textContent ?? "").toContain("障碍路口");
    gpView.unmount();

    // 4. GeometryGrid tile-cut: GCD tiling grid toggle
    localStorage.clear();
    window.history.replaceState(null, "", "#/gcd-lcm/rect-max-square-tile/1");
    const tileView = renderAuthenticatedApp();
    verifyUniqueLabels();
    const tileRes = await act(() =>
      agent.act({ steps: [{ ref: "演示按网格铺满对齐", action: "press" }] }),
    );
    expect(tileRes.ok, tileRes.error?.message).toBe(true);
    expect(tileView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").toContain("整除铺满");
    tileView.unmount();

    // 5. CountDiagram grid-square: 4x3 square size switch
    localStorage.clear();
    window.history.replaceState(null, "", "#/count-figures/grid-squares/1");
    const sqView = renderAuthenticatedApp();
    verifyUniqueLabels();
    const sqRes = await act(() =>
      agent.act({ steps: [{ ref: "点亮边长为 2 格的正方形", action: "press" }] }),
    );
    expect(sqRes.ok, sqRes.error?.message).toBe(true);
    expect(sqView.container.querySelector('[aria-live="polite"]')?.textContent ?? "").toContain("2×2");
    sqView.unmount();
  });
});
