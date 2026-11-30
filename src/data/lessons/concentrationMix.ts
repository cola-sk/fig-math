import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const concentrationMixLesson: MathLesson = {
  id: "concentration-mix",
  chapterId: "13-concentration",
  chapterTitle: "比例与不变量思维 · 浓度问题",
  grade: 6,
  gradeLabel: "六年级",
  weekLabel: "思维第 3 讲",
  title: "浓度与配比问题（抓不变量法）",
  summary:
    "看清烧杯里的溶质与溶剂分层：加水稀释抓「盐不变」，加糖变浓抓「水不变」，两杯混合用「总溶质 ÷ 总溶液」。",
  engine: "combo-visual",
  keywords: ["浓度问题", "盐水", "糖水", "稀释", "抓不变量", "六年级", "百分数"],
  editionMappings: EDITION_MAPPINGS["concentration-mix"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 加水稀释（盐不变）",
      bookPart: "A版",
      tier: "base",
      title: "100 克 20% 盐水，加多少水变 10%？",
      subtitle: "加水不加盐 → 紧抓「盐的质量不变」这一不变量倒推总盐水！",
      defaultParams: { initTotal: 100, initPct: 20 },
      paramDefs: [
        { key: "initTotal", label: "原盐水质量", min: 100, max: 300, step: 100, unit: "克" },
        { key: "initPct", label: "原浓度", min: 20, max: 30, step: 10, unit: "%" },
      ],
      build: (params) => {
        const initTotal = Math.max(100, params.initTotal ?? 100);
        const initPct = Math.max(20, params.initPct ?? 20);
        const targetPct = 10;
        const salt = (initTotal * initPct) / 100;
        const newTotal = (salt * 100) / targetPct;
        const addWater = newTotal - initTotal;

        return {
          problemStatement: `实验室有 ${initTotal} 克浓度为 ${initPct}% 的盐水。如果要把它稀释成浓度为 ${targetPct}% 的盐水，需要加入多少克清水？`,
          formulas: [
            {
              id: "cm-1",
              latex: `${initTotal} \\times ${initPct}\\% = ${salt}\\text{ (克盐)}`,
              comment: "先求出原来的盐质量（加水前后盐质量不变！）",
            },
            {
              id: "cm-2",
              latex: `${salt} \\div ${targetPct}\\% = ${newTotal}\\text{ (克)}`,
              comment: "稀释后盐仍占新盐水的 10%，反推出新盐水总重",
            },
            {
              id: "cm-3",
              latex: `${newTotal} - ${initTotal} = ${addWater}\\text{ (克水)}`,
              comment: "新盐水总重 − 原盐水总重 = 加入的清水",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题找不变量",
              title: "往盐水里倒清水，盐、水、总盐水里哪一个一点都没变？",
              narration: `解决浓度问题最核心的眼光就是「抓不变量」！只加清水不加盐，烧杯里的水分变多了、总重量变重了、浓度变低了——但有一样东西的质量丝毫没变，是谁？点下方放大镜看一看！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原盐水", value: `${initTotal} 克 (${initPct}%)` },
                { label: "目标浓度", value: `${targetPct}%`, tone: "teal" },
                { label: "不变量", value: "盐的质量", tone: "coral" },
                { label: "需加水", value: "? 克" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `加水稀释：对比前后两个烧杯，谁的质量完全没变？`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: salt,
                  addedWater: addWater,
                  soluteName: "盐",
                  solventName: "水",
                  targetPercent: targetPct,
                  phase: "observe",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "算出不变的盐",
              title: `原来 ${initTotal} 克 ${initPct}% 的盐水里，藏着多少克盐？`,
              narration: `浓度 ${initPct}% 就是指盐占整杯盐水的 ${initPct}%。算一算这杯盐水里一共有多少克盐？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原盐水", value: `${initTotal} 克` },
                { label: "原浓度", value: `${initPct}%` },
                { label: "盐的质量", value: "? 克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `原来这杯盐水里含有多少克盐？`,
                salt,
                " 克",
                `${initTotal} × ${initPct}% = ${salt} 克盐，加水后还是这 ${salt} 克盐！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `先算不变量：盐 = ${initTotal} × ${initPct}%`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: salt,
                  addedWater: addWater,
                  soluteName: "盐",
                  solventName: "水",
                  targetPercent: targetPct,
                  phase: "invariant",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "反推新盐水",
              title: `${salt} 克盐现在只占新盐水的 ${targetPct}%，新盐水总共多重？`,
              narration: `稀释后盐还是 ${salt} 克，但它在新盐水里的占比变成了 ${targetPct}%（也就是十分之一）。已知部分求整体用除法，新盐水一共多少克？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "盐的质量（不变）", value: `${salt} 克`, tone: "coral" },
                { label: "新浓度", value: `${targetPct}%`, tone: "teal" },
                { label: "新盐水总重", value: "? 克", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `稀释成 ${targetPct}% 后，新盐水总质量是多少克？`,
                newTotal,
                " 克",
                `${salt} ÷ ${targetPct}% = ${newTotal} 克！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `盐 ${salt}g 占新盐水的 ${targetPct}% → 新盐水总重 = ?`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: salt,
                  addedWater: addWater,
                  soluteName: "盐",
                  solventName: "水",
                  targetPercent: targetPct,
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "求加水量",
              title: `原来 ${initTotal} 克，现在变成 ${newTotal} 克，多出来的全是什么？`,
              narration: `整杯盐水从 ${initTotal} 克涨到了 ${newTotal} 克，这多出来的重量全都是我们倒进去的清水！算一算加了多少克水？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "新盐水总重", value: `${newTotal} 克`, tone: "blue" },
                { label: "原盐水总重", value: `${initTotal} 克` },
                { label: "加入清水", value: "? 克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `需要加入多少克清水？`,
                addWater,
                " 克",
                `${newTotal} − ${initTotal} = ${addWater} 克清水！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `加水量 = 新盐水 ${newTotal}g − 原盐水 ${initTotal}g`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: salt,
                  addedWater: addWater,
                  soluteName: "盐",
                  solventName: "水",
                  targetPercent: targetPct,
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "验算与口诀",
              title: `答案揭晓：加入 ${addWater} 克水！`,
              narration: `验算一下：加 ${addWater} 克水后，总重 ${newTotal} 克，盐仍为 ${salt} 克，浓度 = ${salt} ÷ ${newTotal} = ${targetPct}%，分毫不差！`,
              tipTitle: "加水稀释口诀",
              tipBody: "加水稀释盐不变，先算原盐有多少；原盐除以新浓度，减去原重得加水！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "盐（不变）", value: `${salt} 克` },
                { label: "新总重", value: `${newTotal} 克` },
                { label: "加清水", value: `${addWater} 克`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `验算：${salt}g ÷ ${newTotal}g = ${targetPct}% ✓`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: salt,
                  addedWater: addWater,
                  soluteName: "盐",
                  solventName: "水",
                  targetPercent: targetPct,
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
      modeLabel: "经典变式 · 加糖变浓（水不变）",
      bookPart: "A版",
      tier: "standard",
      title: "80 克 10% 糖水，加多少克糖变成 20%？",
      subtitle: "加糖不加水 → 这次糖变了，必须反过来紧抓「水的质量不变」！",
      defaultParams: { initTotal: 80 },
      paramDefs: [
        { key: "initTotal", label: "原糖水质量", min: 80, max: 240, step: 80, unit: "克" },
      ],
      build: (params) => {
        const initTotal = Math.max(80, params.initTotal ?? 80);
        const initSugar = initTotal * 0.1;
        const water = initTotal - initSugar; // 90%
        const newTotal = water / 0.8; // new water pct = 80%
        const addSugar = newTotal - initTotal;

        return {
          problemStatement: `一杯 ${initTotal} 克浓度为 10% 的糖水，想要把它调浓成 20% 的糖水，需要往里面再加入多少克白糖？`,
          formulas: [
            {
              id: "cm-v1-1",
              latex: `${initTotal} \\times (1 - 10\\%) = ${water}\\text{ (克水)}`,
              comment: "加糖不加水 → 抓「水不变」，先求水的质量",
            },
            {
              id: "cm-v1-2",
              latex: `${water} \\div (1 - 20\\%) = ${newTotal}\\text{ (克)}`,
              comment: "新糖水含糖 20%，所以水占 80%，反推新糖水总重",
            },
            {
              id: "cm-v1-3",
              latex: `${newTotal} - ${initTotal} = ${addSugar}\\text{ (克糖)}`,
              comment: "新总重 − 原总重 = 加入的白糖质量",
            },
          ],
          steps: teachingSteps([
            {
              tag: "防坑找不变量",
              title: "这回往杯里加白糖，还能抓「糖不变」吗？",
              narration: `小心！往糖水里加白糖，糖变多了、总糖水也变重了，如果直接加 ${initTotal * 0.1} 克糖，总重量也在涨，浓度到不了 20%！想一想，这一次谁的质量完全没变？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原糖水", value: `${initTotal} 克 (10%)` },
                { label: "目标浓度", value: "20%", tone: "coral" },
                { label: "不变量", value: "? 质量", tone: "blue" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `加糖变浓：糖和总重都在变，谁的质量没变？`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: initSugar,
                  addedSolute: addSugar,
                  soluteName: "糖",
                  solventName: "水",
                  targetPercent: 20,
                  phase: "observe",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "先求不变的水",
              title: `原来 ${initTotal} 克 10% 糖水里，水占 90%，有多少克水？`,
              narration: `既然糖占 10%，那么水就占 1 − 10% = 90%。算一算烧杯里一直不变的清水是多少克？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原水占比", value: "90%", tone: "blue" },
                { label: "水的质量", value: "? 克", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `原来这杯糖水里有多少克水？`,
                water,
                " 克",
                `${initTotal} × 90% = ${water} 克水，加糖前后水都是 ${water} 克！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `抓不变量：水 = ${initTotal} × (1 − 10%) = ? 克`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: initSugar,
                  addedSolute: addSugar,
                  soluteName: "糖",
                  solventName: "水",
                  targetPercent: 20,
                  phase: "invariant",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "水占比反推",
              title: `变浓成 20% 后，水占 80%，新糖水总重多少克？`,
              narration: `新糖水浓度是 20%，意味着水占了 1 − 20% = 80%。那 ${water} 克水占整体的 80%，新糖水总共重多少克？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "水（不变）", value: `${water} 克`, tone: "blue" },
                { label: "新水占比", value: "80%" },
                { label: "新糖水总重", value: "? 克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${water} 克水占新糖水的 80%，新糖水一共多少克？`,
                newTotal,
                " 克",
                `${water} ÷ 80% = ${newTotal} 克！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `水 ${water}g ÷ 80% = 新糖水总重`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: initSugar,
                  addedSolute: addSugar,
                  soluteName: "糖",
                  solventName: "水",
                  targetPercent: 20,
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "求加糖量",
              title: `总重从 ${initTotal} 克涨到 ${newTotal} 克，需要加多少克糖？`,
              narration: `多出来的重量全都是加入的白糖！用新总重减去原总重算出加糖量。`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "新总重", value: `${newTotal} 克` },
                { label: "原总重", value: `${initTotal} 克` },
                { label: "加入白糖", value: "? 克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `需要再加入多少克白糖？`,
                addSugar,
                " 克",
                `${newTotal} − ${initTotal} = ${addSugar} 克糖（注意不是 ${initSugar} 克哦）！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `加糖量 = ${newTotal}g − ${initTotal}g = ? 克`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: initSugar,
                  addedSolute: addSugar,
                  soluteName: "糖",
                  solventName: "水",
                  targetPercent: 20,
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "验算与口诀",
              title: `答案揭晓：加入 ${addSugar} 克白糖！`,
              narration: `验算：原来有糖 ${initSugar} 克，加 ${addSugar} 克后共有糖 ${initSugar + addSugar} 克，总糖水 ${newTotal} 克，浓度 = ${initSugar + addSugar} ÷ ${newTotal} = 20% ✓！`,
              tipTitle: "加糖变浓口诀",
              tipBody: "加糖不加水，水是不变量；先求水多重，除以新水率！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "水（不变）", value: `${water} 克` },
                { label: "新糖水", value: `${newTotal} 克` },
                { label: "加白糖", value: `${addSugar} 克`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `验算：${initSugar + addSugar}g ÷ ${newTotal}g = 20% ✓`,
                beakerSpec: {
                  initialTotal: initTotal,
                  initialSolute: initSugar,
                  addedSolute: addSugar,
                  soluteName: "糖",
                  solventName: "水",
                  targetPercent: 20,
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
      modeLabel: "拓展拔高 · 两种浓度混合",
      bookPart: "B版",
      tier: "challenge",
      title: "100 克 10% 与 300 克 30% 混合，浓度是多少？",
      subtitle: "打破「(10%+30%)÷2 = 20%」错觉！分量不同，老老实实「总盐 ÷ 总盐水」",
      defaultParams: { pct2: 30 },
      paramDefs: [
        { key: "pct2", label: "第二杯浓度", min: 22, max: 34, step: 4, unit: "%" },
      ],
      build: (params) => {
        const m1 = 100;
        const pct1 = 10;
        const m2 = 300;
        const pct2 = Math.max(22, params.pct2 ?? 30);
        const s1 = (m1 * pct1) / 100;
        const s2 = (m2 * pct2) / 100;
        const totalM = m1 + m2;
        const totalS = s1 + s2;
        const mixedPct = (totalS / totalM) * 100;

        return {
          problemStatement: `把 ${m1} 克浓度为 ${pct1}% 的盐水和 ${m2} 克浓度为 ${pct2}% 的盐水全部倒进大烧杯混合，混合后的盐水浓度是多少？`,
          formulas: [
            {
              id: "cm-v2-1",
              latex: `${m1} \\times ${pct1}\\% = ${s1}\\text{ (克)}，${m2} \\times ${pct2}\\% = ${s2}\\text{ (克)}`,
              comment: "分别求出两杯盐水里含多少克盐",
            },
            {
              id: "cm-v2-2",
              latex: `\\text{总盐} = ${s1} + ${s2} = ${totalS}\\text{ (克)}，\\text{总盐水} = ${m1} + ${m2} = ${totalM}\\text{ (克)}`,
              comment: "倒在一起：盐加盐，总重加总重",
            },
            {
              id: "cm-v2-3",
              latex: `${totalS} \\div ${totalM} \\times 100\\% = ${mixedPct}\\%`,
              comment: "混合浓度 = 总盐 ÷ 总盐水",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜倾向",
              title: `${m1} 克 ${pct1}% 和 ${m2} 克 ${pct2}% 混合，结果更靠近谁？`,
              narration: `第二杯盐水有 ${m2} 克，是第一杯（${m1} 克）的 3 倍重！倒在一起后，浓度肯定不会在正中间，而会偏向更重的那一杯。先算出两杯各自含多少克盐！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第一杯", value: `${m1}g (${pct1}%)` },
                { label: "第二杯", value: `${m2}g (${pct2}%)`, tone: "coral" },
                { label: "混合浓度", value: "?%", tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `两杯混合：分量不同，不能直接把两个百分数求平均！`,
                beakerSpec: {
                  initialTotal: m1,
                  initialSolute: s1,
                  secondTotal: m2,
                  secondSolute: s2,
                  soluteName: "盐",
                  solventName: "水",
                  phase: "observe",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "各算含盐量",
              title: `第一杯含盐 ${s1} 克，第二杯 ${m2} 克 ${pct2}% 含盐多少克？`,
              narration: `第一杯：${m1} × ${pct1}% = ${s1} 克盐。请你算一算第二杯 ${m2} 克 ${pct2}% 的盐水里有多少克盐？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第一杯盐", value: `${s1} 克` },
                { label: "第二杯盐", value: "? 克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第二杯 ${m2} 克 ${pct2}% 的盐水含盐多少克？`,
                s2,
                " 克",
                `${m2} × ${pct2}% = ${s2} 克盐！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `先算两杯各自含多少克盐`,
                beakerSpec: {
                  initialTotal: m1,
                  initialSolute: s1,
                  secondTotal: m2,
                  secondSolute: s2,
                  soluteName: "盐",
                  solventName: "水",
                  phase: "invariant",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "合算总盐总重",
              title: `倒在一起后，总盐是 ${totalS} 克，总盐水是多少克？`,
              narration: `总盐 = ${s1} + ${s2} = ${totalS} 克，总盐水 = ${m1} + ${m2} = ${totalM} 克！现在距离答案只差最后一步除法了。`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总盐质量", value: `${totalS} 克`, tone: "coral" },
                { label: "总盐水质量", value: `${totalM} 克`, tone: "blue" },
                { label: "混合浓度", value: "?%" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `混合大烧杯：总盐 ${totalS}g，总盐水 ${totalM}g`,
                beakerSpec: {
                  initialTotal: m1,
                  initialSolute: s1,
                  secondTotal: m2,
                  secondSolute: s2,
                  soluteName: "盐",
                  solventName: "水",
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "算出混合浓度",
              title: `${totalS} 克盐除以 ${totalM} 克总盐水，浓度是百分之几？`,
              narration: `计算 ${totalS} ÷ ${totalM}，化成百分数是多少？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总盐", value: `${totalS} 克` },
                { label: "总盐水", value: `${totalM} 克` },
                { label: "混合浓度", value: "?%", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `混合后的盐水浓度是百分之几？（填百分号前的数字）`,
                mixedPct,
                "%",
                `${totalS} ÷ ${totalM} = ${mixedPct}%！果然明显偏向分量重的第二杯！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `混合浓度 = ${totalS} ÷ ${totalM} × 100% = ?%`,
                beakerSpec: {
                  initialTotal: m1,
                  initialSolute: s1,
                  secondTotal: m2,
                  secondSolute: s2,
                  soluteName: "盐",
                  solventName: "水",
                  phase: "change",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "总结收官",
              title: `答案揭晓：混合浓度为 ${mixedPct}%！`,
              narration: `无论几杯溶液混合，永远牢记最扎实的方法：先算每杯溶质，再用「总溶质 ÷ 总溶液 × 100%」！`,
              tipTitle: "溶液混合口诀",
              tipBody: "多杯混合别平均，各算各盐再合拼；总盐除以总盐水，结果稳准不会偏！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "总盐", value: `${totalS} 克` },
                { label: "总盐水", value: `${totalM} 克` },
                { label: "混合浓度", value: `${mixedPct}%`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "beaker-mix",
                annotation: `答案：混合后浓度 = ${mixedPct}% ✓`,
                beakerSpec: {
                  initialTotal: m1,
                  initialSolute: s1,
                  secondTotal: m2,
                  secondSolute: s2,
                  soluteName: "盐",
                  solventName: "水",
                  phase: "solve",
                  hideAnswer: false,
                },
              },
            },
          ]),
        };
      },
    },
  ],
};
