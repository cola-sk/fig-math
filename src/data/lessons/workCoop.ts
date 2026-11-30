import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const workCoopLesson: MathLesson = {
  id: "work-coop",
  chapterId: "05-engineering",
  chapterTitle: "模型思维 · 工程问题",
  grade: 5,
  gradeLabel: "五年级",
  weekLabel: "思维第 4 讲",
  title: "工程问题（单位“1”与合作完工）",
  summary:
    "不知道工程具体有多少米、多少件？没关系！把整项工程设成「好除以天数的总份数」或「单位 1」，先算每天效率再合作！",
  engine: "segment-bar",
  keywords: ["工程问题", "单位1", "工作效率", "合作完工", "分段完成"],
  editionMappings: EDITION_MAPPINGS["work-coop"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 合作完工",
      bookPart: "A版",
      tier: "base",
      title: "甲独做 12 天、乙独做 6 天，合作几天完成？",
      subtitle: "把总工程当成 12 块积木（最小公倍数），一眼看穿效率相加",
      defaultParams: { k: 2, effB: 2 },
      paramDefs: [
        { key: "k", label: "工程规模倍数", min: 1, max: 3, step: 1, unit: "倍" },
        { key: "effB", label: "乙每天效率倍数", min: 2, max: 3, step: 1, unit: "份/天" },
      ],
      build: (params) => {
        const k = params.k ?? 2;
        const effA = 1;
        const effB = params.effB ?? 2;
        const totalWork = effB * (effA + effB) * k;
        const daysA = totalWork / effA;
        const daysB = totalWork / effB;
        const coopEff = effA + effB;
        const coopDays = totalWork / coopEff;

        return {
          problemStatement: `修一条公路，甲队单独修需要 ${daysA} 天完成，乙队单独修需要 ${daysB} 天完成。如果甲、乙两队合作一起修，需要多少天可以修完？`,
          formulas: [
            {
              id: "wc-1",
              latex: `\\text{设总工程为 } ${totalWork} \\text{ 份（或单位 } 1\\text{）}`,
              comment: `甲每天修 ${effA} 份，乙每天修 ${effB} 份（即 1/${daysA} 与 1/${daysB}）`,
            },
            {
              id: "wc-2",
              latex: `${effA} + ${effB} = ${coopEff}\\text{ (份/天)}`,
              comment: `两队合作每天一共完成的份数（相当于 1/${daysA} + 1/${daysB}）`,
            },
            {
              id: "wc-3",
              latex: `${totalWork} \\div ${coopEff} = ${coopDays}\\text{ (天)}`,
              comment: `总工程 ÷ 合作效率 = 合作完工天数`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "破除迷思",
              title: `没说公路有多长！能直接把 (${daysA} + ${daysB}) ÷ 2 吗？`,
              narration: `很多同学猜「平均一下」或者把天数加起来——不对哦！两队一起干活肯定比干得最快的乙队（${daysB} 天）还要快！我们可以把整条公路想象成 ${totalWork} 块同样大的积木（最小公倍数），算算甲队每天铺几块？`,
              tipTitle: "工程问题法宝",
              tipBody: "工作总量没给具体数字时，设成「公倍数份数」或「单位 1」最直观！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "设总工程为", value: `${totalWork} 份` },
                { label: "甲独做时间", value: `${daysA} 天` },
                { label: "乙独做时间", value: `${daysB} 天` },
                { label: "合作天数", value: "? 天", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `把总工程分成 ${totalWork} 份小积木，比一比甲、乙每天做多少`,
                rows: [
                  {
                    id: "total",
                    label: "整条公路",
                    color: "blue",
                    parts: 1,
                    partLabel: `总工程 = ${totalWork} 份（单位 1）`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "compare",
                    label: "甲 / 乙每天",
                    color: "teal",
                    parts: 2,
                    partLabel: "甲 ? 份 / 乙 ? 份",
                    visualTotalRatio: 0.45,
                  },
                ],
              },
            },
            {
              tag: "算各自效率",
              title: `总工程 ${totalWork} 份：甲每天做 ${effA} 份，那乙每天做几份？`,
              narration: `甲 ${daysA} 天做 ${totalWork} 份，所以甲每天做 ${totalWork} ÷ ${daysA} = ${effA} 份（也就是整体的 1/${daysA}）。乙单独只要 ${daysB} 天就能做完 ${totalWork} 份，乙每天做几份？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "甲每天效率", value: `${effA} 份/天`, tone: "coral" },
                { label: "乙总天数", value: `${daysB} 天` },
                { label: "乙每天效率", value: "? 份/天", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `总工程 ${totalWork} 份，乙独做需要 ${daysB} 天，乙每天做几份？`,
                effB,
                " 份",
                `${totalWork} ÷ ${daysB} = ${effB} 份/天（相当于每天修 1/${daysB}）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `甲 ${daysA} 天修 ${totalWork} 份，乙 ${daysB} 天修 ${totalWork} 份`,
                rows: [
                  {
                    id: "effA",
                    label: "甲1天效率",
                    color: "coral",
                    parts: effA,
                    partLabel: "1份",
                    visualTotalRatio: (0.85 * effA) / coopEff,
                  },
                  {
                    id: "effB",
                    label: "乙1天效率",
                    color: "teal",
                    parts: effB,
                    partLabel: "1份",
                    visualTotalRatio: (0.85 * effB) / coopEff,
                  },
                ],
              },
            },
            {
              tag: "算合作效率",
              title: `甲每天做 ${effA} 份，乙每天做 ${effB} 份，两人合作 1 天共做几份？`,
              narration: `两队同时开工！甲从东头每天修 ${effA} 份，乙从西头每天修 ${effB} 份。算一算两队合修 1 天，公路总共推进了几份？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "甲每天", value: `${effA} 份` },
                { label: "乙每天", value: `${effB} 份` },
                { label: "合作1天共修", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `甲每天 ${effA} 份，乙每天 ${effB} 份，合作 1 天一共修几份？`,
                coopEff,
                " 份",
                `${effA} + ${effB} = ${coopEff} 份/天！合作就是把「工作效率」加起来！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `合作 1 天 = 甲 ${effA} 份 + 乙 ${effB} 份`,
                rows: [
                  {
                    id: "coop",
                    label: "合作1天",
                    color: "coral",
                    parts: effA,
                    partLabel: `甲${effA}份`,
                    extraValue: effB,
                    extraLabel: `乙+${effB}份`,
                    extraState: "highlighted",
                    baseValue: effA,
                    visualTotalRatio: 0.72,
                  },
                ],
                totalBrace: { label: "1天共 ? 份", state: "adjusted" },
              },
            },
            {
              tag: "算合作天数",
              title: `总共有 ${totalWork} 份，合作每天修 ${coopEff} 份，几天能修完？`,
              narration: `胜利就在眼前！总工程一共 ${totalWork} 份，两队合起来每天修 ${coopEff} 份，需要多少天就能全部修完？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总工程量", value: `${totalWork} 份` },
                { label: "合作效率", value: `${coopEff} 份/天`, tone: "teal" },
                { label: "合作完工", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalWork} 份工程，每天合修 ${coopEff} 份，几天可以修完？`,
                coopDays,
                " 天",
                `${totalWork} ÷ ${coopEff} = ${coopDays} 天！用分数算就是 1 ÷ (1/${daysA} + 1/${daysB}) = ${coopDays} 天！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `总工程 ${totalWork} 份 ÷ 每天 ${coopEff} 份`,
                rows: [
                  {
                    id: "total",
                    label: "总工程进度",
                    color: "teal",
                    parts: coopDays,
                    partLabel: `${coopEff}份/天`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `共 ${totalWork} 份`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: `验算 ${coopDays} 天里甲乙各自干了多少份！`,
              narration: `${coopDays} 天里，甲修了 ${effA} × ${coopDays} = ${effA * coopDays} 份，乙修了 ${effB} × ${coopDays} = ${effB * coopDays} 份，加起来 ${effA * coopDays} + ${effB * coopDays} = ${totalWork} 份，刚好修完！`,
              tipTitle: "工程问题口诀",
              tipBody: "工作总量设整数（或 1），先除天数求效率；合作就把效率加，总工作量一除得天数！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "合作天数", value: `${coopDays} 天`, tone: "coral" },
                { label: "甲共修", value: `${effA * coopDays} 份`, tone: "teal" },
                { label: "乙共修", value: `${effB * coopDays} 份`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：合作 ${coopDays} 天完成全部 ${totalWork} 份`,
                rows: [
                  {
                    id: "total",
                    label: "总工程进度",
                    color: "teal",
                    parts: coopDays,
                    partLabel: `第${coopDays}天完`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `${coopDays} 天完工`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "拓展拔高 · 先合后独",
      bookPart: "B版",
      tier: "challenge",
      title: "先合做 3 天，剩下的由甲独做还需几天？",
      subtitle: "分段工程问题！先算出合作已经完成的份额，再看剩下谁来收尾",
      defaultParams: { scale: 1 },
      paramDefs: [
        { key: "scale", label: "工程天数倍数", min: 1, max: 3, step: 1, unit: "倍" },
      ],
      build: (params) => {
        const scale = params.scale ?? 1;
        const effA = 3;
        const effB = 2;
        const totalWork = 30 * scale;
        const daysA = 10 * scale;
        const daysB = 15 * scale;
        const coopDays = 3;
        const coopEff = effA + effB;
        const coopDone = coopEff * coopDays;
        const remaining = totalWork - coopDone;
        const restDaysA = remaining / effA;

        return {
          problemStatement: `完成一项工程，甲队独做需要 ${daysA} 天，乙队独做需要 ${daysB} 天。现在两队先合作 ${coopDays} 天，之后乙队调走，剩下的工程由甲队单独完成。甲队还需要多少天？`,
          formulas: [
            {
              id: "wcv1-1",
              latex: `\\text{设总工程为 } ${totalWork} \\text{ 份} \\Rightarrow \\text{甲 } ${effA}\\text{ 份/天，乙 } ${effB}\\text{ 份/天}`,
              comment: `${daysA} 和 ${daysB} 的最小公倍数是 ${totalWork}`,
            },
            {
              id: "wcv1-2",
              latex: `(${effA} + ${effB}) \\times ${coopDays} = ${coopDone}\\text{ (份)}`,
              comment: `合作 ${coopDays} 天一共完成的工程份数`,
            },
            {
              id: "wcv1-3",
              latex: `${totalWork} - ${coopDone} = ${remaining}\\text{ (份)}`,
              comment: "还剩下未完成的工程份数",
            },
            {
              id: "wcv1-4",
              latex: `${remaining} \\div ${effA} = ${restDaysA}\\text{ (天)}`,
              comment: "剩下的全部交给甲队独做需要的天数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "设总份数",
              title: `甲 ${daysA} 天、乙 ${daysB} 天完成，如果设总工程为 ${totalWork} 份，合作 1 天能做几份？`,
              narration: `把整项工程设成 ${daysA} 和 ${daysB} 的最小公倍数——${totalWork} 份！先不急着看算式，想一想：甲每天做 ${totalWork} ÷ ${daysA} = ${effA} 份，乙每天做 ${totalWork} ÷ ${daysB} = ${effB} 份，那两人合作 1 天一共做几份？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "设总工程为", value: `${totalWork} 份` },
                { label: "甲 / 乙每天", value: `${effA} / ${effB} 份` },
                { label: "合作1天做", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `甲每天 ${effA} 份，乙每天 ${effB} 份，合作 1 天一共完成几份？`,
                coopEff,
                " 份",
                `${effA} + ${effB} = ${coopEff} 份/天！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `总工程 ${totalWork} 份：甲 ${effA} 份/天，乙 ${effB} 份/天`,
                rows: [
                  {
                    id: "total",
                    label: "总工程",
                    color: "blue",
                    parts: 1,
                    partLabel: `一共 ${totalWork} 份`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "coop1",
                    label: "合作1天",
                    color: "teal",
                    parts: 2,
                    partLabel: `甲${effA}+乙${effB}=?`,
                    visualTotalRatio: 0.3,
                  },
                ],
              },
            },
            {
              tag: "算已干部分",
              title: `两队先合作了 ${coopDays} 天，一共完成了多少份？`,
              narration: `合作 1 天完成 ${coopEff} 份，现在两队齐心协力合作了 ${coopDays} 天。算一算，这 ${coopDays} 天一共完成了多少份工程？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "合作效率", value: `${coopEff} 份/天`, tone: "teal" },
                { label: "合作天数", value: `${coopDays} 天` },
                { label: "已完成份数", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `每天合作做 ${coopEff} 份，连续合作 ${coopDays} 天一共做了几份？`,
                coopDone,
                " 份",
                `${coopEff} × ${coopDays} = ${coopDone} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `合作 ${coopDays} 天完成：${coopEff} × ${coopDays} = ? 份`,
                rows: [
                  {
                    id: "progress",
                    label: "工程进度",
                    color: "teal",
                    parts: 1,
                    partLabel: `已完成 ? 份`,
                    extraValue: remaining,
                    extraLabel: "待做",
                    extraState: "faded",
                    baseValue: coopDone,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `总 ${totalWork} 份`, state: "normal" },
              },
            },
            {
              tag: "算剩余工作",
              title: `一共 ${totalWork} 份，已经做了 ${coopDone} 份，还剩几份？`,
              narration: `乙队要赶去别的工地啦，剩下的工程全部交给甲队！先算一算，现在还剩下多少份工程没做完？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总工程量", value: `${totalWork} 份` },
                { label: "合作已完成", value: `${coopDone} 份`, tone: "teal" },
                { label: "还剩待做", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `总工程 ${totalWork} 份减去已完成的 ${coopDone} 份，还剩多少份？`,
                remaining,
                " 份",
                `${totalWork} − ${coopDone} = ${remaining} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `合作完成 ${coopDone} 份，算出红色部分还剩多少份`,
                rows: [
                  {
                    id: "progress",
                    label: "工程进度",
                    color: "teal",
                    parts: 1,
                    partLabel: `已做 ${coopDone} 份`,
                    extraValue: remaining,
                    extraLabel: "还剩 ? 份",
                    extraState: "highlighted",
                    baseValue: coopDone,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `总 ${totalWork} 份`, state: "adjusted" },
              },
            },
            {
              tag: "甲独收尾",
              title: `剩下的 ${remaining} 份全交给甲，甲还要做几天？`,
              narration: `乙队走了之后，只剩甲队自己在做，千万别再用合作效率 ${coopEff} 去除啦！记住甲队每天只能做 ${effA} 份，算一算甲队还需要几天？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "剩余工程", value: `${remaining} 份`, tone: "coral" },
                { label: "甲每天效率", value: `${effA} 份/天` },
                { label: "甲还需天数", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `还剩 ${remaining} 份，甲每天做 ${effA} 份，甲还要做几天？`,
                restDaysA,
                " 天",
                `${remaining} ÷ ${effA} = ${restDaysA} 天！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `剩余 ${remaining} 份 ÷ 甲每天 ${effA} 份`,
                rows: [
                  {
                    id: "done",
                    label: "合做阶段",
                    color: "teal",
                    parts: coopDays,
                    partLabel: `${coopEff}份`,
                    visualTotalRatio: (0.85 * coopDone) / totalWork,
                  },
                  {
                    id: "rest",
                    label: "甲独收尾",
                    color: "coral",
                    parts: 1,
                    partLabel: `剩 ${remaining} 份（${effA}份/天）`,
                    visualTotalRatio: (0.85 * remaining) / totalWork,
                  },
                ],
              },
            },
            {
              tag: "注意问法",
              title: "看清题目问的是「还需要几天」，还是「一共几天」？",
              narration: `这道题问的是“剩下的由甲队单独完成，还需要多少天？”，所以答案是 ${restDaysA} 天！（如果题目问“完成整项工程一共用了几天”，才要算 ${coopDays} + ${restDaysA} = ${coopDays + restDaysA} 天哦！）`,
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "合作天数", value: `${coopDays} 天` },
                { label: "甲还需要", value: `${restDaysA} 天`, tone: "coral" },
                { label: "合计总用时", value: `${coopDays + restDaysA} 天` },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `分段检查：合做 ${coopDone} 份 + 甲独做 ${remaining} 份 = ${totalWork} 份`,
                rows: [
                  {
                    id: "progress",
                    label: "分段完工",
                    color: "teal",
                    parts: 1,
                    partLabel: `合作${coopDays}天(${coopDone}份)`,
                    extraValue: remaining,
                    extraLabel: `甲${restDaysA}天(${remaining}份)`,
                    extraState: "highlighted",
                    baseValue: coopDone,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `共 ${totalWork} 份`, state: "solved" },
              },
            },
            {
              tag: "验证与回顾",
              title: "分阶段相加验算完毕，牢记分段工程口诀！",
              narration: `甲总共干了 ${coopDays + restDaysA} 天做了 ${effA * (coopDays + restDaysA)} 份，乙干了 ${coopDays} 天做了 ${effB * coopDays} 份，合起来正好 ${totalWork} 份！`,
              tipTitle: "分段工程口诀",
              tipBody: "分段工程画进度条，先算合干做多少；总数减去已完成，再除接手队效率！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "甲共干", value: `${effA * (coopDays + restDaysA)} 份`, tone: "teal" },
                { label: "乙共干", value: `${effB * coopDays} 份`, tone: "teal" },
                { label: "甲还需天数", value: `${restDaysA} 天`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：甲队还需要 ${restDaysA} 天完成剩余工程`,
                rows: [
                  {
                    id: "progress",
                    label: "分段完工",
                    color: "teal",
                    parts: 1,
                    partLabel: `合作(${coopDone}份)`,
                    extraValue: remaining,
                    extraLabel: `甲(${remaining}份)`,
                    extraState: "highlighted",
                    baseValue: coopDone,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `总 ${totalWork} 份`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 中途请假（假设补满）",
      bookPart: "B版",
      tier: "challenge",
      title: "甲队中途请假 3 天，一共干了几天完工？",
      subtitle: "巧用假设法：假设甲没请假一直干，总工程就会多出甲 3 天干的活！",
      defaultParams: { leaveDays: 3 },
      paramDefs: [
        { key: "leaveDays", label: "甲队请假天数", min: 3, max: 6, step: 3, unit: "天" },
      ],
      build: (params) => {
        const leaveDays = Math.max(3, params.leaveDays ?? 3);
        const daysA = 12;
        const daysB = 24;
        const totalWork = 24;
        const effA = 2; // 24 / 12
        const effB = 1; // 24 / 24
        const effSum = effA + effB; // 3
        const virtualBonus = leaveDays * effA;
        const virtualTotal = totalWork + virtualBonus;
        const totalDays = virtualTotal / effSum;

        return {
          problemStatement: `修一条公路，甲队单独修要 ${daysA} 天，乙队单独修要 ${daysB} 天。现在两队一起开工，途中甲队有事请假休息了 ${leaveDays} 天，乙队一直没休息，直到修完。问：从开工到完工一共用了多少天？`,
          formulas: [
            {
              id: "wc-v2-1",
              latex: `\\text{设总工程} = ${totalWork}\\text{ 份} \\Rightarrow \\text{甲每天 } ${effA}\\text{ 份，乙每天 } ${effB}\\text{ 份}`,
              comment: "设最小公倍数 24 份，把分数效率变整数",
            },
            {
              id: "wc-v2-2",
              latex: `${leaveDays} \\times ${effA} = ${virtualBonus}\\text{ (份)}`,
              comment: `假设甲队这 ${leaveDays} 天没请假，就会多干出这么多份`,
            },
            {
              id: "wc-v2-3",
              latex: `${totalWork} + ${virtualBonus} = ${virtualTotal}\\text{ (份)}`,
              comment: "补满后的虚拟总工程量（两队全程一起干）",
            },
            {
              id: "wc-v2-4",
              latex: `${virtualTotal} \\div (${effA} + ${effB}) = ${totalDays}\\text{ (天)}`,
              comment: "虚拟总工程 ÷ 合作效率 = 全程实际天数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题转化",
              title: `甲中途请假 ${leaveDays} 天，怎么把「断断续续」变成「全程合干」？`,
              narration: `设总工程为 24 份积木：甲每天修 2 份，乙每天修 1 份。甲中途请假了 ${leaveDays} 天不整齐，脑洞大开想一想：如果假设甲这 ${leaveDays} 天没有请假，也去帮忙干活，总工程会变多还是变少？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "设总工程", value: `${totalWork} 份` },
                { label: "甲 / 乙效率", value: `${effA}份 / ${effB}份每天` },
                { label: "甲请假", value: `${leaveDays} 天`, tone: "coral" },
                { label: "总完工天数", value: "? 天" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `真实工程 ${totalWork} 份，甲中途请假 ${leaveDays} 天（乙全程在干）`,
                rows: [
                  {
                    id: "real",
                    label: "实际工程",
                    color: "teal",
                    parts: 1,
                    partLabel: `共 ${totalWork} 份（甲休${leaveDays}天）`,
                    visualTotalRatio: totalWork / virtualTotal,
                  },
                ],
              },
            },
            {
              tag: "假设甲没请假",
              title: `假设甲这 ${leaveDays} 天照常干活，能多干出多少份工程？`,
              narration: `甲每天能修 ${effA} 份。如果把甲请假的 ${leaveDays} 天补满，甲和乙就变成「从头到尾一天不落地全程合作」啦！这 ${leaveDays} 天甲会多干出几份？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "甲每天效率", value: `${effA} 份/天`, tone: "coral" },
                { label: "补满天数", value: `${leaveDays} 天` },
                { label: "多干出工程", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `假设甲队这 ${leaveDays} 天没请假，会多修出多少份工程？`,
                virtualBonus,
                " 份",
                `${leaveDays} × ${effA} = ${virtualBonus} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `把甲请假的 ${leaveDays} 天补上：总工程会多出一段！`,
                rows: [
                  {
                    id: "virtual",
                    label: "补满后工程",
                    color: "teal",
                    parts: 1,
                    partLabel: `原工程 ${totalWork} 份`,
                    extraValue: virtualBonus,
                    extraLabel: `+甲补干 ? 份`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.92,
                  },
                ],
              },
            },
            {
              tag: "求补满总工程",
              title: `原工程 ${totalWork} 份 + 甲补干 ${virtualBonus} 份，虚拟总工程是多少份？`,
              narration: `加上甲补干的 ${virtualBonus} 份，现在两队全程合作完成的虚拟总工程量是 ${totalWork} + ${virtualBonus} = ${virtualTotal} 份！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "补满总工程", value: `${virtualTotal} 份`, tone: "coral" },
                { label: "合作日效率", value: `${effSum} 份/天`, tone: "teal" },
                { label: "全程天数", value: "? 天" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `现在甲乙全程一起干，共完成了 ${virtualTotal} 份！`,
                rows: [
                  {
                    id: "virtual",
                    label: "全程合作",
                    color: "teal",
                    parts: 1,
                    partLabel: `原 ${totalWork} 份`,
                    extraValue: virtualBonus,
                    extraLabel: `+补 ${virtualBonus} 份`,
                    visualTotalRatio: 0.92,
                  },
                ],
                totalBrace: { label: `共 ${virtualTotal} 份`, state: "solved" },
              },
            },
            {
              tag: "除以合作效率",
              title: `两队合作每天修 ${effSum} 份，修完 ${virtualTotal} 份一共用了几天？`,
              narration: `用虚拟总工程 ${virtualTotal} 份除以合作效率（${effA} + ${effB} = ${effSum} 份/天），得出的天数正好就是从开工到完工的实际天数！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "虚拟总工程", value: `${virtualTotal} 份` },
                { label: "合作效率", value: `${effSum} 份/天` },
                { label: "总完工天数", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从开工到完工一共用了多少天？`,
                totalDays,
                " 天",
                `${virtualTotal} ÷ ${effSum} = ${totalDays} 天！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `总天数 = ${virtualTotal} ÷ (${effA} + ${effB}) = ? 天`,
                rows: [
                  {
                    id: "virtual",
                    label: "全程合作",
                    color: "teal",
                    parts: 1,
                    partLabel: `${totalWork} 份`,
                    extraValue: virtualBonus,
                    extraLabel: `+${virtualBonus} 份`,
                    visualTotalRatio: 0.92,
                  },
                ],
                totalBrace: { label: `每天合干 ${effSum} 份`, state: "solved" },
              },
            },
            {
              tag: "验算与口诀",
              title: `验算成功：一共用了 ${totalDays} 天！`,
              narration: `倒回来核对真实工作量：乙全程干了 ${totalDays} 天修 ${totalDays * effB} 份；甲请假 ${leaveDays} 天实际干了 ${totalDays - leaveDays} 天修 ${(totalDays - leaveDays) * effA} 份；合起来 ${totalDays * effB} + ${(totalDays - leaveDays) * effA} = ${totalWork} 份，刚刚好修完！`,
              tipTitle: "工程请假假设口诀",
              tipBody: "谁请假、把谁补：总工程加上他休的活，再除以合作效率秒出总天数！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "乙实际干", value: `${totalDays}天 (${totalDays * effB}份)` },
                { label: "甲实际干", value: `${totalDays - leaveDays}天 (${(totalDays - leaveDays) * effA}份)` },
                { label: "总天数", value: `${totalDays} 天`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算：乙 ${totalDays * effB} 份 + 甲 ${(totalDays - leaveDays) * effA} 份 = ${totalWork} 份 ✓`,
                rows: [
                  {
                    id: "real-check",
                    label: "真实分工",
                    color: "teal",
                    parts: 1,
                    partLabel: `甲(${(totalDays - leaveDays) * effA}份)`,
                    extraValue: totalDays * effB,
                    extraLabel: `乙(${totalDays * effB}份)`,
                    visualTotalRatio: 0.88,
                  },
                ],
                totalBrace: { label: `共 ${totalDays} 天完工`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
  ],
};
