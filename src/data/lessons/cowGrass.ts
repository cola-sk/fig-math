import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const cowGrassLesson: MathLesson = {
  id: "cow-grass",
  chapterId: "12-cow-grass",
  chapterTitle: "消长与平衡思维 · 牛吃草",
  grade: 5,
  gradeLabel: "五年级",
  weekLabel: "思维第 8 讲",
  title: "牛吃草问题（消长与分工法）",
  summary:
    "草一边被吃、一边匀速新长！先算出每日新草量与原有老草，再把牛群分成「吃新草小队」和「吃老草小队」秒破难题。",
  engine: "combo-visual",
  keywords: ["牛吃草", "消长问题", "抽水机", "原有草", "新长草", "五年级", "六年级"],
  editionMappings: EDITION_MAPPINGS["cow-grass"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 经典牛吃草求天数",
      bookPart: "A版",
      tier: "base",
      title: "10 头牛 20 天、15 头牛 10 天，25 头牛几天吃完？",
      subtitle: "四步破局：算草速 → 算老草 → 分两队 → 算天数",
      defaultParams: { dailyGrowth: 5, oldFactor: 1 },
      paramDefs: [
        { key: "dailyGrowth", label: "每天新长草量", min: 3, max: 7, step: 1, unit: "份/天" },
        { key: "oldFactor", label: "牧场老草倍数", min: 1, max: 2, step: 1, unit: "倍" },
      ],
      build: (params) => {
        const g = Math.max(3, params.dailyGrowth ?? 5);
        const factor = Math.max(1, params.oldFactor ?? 1);
        const oldGrass = 100 * factor;
        const d1 = 20;
        const d2 = 10;
        const c1 = g + 5 * factor;
        const c2 = g + 10 * factor;
        const total1 = c1 * d1;
        const total2 = c2 * d2;
        const c3 = g + 20;
        const days3 = oldGrass / 20;

        return {
          problemStatement: `一片牧场上的草每天匀速生长。这片草可供 ${c1} 头牛吃 ${d1} 天，或者供 ${c2} 头牛吃 ${d2} 天。问：如果放进 ${c3} 头牛，几天可以把草吃完？（假设每头牛每天吃 1 份草）`,
          formulas: [
            {
              id: "cg-1",
              latex: `(${c1} \\times ${d1} - ${c2} \\times ${d2}) \\div (${d1} - ${d2}) = ${g}\\text{ (份/天)}`,
              comment: "多吃 10 天多出的草量 ÷ 10 天 = 每天新长草量",
            },
            {
              id: "cg-2",
              latex: `${total1} - ${d1} \\times ${g} = ${oldGrass}\\text{ (份)}`,
              comment: "总草量减去 20 天新长的草 = 原有老草",
            },
            {
              id: "cg-3",
              latex: `${c3} - ${g} = ${c3 - g}\\text{ (头)}`,
              comment: `派 ${g} 头牛专吃每日新草，剩下专吃原有老草`,
            },
            {
              id: "cg-4",
              latex: `${oldGrass} \\div ${c3 - g} = ${days3}\\text{ (天)}`,
              comment: "老草吃完的天数就是全部吃完的天数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题设份",
              title: "为什么 ${c1}×${d1} 和 ${c2}×${d2} 算出的总草量不一样？".replace(
                "${c1}×${d1}",
                `${c1}×${d1}`,
              ).replace("${c2}×${d2}", `${c2}×${d2}`),
              narration: `假设每头牛每天吃 1 份草：${c1} 头牛吃 ${d1} 天共吃了 ${total1} 份草，而 ${c2} 头牛吃 ${d2} 天只吃了 ${total2} 份草！为什么同样一片牧场，多吃 10 天就多出了 ${total1 - total2} 份草？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: `${c1}头×${d1}天`, value: `${total1} 份` },
                { label: `${c2}头×${d2}天`, value: `${total2} 份` },
                { label: "每天新长草", value: "? 份", tone: "teal" },
                { label: `${c3}头吃几天`, value: "? 天", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `总草量 = 原有老草 + 每天新长的草 × 天数`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: c3,
                  cowsForGrowth: g,
                  days: days3,
                  phase: "observe",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "先求草速",
              title: `多吃 ${d1 - d2} 天就多长出 ${total1 - total2} 份草，每天新长几份草？`,
              narration: `两次吃的「原有老草」完全相同，差出来的 ${total1} − ${total2} = ${total1 - total2} 份草，全都是多出的这 ${d1 - d2} 天里新长出来的！算一算每天新长几份草？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "多吃天数", value: `${d1 - d2} 天` },
                { label: "多长草量", value: `${total1 - total2} 份`, tone: "teal" },
                { label: "每天新长草", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `牧场每天新长多少份草？`,
                g,
                " 份",
                `(${total1} − ${total2}) ÷ (${d1} − ${d2}) = ${g} 份/天！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `每天新长草 = 多出的草量 ÷ 多出的天数`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: c3,
                  cowsForGrowth: g,
                  days: days3,
                  phase: "growth",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "再求老草",
              title: `每天新长 ${g} 份草，牧场原来有多少份老草？`,
              narration: `${c1} 头牛 ${d1} 天一共吃了 ${total1} 份草，其中 ${d1} 天新长出来的草占了 ${d1} × ${g} = ${d1 * g} 份。扣掉新草，原来牧场里有多少份老草？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每天新长", value: `${g} 份/天`, tone: "teal" },
                { label: `${d1}天新草`, value: `${d1 * g} 份` },
                { label: "原有老草", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `牧场里原来的老草一共有多少份？`,
                oldGrass,
                " 份",
                `${total1} − ${d1 * g} = ${oldGrass} 份（用第 2 组验算：${total2} − ${d2 * g} = ${oldGrass} 份 ✓）！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `原有老草 = 总草量 − 新长草量`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: c3,
                  cowsForGrowth: g,
                  days: days3,
                  phase: "growth",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "牛群分两队",
              title: `派 ${g} 头牛专吃新草，剩下 ${c3 - g} 头牛吃 ${oldGrass} 份老草要几天？`,
              narration: `绝招来了！把 ${c3} 头牛分成两队：派 ${g} 头牛专门每天吃光新长的 ${g} 份草（新草清零！），剩下 ${c3} − ${g} = ${c3 - g} 头牛专心吃 ${oldGrass} 份老草！几天能吃完？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "吃新草小队", value: `${g} 头`, tone: "teal" },
                { label: "吃老草小队", value: `${c3 - g} 头`, tone: "coral" },
                { label: "原有老草", value: `${oldGrass} 份` },
                { label: "吃完天数", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${c3 - g} 头牛吃掉 ${oldGrass} 份老草需要几天？`,
                days3,
                " 天",
                `${oldGrass} ÷ ${c3 - g} = ${days3} 天！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `${c3} 头牛拆成：${g} 头吃新草 + ${c3 - g} 头吃老草！`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: c3,
                  cowsForGrowth: g,
                  days: days3,
                  phase: "split",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "验证与口诀",
              title: `答案揭晓：${c3} 头牛 ${days3} 天吃完！`,
              narration: `验算一下：${days3} 天内牧场总草量 = 老草 ${oldGrass} + 新草 ${days3}×${g} = ${oldGrass + days3 * g} 份；${c3} 头牛 ${days3} 天正好也吃 ${c3}×${days3} = ${c3 * days3} 份，严丝合缝！`,
              tipTitle: "牛吃草四步神口诀",
              tipBody: "一设每牛每日 1，二求草速三老草；派队吃光每日新，剩牛去吃原有老！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "草速", value: `${g} 份/天` },
                { label: "老草", value: `${oldGrass} 份` },
                { label: "最终天数", value: `${days3} 天`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `答案：${c3} 头牛 ${days3} 天把草全部吃完 ✓`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: c3,
                  cowsForGrowth: g,
                  days: days3,
                  phase: "solve",
                  hideAnswer: false,
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 规定天数求牛数",
      bookPart: "A版",
      tier: "standard",
      title: "想在 5 天内吃完，需要安排几头牛？",
      subtitle: "反向发问：别忘了除了吃老草的牛，还要加上吃新草的小队！",
      defaultParams: { dailyGrowth: 5, targetDays: 5 },
      paramDefs: [
        { key: "dailyGrowth", label: "每天新长草量", min: 3, max: 7, step: 1, unit: "份/天" },
        { key: "targetDays", label: "限定几天吃完", min: 3, max: 6, step: 1, unit: "天" },
      ],
      build: (params) => {
        const g = Math.max(3, params.dailyGrowth ?? 5);
        const targetDays = Math.min(6, Math.max(3, params.targetDays ?? 5));
        const oldGrass = 120;
        const c1 = g + 10; // 12 days
        const c2 = g + 20; // 6 days
        const cowsOld = oldGrass / targetDays;
        const totalCows = cowsOld + g;

        return {
          problemStatement: `一片匀速长草的牧场，${c1} 头牛 12 天吃完，${c2} 头牛 6 天吃完。如果想在 ${targetDays} 天内把草吃完，需要安排多少头牛？`,
          formulas: [
            {
              id: "cg-v1-1",
              latex: `(${c1} \\times 12 - ${c2} \\times 6) \\div (12 - 6) = ${g}\\text{ (份/天)}`,
              comment: "每天新长草量",
            },
            {
              id: "cg-v1-2",
              latex: `${c1 * 12} - 12 \\times ${g} = ${oldGrass}\\text{ (份)}`,
              comment: "牧场原有老草",
            },
            {
              id: "cg-v1-3",
              latex: `${oldGrass} \\div ${targetDays} = ${cowsOld}\\text{ (头)}`,
              comment: `${targetDays} 天吃完老草需要的牛数`,
            },
            {
              id: "cg-v1-4",
              latex: `${cowsOld} + ${g} = ${totalCows}\\text{ (头)}`,
              comment: "吃老草小队 + 吃新草小队 = 总牛数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题定位",
              title: `限定 ${targetDays} 天吃完，为什么不能只算「老草 ÷ ${targetDays}」？`,
              narration: `这回题目给了天数（${targetDays} 天），让我们反推需要几头牛！小心别漏掉这 ${targetDays} 天里还会源源不断新长出来的草！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "已知条件", value: `${c1}头12天 / ${c2}头6天` },
                { label: "目标天数", value: `${targetDays} 天`, tone: "coral" },
                { label: "需要牛数", value: "? 头" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `目标：${targetDays} 天吃完老草 + 每天新长草，共需几头牛？`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: totalCows,
                  cowsForGrowth: g,
                  days: targetDays,
                  phase: "observe",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "算草速老草",
              title: `每天新长 ${g} 份草，原有老草 ${oldGrass} 份，先算吃老草要几头牛？`,
              narration: `由前两组条件算出：草速 = (${c1 * 12} − ${c2 * 6}) ÷ 6 = ${g} 份/天，原有老草 = ${c1 * 12} − 12×${g} = ${oldGrass} 份。要在 ${targetDays} 天内把 ${oldGrass} 份老草吃完，需要几头牛？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "每天新草", value: `${g} 份/天`, tone: "teal" },
                { label: "原有老草", value: `${oldGrass} 份` },
                { label: "吃老草小队", value: "? 头", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${targetDays} 天吃完 ${oldGrass} 份老草，吃老草小队要几头牛？`,
                cowsOld,
                " 头",
                `${oldGrass} ÷ ${targetDays} = ${cowsOld} 头牛！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `先算吃老草小队：${oldGrass} ÷ ${targetDays} = ? 头`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: totalCows,
                  cowsForGrowth: g,
                  days: targetDays,
                  phase: "split",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "加上吃新草队",
              title: `吃老草需要 ${cowsOld} 头牛，还要派几头牛吃每天新长的草？`,
              narration: `每天都会新长 ${g} 份草，必须再多派 ${g} 头牛专门负责把新草吃光！两支小队合起来一共需要几头牛？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "吃老草小队", value: `${cowsOld} 头`, tone: "coral" },
                { label: "吃新草小队", value: `${g} 头`, tone: "teal" },
                { label: "总共需要", value: "? 头", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `两支小队合起来，一共需要安排几头牛？`,
                totalCows,
                " 头",
                `${cowsOld} + ${g} = ${totalCows} 头牛！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `总牛数 = 吃老草 ${cowsOld} 头 + 吃新草 ${g} 头`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: totalCows,
                  cowsForGrowth: g,
                  days: targetDays,
                  phase: "split",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "总草量验算",
              title: `验算：${targetDays} 天总草量刚好等于 ${totalCows} 头牛吃的量`,
              narration: `${targetDays} 天总草量 = 老草 ${oldGrass} + 新草 ${targetDays}×${g} = ${oldGrass + targetDays * g} 份；${totalCows} 头牛 ${targetDays} 天吃 ${totalCows * targetDays} 份，完全一致！`,
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: `${targetDays}天总草`, value: `${oldGrass + targetDays * g} 份` },
                { label: "安排牛数", value: `${totalCows} 头`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `验证成功：安排 ${totalCows} 头牛刚好 ${targetDays} 天吃完 ✓`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: totalCows,
                  cowsForGrowth: g,
                  days: targetDays,
                  phase: "solve",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: "正反通吃：牛数 = 老草 ÷ 天数 + 草速",
              narration: `无论求天数还是求牛数，只要记住「新草专人专吃、老草按天数平分」，题型再怎么变都能一招拿下！`,
              tipTitle: "反求牛数口诀",
              tipBody: "限定天数求牛数：先用老草除天数，别忘加上新草队！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "吃老草", value: `${cowsOld} 头` },
                { label: "吃新草", value: `${g} 头` },
                { label: "总牛数", value: `${totalCows} 头`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `答案：需要安排 ${totalCows} 头牛！`,
                pastureSpec: {
                  oldGrass,
                  dailyGrowth: g,
                  cowsTotal: totalCows,
                  cowsForGrowth: g,
                  days: targetDays,
                  phase: "solve",
                  hideAnswer: false,
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 抽水机抽漏水船",
      bookPart: "B版",
      tier: "challenge",
      title: "船舱一边漏水一边抽水，8 台抽水机几小时抽干？",
      subtitle: "经典模型迁移：抽水机 = 牛，已有积水 = 老草，每小时漏水 = 新草！",
      defaultParams: { inflow: 2, waterScale: 1 },
      paramDefs: [
        { key: "inflow", label: "每小时漏水量", min: 1, max: 3, step: 1, unit: "份/时" },
        { key: "waterScale", label: "积水规模", min: 1, max: 2, step: 1, unit: "倍" },
      ],
      build: (params) => {
        const inflow = Math.max(1, params.inflow ?? 2);
        const scale = Math.max(1, params.waterScale ?? 1);
        const oldWater = 24 * scale;
        const p1 = inflow + 2 * scale; // 12 hours
        const p2 = inflow + 4 * scale; // 6 hours
        const p3 = inflow + 6;
        const hours3 = oldWater / 6;

        return {
          problemStatement: `一艘船的船舱里已有积水，且底部正匀速漏水进来。如果用 ${p1} 台抽水机，12 小时抽干；用 ${p2} 台抽水机，6 小时抽干。现在改用 ${p3} 台抽水机，几小时可以抽干？`,
          formulas: [
            {
              id: "cg-v2-1",
              latex: `(${p1} \\times 12 - ${p2} \\times 6) \\div (12 - 6) = ${inflow}\\text{ (份/时)}`,
              comment: "每小时匀速漏进来的水量（相当于每日新草）",
            },
            {
              id: "cg-v2-2",
              latex: `${p1 * 12} - 12 \\times ${inflow} = ${oldWater}\\text{ (份)}`,
              comment: "船舱原本积水量（相当于原有老草）",
            },
            {
              id: "cg-v2-3",
              latex: `${oldWater} \\div (${p3} - ${inflow}) = ${hours3}\\text{ (小时)}`,
              comment: `派 ${inflow} 台抵消漏水，其余专抽原有积水`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "模型识别",
              title: "抽水机抽漏水船，和「牛吃草」哪里长得一模一样？",
              narration: `没有牛也没有草，但仔细一看：抽水机就像牛，原有积水就像老草，每小时不断漏进来的水就像新长的草！直接套用牛吃草模型就能解！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: `${p1}台抽12时`, value: `${p1 * 12} 份` },
                { label: `${p2}台抽6时`, value: `${p2 * 6} 份` },
                { label: "每时漏水", value: "? 份", tone: "teal" },
                { label: `${p3}台抽几时`, value: "? 时", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `模型迁移：抽水机 = 牛，原有积水 = 老草，漏水 = 新草`,
                pastureSpec: {
                  oldGrass: oldWater,
                  dailyGrowth: inflow,
                  cowsTotal: p3,
                  cowsForGrowth: inflow,
                  days: hours3,
                  phase: "observe",
                  hideAnswer: true,
                  actorLabel: "台抽水机",
                  resourceLabel: "份水",
                  timeUnit: "小时",
                },
              },
            },
            {
              tag: "求漏水速度",
              title: `多抽 6 小时多抽了 ${p1 * 12 - p2 * 6} 份水，每小时漏进几份水？`,
              narration: `把两次抽水总量相减，除以时间差 12 − 6 = 6 小时，就能算出每小时漏进多少份水！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "多抽水量", value: `${p1 * 12 - p2 * 6} 份` },
                { label: "多花时间", value: "6 小时" },
                { label: "每时漏水", value: "? 份", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `船舱每小时漏进多少份水？`,
                inflow,
                " 份",
                `(${p1 * 12} − ${p2 * 6}) ÷ 6 = ${inflow} 份/小时！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `每小时漏水 = 多抽的水量 ÷ 多抽的小时数`,
                pastureSpec: {
                  oldGrass: oldWater,
                  dailyGrowth: inflow,
                  cowsTotal: p3,
                  cowsForGrowth: inflow,
                  days: hours3,
                  phase: "growth",
                  hideAnswer: true,
                  actorLabel: "台抽水机",
                  resourceLabel: "份水",
                  timeUnit: "小时",
                },
              },
            },
            {
              tag: "求原有积水",
              title: `算出每小时漏水 ${inflow} 份，船舱原来有多少份积水？`,
              narration: `${p1} 台抽水机 12 小时抽了 ${p1 * 12} 份水，扣掉这 12 小时新漏进的 ${12 * inflow} 份水，剩下就是原有积水！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每时漏水", value: `${inflow} 份`, tone: "teal" },
                { label: "原有积水", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `船舱原本有多少份积水？`,
                oldWater,
                " 份",
                `${p1 * 12} − 12 × ${inflow} = ${oldWater} 份积水！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `原有积水 = ${p1 * 12} − 12 × ${inflow} = ? 份`,
                pastureSpec: {
                  oldGrass: oldWater,
                  dailyGrowth: inflow,
                  cowsTotal: p3,
                  cowsForGrowth: inflow,
                  days: hours3,
                  phase: "growth",
                  hideAnswer: true,
                  actorLabel: "台抽水机",
                  resourceLabel: "份水",
                  timeUnit: "小时",
                },
              },
            },
            {
              tag: "分组抽干",
              title: `派 ${inflow} 台抵消漏水，剩下 ${p3 - inflow} 台抽 ${oldWater} 份积水要几小时？`,
              narration: `把 ${p3} 台抽水机分成两队：${inflow} 台专门抽每小时新漏的水，剩下 ${p3 - inflow} 台专抽 ${oldWater} 份原有积水！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "抵消漏水", value: `${inflow} 台`, tone: "teal" },
                { label: "抽老积水", value: `${p3 - inflow} 台`, tone: "coral" },
                { label: "抽干时间", value: "? 小时", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${p3} 台抽水机几小时可以把船舱抽干？`,
                hours3,
                " 小时",
                `${oldWater} ÷ (${p3} − ${inflow}) = ${hours3} 小时！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `${p3} 台分工：${inflow} 台防新漏 + ${p3 - inflow} 台抽原有积水`,
                pastureSpec: {
                  oldGrass: oldWater,
                  dailyGrowth: inflow,
                  cowsTotal: p3,
                  cowsForGrowth: inflow,
                  days: hours3,
                  phase: "split",
                  hideAnswer: true,
                  actorLabel: "台抽水机",
                  resourceLabel: "份水",
                  timeUnit: "小时",
                },
              },
            },
            {
              tag: "模型总结",
              title: `答案揭晓：${hours3} 小时抽干！`,
              narration: `以后遇到「检票口一边排队一边进人」「水池一边放水一边注水」「电梯一边走一边动」，全都是牛吃草消长模型，一招通杀！`,
              tipTitle: "消长模型迁移口诀",
              tipBody: "只要一边长、一边消，全按牛吃草来套：先求增量与存量，再分两队把题秒！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "漏水速度", value: `${inflow} 份/时` },
                { label: "原有积水", value: `${oldWater} 份` },
                { label: "抽干用时", value: `${hours3} 小时`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cow-pasture",
                annotation: `答案：${p3} 台抽水机 ${hours3} 小时抽干船舱 ✓`,
                pastureSpec: {
                  oldGrass: oldWater,
                  dailyGrowth: inflow,
                  cowsTotal: p3,
                  cowsForGrowth: inflow,
                  days: hours3,
                  phase: "solve",
                  hideAnswer: false,
                  actorLabel: "台抽水机",
                  resourceLabel: "份水",
                  timeUnit: "小时",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "wither-grass-decrease",
      modeLabel: "经典变式 · 换问 · 草量均匀减少（枯萎型牛吃草）",
      bookPart: "A版",
      tier: "standard",
      title: "秋天牧草每天均匀枯萎：20 头牛吃 5 天、15 头吃 6 天，5 头吃几天？",
      subtitle: "天数多了、总吃草量反而变少！把“每天枯萎”看成帮着一起消耗老草的隐形牛！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "秋天草地上的草每天都在均匀枯萎减少。这片草可供 20 头牛吃 5 天，或供 15 头牛吃 6 天。照这样计算，如果放 5 头牛，可以吃多少天？",
        formulas: [
          { id: "f1", latex: "\\text{每日枯萎量} = (20 \\times 5 - 15 \\times 6) \\div (6 - 5) = (100 - 90) \\div 1 = 10\\text{（份/天）}", comment: "多吃 1 天反而少吃 10 份，说明每天自然枯萎 10 份" },
          { id: "f2", latex: "\\text{原有老草} = 20 \\times 5 + 5 \\times 10 = 150\\text{（份）}", comment: "老草 = 牛吃掉的 + 5 天自然枯萎掉的！" },
          { id: "f3", latex: "\\text{5 头牛可吃} = 150 \\div (5 + 10) = 10\\text{（天）}", comment: "牛吃 5 份 + 每天枯萎 10 份，每天共消耗 15 份" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题发现反常",
            title: "20 头吃 5 天共 100 份，15 头吃 6 天反而只有 90 份？草去哪了？",
            narration:
              "和前面“草每天新长”正相反！20 头牛 5 天吃了 100 份草，15 头牛 6 天反而只吃了 90 份草——多放了 1 天，牛吃到的草竟然少了 10 份！那不见的 10 份草去哪了？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "5 天 / 6 天吃草", value: "100 份 / 90 份" },
              { label: "5 头牛天数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "原始条件：秋天草每天匀速枯萎！5天吃100份、6天吃90份",
              pastureSpec: {
                oldGrass: 150,
                dailyGrowth: -10,
                cowsTotal: 5,
                days: 10,
                phase: "observe",
                hideAnswer: true,
              },
            },
          },
          {
            step: 2,
            tag: "算枯萎量与老草",
            title: "每天枯萎 10 份！那最初牧场上“原有老草”是 100 − 50 还是 100 + 50？",
            narration:
              "超级关键的一步！每天自然枯萎 10 份，所以 5 天里除了 20 头牛吃掉的 100 份，还有 5 × 10 = 50 份草自己枯萎不见了！两者合起来才是原来的老草。原有老草一共多少份？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "每日枯萎", value: "−10 份/天", tone: "coral" },
              { label: "原有老草", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "20 头牛 5 天吃掉 100 份，同时 5 天自然枯萎 50 份，原有老草是多少份？",
              options: ["50 份", "150 份", "160 份"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！100 + 50 = 150 份！用 6 天验算：90 + 6×10 = 150 份，分毫不差！",
              feedbackWrong: "牛吃掉的和枯萎掉的原本都是地上的老草，所以要把它们加起来：100 + 5×10！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "每天枯萎 10 份 → 原有老草 = 牛吃掉的(100) + 枯萎掉的(50) = ?",
              pastureSpec: {
                oldGrass: 150,
                dailyGrowth: -10,
                cowsTotal: 5,
                days: 10,
                phase: "growth",
                hideAnswer: true,
              },
            },
          },
          {
            step: 3,
            tag: "隐形牛合算",
            title: "原有 150 份老草！5 头牛吃的同时每天还枯萎 10 份，能吃几天？",
            narration:
              "把每天自然枯萎的 10 份草想象成“10 头隐形牛”帮着一起消灭老草！5 头真牛 + 10 头隐形牛，每天一共消耗 5 + 10 = 15 份老草。150 份老草能坚持几天？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "原有老草 / 每日共耗", value: "150 份 / 15 份", tone: "teal" },
              { label: "5 头牛天数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "150 份老草，5 头牛和每天枯萎 10 份一起消耗，可以吃多少天？",
              options: ["10 天", "15 天", "30 天"],
              correctIndex: 0,
              feedbackCorrect: "全对！150 ÷ (5 + 10) = 10 天！",
              feedbackWrong: "别忘了枯萎也在帮忙消耗老草：每天共少 5 + 10 = 15 份，150 ÷ 15 是几天？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "5 头牛 + 每天枯萎 10 份 = 每天共消耗 15 份 → 150 ÷ 15 = ?",
              pastureSpec: {
                oldGrass: 150,
                dailyGrowth: -10,
                cowsTotal: 5,
                days: 10,
                phase: "split",
                hideAnswer: true,
              },
            },
          },
          {
            step: 4,
            tag: "三组全验算",
            title: "三组数据全部对齐老草 150 份！",
            narration:
              "5 天：20×5 + 10×5 = 150 ✓；6 天：15×6 + 10×6 = 150 ✓；10 天：5×10 + 10×10 = 150 ✓！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "老草存量", value: "150 份", tone: "teal" },
              { label: "5 头牛可吃", value: "10 天 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "150 ÷ (5 + 10) = 10 天 ✓",
              pastureSpec: {
                oldGrass: 150,
                dailyGrowth: -10,
                cowsTotal: 5,
                days: 10,
                phase: "solve",
                hideAnswer: false,
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：5 头牛可以吃 10 天！",
            narration:
              "草长用减（抵消新草），草枯用加（帮着消耗老草），看清加减号就一通百通！",
            tipTitle: "枯萎型牛吃草口诀",
            tipBody: "草在长，老草 = 总吃 − 新长，分牛用减；草在枯，老草 = 总吃 + 枯萎，算天用加！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "每日枯萎", value: "−10 份/天", tone: "teal" },
              { label: "5 头牛可吃", value: "10 天", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "150 ÷ (5 + 10) = 10 天 ✓",
              pastureSpec: {
                oldGrass: 150,
                dailyGrowth: -10,
                cowsTotal: 5,
                days: 10,
                phase: "solve",
                hideAnswer: false,
              },
            },
          },
        ],
      }),
    },
    {
      id: "ticket-gate-queue",
      modeLabel: "拓展拔高 · 跨模型 · 检票口排队模型",
      bookPart: "B版",
      tier: "challenge",
      title: "火车站检票排队：4 口 30 分、5 口 20 分，12 分检完开几口？",
      subtitle: "换了新外壳，内核还是牛吃草！原排队人数 = 老草，每分新来人 = 新草，检票口 = 牛！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "火车站开始检票前已经排了不少乘客，检票开始后每分钟还有同样多的乘客新来排队。如果开 4 个检票口，30 分钟正好检完；如果开 5 个检票口，20 分钟正好检完。要想在 12 分钟内把队伍全部检完，至少要开几个检票口？",
        formulas: [
          { id: "f1", latex: "\\text{每分钟新来} = (4 \\times 30 - 5 \\times 20) \\div (30 - 20) = 20 \\div 10 = 2\\text{（份/分）}", comment: "把 1 个口 1 分钟检票量设为 1 份，算出每分钟新来 2 份" },
          { id: "f2", latex: "\\text{原有排队} = 4 \\times 30 - 30 \\times 2 = 60\\text{（份）}", comment: "总检票量减去 30 分钟内新来的人" },
          { id: "f3", latex: "\\text{12 分钟需开口数} = 60 \\div 12 + 2 = 5 + 2 = 7\\text{（个）}", comment: "2 个口专门接新来乘客，5 个口清空原有队伍" },
        ],
        steps: [
          {
            step: 1,
            tag: "模型翻译",
            title: "没牛也没草，为什么它是伪装起来的“牛吃草问题”？",
            narration:
              "快给故事角色贴标签：检票前已经排着的人 = 原有老草；每分钟新来排队的人 = 每天新长的草；每个检票口 = 吃草的牛！把 1 个检票口 1 分钟的检票量设为 1 份，4 口 30 分钟共检 120 份，5 口 20 分钟共检 100 份！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "4口30分 / 5口20分", value: "120 份 / 100 份" },
              { label: "12 分需开几口", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "角色翻译：原有队伍=老草，新来乘客=新草，检票口=牛！",
              pastureSpec: {
                oldGrass: 60,
                dailyGrowth: 2,
                cowsTotal: 7,
                cowsForGrowth: 2,
                days: 12,
                phase: "observe",
                hideAnswer: true,
                actorLabel: "个检票口",
                resourceLabel: "份人",
                timeUnit: "分",
              },
            },
          },
          {
            step: 2,
            tag: "求新来与原排",
            title: "多检 10 分钟多出 20 份乘客 → 每分新来 2 份！原有排队几份？",
            narration:
              "每分钟新来 (120 − 100) ÷ (30 − 20) = 2 份乘客！用“4 口 30 分钟共检 120 份”减去 30 分钟内新来的 30 × 2 = 60 份，检票前原来排了多少份乘客？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "每分新来", value: "+2 份/分", tone: "teal" },
              { label: "原有排队", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "检票前车站里原来已经排了多少份乘客？",
              options: ["40 份", "60 份", "80 份"],
              correctIndex: 1,
              feedbackCorrect: "太准了！120 − 30×2 = 60 份！（用 5 口 20 分验算：100 − 20×2 = 60 份！）",
              feedbackWrong: "30 分钟总共检了 120 份，其中 30 × 2 = 60 份是这 30 分钟里新来的，120 − 60 是多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "每分新来 2 份 → 原有排队 = 120 − 30×2 = ?",
              pastureSpec: {
                oldGrass: 60,
                dailyGrowth: 2,
                cowsTotal: 7,
                cowsForGrowth: 2,
                days: 12,
                phase: "growth",
                hideAnswer: true,
                actorLabel: "个检票口",
                resourceLabel: "份人",
                timeUnit: "分",
              },
            },
          },
          {
            step: 3,
            tag: "分工配检票口",
            title: "12 分钟清空 60 份原队要 5 个口，再加上接新乘客的 2 个口！",
            narration:
              "给检票口分两支小队：① 清空原有 60 份队伍需要在 12 分钟内搞定，要 60 ÷ 12 = 5 个口；② 专门接待每分钟新来的 2 份乘客，要 2 个口！合起来至少开几个检票口？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "清老队 / 接新客", value: "5 个 / 2 个", tone: "teal" },
              { label: "共需检票口", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "要想 12 分钟内把队伍全部检完，至少需要开几个检票口？",
              options: ["5 个", "6 个", "7 个"],
              correctIndex: 2,
              feedbackCorrect: "全对！5 + 2 = 7 个检票口！千万别忘加上接待新乘客的那 2 个口哦！",
              feedbackWrong: "5 个口只够清原有队伍，还要派 2 个口专门接待源源不断新来的乘客：5 + 2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "清老队(60÷12=5口) + 接新客(2口) = ?",
              pastureSpec: {
                oldGrass: 60,
                dailyGrowth: 2,
                cowsTotal: 7,
                cowsForGrowth: 2,
                days: 12,
                phase: "split",
                hideAnswer: true,
                actorLabel: "个检票口",
                resourceLabel: "份人",
                timeUnit: "分",
              },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：7 个口 12 分钟共检 84 份 = 原有 60 + 新来 24！",
            narration:
              "12 分钟内原有 60 份加上新来 12 × 2 = 24 份，一共 84 份乘客；开 7 个口 12 分钟正好检 7 × 12 = 84 份，一分不差全部放行！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "12 分总乘客", value: "60 + 24 = 84 份", tone: "teal" },
              { label: "需开检票口", value: "7 个 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "7 个口 × 12 分 = 84 份 = 原 60 + 新 24 ✓",
              pastureSpec: {
                oldGrass: 60,
                dailyGrowth: 2,
                cowsTotal: 7,
                cowsForGrowth: 2,
                days: 12,
                phase: "solve",
                hideAnswer: false,
                actorLabel: "个检票口",
                resourceLabel: "份人",
                timeUnit: "分",
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：至少需要开 7 个检票口！",
            narration:
              "记住：检票口排队、抽水机抽漏水船、进出水管、水库放水，只要是“原有存量 + 匀速变化”，全都是牛吃草的亲兄弟！",
            tipTitle: "泛牛吃草识别口诀",
            tipBody: "原有量 + 匀速增减 = 牛吃草！先求每单位变化量，再还原原有量，最后分组对应！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "分工配比", value: "2 口接新 + 5 口清旧", tone: "teal" },
              { label: "至少开口", value: "7 个", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cow-pasture",
              annotation: "60 ÷ 12 + 2 = 7 个检票口 ✓",
              pastureSpec: {
                oldGrass: 60,
                dailyGrowth: 2,
                cowsTotal: 7,
                cowsForGrowth: 2,
                days: 12,
                phase: "solve",
                hideAnswer: false,
                actorLabel: "个检票口",
                resourceLabel: "份人",
                timeUnit: "分",
              },
            },
          },
        ],
      }),
    },
  ],
};
