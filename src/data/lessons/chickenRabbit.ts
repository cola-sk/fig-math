import type { ArraySwapUnit, MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

function makeUnits(
  total: number,
  convertedCount: number,
  baseType: ArraySwapUnit["baseType"],
  baseLegs: number,
  targetLegs: number,
  baseName: string,
  targetName: string,
  stateMode: "initial" | "assumed" | "replacing" | "done",
): ArraySwapUnit[] {
  return Array.from({ length: total }).map((_, idx) => {
    const isConverted = idx < convertedCount;
    const isNextTarget = stateMode === "replacing" && idx === convertedCount;

    return {
      id: `unit-${idx}`,
      baseType,
      label: isConverted ? targetName : baseName,
      baseLegs,
      currentLegs: isConverted ? targetLegs : baseLegs,
      liftedLegs: stateMode === "assumed" ? targetLegs - baseLegs : 0,
      addedLegs: isConverted ? targetLegs - baseLegs : 0,
      state: isConverted
        ? "converted"
        : isNextTarget
          ? "highlighted"
          : stateMode === "assumed"
            ? "lifted"
            : "normal",
    };
  });
}

function thinkingCheckpoint(question: string, answer: number, unit: string, explanation: string) {
  return {
    ...numberCheckpoint(question, answer, unit, explanation),
    feedbackWrong: "再看一看题目和图中的数量，想好后再试一次。",
  };
}

export const chickenRabbitLesson: MathLesson = {
  id: "chicken-rabbit",
  chapterId: "01-reasoning",
  chapterTitle: "代换与假设思维",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 10 讲",
  title: "鸡兔同笼（假设替换法）",
  summary:
    "把两种动物都假设成同一种，通过多出或缺少的腿数，一步步把另一类换回来。",
  engine: "array-swap",
  keywords: ["鸡兔同笼", "假设法", "自行车", "三轮车", "租船", "替换"],
  editionMappings: EDITION_MAPPINGS["chicken-rabbit"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 鸡兔同笼",
      bookPart: "A版",
      tier: "base",
      title: "鸡兔同笼标准题",
      subtitle: "先看题目，再一步步假设、比较和验证",
      defaultParams: { total: 8, rabbits: 3 },
      paramDefs: [
        { key: "total", label: "总头数", min: 4, max: 10, step: 1, unit: "只" },
        { key: "rabbits", label: "兔子只数", min: 1, max: 3, step: 1, unit: "只" },
      ],
      build: (params) => {
        const total = Math.max(4, params.total ?? 8);
        const rabbits = Math.min(total - 1, Math.max(1, params.rabbits ?? 3));
        const chickens = total - rabbits;
        const totalLegs = chickens * 2 + rabbits * 4;
        const assumedLegs = total * 2;
        const diffLegs = totalLegs - assumedLegs;

        return {
          problemStatement: `笼子里有鸡和兔共 ${total} 只，数一数一共有 ${totalLegs} 只脚。问：鸡和兔各有多少只？`,
          formulas: [
            {
              id: "cr-1",
              latex: `${total} \\times 2 = ${assumedLegs}\\text{ (只)}`,
              comment: "假设全是鸡的总脚数",
            },
            {
              id: "cr-2",
              latex: `${totalLegs} - ${assumedLegs} = ${diffLegs}\\text{ (只)}`,
              comment: "实际比假设多出的脚（被兔子抬起的脚）",
            },
            {
              id: "cr-3",
              latex: `4 - 2 = 2\\text{ (只)}`,
              comment: "把 1 只鸡换成 1 只兔，地上多 2 只脚",
            },
            {
              id: "cr-4",
              latex: `${diffLegs} \\div 2 = ${rabbits}\\text{ (只兔)}`,
              comment: "补回脚数求出兔子只数",
            },
            {
              id: "cr-5",
              latex: `${total} - ${rabbits} = ${chickens}\\text{ (只鸡)}`,
              comment: "总数减去兔子就是鸡",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: `上面 ${total} 个「?」头、下面露出 ${totalLegs} 只脚，怎么分清鸡和兔？`,
              narration: `看神秘鸡兔笼：上面露出 ${total} 个神秘的「?」小脑袋，笼子底下齐刷刷露出 ${totalLegs} 只脚！身子藏在布帘后，分不清谁是鸡、谁是兔。先猜一猜：如果施个魔法让它们全变成脚少的鸡，地上脚数会变多还是变少？`,
              tipTitle: "看清已知条件",
              tipBody: "先找出题目告诉我们的总只数和总脚数，再想想要求什么。",
              activeFormulaIndices: [],
              liveStats: [
                { label: "神秘「?」头", value: `${total} 个`, tone: "blue" },
                { label: "笼底露出脚", value: `${totalLegs} 只`, tone: "coral" },
                { label: "鸡 / 兔脚数", value: "2只 / 4只" },
                { label: "鸡 / 兔只数", value: "? / ?" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "鸡兔同笼审题舞台",
                partLabel: "只脚",
                summaryBanner: `共 ${total} 个「?」头，笼底露出 ${totalLegs} 只脚 —— 谁是鸡、谁是兔？`,
                mysteryStage: {
                  kind: "cage",
                  totalCount: total,
                  totalParts: totalLegs,
                  smallLegend: "鸡：2 只脚",
                  largeLegend: "兔：4 只脚",
                  smallType: "chicken",
                  largeType: "rabbit",
                },
                units: makeUnits(
                  total,
                  0,
                  "chicken",
                  2,
                  4,
                  "未知",
                  "兔",
                  "initial",
                ),
              },
            },
            {
              tag: "全部假设",
              title: "先假设笼子里全是鸡",
              narration: `先不管它们原来是什么，假设 ${total} 只都是鸡。每只鸡有 2 只脚，一共有多少只脚？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "总头数", value: `${total} 只` },
                { label: "目标总脚数", value: `${totalLegs} 只` },
                { label: "假设全鸡脚数", value: "? 只", tone: "blue" },
                { label: "每只着地脚", value: "2 只" },
              ],
              checkpoint: thinkingCheckpoint(
                `如果 ${total} 只全都是鸡，地上共有几只脚？`,
                assumedLegs,
                " 只",
                `每只鸡 2 只脚，${total} × 2 = ${assumedLegs} 只脚。`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "全部假设成鸡",
                partLabel: "只脚",
                summaryBanner: `全部当成 2 只脚：地上现在有 ? 只脚`,
                units: makeUnits(
                  total,
                  0,
                  "chicken",
                  2,
                  4,
                  "鸡(2脚)",
                  "兔(4脚)",
                  "initial",
                ),
              },
            },
            {
              tag: "比较脚数",
              title: "假设的脚数和题目一样多吗？",
              narration: `假设全是鸡，${total} × 2 = ${assumedLegs} 只脚。题目里实际有 ${totalLegs} 只脚，比假设的多多少只？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "实际脚数", value: `${totalLegs} 只`, tone: "coral" },
                { label: "假设全鸡脚数", value: `${assumedLegs} 只`, tone: "blue" },
                { label: "多出的脚", value: "? 只" },
              ],
              checkpoint: {
                question: `实际的 ${totalLegs} 只脚比假设的 ${assumedLegs} 只多多少只？`,
                options: [`${diffLegs - 1} 只`, `${diffLegs} 只`, `${diffLegs + 1} 只`],
                correctIndex: 1,
                feedbackCorrect: "答对了！用实际脚数减去假设的脚数。",
                feedbackWrong: "再想想：多出来的部分，可以用哪个数减哪个数？",
              },
              sceneState: {
                kind: "array-swap",
                unitTitle: "比较实际和假设的脚数",
                partLabel: "只脚",
                summaryBanner: `实际 ${totalLegs} 只脚，假设 ${assumedLegs} 只脚，相差多少？`,
                units: makeUnits(total, 0, "chicken", 2, 4, "鸡(2脚)", "兔(4脚)", "initial"),
              },
            },
            {
              tag: "找总差额",
              title: `实际比假设多 ${diffLegs} 只脚，换一只会怎样？`,
              narration: `题目说总共有 ${totalLegs} 只脚，假设全是鸡只有 ${assumedLegs} 只，少了 ${totalLegs} − ${assumedLegs} = ${diffLegs} 只脚！想一想，这少掉的脚是谁藏起来的？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "假设全鸡脚数", value: `${assumedLegs} 只`, tone: "blue" },
                { label: "实际少算脚数", value: `${diffLegs} 只`, tone: "coral" },
                { label: "换1只多几脚", value: "? 只" },
                { label: "兔子只数", value: "? 只" },
              ],
              checkpoint: {
                question: "把 1 只「2 脚鸡」牵走，换进 1 只「4 脚兔」（或兔子放下前脚），地上会多出几只脚？",
                options: ["多出 1 只脚", "多出 2 只脚", "多出 4 只脚"],
                correctIndex: 1,
                feedbackCorrect:
                  "太棒了！牵走 2 只脚再换进 4 只脚，一减一加只多出 4 − 2 = 2 只脚（不是直接多 4 只哦）！",
                feedbackWrong: "想一想：先牵走一只鸡，再换进一只兔，脚数怎样变化？",
              },
              sceneState: {
                kind: "array-swap",
                unitTitle: "计算脚数差额",
                partLabel: "只脚",
                summaryBanner: `还差 ${diffLegs} 只脚等待放回地上`,
                diffPool: {
                  totalNeeded: diffLegs,
                  remaining: diffLegs,
                  unitStep: 2,
                },
                units: makeUnits(
                  total,
                  0,
                  "chicken",
                  2,
                  4,
                  "待判断",
                  "兔(4脚)",
                  "replacing",
                ),
              },
            },
            {
              tag: "逐个替换",
              title: "每换一只，多出 2 只脚",
              narration: `牵走一只鸡，再换进一只兔，脚数多了 4 − 2 = 2 只。实际一共多 ${diffLegs} 只脚，需要换出几只兔子？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "实际多出的脚", value: `${diffLegs} 只`, tone: "coral" },
                { label: "已经换出", value: "? 只" },
                { label: "每只补脚", value: "2 只" },
                { label: "总共能换兔", value: "? 只", tone: "blue" },
              ],
              checkpoint: thinkingCheckpoint(
                `总共少了 ${diffLegs} 只脚，每次补 2 只，一共有几只兔子？`,
                rabbits,
                " 只",
                `${diffLegs} ÷ 2 = ${rabbits} 只兔子！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "逐个替换成兔",
                partLabel: "只脚",
                summaryBanner: `每换 1 只多 2 只脚，一共要换几只？`,
                diffPool: {
                  totalNeeded: diffLegs,
                  remaining: diffLegs,
                  unitStep: 2,
                },
                units: makeUnits(
                  total,
                  0,
                  "chicken",
                  2,
                  4,
                  "鸡(2脚)",
                  "兔(4脚)",
                  "replacing",
                ),
              },
            },
            {
              tag: "追问鸡数",
              title: `算出兔子有 ${rabbits} 只，还剩几只鸡？`,
              narration: `差额池里的 ${diffLegs} 只脚全部补完，一共换出了 ${rabbits} 只兔子！共有 ${total} 只动物，先自己算一算鸡有几只？`,
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "兔子只数", value: `${rabbits} 只`, tone: "coral" },
                { label: "鸡的只数", value: "? 只", tone: "teal" },
                { label: "总头数", value: `${total} 只` },
                { label: "待补差额", value: "0 只" },
              ],
              checkpoint: thinkingCheckpoint(
                `一共有 ${total} 只，兔子占了 ${rabbits} 只，鸡有几只？`,
                chickens,
                " 只",
                `用总头数 ${total} 减去 ${rabbits} 只兔，剩下 ${chickens} 只鸡！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "差额全部补齐",
                partLabel: "只脚",
                summaryBanner: `已变出 ${rabbits} 只兔，剩下的全都是鸡！`,
                diffPool: { totalNeeded: diffLegs, remaining: 0, unitStep: 2 },
                units: makeUnits(
                  total,
                  rabbits,
                  "chicken",
                  2,
                  4,
                  "鸡(2脚)",
                  "兔(4脚)",
                  "done",
                ),
              },
            },
            {
              tag: "验证与回顾",
              title: "揭晓答案，用脚数验算一遍！",
              narration: `兔子 ${rabbits} 只，鸡 ${chickens} 只！我们来验算一下：${chickens}×2 + ${rabbits}×4 = ${chickens * 2} + ${rabbits * 4} = ${totalLegs} 只脚，头和脚都对得上！`,
              tipTitle: "鸡兔同笼顺口溜",
              tipBody: "假设全是鸡，脚数少下来；总差除以每只差，先求出兔子来！",
              activeFormulaIndices: [0, 1, 2, 3, 4],
              liveStats: [
                { label: "兔子数量", value: `${rabbits} 只`, tone: "coral" },
                { label: "鸡的数量", value: `${chickens} 只`, tone: "teal" },
                { label: "总脚数验算", value: `${totalLegs} 只`, tone: "teal" },
                { label: "待补差额", value: "0 只" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "鸡兔同笼验算完成",
                partLabel: "只脚",
                summaryBanner: `答案揭晓：兔 ${rabbits} 只，鸡 ${chickens} 只（总脚 ${totalLegs} 只）`,
                diffPool: { totalNeeded: diffLegs, remaining: 0, unitStep: 2 },
                units: makeUnits(
                  total,
                  rabbits,
                  "chicken",
                  2,
                  4,
                  "鸡(2脚)",
                  "兔(4脚)",
                  "done",
                ),
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 车轮",
      bookPart: "A版",
      tier: "standard",
      title: "自行车与三轮车",
      subtitle: "换件衣服还是鸡兔同笼：2 个轮子与 3 个轮子！",
      defaultParams: { total: 9, tricycles: 4 },
      paramDefs: [
        { key: "total", label: "总辆数", min: 4, max: 10, step: 1, unit: "辆" },
        { key: "tricycles", label: "三轮车数量", min: 1, max: 3, step: 1, unit: "辆" },
      ],
      build: (params) => {
        const total = Math.max(4, params.total ?? 9);
        const tricycles = Math.min(total - 1, Math.max(1, params.tricycles ?? 4));
        const bikes = total - tricycles;
        const totalWheels = bikes * 2 + tricycles * 3;
        const assumedWheels = total * 2;
        const diffWheels = totalWheels - assumedWheels;

        return {
          problemStatement: `车棚里停着自行车和三轮车共 ${total} 辆，一共有 ${totalWheels} 个轮子。问：自行车和三轮车各有多少辆？`,
          formulas: [
            {
              id: "v1-1",
              latex: `${total} \\times 2 = ${assumedWheels}\\text{ (个)}`,
              comment: "假设全是自行车",
            },
            {
              id: "v1-2",
              latex: `${totalWheels} - ${assumedWheels} = ${diffWheels}\\text{ (个)}`,
              comment: "实际比假设多出的轮子",
            },
            {
              id: "v1-3",
              latex: `3 - 2 = 1\\text{ (个)}`,
              comment: "每把 1 辆自行车换成三轮车多 1 个轮子",
            },
            {
              id: "v1-4",
              latex: `${diffWheels} \\div 1 = ${tricycles}\\text{ (辆三轮)}`,
              comment: "换回三轮车辆数",
            },
            {
              id: "v1-5",
              latex: `${total} - ${tricycles} = ${bikes}\\text{ (辆自行)}`,
              comment: "剩下的自行车",
            },
          ],
          steps: teachingSteps([
            {
              tag: "迁移识别",
              title: `上面 ${total} 辆「?」车、下面露出 ${totalWheels} 个轮子，怎么算？`,
              narration: `防雨布盖住了车身：上面露出 ${total} 辆神秘的「?」车，底下一共露出 ${totalWheels} 个轮子。自行车 2 个轮、三轮车 3 个轮，想一想先把哪种车当成“全部一样”最方便算？`,
              tipTitle: "模型迁移",
              tipBody: "只要「总数 + 另一种属性总数」同时已知，就能套用鸡兔同笼！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "神秘「?」车", value: `${total} 辆`, tone: "blue" },
                { label: "露出轮子", value: `${totalWheels} 个`, tone: "coral" },
                { label: "自行 / 三轮", value: "2轮 / 3轮" },
                { label: "三轮 / 自行", value: "? / ?" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "车辆审题模型",
                partLabel: "个轮",
                summaryBanner: `共 ${total} 辆「?」车，防雨布下露出 ${totalWheels} 个轮子`,
                mysteryStage: {
                  kind: "shed",
                  totalCount: total,
                  totalParts: totalWheels,
                  smallLegend: "自行车：2 个轮子",
                  largeLegend: "三轮车：3 个轮子",
                  smallType: "bike",
                  largeType: "tricycle",
                },
                units: makeUnits(
                  total,
                  0,
                  "bike",
                  2,
                  3,
                  "待判断",
                  "三轮",
                  "initial",
                ),
              },
            },
            {
              tag: "假设全2轮",
              title: "假设全都是 2 轮自行车，共有几个轮子？",
              narration: `把三轮车的第 3 个轮子先收起来！假设这 ${total} 辆车全都是 2 轮自行车，先算一算轮子总数是多少？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "总车辆", value: `${total} 辆` },
                { label: "假设轮子", value: "? 个", tone: "blue" },
                { label: "目标轮子", value: `${totalWheels} 个` },
              ],
              checkpoint: numberCheckpoint(
                `假设 ${total} 辆全是 2 轮自行车，一共有几个轮子？`,
                assumedWheels,
                " 个",
                `${total} × 2 = ${assumedWheels} 个轮子！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "假设全是自行车",
                partLabel: "个轮",
                summaryBanner: `先按每辆 2 个轮子来算，一共有 ? 个轮子`,
                units: makeUnits(
                  total,
                  0,
                  "bike",
                  2,
                  3,
                  "2轮",
                  "3轮",
                  "assumed",
                ),
              },
            },
            {
              tag: "找轮子差",
              title: `比 ${totalWheels} 个轮子少了 ${diffWheels} 个，每换 1 辆补几个？`,
              narration: `${totalWheels} − ${assumedWheels} = ${diffWheels} 个轮子被藏起来了！小心陷阱：这次把 1 辆自行车换成三轮车，只多出几个轮子？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "假设轮子", value: `${assumedWheels} 个` },
                { label: "缺少轮子", value: `${diffWheels} 个`, tone: "coral" },
                { label: "每辆相差", value: "? 个轮" },
              ],
              checkpoint: {
                question: "把 1 辆自行车换成 1 辆三轮车，轮子总数会增加几个？",
                options: ["增加 1 个轮子", "增加 2 个轮子", "增加 3 个轮子"],
                correctIndex: 0,
                feedbackCorrect: "真细心！3 − 2 = 1 个轮子，不是 2 哦！",
                feedbackWrong: "三轮车有 3 个轮子，自行车有 2 个轮子，相差 3 − 2 = 1 个！",
              },
              sceneState: {
                kind: "array-swap",
                unitTitle: "计算轮子差额",
                partLabel: "个轮",
                summaryBanner: `总共少算 ${diffWheels} 个轮子，每换 1 辆补回 ? 个`,
                diffPool: {
                  totalNeeded: diffWheels,
                  remaining: diffWheels,
                  unitStep: 1,
                },
                units: makeUnits(
                  total,
                  0,
                  "bike",
                  2,
                  3,
                  "自行车",
                  "三轮车",
                  "replacing",
                ),
              },
            },
            {
              tag: "换出三轮",
              title: "把轮子一个个装回去，能换出几辆三轮车？",
              narration: `总共少 ${diffWheels} 个轮子，每换 1 辆三轮车补回 1 个轮子。算一算三轮车有几辆？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "缺少轮子", value: `${diffWheels} 个` },
                { label: "每辆多轮", value: "1 个" },
                { label: "三轮车数量", value: "? 辆", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `总共需要补 ${diffWheels} 个轮子，能换回几辆三轮车？`,
                tricycles,
                " 辆",
                `${diffWheels} ÷ 1 = ${tricycles} 辆三轮车！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "逐辆补回轮子",
                partLabel: "个轮",
                summaryBanner: `装回第 1 个轮子，共需装回 ${diffWheels} 次`,
                diffPool: {
                  totalNeeded: diffWheels,
                  remaining: Math.max(0, diffWheels - 1),
                  unitStep: 1,
                },
                units: makeUnits(
                  total,
                  1,
                  "bike",
                  2,
                  3,
                  "2轮",
                  "3轮",
                  "replacing",
                ),
              },
            },
            {
              tag: "验证与回顾",
              title: "揭晓答案，检验轮子总数！",
              narration: `三轮车有 ${tricycles} 辆，自行车有 ${total} − ${tricycles} = ${bikes} 辆！验算：${bikes}×2 + ${tricycles}×3 = ${bikes * 2} + ${tricycles * 3} = ${totalWheels} 个轮子，分毫不差！`,
              tipTitle: "防坑小口诀",
              tipBody: "看清单个相差几，别把差值当成 2；先除相差求大数，总数相减出小数！",
              activeFormulaIndices: [0, 1, 2, 3, 4],
              liveStats: [
                { label: "三轮车", value: `${tricycles} 辆`, tone: "coral" },
                { label: "自行车", value: `${bikes} 辆`, tone: "teal" },
                { label: "轮子验算", value: `${totalWheels} 个`, tone: "teal" },
                { label: "待补差额", value: "0 个" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "车轮问题解答完毕",
                partLabel: "个轮",
                summaryBanner: `三轮车 ${tricycles} 辆，自行车 ${bikes} 辆`,
                diffPool: { totalNeeded: diffWheels, remaining: 0, unitStep: 1 },
                units: makeUnits(
                  total,
                  tricycles,
                  "bike",
                  2,
                  3,
                  "2轮",
                  "3轮",
                  "done",
                ),
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 租船",
      bookPart: "B版",
      tier: "challenge",
      title: "大船小船坐同学",
      subtitle: "4 人小船和 6 人大船，用假设法让岸上所有同学都上船",
      defaultParams: { total: 7, bigBoats: 3 },
      paramDefs: [
        { key: "total", label: "总船数", min: 4, max: 9, step: 1, unit: "条" },
        { key: "bigBoats", label: "大船条数", min: 1, max: 3, step: 1, unit: "条" },
      ],
      build: (params) => {
        const total = Math.max(4, params.total ?? 7);
        const bigBoats = Math.min(total - 1, Math.max(1, params.bigBoats ?? 3));
        const smallBoats = total - bigBoats;
        const totalKids = smallBoats * 4 + bigBoats * 6;
        const assumedKids = total * 4;
        const diffKids = totalKids - assumedKids;

        return {
          problemStatement: `${totalKids} 名同学去划船，一共租了 ${total} 条船，每条船都坐满。已知大船每条坐 6 人，小船每条坐 4 人。大、小船各租了几条？`,
          formulas: [
            {
              id: "v2-1",
              latex: `${total} \\times 4 = ${assumedKids}\\text{ (人)}`,
              comment: "假设全租小船能坐的人数",
            },
            {
              id: "v2-2",
              latex: `${totalKids} - ${assumedKids} = ${diffKids}\\text{ (人)}`,
              comment: "还有这么多人站在岸上没座",
            },
            {
              id: "v2-3",
              latex: `6 - 4 = 2\\text{ (人)}`,
              comment: "小船换大船每条多坐 2 人",
            },
            {
              id: "v2-4",
              latex: `${diffKids} \\div 2 = ${bigBoats}\\text{ (条大船)}`,
              comment: "换出的大船条数",
            },
            {
              id: "v2-5",
              latex: `${total} - ${bigBoats} = ${smallBoats}\\text{ (条小船)}`,
              comment: "剩下的小船条数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题建模",
              title: `${total} 条「?」船、岸上 ${totalKids} 名同学，谁是“鸡”、谁是“兔”？`,
              narration: `湖面上停着 ${total} 条分不清大小的「?」船，岸上站着 ${totalKids} 名同学正好全部坐满。如果全租 4 人小船，同学能全部坐下吗？还是会有同学留在岸上？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "神秘「?」船", value: `${total} 条`, tone: "blue" },
                { label: "岸上同学", value: `${totalKids} 人`, tone: "coral" },
                { label: "小船 / 大船", value: "4人 / 6人" },
                { label: "大船 / 小船", value: "? / ?" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "租船问题建模",
                partLabel: "人",
                summaryBanner: `湖面 ${total} 条「?」船，岸上 ${totalKids} 位同学刚好坐满`,
                mysteryStage: {
                  kind: "dock",
                  totalCount: total,
                  totalParts: totalKids,
                  smallLegend: "小船：每条坐 4 人",
                  largeLegend: "大船：每条坐 6 人",
                  smallType: "small-boat",
                  largeType: "big-boat",
                },
                units: makeUnits(
                  total,
                  0,
                  "small-boat",
                  4,
                  6,
                  "待判断",
                  "大船(6人)",
                  "initial",
                ),
              },
            },
            {
              tag: "假设全小船",
              title: "先假设全租 4 人小船，能坐下几名同学？",
              narration: `如果 ${total} 条船全部租成 4 人小船，先算一算一共只能坐下多少名同学？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "总船数", value: `${total} 条` },
                { label: "同学总数", value: `${totalKids} 人` },
                { label: "小船可坐", value: "? 人", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `如果 ${total} 条全是 4 人小船，一共能坐几人？`,
                assumedKids,
                " 人",
                `${total} × 4 = ${assumedKids} 人！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "假设全租小船",
                partLabel: "人",
                summaryBanner: `每条船先坐 4 人，一共能坐下 ? 人`,
                units: makeUnits(
                  total,
                  0,
                  "small-boat",
                  4,
                  6,
                  "小船(4人)",
                  "大船(6人)",
                  "assumed",
                ),
              },
            },
            {
              tag: "岸上人数",
              title: `岸上还剩 ${diffKids} 人没座！怎么把他们接上船？`,
              narration: `${totalKids} − ${assumedKids} = ${diffKids} 人还在岸上等着！我们把 1 条小船换成大船，船的总数还是 ${total} 条，能多接几个人上船？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小船已坐", value: `${assumedKids} 人`, tone: "blue" },
                { label: "岸上等待", value: `${diffKids} 人`, tone: "coral" },
                { label: "换1条大船多坐", value: "? 人" },
              ],
              checkpoint: {
                question: "把 1 条 4 人小船换成 1 条 6 人大船，能多坐几个人？",
                options: ["多坐 1 人", "多坐 2 人", "多坐 6 人"],
                correctIndex: 1,
                feedbackCorrect: "对啦！6 − 4 = 2 人，每换 1 条大船就能接上岸上 2 位同学！",
                feedbackWrong: "大船 6 人，小船 4 人，差是 6 − 4 = 2 人。",
              },
              sceneState: {
                kind: "array-swap",
                unitTitle: "计算岸上等待人数",
                partLabel: "人",
                summaryBanner: `岸上还有 ${diffKids} 人没上船`,
                diffPool: {
                  totalNeeded: diffKids,
                  remaining: diffKids,
                  unitStep: 2,
                },
                units: makeUnits(
                  total,
                  0,
                  "small-boat",
                  4,
                  6,
                  "小船(4人)",
                  "大船(6人)",
                  "replacing",
                ),
              },
            },
            {
              tag: "换出大船",
              title: "岸上等待的同学上船，一共要换几条大船？",
              narration: `岸上还有 ${diffKids} 位同学，每换 1 条大船能多坐 2 人。算一算，需要换出几条大船？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "岸上等待", value: `${diffKids} 人`, tone: "coral" },
                { label: "每条多坐", value: "2 人" },
                { label: "需要大船", value: "? 条", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `岸上 ${diffKids} 人每次上 2 人，需要换几条大船？`,
                bigBoats,
                " 条",
                `${diffKids} ÷ 2 = ${bigBoats} 条大船！`,
              ),
              sceneState: {
                kind: "array-swap",
                unitTitle: "小船换大船",
                partLabel: "人",
                summaryBanner: `先换 1 条大船接走 2 人，还剩 ${diffKids - 2} 人`,
                diffPool: {
                  totalNeeded: diffKids,
                  remaining: Math.max(0, diffKids - 2),
                  unitStep: 2,
                },
                units: makeUnits(
                  total,
                  1,
                  "small-boat",
                  4,
                  6,
                  "小船(4人)",
                  "大船(6人)",
                  "replacing",
                ),
              },
            },
            {
              tag: "验证与回顾",
              title: "全部同学登船完毕，验算船数与人数！",
              narration: `大船 ${bigBoats} 条，小船 ${total} − ${bigBoats} = ${smallBoats} 条！验算：大船坐 ${bigBoats}×6=${bigBoats * 6} 人，小船坐 ${smallBoats}×4=${smallBoats * 4} 人，合起来正好 ${totalKids} 人！`,
              tipTitle: "租船生活版口诀",
              tipBody: "全按小船坐一坐，剩下人数岸上留；除以每船人数差，大船条数立马有！",
              activeFormulaIndices: [0, 1, 2, 3, 4],
              liveStats: [
                { label: "大船", value: `${bigBoats} 条`, tone: "coral" },
                { label: "小船", value: `${smallBoats} 条`, tone: "teal" },
                { label: "总人数验算", value: `${totalKids} 人`, tone: "teal" },
                { label: "岸上剩余", value: "0 人" },
              ],
              sceneState: {
                kind: "array-swap",
                unitTitle: "租船替换完成",
                partLabel: "人",
                summaryBanner: `大船 ${bigBoats} 条（${bigBoats * 6}人），小船 ${smallBoats} 条（${smallBoats * 4}人）`,
                diffPool: { totalNeeded: diffKids, remaining: 0, unitStep: 2 },
                units: makeUnits(
                  total,
                  bigBoats,
                  "small-boat",
                  4,
                  6,
                  "小船(4人)",
                  "大船(6人)",
                  "done",
                ),
              },
            },
          ]),
        };
      },
    },
    {
      id: "scoring-deduct",
      modeLabel: "经典变式 · 跨模型 · 得分与扣分陷阱",
      bookPart: "A版",
      tier: "standard",
      title: "20 道题答对得 5 分、答错扣 2 分，共得 65 分：答对几道？",
      subtitle: "最高频的鸡兔跨模型易错题！答错一题不是只少 3 分，而是里外里一共丢掉 5 + 2 = 7 分！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一次数学竞赛共有 20 道题，规定答对一题得 5 分，答错一题倒扣 2 分。小明全部作答，最终得了 65 分。小明一共答对了几道题？",
        formulas: [
          { id: "f1", latex: "\\text{假设全答对得分} = 20 \\times 5 = 100\\text{（分）}", comment: "先把 20 道题全部假设成答对拿满分" },
          { id: "f2", latex: "\\text{总分差} = 100 - 65 = 35\\text{（分）}，\\quad \\text{错 1 题差} = 5 + 2 = 7\\text{（分）}", comment: "答对变答错：不但没拿到 +5 分，还要倒扣 2 分！" },
          { id: "f3", latex: "\\text{答错} = 35 \\div 7 = 5\\text{（道）} \\implies \\text{答对} = 20 - 5 = 15\\text{（道）}", comment: "先求出被替换的答错题数，再求答对题数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "从鸡兔变成了竞赛得分！如果 20 道题全答对能拿多少分？",
            narration:
              "和鸡兔同笼一样，题目给了“总题数 20 道”和“总分 65 分”，不过这次多了“倒扣 2 分”的大陷阱！先把 20 道题全假设成答对，满分是 20 × 5 = 100 分，比实际 65 分多出了 35 分。",
            activeFormulaIndices: [],
            liveStats: [
              { label: "总题数 / 实际分", value: "20 道 / 65 分" },
              { label: "答对题数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：20道题，对1题+5分、错1题−2分，实得65分",
              rows: [
                { id: "full", label: "假设全对 (20题)", color: "blue", parts: 1, partLabel: "100 分", visualTotalRatio: 1 },
                { id: "real", label: "实际得分", color: "teal", parts: 1, partLabel: "65 分", visualTotalRatio: 65 / 100 },
              ],
              diffGuide: { label: "比满分少 35 分", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 2,
            tag: "拆穿最大陷阱",
            title: "把 1 道“答对”换成“答错”，总分会减少 3 分还是 7 分？",
            narration:
              "最关键的一步来了！原本这道题假设答对拿了 +5 分，现在改成答错：先要把那 +5 分收走（少 5 分），还得从口袋里再倒扣 2 分！里外里一算，换错 1 道题，总分一共会少掉几分？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "比满分少", value: "35 分", tone: "teal" },
              { label: "错 1 题少几分", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "把 1 道答对(+5分)换成答错(−2分)，总分一共减少多少分？",
              options: ["3 分", "5 分", "7 分"],
              correctIndex: 2,
              feedbackCorrect: "火眼金睛！5 + 2 = 7 分！一正一负跨过 0，差是相加而不是相减！",
              feedbackWrong: "想想数轴上从 +5 掉到 −2：先从 +5 掉回 0（少 5 分），再从 0 掉到 −2（再扣 2 分），一共少 5 + 2 分！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "核心避坑：对(+5) → 错(−2)，没赚到 5 分还倒亏 2 分，共差 5 + 2 = ?",
              rows: [
                { id: "lost", label: "换错 1 题的损失", color: "coral", parts: 1, partLabel: "少得 5 分", extraValue: 2, extraLabel: "+倒扣 2 分", extraState: "highlighted", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "求错题与对题",
            title: "一共少了 35 分，每错 1 题少 7 分，答错几道？答对几道？",
            narration:
              "总分比满分少了 35 分，每换错 1 道题减少 7 分，所以答错了 35 ÷ 7 = 5 道题！别急着写 5——题目问的是“答对了几道题”！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "答错题数", value: "35 ÷ 7 = 5 道", tone: "teal" },
              { label: "答对题数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "共 20 道题，答错了 5 道，那么小明答对了几道题？",
              options: ["5 道", "13 道", "15 道"],
              correctIndex: 2,
              feedbackCorrect: "全对！20 − 5 = 15 道！验算 15 × 5 − 5 × 2 = 75 − 10 = 65 分！",
              feedbackWrong: "35 ÷ 7 = 5 是答错的题数哦，20 道减去答错的 5 道，答对几道？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "答错 35 ÷ 7 = 5 道 → 答对 20 − 5 = ? 道",
              rows: [
                { id: "r", label: "答对 (?道)", color: "teal", parts: 15, partLabel: "", visualTotalRatio: 15 / 20 },
                { id: "w", label: "答错 (5道)", color: "coral", parts: 5, partLabel: "", visualTotalRatio: 5 / 20 },
              ],
              totalBrace: { label: "共 20 道题", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：对 15 道得 75 分，错 5 道扣 10 分，实得 65 分！",
            narration:
              "15 × 5 = 75 分，5 × 2 = 10 分，75 − 10 = 65 分，题数 15 + 5 = 20 道，全部严丝合缝！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "答对 / 答错", value: "15 道 / 5 道", tone: "teal" },
              { label: "得分验算", value: "75 − 10 = 65 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：15 × 5 − 5 × 2 = 75 − 10 = 65 分 ✓",
              rows: [
                { id: "gain", label: "答对得分 (15×5)", color: "teal", parts: 1, partLabel: "75 分", visualTotalRatio: 1 },
                { id: "net", label: "扣错后实得", color: "blue", parts: 1, partLabel: "65 分", extraValue: 10, extraLabel: "扣10分", extraState: "detached", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：小明一共答对了 15 道题！",
            narration:
              "得分扣分、搬运赔钱（运对赚 5 元、打破赔 2 元）全是倒扣版鸡兔同笼，记住替换差是“得 + 扣”！",
            tipTitle: "得分扣分防坑口诀",
            tipBody: "假设全对算满分，满分减实得是总差；错一题既少得又倒扣，单题差是“得加扣”！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "单题替换差", value: "5 + 2 = 7 分", tone: "teal" },
              { label: "答对题数", value: "15 道", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "答对 15 道，答错 5 道 ✓",
              rows: [
                { id: "r", label: "答对 15 道", color: "teal", parts: 1, partLabel: "+75 分", visualTotalRatio: 1 },
                { id: "w", label: "答错 5 道", color: "coral", parts: 1, partLabel: "−10 分", visualTotalRatio: 10 / 75 },
              ],
              totalBrace: { label: "净得 65 分 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "legs-diff-only",
      modeLabel: "拓展拔高 · 藏条件 · 只知兔脚比鸡脚多",
      bookPart: "B版",
      tier: "challenge",
      title: "鸡兔共 20 只，只知道兔脚比鸡脚多 20 只：鸡兔各几只？",
      subtitle: "没告诉总脚数！但依然可以用假设法——把 1 只鸡换成 1 只兔，“兔脚 − 鸡脚”的差竟然激增 6 只！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "笼子里鸡和兔一共有 20 只，没有告诉你总脚数，只知道兔子的总脚数比鸡的总脚数多 20 只。笼子里鸡和兔各有多少只？",
        formulas: [
          { id: "f1", latex: "\\text{假设全是鸡} \\implies \\text{兔脚 }0\\text{、鸡脚 }40\\text{（兔脚反少 40 只）}", comment: "先全部假设成 20 只鸡，算出初始脚数差" },
          { id: "f2", latex: "\\text{1 鸡换 1 兔，差增加 } 4 + 2 = 6\\text{（只）}", comment: "兔脚多 4 只、鸡脚少 2 只，一增一减拉大 6 只脚！" },
          { id: "f3", latex: "\\text{兔} = (40 + 20) \\div 6 = 10\\text{（只）}，\\quad \\text{鸡} = 20 - 10 = 10\\text{（只）}", comment: "从少 40 追到多 20，共需拉升 60 只脚" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "没给总脚数，只给了“兔脚比鸡脚多 20 只”，怎么假设？",
            narration:
              "这次和母题不一样，题目根本没告诉我们一共多少只脚，只说“共 20 只，兔脚比鸡脚多 20 只”！如果依然把 20 只全假设成鸡，兔脚 0 只、鸡脚 40 只，想想看：此时兔脚比鸡脚反而差了多少只？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "鸡兔总数", value: "20 只" },
              { label: "目标：兔脚−鸡脚", value: "+20 只", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：共 20 只，兔脚比鸡脚多 20 只（总脚数未知！）",
              rows: [
                { id: "c", label: "假设全鸡 (20只)", color: "blue", parts: 1, partLabel: "鸡脚 40 只", visualTotalRatio: 1 },
                { id: "r", label: "假设兔 (0只)", color: "coral", parts: 1, partLabel: "兔脚 0 只", visualTotalRatio: 0.1 },
              ],
            },
          },
          {
            step: 2,
            tag: "替换看差的变化",
            title: "把 1 只鸡换成 1 只兔，“兔脚 − 鸡脚”会一下子增加几只？",
            narration:
              "仔细盯住脚数差的变化：牵走 1 只鸡（鸡脚少 2 只），换进 1 只兔（兔脚多 4 只）！兔脚多了 4、鸡脚少了 2，一增一减之间，“兔脚 − 鸡脚”的差额一下子扩大了几只？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "初始兔−鸡", value: "少了 40 只", tone: "blue" },
              { label: "换 1 只差变大", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每把 1 只鸡换成 1 只兔，“兔脚 − 鸡脚”会增大多少只？",
              options: ["2 只", "4 只", "6 只"],
              correctIndex: 2,
              feedbackCorrect: "绝妙！兔脚 +4、鸡脚 −2，两者差距拉大 4 + 2 = 6 只！",
              feedbackWrong: "不只是兔脚多了 4 只，同时鸡脚还少了 2 只，一加一减差距变大 4 + 2 只！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "1 只鸡换 1 只兔：兔脚 +4、鸡脚 −2 → 脚数差拉升 4 + 2 = ?",
              rows: [
                { id: "d", label: "每换 1 只拉升", color: "coral", parts: 1, partLabel: "兔脚 +4", extraValue: 2, extraLabel: "+鸡脚减2", extraState: "highlighted", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "算出兔子只数",
            title: "从“兔脚少 40”追到“兔脚多 20”共需拉升 60，要换几只兔？",
            narration:
              "先追平少的 40 只，再反超多出 20 只，一共要拉升 40 + 20 = 60 只脚的差距！每换 1 只兔拉升 6 只，一共要换进多少只兔子？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "总需拉升 / 每次", value: "60 / 6", tone: "teal" },
              { label: "兔子只数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "笼子里有几只兔子？几只鸡？",
              options: ["兔 8 只、鸡 12 只", "兔 10 只、鸡 10 只", "兔 12 只、鸡 8 只"],
              correctIndex: 1,
              feedbackCorrect: "全对！60 ÷ 6 = 10 只兔，20 − 10 = 10 只鸡！",
              feedbackWrong: "用 60 ÷ 6 算出兔子只数，再用 20 减去兔子得鸡的只数！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "总差变化 40 + 20 = 60，每次拉升 6 → 兔 = 60 ÷ 6 = ?",
              rows: [
                { id: "gap1", label: "追平缺口", color: "blue", parts: 1, partLabel: "40", visualTotalRatio: 40 / 60 },
                { id: "gap2", label: "反超多出", color: "coral", parts: 1, partLabel: "20", visualTotalRatio: 20 / 60 },
              ],
              totalBrace: { label: "共拉升 60 ÷ 6 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：10 只兔 40 只脚，10 只鸡 20 只脚，正好相差 20 只！",
            narration:
              "10 + 10 = 20 只动物；兔脚 10 × 4 = 40 只，鸡脚 10 × 2 = 20 只，40 − 20 = 20 只，完美吻合！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "兔脚 / 鸡脚", value: "40 只 / 20 只", tone: "teal" },
              { label: "鸡兔只数", value: "各 10 只 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：10 只兔(40脚) − 10 只鸡(20脚) = 多 20 只脚 ✓",
              rows: [
                { id: "r", label: "10 只兔", color: "coral", parts: 1, partLabel: "40 只脚", visualTotalRatio: 1 },
                { id: "c", label: "10 只鸡", color: "blue", parts: 1, partLabel: "20 只脚", visualTotalRatio: 0.5 },
              ],
              diffGuide: { label: "多 20 只脚 ✓", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：鸡有 10 只，兔有 10 只！",
            narration:
              "遇到“只知脚数差”的鸡兔同笼，只要盯紧“一鸡换一兔，脚数差变 4 + 2 = 6”，假设法照样一招制胜！",
            tipTitle: "鸡兔脚数差口诀",
            tipBody: "只知脚差莫犯愁，假设全鸡看初差；一鸡换兔差变 6（4+2），总差拉升除以 6！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "兔子 / 鸡", value: "10 只 / 10 只", tone: "coral" },
              { label: "每换 1 只差变", value: "6 只脚", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "鸡 10 只、兔 10 只 ✓",
              rows: [
                { id: "r", label: "兔 10 只", color: "coral", parts: 1, partLabel: "40 脚", visualTotalRatio: 1 },
                { id: "c", label: "鸡 10 只", color: "blue", parts: 1, partLabel: "20 脚", visualTotalRatio: 0.5 },
              ],
            },
          },
        ],
      }),
    },
  ],
};
