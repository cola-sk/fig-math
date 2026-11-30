import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const restoreHalfLesson: MathLesson = {
  id: "restore-half",
  chapterId: "g2-reverse-thinking",
  chapterTitle: "逆向思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 8 讲",
  title: "还原问题（画图倒推与一半模型）",
  summary:
    "吃掉一半、用去一半还多几或少几，顺着想容易绕晕！从最后剩下的那一段出发，画线段图倒着推回去最清楚！",
  engine: "segment-bar",
  keywords: ["还原问题", "一半问题", "倒推法", "线段图", "逆向思维", "小猴吃桃", "油桶装油", "半桶油", "三人互给"],
  editionMappings: EDITION_MAPPINGS["restore-half"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 用去一半还多几",
      bookPart: "A版",
      tier: "base",
      title: "先用去一半，又用去 2 米，还剩 6 米",
      subtitle: "把多用掉的放回来，凑齐真正的一半再翻倍",
      defaultParams: { leftMeters: 6, extraUsed: 2 },
      paramDefs: [
        { key: "leftMeters", label: "最后还剩", min: 3, max: 15, step: 1, unit: "米" },
        { key: "extraUsed", label: "又多用去", min: 1, max: 8, step: 1, unit: "米" },
      ],
      build: (params) => {
        const left = params.leftMeters ?? 6;
        const extra = params.extraUsed ?? 2;
        const half = left + extra;
        const total = half * 2;

        return {
          problemStatement: `一捆电线，第一次用去全长的一半，第二次又用去 ${extra} 米，最后还剩 ${left} 米。这捆电线原来一共有多少米？`,
          formulas: [
            {
              id: "rh-1",
              latex: `${left} + ${extra} = ${half}\\text{ (米)}`,
              comment: "把后来多用掉的加回来，凑成完整一半",
            },
            {
              id: "rh-2",
              latex: `${half} \\times 2 = ${total}\\text{ (米)}`,
              comment: "两个一半合起来就是原来全长",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画图",
              title: "从最后剩下的出发，能直接乘 2 吗？",
              narration: `第一次用去全长的一半，第二次又多用了 ${extra} 米，最后剩 ${left} 米。想一想：剩下的 ${left} 米是全长的一半吗？还是比一半少了一截？`,
              tipTitle: "倒推原则",
              tipBody: "顺着被剪掉，倒着就要接回来！先找「完整一半」最关键。",
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后剩下", value: `${left} 米` },
                { label: "又多用去", value: `${extra} 米`, tone: "coral" },
                { label: "全长的一半", value: "? 米" },
                { label: "原来全长", value: "? 米" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `一捆电线：第一次用去一半，第二次又用去 ${extra} 米，最后还剩 ${left} 米`,
                rows: [
                  {
                    id: "wire",
                    label: "原来全长",
                    color: "teal",
                    parts: 1,
                    partLabel: `共 ? 米（用去一半，再用 ${extra} 米，剩 ${left} 米）`,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: "原来 ? 米", state: "normal" },
              },
            },
            {
              tag: "凑齐一半",
              title: `把第二次用掉的 ${extra} 米放回来，一半长多少米？`,
              narration: `如果我们把第二次用掉的 ${extra} 米接回剩下的 ${left} 米上，它们合起来就正好恢复成「全长的一半」！算一算，这完整的一半是多少米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后剩下", value: `${left} 米` },
                { label: "接回多用", value: `+${extra} 米` },
                { label: "完整的一半", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `剩下的 ${left} 米加上又用去的 ${extra} 米，电线的一半是多少米？`,
                half,
                " 米",
                `${left} + ${extra} = ${half} 米！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回 ${extra} 米 → 凑出完整的一半`,
                rows: [
                  {
                    id: "half",
                    label: "后半段(一半)",
                    color: "teal",
                    parts: 1,
                    partLabel: `${left}米`,
                    extraValue: extra,
                    extraLabel: `+${extra}米`,
                    extraState: "highlighted",
                    baseValue: left,
                    visualTotalRatio: 0.8,
                  },
                ],
                totalBrace: { label: "一半 = ? 米", state: "adjusted" },
              },
            },
            {
              tag: "两半一样长",
              title: `刚才算出电线的后半段是 ${half} 米，那用掉的前半段有多长？`,
              narration: `把一捆电线正正好对半剪开，后面的「另一半」是 ${half} 米。想一想，第一次用掉的「那一半」和剩下的这一半一样长吗？有多长？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "后半段（一半）", value: `${half} 米`, tone: "teal" },
                { label: "用掉的前半段", value: "? 米", tone: "coral" },
              ],
              checkpoint: {
                question: `后半段是 ${half} 米，那第一次用掉的前半段电线有多长？`,
                options: [
                  `也是 ${half} 米（对半分成一样长的两段）`,
                  `比 ${half} 米短`,
                  `没法知道`,
                ],
                correctIndex: 0,
                feedbackCorrect: `想对了！「一半」就是把东西平均分成一模一样长的两段，所以两段都是 ${half} 米！`,
                feedbackWrong: "“一半”就像把一根绳子对折剪开，左右两段是完全一样长的哦！",
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `对半分开：前半段和后半段一模一样长！`,
                rows: [
                  {
                    id: "first",
                    label: "前半段(用掉)",
                    color: "coral",
                    parts: 1,
                    partLabel: "? 米",
                    visualTotalRatio: 0.42,
                  },
                  {
                    id: "second",
                    label: "后半段(一半)",
                    color: "teal",
                    parts: 1,
                    partLabel: `${half} 米`,
                    visualTotalRatio: 0.42,
                  },
                ],
              },
            },
            {
              tag: "画出全长",
              title: `前半段 ${half} 米，后半段也是 ${half} 米，合起来全长多少米？`,
              narration: `看图：用去的那一半和剩下的这一半一样长，都是 ${half} 米！两段合起来（${half} + ${half}），这捆电线原来一共多少米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "全长的一半", value: `${half} 米`, tone: "teal" },
                { label: "原来全长", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `一半是 ${half} 米，${half} + ${half}（两半合起来）一共多少米？`,
                total,
                " 米",
                `${half} + ${half} = ${total} 米（也就是 ${half} × 2 = ${total} 米）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `两半同样长：${half} + ${half} = 全长`,
                rows: [
                  {
                    id: "full",
                    label: "电线全长",
                    color: "coral",
                    parts: 2,
                    partLabel: `${half}米`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: "全长 ? 米", state: "normal" },
              },
            },
            {
              tag: "顺向验算",
              title: `假设原来真有 ${total} 米，顺着题干检验一遍！`,
              narration: `我们来正着走一遍检验：${total} 米先用去一半（${half} 米），还剩 ${half} 米；接着再用去 ${extra} 米，${half} − ${extra} = ${left} 米，和题目说的一模一样！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "原来全长", value: `${total} 米`, tone: "coral" },
                { label: "用去一半剩", value: `${half} 米` },
                { label: `再用${extra}米剩`, value: `${left} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `顺向检验：${total} → 一半 ${half} → 减 ${extra} = ${left} 米`,
                rows: [
                  {
                    id: "first",
                    label: "第一半(用去)",
                    color: "blue",
                    parts: 1,
                    partLabel: `${half}米`,
                    visualTotalRatio: 0.45,
                  },
                  {
                    id: "second",
                    label: "第二半",
                    color: "teal",
                    parts: 1,
                    partLabel: `剩${left}米`,
                    extraValue: extra,
                    extraLabel: `用${extra}米`,
                    extraState: "highlighted",
                    baseValue: left,
                    visualTotalRatio: 0.45,
                  },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: "记住倒推口诀，一招破解「多几」陷阱！",
              narration: `答案是 ${total} 米！下次见到“用去一半又多用几”，先从最后剩下的出发，把多用的加回去凑齐一半，再乘 2 就是全长！`,
              tipTitle: "一半多几口诀",
              tipBody: "用去一半又多几，剩下的先「加回多」；凑成完整那一半，乘 2 立刻回老家！相关母题：和差问题（倒推与守恒）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "全长的一半", value: `${half} 米`, tone: "teal" },
                { label: "原来全长", value: `${total} 米`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案揭晓：电线原来全长 ${total} 米`,
                rows: [
                  {
                    id: "full",
                    label: "电线全长",
                    color: "teal",
                    parts: 2,
                    partLabel: `${half}米`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `全长 ${total} 米`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换方向 · 一半少几",
      bookPart: "A版",
      tier: "standard",
      title: "吃掉一半少 3 颗，还剩 11 颗",
      subtitle: "换方向对比：和母题「多用几」相反，少吃了几颗，剩下的反而比一半「多出来」！",
      defaultParams: { half: 8, saved: 3 },
      paramDefs: [
        { key: "half", label: "糖果总数的一半", min: 6, max: 16, step: 1, unit: "颗" },
        { key: "saved", label: "比一半少吃几颗", min: 2, max: 5, step: 1, unit: "颗" },
      ],
      build: (params) => {
        const half = params.half ?? 8;
        const saved = Math.min(half - 2, params.saved ?? 3);
        const total = half * 2;
        const left = half + saved;

        return {
          problemStatement: `盒子里有一些糖果，小明吃掉了总数的一半少 ${saved} 颗，盒子里还剩 ${left} 颗。请问盒子里原来有多少颗糖果？`,
          formulas: [
            {
              id: "rhv1-1",
              latex: `${left} - ${saved} = ${half}\\text{ (颗)}`,
              comment: "剩下的里面多留了没吃的几颗，减掉它才是真正的一半",
            },
            {
              id: "rhv1-2",
              latex: `${half} \\times 2 = ${total}\\text{ (颗)}`,
              comment: "一半乘 2 得到原来总数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "辨析方向",
              title: `吃掉一半「少 ${saved} 颗」，那剩下的 ${left} 颗比一半多还是少？`,
              narration: `母题是「用去一半又多用」，这一题反过来变成「吃掉一半少 ${saved} 颗」！小明本来想吃掉一半，但手下留情少吃了 ${saved} 颗，这 ${saved} 颗还留在盒子里！想一想，剩下的 ${left} 颗里多包进了几颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后还剩", value: `${left} 颗` },
                { label: "少吃没动的", value: `${saved} 颗`, tone: "coral" },
                { label: "真正的一半", value: "? 颗" },
              ],
              checkpoint: {
                question: `少吃了 ${saved} 颗没动，剩下的 ${left} 颗和真正的一半比怎么样？`,
                options: [
                  `比真正的一半多出 ${saved} 颗`,
                  `比真正的一半少了 ${saved} 颗`,
                  `正好等于真正的一半`,
                ],
                correctIndex: 0,
                feedbackCorrect: `理解太透彻了！少吃 ${saved} 颗，就多留下来了 ${saved} 颗！`,
                feedbackWrong: `把「少吃」想象成本来该拿走 ${saved} 颗结果留在了盘子里，所以盘子里的比一半多了 ${saved} 颗！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `一盒糖果：吃掉总数的一半少 ${saved} 颗，盒子里还剩 ${left} 颗`,
                rows: [
                  {
                    id: "box",
                    label: "原来糖果",
                    color: "teal",
                    parts: 1,
                    partLabel: `共 ? 颗（吃掉一半少 ${saved} 颗，剩 ${left} 颗）`,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: "原来 ? 颗", state: "normal" },
              },
            },
            {
              tag: "减掉多留",
              title: `把多留在盘子里的 ${saved} 颗拿走，真正的一半是几颗？`,
              narration: `既然剩下的 ${left} 颗里面包含了多留的 ${saved} 颗，只要减去这 ${saved} 颗，剩下的就正好是「总数的一半」！算一算一半是多少颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "剩下总糖数", value: `${left} 颗` },
                { label: "多留没吃的", value: `${saved} 颗`, tone: "coral" },
                { label: "真正的一半", value: "? 颗", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `从剩下的 ${left} 颗里去掉多留的 ${saved} 颗，总数的一半是几颗？`,
                half,
                " 颗",
                `${left} − ${saved} = ${half} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `拿掉多留的 ${saved} 颗 → 剩下真正的一半`,
                rows: [
                  {
                    id: "left",
                    label: "剩下的糖",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    extraValue: saved,
                    extraLabel: `−${saved}颗`,
                    extraState: "detached",
                    baseValue: half,
                    visualTotalRatio: 0.78,
                  },
                ],
                totalBrace: { label: `共 ${left} 颗`, state: "adjusted" },
              },
            },
            {
              tag: "翻倍求原",
              title: `盒子的一半是 ${half} 颗，那吃掉的那一半加剩下的一半一共几颗？`,
              narration: `我们已经知道「一半」是 ${half} 颗！对半分时，另外那一半也一模一样是 ${half} 颗。算一算，${half} + ${half} 盒子里原来共有几颗糖果？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "真正的一半", value: `${half} 颗`, tone: "teal" },
                { label: "原来总糖数", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `一半是 ${half} 颗，两半合起来（${half} + ${half}）共有几颗糖？`,
                total,
                " 颗",
                `${half} + ${half} = ${total} 颗（即 ${half} × 2 = ${total} 颗）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `两个一半合起来：${half} × 2`,
                rows: [
                  {
                    id: "total",
                    label: "原来总糖数",
                    color: "coral",
                    parts: 2,
                    partLabel: `${half}颗`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: "原来共 ? 颗", state: "normal" },
              },
            },
            {
              tag: "顺向检验",
              title: `原来 ${total} 颗糖，顺着题意验算一遍！`,
              narration: `原来有 ${total} 颗，它的一半是 ${half} 颗；吃掉一半少 ${saved} 颗，也就是只吃了 ${half} − ${saved} = ${half - saved} 颗，还剩 ${total} − ${half - saved} = ${left} 颗，完全一致！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "原来总数", value: `${total} 颗`, tone: "coral" },
                { label: "实际吃掉", value: `${half - saved} 颗` },
                { label: "盒里还剩", value: `${left} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `顺推验算：${total} − (${half}−${saved}) = ${left} 颗`,
                rows: [
                  {
                    id: "total",
                    label: "原来总糖数",
                    color: "teal",
                    parts: 2,
                    partLabel: `${half}颗`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `共 ${total} 颗`, state: "solved" },
              },
            },
            {
              tag: "验证与回顾",
              title: "一半多几 vs 一半少几，对比牢记！",
              narration: `吃掉一半「多几」，剩下的少，要「先加回」；吃掉一半「少几」，剩下的多，要「先减去」！`,
              tipTitle: "正反对比口诀",
              tipBody: "用去一半又多几，加回多再乘 2；用去一半还少几，减去多留再乘 2！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "真正一半", value: `${half} 颗`, tone: "teal" },
                { label: "原来总数", value: `${total} 颗`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案揭晓：盒子里原有 ${total} 颗糖果`,
                rows: [
                  {
                    id: "total",
                    label: "原来总糖数",
                    color: "teal",
                    parts: 2,
                    partLabel: `${half}颗`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `${total} 颗糖`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 多过程 · 两次还原",
      bookPart: "B版",
      tier: "challenge",
      title: "小猴吃桃（连续两天吃一半多 1 个）",
      subtitle: "多过程维度：连续两天吃两次！从第 2 天最后剩的一层层剥洋葱倒推回第 1 天",
      defaultParams: { finalLeft: 4, extraEachDay: 1 },
      paramDefs: [
        { key: "finalLeft", label: "最后还剩几个桃", min: 2, max: 8, step: 1, unit: "个" },
        { key: "extraEachDay", label: "每天多吃几个", min: 1, max: 3, step: 1, unit: "个" },
      ],
      build: (params) => {
        const finalLeft = params.finalLeft ?? 4;
        const extra = params.extraEachDay ?? 1;
        const day2Half = finalLeft + extra;
        const afterDay1 = day2Half * 2;
        const day1Half = afterDay1 + extra;
        const totalPeaches = day1Half * 2;

        return {
          problemStatement: `小猴子摘了一堆桃子。第一天吃掉总数的一半多 ${extra} 个；第二天吃掉剩下的一半多 ${extra} 个，最后还剩 ${finalLeft} 个桃子。原来共有多少个桃子？`,
          formulas: [
            {
              id: "rhv2-1",
              latex: `(${finalLeft} + ${extra}) \\times 2 = ${afterDay1}\\text{ (个)}`,
              comment: "倒推第二天：算出第一天吃完后剩下的桃子",
            },
            {
              id: "rhv2-2",
              latex: `(${afterDay1} + ${extra}) \\times 2 = ${totalPeaches}\\text{ (个)}`,
              comment: "倒推第一天：算出原来一共有多少个桃子",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清两层",
              title: "小猴吃了两次一半多几，要从哪一天开始倒推？",
              narration: `前面只变化 1 次，这回升级成连续 2 天都在变！只知道第 2 天最后剩 ${finalLeft} 个。还原问题的秘诀是「从后往前一层层剥洋葱」：先只看第二天，最后剩 ${finalLeft} 个之前，小猴刚吃掉多少？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后还剩", value: `${finalLeft} 个` },
                { label: "第1天吃完剩", value: "? 个", tone: "coral" },
                { label: "原来总桃数", value: "? 个" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `第 1 天吃一半多 ${extra} 个，第 2 天吃剩下一半多 ${extra} 个，最后剩 ${finalLeft} 个`,
                rows: [
                  {
                    id: "day1",
                    label: "原来桃子",
                    color: "coral",
                    parts: 1,
                    partLabel: `共 ? 个（连续两天吃一半多 ${extra} 个）`,
                    visualTotalRatio: 0.86,
                  },
                  {
                    id: "day2",
                    label: "最后剩下",
                    color: "teal",
                    parts: 1,
                    partLabel: `${finalLeft} 个`,
                    visualTotalRatio: 0.28,
                  },
                ],
              },
            },
            {
              tag: "还原第2天",
              title: `先看第 2 天：剩 ${finalLeft} 个且多吃了 ${extra} 个，第 1 天吃完还剩几个？`,
              narration: `把第 2 天多吃的 ${extra} 个放回 ${finalLeft} 个里，得到第 2 天前的一半是 ${finalLeft} + ${extra} = ${day2Half} 个！那第 2 天开始时（也就是第 1 天吃完后）一共有几个桃子？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第2天的一半", value: `${day2Half} 个` },
                { label: "第1天吃完剩", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第 2 天的一半是 ${day2Half} 个，第 1 天吃完后还剩几个桃子？`,
                afterDay1,
                " 个",
                `(${finalLeft} + ${extra}) × 2 = ${afterDay1} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `第 2 天倒推：(${finalLeft} + ${extra}) × 2 = ? 个`,
                rows: [
                  {
                    id: "day2",
                    label: "第1天吃完剩",
                    color: "teal",
                    parts: 2,
                    partLabel: `${day2Half}个`,
                    visualTotalRatio: 0.56,
                  },
                ],
                totalBrace: { label: "第1天剩 ? 个", state: "adjusted" },
              },
            },
            {
              tag: "还原第1天半",
              title: `第 1 天吃完剩 ${afterDay1} 个，第 1 天原来的一半有几个？`,
              narration: `第一层剥开啦！第 1 天吃完还剩 ${afterDay1} 个，而第 1 天也是吃了总数的一半「多 ${extra} 个」。先把第 1 天多吃的 ${extra} 个放回去，原来总数的一半是多少个？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "第1天吃完剩", value: `${afterDay1} 个`, tone: "teal" },
                { label: "放回第1天多吃", value: `+${extra} 个` },
                { label: "原来的一半", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${afterDay1} 个加上第 1 天多吃的 ${extra} 个，原来总数的一半有几个？`,
                day1Half,
                " 个",
                `${afterDay1} + ${extra} = ${day1Half} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `再剥第 1 层：把 ${afterDay1} 个接回第 1 天多吃的 ${extra} 个`,
                rows: [
                  {
                    id: "day1half",
                    label: "原来后半堆",
                    color: "coral",
                    parts: 1,
                    partLabel: `${afterDay1}个`,
                    extraValue: extra,
                    extraLabel: `+${extra}个`,
                    extraState: "highlighted",
                    baseValue: afterDay1,
                    visualTotalRatio: 0.78,
                  },
                ],
                totalBrace: { label: "原来一半 = ? 个", state: "adjusted" },
              },
            },
            {
              tag: "求原来总数",
              title: `原来总数的一半是 ${day1Half} 个，一共有多少个桃子？`,
              narration: `最后一步！已经算出原来总数的一半是 ${day1Half} 个，乘 2 就求出小猴子原来摘了多少个桃子啦！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "原来的一半", value: `${day1Half} 个`, tone: "teal" },
                { label: "原来总桃数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `原来总数的一半是 ${day1Half} 个，小猴一共摘了几个桃？`,
                totalPeaches,
                " 个",
                `${day1Half} × 2 = ${totalPeaches} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `两半合起来：${day1Half} × 2 = 原来总桃数`,
                rows: [
                  {
                    id: "all",
                    label: "原来总桃数",
                    color: "coral",
                    parts: 2,
                    partLabel: `${day1Half}个`,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: "原来 ? 个", state: "normal" },
              },
            },
            {
              tag: "逐天顺验",
              title: `从 ${totalPeaches} 个桃子顺推两天，看看最后剩几个！`,
              narration: `第 1 天：${totalPeaches} 的一半是 ${day1Half}，吃 ${day1Half} + ${extra} 个，剩 ${afterDay1} 个；第 2 天：${afterDay1} 的一半是 ${day2Half}，吃 ${day2Half} + ${extra} 个，正好剩 ${finalLeft} 个！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "原来总桃数", value: `${totalPeaches} 个`, tone: "coral" },
                { label: "第1天吃完剩", value: `${afterDay1} 个` },
                { label: "第2天吃完剩", value: `${finalLeft} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `逐天顺推验证：${totalPeaches} → ${afterDay1} → ${finalLeft} 个`,
                rows: [
                  {
                    id: "all",
                    label: "原来总桃数",
                    color: "teal",
                    parts: 2,
                    partLabel: `${day1Half}个`,
                    visualTotalRatio: 0.86,
                  },
                  {
                    id: "mid",
                    label: "第1天后剩",
                    color: "blue",
                    parts: 2,
                    partLabel: `${day2Half}个`,
                    visualTotalRatio: (0.86 * afterDay1) / totalPeaches,
                  },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: "多次还原完成，记住「火车倒车」法则！",
              narration: `多次还原就像火车倒着开：最后一步最先还原，每一次都是「加回多（或减多留）→ 乘 2」，一层层推回起点！`,
              tipTitle: "多次倒推口诀",
              tipBody: "两次还原别跳步，从后往前逐层推；先调尾巴再乘 2，顺着验算不会错！相关母题：和差问题（守恒与逆推）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "第1天吃完剩", value: `${afterDay1} 个`, tone: "teal" },
                { label: "原来总桃数", value: `${totalPeaches} 个`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案揭晓：小猴原来摘了 ${totalPeaches} 个桃子`,
                rows: [
                  {
                    id: "all",
                    label: "原来总桃数",
                    color: "teal",
                    parts: 2,
                    partLabel: `${day1Half}个`,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: `共 ${totalPeaches} 个`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 藏条件 · 油桶装油",
      bookPart: "A版",
      tier: "standard",
      title: "油桶装满油重 40 千克，半桶重 26 千克",
      subtitle: "藏条件维度：这次连桶一起称！先抵消空桶找出上半桶油，再感知两半一样重",
      defaultParams: { halfOil: 14, emptyBarrel: 12 },
      paramDefs: [
        { key: "halfOil", label: "半桶油重量", min: 10, max: 18, step: 2, unit: "千克" },
        { key: "emptyBarrel", label: "空油桶重量", min: 8, max: 16, step: 2, unit: "千克" },
      ],
      build: (params) => {
        const halfOil = params.halfOil ?? 14;
        const emptyBarrel = params.emptyBarrel ?? 12;
        const fullOil = halfOil * 2;
        const halfWeight = halfOil + emptyBarrel;
        const fullWeight = fullOil + emptyBarrel;

        const scene = (phase: number) => ({
          kind: "overlap-story" as const,
          visual: "barrels" as const,
          phase,
          barrelSpec: {
            fullWeight,
            halfWeight,
            unit: "千克",
          },
          labels: [
            "油桶装油的秘密（两只一模一样的桶）",
            `满桶重 ${fullWeight} 千克`,
            `半桶重 ${halfWeight} 千克`,
          ],
        });

        return {
          problemStatement: `有一个油桶，装满油时连桶一共重 ${fullWeight} 千克，装半桶油时连桶一共重 ${halfWeight} 千克。请问装满油时油重多少千克？空油桶重多少千克？`,
          formulas: [
            {
              id: "bar-1",
              latex: `${fullWeight} - ${halfWeight} = ${halfOil}\\text{ (千克)}`,
              comment: "两幅图抵消空桶和下半桶油，多出来的是上半桶油",
            },
            {
              id: "bar-2",
              latex: `${halfOil} + ${halfOil} = ${fullOil}\\text{ (千克)}`,
              comment: "上下两半桶油一样重，整桶油 = 半桶油 + 半桶油（即 × 2）",
            },
            {
              id: "bar-3",
              latex: `${halfWeight} - ${halfOil} = ${emptyBarrel}\\text{ (千克)}`,
              comment: "从半桶连桶重里倒掉半桶油，剩下的就是空油桶",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看图拆解",
              title: "左桶和右桶，哪一部分长得一模一样？",
              narration: `前两题是对半剪电线、吃糖果，这回油装在「油桶」里，称重时把空桶也一起称进去了！左边的桶装满油（共 ${fullWeight} 千克），里面有「空桶 + 下半桶油 + 上半桶油」；右边的桶只装到一半（共 ${halfWeight} 千克），里面有「空桶 + 下半桶油」。先找一找：两只桶里是不是都藏着同一个空油桶？`,
              tipTitle: "生活小观察",
              tipBody: "油桶上面和下面一样粗，装满油就是把桶刚好分成「上半桶 + 下半桶」！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "满桶连桶", value: `${fullWeight} 千克` },
                { label: "半桶连桶", value: `${halfWeight} 千克` },
                { label: "上半桶油", value: "? 千克", tone: "coral" },
                { label: "空油桶", value: "? 千克" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "抵消找上半桶",
              title: `相同部分抵消！左桶多出来的「上半桶油」重几千克？`,
              narration: `把左右两边一模一样的「空桶 + 下半桶油」盖住抵消掉，左边多出来的那一截，正好就是「上半桶油」！算一算这上半桶油重多少千克？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "满桶 − 半桶", value: `${fullWeight} − ${halfWeight}` },
                { label: "上半桶油", value: "? 千克", tone: "coral" },
                { label: "下半桶油", value: "? 千克" },
              ],
              checkpoint: numberCheckpoint(
                `用满桶 ${fullWeight} 千克减去半桶 ${halfWeight} 千克，多出的上半桶油重多少千克？`,
                halfOil,
                " 千克",
                `${fullWeight} − ${halfWeight} = ${halfOil} 千克！空油桶刚好在减法里抵消掉啦！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "感知两半相等",
              title: `上半桶油重 ${halfOil} 千克，那下面没倒掉的「下半桶油」重几千克？`,
              narration: `先点一点图上方的「👇 把上半桶油移下来比一比」按钮！你看，油桶上下一样粗，上下两半的高度又一模一样，所以装进同样大小的一半空间里的油，重量会怎样？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "上半桶油", value: `${halfOil} 千克`, tone: "teal" },
                { label: "下半桶油", value: "? 千克", tone: "coral" },
                { label: "空油桶", value: "? 千克" },
              ],
              checkpoint: {
                question: `刚才算出上半桶油重 ${halfOil} 千克，那桶里剩下的下半桶油有多重？`,
                options: [
                  `也是 ${halfOil} 千克（上下两半一样多）`,
                  `比 ${halfOil} 千克重`,
                  `没法知道`,
                ],
                correctIndex: 0,
                feedbackCorrect: `太棒了！油桶上下一样粗、高度又一样高，所以上半桶和下半桶一模一样重，都是 ${halfOil} 千克！`,
                feedbackWrong: "点击上方按钮把上半桶油移下来比比看：高度一样、粗细一样，两半油的重量是完全一样的哦！",
              },
              sceneState: scene(2),
            },
            {
              tag: "合体求满油",
              title: `上半桶 ${halfOil} 千克，下半桶也是 ${halfOil} 千克，整桶油重几千克？`,
              narration: `太清楚啦！把上半桶的 ${halfOil} 千克油和下半桶的 ${halfOil} 千克油倒在一起，装满一桶时，光算里面的油一共重多少千克？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "上半桶 / 下半桶", value: `${halfOil} / ${halfOil} 千克`, tone: "teal" },
                { label: "装满时油重", value: "? 千克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `上半桶 ${halfOil} 千克加上下半桶 ${halfOil} 千克，整桶油一共有多重？`,
                fullOil,
                " 千克",
                `${halfOil} + ${halfOil} = ${fullOil} 千克（也就是 ${halfOil} × 2 = ${fullOil} 千克）！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "倒油看空桶",
              title: `聚焦右边半桶：连桶重 ${halfWeight} 千克，倒出 ${halfOil} 千克油还剩几千克？`,
              narration: `先点一点「🫗 把下半桶油倒出来看空桶」！右桶里本来是「空油桶 + 下半桶油 = ${halfWeight} 千克」。既然下半桶油重 ${halfOil} 千克，把它倒出来之后，手里拎着的空油桶重几千克？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "半桶连桶重", value: `${halfWeight} 千克` },
                { label: "倒掉半桶油", value: `−${halfOil} 千克`, tone: "teal" },
                { label: "空油桶重量", value: "? 千克", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `半桶连桶重 ${halfWeight} 千克，倒掉 ${halfOil} 千克的半桶油，空油桶重几千克？`,
                emptyBarrel,
                " 千克",
                `${halfWeight} − ${halfOil} = ${emptyBarrel} 千克！（也可以用满桶 ${fullWeight} − ${fullOil} = ${emptyBarrel} 千克哦！）`,
              ),
              sceneState: scene(4),
            },
            {
              tag: "验证与回顾",
              title: "半桶、满桶双重验算，口诀记牢！",
              narration: `答案是：装满油时油重 ${fullOil} 千克，空油桶重 ${emptyBarrel} 千克！验算一下：半桶 ${emptyBarrel} + ${halfOil} = ${halfWeight} 千克，满桶 ${emptyBarrel} + ${fullOil} = ${fullWeight} 千克，完全正确！`,
              tipTitle: "油桶装油口诀",
              tipBody: "先减找出一半油，上下两半一样重；两半相加得满油，半桶减油剩空桶！相关母题：等量代换（消去相同项）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "半桶油", value: `${halfOil} 千克` },
                { label: "装满油重", value: `${fullOil} 千克`, tone: "teal" },
                { label: "空油桶重", value: `${emptyBarrel} 千克`, tone: "coral" },
              ],
              sceneState: scene(5),
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 加对象 · 三人互相给倒推",
      bookPart: "B版",
      tier: "challenge",
      title: "甲给乙 4 张、乙给丙 3 张后三人都是 12 张，原来各有几张？",
      subtitle: "加对象 + 多过程：不只有 1 个人！从最后一步开始「一张张还回去」倒推！",
      defaultParams: { finalEach: 12, g1: 4, g2: 3 },
      paramDefs: [
        { key: "finalEach", label: "最后每人张数", min: 10, max: 16, step: 2, unit: "张" },
        { key: "g1", label: "甲先给乙几张", min: 2, max: 5, step: 1, unit: "张" },
        { key: "g2", label: "乙再给丙几张", min: 2, max: 5, step: 1, unit: "张" },
      ],
      build: (params) => {
        const finalEach = params.finalEach ?? 12;
        const g1 = params.g1 ?? 4;
        const g2 = params.g2 ?? 3;

        // Reverse step 1 (undo "乙给丙 g2"):
        const propOrig = finalEach - g2;
        const bMid = finalEach + g2;
        // Reverse step 2 (undo "甲给乙 g1"):
        const aOrig = finalEach + g1;
        const bOrig = bMid - g1;
        const maxVal = Math.max(aOrig, bMid, finalEach);
        const total = finalEach * 3;

        const r = (v: number) => Math.max(0.24, (0.82 * v) / maxVal);

        return {
          problemStatement: `甲、乙、丙三个小朋友各有几张卡片。先是甲给了乙 ${g1} 张，接着乙又给了丙 ${g2} 张，最后三个人手里刚好都有 ${finalEach} 张卡片。请问原来甲、乙、丙三人各有多少张卡片？`,
          formulas: [
            {
              id: "rhv4-1",
              latex: `\\text{倒推第 2 次（丙还给乙 }${g2}\\text{ 张）：丙} = ${finalEach} - ${g2} = ${propOrig}，\\text{乙} = ${finalEach} + ${g2} = ${bMid}`,
              comment: "从最后一次交换倒着还回去，甲没参与这一步所以不变",
            },
            {
              id: "rhv4-2",
              latex: `\\text{倒推第 1 次（乙还给甲 }${g1}\\text{ 张）：甲} = ${finalEach} + ${g1} = ${aOrig}，\\text{乙} = ${bMid} - ${g1} = ${bOrig}`,
              comment: "再让乙还给甲，还原出三人最初的卡片数",
            },
            {
              id: "rhv4-3",
              latex: `${aOrig} + ${bOrig} + ${propOrig} = ${total} = ${finalEach} \\times 3\\text{ (张)}`,
              comment: "内部互相给，三人的总卡片数始终不变！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清顺序",
              title: "发生了两次「给卡片」，倒推还原时应该先撤销哪一次？",
              narration: `前面只有 1 个人吃桃或剪绳子，这回升级成「甲、乙、丙 3 个人互相给」！记住「倒放电影」的规矩：最后发生的是「乙给了丙 ${g2} 张」，所以我们倒放电影第 1 步，要让谁把几张卡片还给谁？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后每人都有", value: `${finalEach} 张` },
                { label: "第 1 步倒放", value: "先撤销谁？", tone: "coral" },
                { label: "三人总张数", value: `${total} 张（不变）` },
              ],
              checkpoint: {
                question: `先「甲给乙 ${g1} 张」，再「乙给丙 ${g2} 张」。倒放还原时，第一步应该怎么做？`,
                options: [
                  `先让丙把 ${g2} 张还给乙`,
                  `先让乙把 ${g1} 张还给甲`,
                  `三个人同时减 ${g1}`,
                ],
                correctIndex: 0,
                feedbackCorrect: `太棒了！像脱外套一样，最后穿上的最先脱掉——最后是乙给丙 ${g2} 张，所以最先让丙还给乙 ${g2} 张！`,
                feedbackWrong: "想想倒放电影：最后发生的动作会最先倒回去哦！最后一步是「乙给丙」，所以先让丙还给乙！",
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `最后三人都变成 ${finalEach} 张！准备倒放电影一张张还回去`,
                rows: [
                  { id: "a", label: "甲(最后)", color: "coral", parts: 1, partLabel: `${finalEach}张`, visualTotalRatio: r(finalEach) },
                  { id: "b", label: "乙(最后)", color: "blue", parts: 1, partLabel: `${finalEach}张`, visualTotalRatio: r(finalEach) },
                  { id: "c", label: "丙(最后)", color: "teal", parts: 1, partLabel: `${finalEach}张`, visualTotalRatio: r(finalEach) },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "normal" },
              },
            },
            {
              tag: "丙还给乙",
              title: `丙把 ${g2} 张还给乙后，丙原来有几张？乙变成几张？`,
              narration: `倒放第 1 步：丙手里有 ${finalEach} 张，还给乙 ${g2} 张后，丙从此不再变化，这就是丙原来的卡片数！同时乙收回了 ${g2} 张变成 ${finalEach} + ${g2} = ${bMid} 张。算一算丙原来有几张？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "丙还出", value: `−${g2} 张` },
                { label: "丙原来有", value: "? 张", tone: "coral" },
                { label: "乙收回后", value: `${bMid} 张`, tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `丙从 ${finalEach} 张里还给乙 ${g2} 张，丙原来有多少张卡片？`,
                propOrig,
                " 张",
                `${finalEach} − ${g2} = ${propOrig} 张！丙的原始张数求出来啦！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `倒放第 1 步：丙还给乙 ${g2} 张（甲没参与，保持 ${finalEach} 张）`,
                rows: [
                  { id: "a", label: "甲(不变)", color: "coral", parts: 1, partLabel: `${finalEach}张`, visualTotalRatio: r(finalEach) },
                  { id: "b", label: "乙(收回)", color: "blue", parts: 1, partLabel: `${finalEach}`, extraValue: g2, extraLabel: `+${g2}`, extraState: "highlighted", baseValue: finalEach, visualTotalRatio: r(bMid) },
                  { id: "c", label: "丙(原来)", color: "teal", parts: 1, partLabel: "?", visualTotalRatio: r(propOrig), transferNote: `还乙 ${g2} 张` },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "adjusted" },
              },
            },
            {
              tag: "乙还给甲",
              title: `现在乙有 ${bMid} 张，再把 ${g1} 张还给甲，甲原来有几张？`,
              narration: `倒放第 2 步：撤销最开始的「甲给乙 ${g1} 张」，让乙把 ${g1} 张还给甲！甲原本站在 ${finalEach} 张，收回 ${g1} 张后，甲原来有多少张？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "丙原来", value: `${propOrig} 张`, tone: "teal" },
                { label: "甲收回前", value: `${finalEach} 张` },
                { label: "甲原来有", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `甲从 ${finalEach} 张收回乙还来的 ${g1} 张，甲原来有多少张？`,
                aOrig,
                " 张",
                `${finalEach} + ${g1} = ${aOrig} 张！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `倒放第 2 步：乙把 ${g1} 张还给甲！`,
                rows: [
                  { id: "a", label: "甲(原来)", color: "coral", parts: 1, partLabel: `${finalEach}`, extraValue: g1, extraLabel: `+${g1}`, extraState: "highlighted", baseValue: finalEach, visualTotalRatio: r(aOrig) },
                  { id: "b", label: "乙(还出前)", color: "blue", parts: 1, partLabel: `${bMid}张`, visualTotalRatio: r(bMid), transferNote: `还甲 ${g1} 张` },
                  { id: "c", label: "丙(原来)", color: "teal", parts: 1, partLabel: `${propOrig}张`, visualTotalRatio: r(propOrig) },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "adjusted" },
              },
            },
            {
              tag: "求乙原有",
              title: `乙刚才有 ${bMid} 张，还给甲 ${g1} 张后，乙原来有多少张？`,
              narration: `别漏掉中间的乙！乙先收回了丙还的 ${g2} 张变成 ${bMid} 张，现在又还给甲 ${g1} 张。算一算，乙最初手里有多少张卡片？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "甲原来", value: `${aOrig} 张`, tone: "teal" },
                { label: "丙原来", value: `${propOrig} 张`, tone: "teal" },
                { label: "乙原来有", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `乙从 ${bMid} 张里还给甲 ${g1} 张，乙原来有多少张卡片？`,
                bOrig,
                " 张",
                `${bMid} − ${g1} = ${bOrig} 张！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `算清乙原来有 ${bMid} − ${g1} = ? 张`,
                rows: [
                  { id: "a", label: "甲(原来)", color: "coral", parts: 1, partLabel: `${aOrig}张`, visualTotalRatio: r(aOrig) },
                  { id: "b", label: "乙(原来)", color: "blue", parts: 1, partLabel: "?", visualTotalRatio: r(bOrig) },
                  { id: "c", label: "丙(原来)", color: "teal", parts: 1, partLabel: `${propOrig}张`, visualTotalRatio: r(propOrig) },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "adjusted" },
              },
            },
            {
              tag: "总数守恒验算",
              title: `验算不变量：三人原来加起来也是 ${total} 张吗？`,
              narration: `甲 ${aOrig} 张、乙 ${bOrig} 张、丙 ${propOrig} 张！顺着走一遍：甲给乙 ${g1} 张 → (${finalEach}, ${bMid}, ${propOrig})；乙再给丙 ${g2} 张 → (${finalEach}, ${finalEach}, ${finalEach})！而且总张数 ${aOrig} + ${bOrig} + ${propOrig} = ${total} 张，卡片只在三人手里转圈，总数永远守恒！`,
              tipTitle: "多人互给倒推口诀",
              tipBody: "互相给来又给去，三人总数永不变；倒放电影逐笔还，谁拿还谁最清晰！相关母题：移多补少（总数守恒不变量）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "甲 / 乙 / 丙原有", value: `${aOrig} / ${bOrig} / ${propOrig}`, tone: "coral" },
                { label: "总数守恒验算", value: `${total} 张 ✓`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：原来甲 ${aOrig} 张、乙 ${bOrig} 张、丙 ${propOrig} 张`,
                rows: [
                  { id: "a", label: "甲(原来)", color: "coral", parts: 1, partLabel: `${aOrig}张`, visualTotalRatio: r(aOrig) },
                  { id: "b", label: "乙(原来)", color: "blue", parts: 1, partLabel: `${bOrig}张`, visualTotalRatio: r(bOrig) },
                  { id: "c", label: "丙(原来)", color: "teal", parts: 1, partLabel: `${propOrig}张`, visualTotalRatio: r(propOrig) },
                ],
                totalBrace: { label: `守恒 ${total} 张`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
  ],
};
