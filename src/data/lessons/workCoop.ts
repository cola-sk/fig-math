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
    {
      id: "coop-reverse-solo",
      modeLabel: "经典变式 · 换问 · 已知合作反求单独时间",
      bookPart: "A版",
      tier: "standard",
      title: "甲乙合作 6 天完工、甲单独 10 天完工：乙单独要几天？",
      subtitle: "把未知量从“合作天数”换成“乙单独天数”，设公倍数份数后用“合效 − 甲效 = 乙效”！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一项工程，甲、乙两队合作需要 6 天完成；如果由甲队单独做，需要 10 天完成。如果由乙队单独做，需要多少天才能完成？",
        formulas: [
          { id: "f1", latex: "\\text{设总工程} = \\operatorname{lcm}(6, 10) = 30\\text{（份）}", comment: "把抽象的单位“1”变成整数 30 块积木" },
          { id: "f2", latex: "\\text{合效} = 30 \\div 6 = 5\\text{（份/天）}，\\quad \\text{甲效} = 30 \\div 10 = 3\\text{（份/天）}", comment: "分别算出合作每天做的份数与甲每天做的份数" },
          { id: "f3", latex: "\\text{乙效} = 5 - 3 = 2\\text{（份/天）} \\implies \\text{乙独做} = 30 \\div 2 = 15\\text{（天）}", comment: "合效减甲效得乙效，再算总量 ÷ 乙效" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "换问法啦！这次已知合作 6 天和甲独做 10 天，反求乙独做几天",
            narration:
              "和母题反过来了：题目已经告诉我们“合作 6 天”和“甲独做 10 天”，让你反推乙单独做要几天！先想一想：把这项工程设成多少份整数积木，才能同时被 6 和 10 整除？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "合作 / 甲独做", value: "6 天 / 10 天" },
              { label: "乙单独天数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：甲乙合作 6 天完工，甲单独 10 天完工，求乙单独几天",
              rows: [
                { id: "coop", label: "甲+乙合作", color: "teal", parts: 1, partLabel: "6 天完工", visualTotalRatio: 1 },
                { id: "soloA", label: "甲单独做", color: "blue", parts: 1, partLabel: "10 天完工", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "设份数求效率",
            title: "设总工程 = 30 份！合效 5 份/天，甲效 3 份/天，那乙效几份/天？",
            narration:
              "取 6 和 10 的最小公倍数 30 份作总工程：甲乙合作每天做 30 ÷ 6 = 5 份，甲单独每天做 30 ÷ 10 = 3 份！从“甲+乙 = 5 份”里拿掉甲的 3 份，乙每天做几份？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "合效 / 甲效", value: "5 份 / 3 份", tone: "teal" },
              { label: "乙每天效率", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "甲乙合作每天做 5 份，甲单独每天做 3 份，乙单独每天做几份？",
              options: ["1 份", "2 份", "3 份"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！5 − 3 = 2 份/天！（换成单位“1”写法就是 1/6 − 1/10 = 1/15）",
              feedbackWrong: "两人合起来每天 5 份，其中甲贡献 3 份，剩下的就是乙每天的效率：5 − 3！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "总工程 30 份：合作每天 5 份 = 甲每天 3 份 + 乙每天 ? 份",
              rows: [
                { id: "effAll", label: "合效 (5份/天)", color: "teal", parts: 5, partLabel: "1份", visualTotalRatio: 1 },
                { id: "effA", label: "甲效 (3份/天)", color: "blue", parts: 3, partLabel: "1份", visualTotalRatio: 3 / 5 },
              ],
              diffGuide: { label: "乙效 = ? 份/天", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "总工程 30 份，乙每天做 2 份，乙单独要做几天？",
            narration:
              "现在知道乙每天稳稳完成 2 份，整项工程一共 30 份，由乙一个人做完需要几天？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "总工程 / 乙效", value: "30 份 / 2 份", tone: "teal" },
              { label: "乙独做天数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "乙队单独做完这 30 份工程，需要多少天？",
              options: ["12 天", "15 天", "18 天"],
              correctIndex: 1,
              feedbackCorrect: "全对！30 ÷ 2 = 15 天！",
              feedbackWrong: "用总工程 30 份除以乙每天的 2 份，30 ÷ 2 等于几？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "乙独做天数 = 总量 30 份 ÷ 乙效 2 份/天 = ?",
              rows: [
                { id: "tot", label: "总工程 30 份", color: "coral", parts: 5, partLabel: "6份(3天)", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "衔接单位“1”与验算",
            title: "验算：甲 1/10 + 乙 1/15 = 5/30 = 1/6，正好 6 天完工！",
            narration:
              "把份数翻译成分数：1/6 − 1/10 = 5/30 − 3/30 = 2/30 = 1/15，所以乙独做 15 天！顺算合作 6 天：甲做 6×3 = 18 份，乙做 6×2 = 12 份，18 + 12 = 30 份，严丝合缝！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "乙独做天数", value: "15 天", tone: "coral" },
              { label: "6 天合作验算", value: "18+12=30 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：甲 6 天做 18 份 + 乙 6 天做 12 份 = 30 份 ✓",
              rows: [
                { id: "a", label: "甲 6 天", color: "blue", parts: 1, partLabel: "18 份", visualTotalRatio: 18 / 30 },
                { id: "b", label: "乙 6 天", color: "teal", parts: 1, partLabel: "12 份", visualTotalRatio: 12 / 30 },
              ],
              totalBrace: { label: "共 30 份 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：乙队单独做需要 15 天！",
            narration:
              "反求单独效率时，同样先设最小公倍数当整数总工程，用“合效 − 已知效 = 未知效”最不容易算错分母！",
            tipTitle: "工程反求单效口诀",
            tipBody: "求合作，效率相加；反求单队，合效减已知队效率！先设公倍数份数最稳妥！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "乙效", value: "2 份/天 (1/15)", tone: "teal" },
              { label: "乙独做", value: "15 天", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "30 ÷ (5 − 3) = 15 天 ✓",
              rows: [
                { id: "res", label: "乙独做 15 天", color: "teal", parts: 5, partLabel: "6份", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "15 天完工 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "alternate-turns",
      modeLabel: "拓展拔高 · 多过程+跨模型 · 甲乙轮流做工（周期+余数）",
      bookPart: "B版",
      tier: "challenge",
      title: "甲独做 6 天、乙独做 9 天，按“甲 1 天、乙 1 天”轮流几天完工？",
      subtitle: "把工程问题与周期余数跨界合并！每 2 天打包成 1 轮，千万看清余下的工作轮到谁收尾！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一项工程，甲单独做需要 6 天完成，乙单独做需要 9 天完成。现在两人按“甲做 1 天、乙做 1 天、甲做 1 天、乙做 1 天……”的顺序轮流工作，一共需要多少天才能完工？",
        formulas: [
          { id: "f1", latex: "\\text{设总工程} = \\operatorname{lcm}(6, 9) = 18\\text{（份）} \\implies \\text{甲 }3\\text{ 份/天，乙 }2\\text{ 份/天}", comment: "把总工程设为 18 份，效率全部变整数" },
          { id: "f2", latex: "\\text{1 轮（2 天）完成} = 3 + 2 = 5\\text{（份）}，\\quad 18 \\div 5 = 3\\text{（轮）}\\cdots\\cdots 3\\text{（份）}", comment: "先打包 3 个完整 2 天周期（共 6 天完成 15 份）" },
          { id: "f3", latex: "\\text{剩余 3 份轮到甲，需 } 3 \\div 3 = 1\\text{ 天} \\implies 3 \\times 2 + 1 = 7\\text{（天）}", comment: "剩余 3 份刚好被甲 1 天收官" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "不是一起干，而是轮流干！为什么不能直接按平均每天 2.5 份除？",
            narration:
              "这次变成了轮流做工：甲独做 6 天、乙独做 9 天，按“甲 1 天、乙 1 天”交替上岗。注意甲快乙慢，最后一天收尾是谁干的，会直接影响总天数！我们先把“甲 1 天 + 乙 1 天”打包成 1 轮（2 天）！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "设总工程", value: "lcm(6,9) = 18 份" },
              { label: "轮流完工天数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：甲独做 6 天、乙独做 9 天，按“甲 1 天、乙 1 天”轮流",
              rows: [
                { id: "all", label: "总工程 18 份", color: "blue", parts: 1, partLabel: "甲3份/天 · 乙2份/天", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "打包找整轮",
            title: "每轮（2 天）完成 3 + 2 = 5 份，18 份能完整跑几轮、余几份？",
            narration:
              "设总工程 18 份：甲每天 3 份、乙每天 2 份，所以每轮（2 天）合做 5 份。算算 18 ÷ 5，可以完整跑几轮，还剩下多少份零头？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "1 轮(2天)", value: "5 份", tone: "teal" },
              { label: "整轮数 / 余份", value: "? / ?", tone: "coral" },
            ],
            checkpoint: {
              question: "总工程 18 份，每轮（2 天）完成 5 份，能跑满几轮？还剩几份？",
              options: ["3 轮余 3 份", "3 轮余 2 份", "4 轮余 0 份"],
              correctIndex: 0,
              feedbackCorrect: "算得真准！3 轮（3 × 2 = 6 天）一共完成 15 份，还剩 18 − 15 = 3 份！",
              feedbackWrong: "算带余除法 18 ÷ 5：三五十五，18 − 15 还剩几份？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把 18 份按每轮 5 份（甲3+乙2）打包，余下 3 份！",
              rows: [
                { id: "r1", label: "前 3 轮 (6天)", color: "teal", parts: 3, partLabel: "5份", visualTotalRatio: 15 / 18 },
                { id: "rem", label: "剩余零头", color: "coral", parts: 1, partLabel: "3 份 (?天)", visualTotalRatio: 3 / 18 },
              ],
              totalBrace: { label: "共 18 份", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "余数收尾",
            title: "跑完 3 整轮（6 天）后，剩下的 3 份轮到谁上场？共几天？",
            narration:
              "每轮都是“甲先乙后”，跑完 3 整轮（第 1~6 天）后，第 7 天正好轮到甲上场！甲每天正好做 3 份，剩下 3 份甲只要 1 天就全部搞定！那么一共需要多少天？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "3 整轮用时", value: "6 天 (15份)", tone: "teal" },
              { label: "总共天数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "3 整轮用了 6 天，第 7 天轮到甲把剩下 3 份做完，一共需要多少天？",
              options: ["6 天", "7 天", "8 天"],
              correctIndex: 1,
              feedbackCorrect: "全对！6 + 1 = 7 天！（注意：如果按“乙先甲后”，第 7 天乙只做 2 份，第 8 天还要甲补 1/3 天，顺序不同天数就不同！）",
              feedbackWrong: "前面 3 轮是 3 × 2 = 6 天，加上甲收尾的第 7 天，一共 6 + 1 = 7 天！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "3 轮(6天)完成 15 份 + 第 7 天甲做 3 份 = 18 份完工！",
              rows: [
                { id: "r1", label: "3 整轮 (6天)", color: "blue", parts: 3, partLabel: "5份", visualTotalRatio: 15 / 18 },
                { id: "r2", label: "第 7 天 (甲)", color: "coral", parts: 1, partLabel: "3份", visualTotalRatio: 3 / 18 },
              ],
            },
          },
          {
            step: 4,
            tag: "逐日清单验算",
            title: "把 7 天每天的进度排成一列验算！",
            narration:
              "第 1 天甲 3、第 2 天乙 2、第 3 天甲 3、第 4 天乙 2、第 5 天甲 3、第 6 天乙 2、第 7 天甲 3 → 甲做了 4 天共 12 份，乙做了 3 天共 6 份，12 + 6 = 18 份，刚好完工！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "甲 4 天 + 乙 3 天", value: "12 + 6 = 18 ✓", tone: "teal" },
              { label: "总天数", value: "7 天", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "甲 4 天(12份) + 乙 3 天(6份) = 18 份 ✓",
              rows: [
                { id: "a", label: "甲做 4 天", color: "blue", parts: 4, partLabel: "3份", visualTotalRatio: 12 / 18 },
                { id: "b", label: "乙做 3 天", color: "teal", parts: 3, partLabel: "2份", visualTotalRatio: 6 / 18 },
              ],
              totalBrace: { label: "共 7 天完工 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：一共需要 7 天完工！",
            narration:
              "轮流做工完美串联了“周期余数线”和“工程份数线”：整轮打包求余数，余数必须逐人实算！",
            tipTitle: "轮流做工口诀",
            tipBody: "先设公倍数求效率，一轮打包除总量；整轮乘 2 算天数，余下零头按顺序逐天收尾！（相关母题：二年级周期规律）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "周期打包", value: "3 轮 (6天) 余 3 份", tone: "teal" },
              { label: "总用时", value: "7 天", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "3 轮(6天) + 甲 1 天 = 7 天 ✓",
              rows: [
                { id: "done", label: "7 天完工", color: "teal", parts: 6, partLabel: "3份", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "18 份完工 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
