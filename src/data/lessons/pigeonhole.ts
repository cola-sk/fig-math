import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

const COLOR_BOXES = [
  { label: "红球抽屉", color: "coral" as const },
  { label: "蓝球抽屉", color: "blue" as const },
  { label: "绿球抽屉", color: "teal" as const },
  { label: "黄球抽屉", color: "amber" as const },
];

export const pigeonholeLesson: MathLesson = {
  id: "pigeonhole",
  chapterId: "14-pigeonhole",
  chapterTitle: "组合与极端思维 · 抽屉原理",
  grade: 6,
  gradeLabel: "六年级",
  weekLabel: "思维第 5 讲",
  title: "抽屉原理（鸽巢问题与最不利原则）",
  summary:
    "把颜色当抽屉、把物体往里放！抓住「最倒霉（最不利）情况 + 1」，一眼破解必能配对与至少同抽屉问题。",
  engine: "combo-visual",
  keywords: ["抽屉原理", "鸽巢问题", "最不利原则", "摸球", "摸袜子", "五年级", "六年级"],
  editionMappings: EDITION_MAPPINGS["pigeonhole"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 摸同色球（最不利+1）",
      bookPart: "A版",
      tier: "base",
      title: "3 种颜色的球，至少摸几个保证有 2 个同色？",
      subtitle: "学会站在「最倒霉」的角度思考：每种颜色先各摸 1 个，再来 1 个必配对！",
      defaultParams: { colors: 3 },
      paramDefs: [
        { key: "colors", label: "颜色种数（抽屉数）", min: 3, max: 4, step: 1, unit: "种" },
      ],
      build: (params) => {
        const colors = Math.min(4, Math.max(3, params.colors ?? 3));
        const boxes = COLOR_BOXES.slice(0, colors);
        const worst = colors;
        const ans = worst + 1;

        return {
          problemStatement: `盒子里有红、蓝、绿${colors === 4 ? "、黄" : ""}共 ${colors} 种颜色的小球各 10 个，闭着眼睛一次摸 1 个。问：至少要摸出多少个球，才能保证一定有 2 个球颜色相同？`,
          formulas: [
            {
              id: "ph-1",
              latex: `\\text{最不利情况} = ${colors} \\times (2 - 1) = ${worst}\\text{ (个)}`,
              comment: `运气最差：${colors} 种颜色恰好各摸出 1 个，还没配成对`,
            },
            {
              id: "ph-2",
              latex: `${worst} + 1 = ${ans}\\text{ (个)}`,
              comment: "再多摸 1 个，无论什么颜色都必和前面重复！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题设陷阱",
              title: "闭着眼睛摸球，「至少摸几次保证有 2 个同色」能只摸 2 次吗？",
              narration: `如果运气特别好，确实可能摸 2 个就同色。但题目要求「一定保证」——也就是说即使你是全世界最倒霉的人，也绝对能成功！点画布下方按钮，亲自试试最倒霉的摸法！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "颜色种数", value: `${colors} 种（${colors}个抽屉）`, tone: "teal" },
                { label: "目标同色", value: "2 个同色" },
                { label: "至少要摸", value: "? 个", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `点下方按钮按「最倒霉方式」逐个摸球，看第几个必配对！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: 2,
                  placedCount: 0,
                  phase: "observe",
                  itemName: "个球",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "造最倒霉情况",
              title: `要尽量躲开「2 个同色」，每种颜色最多能摸几个？`,
              narration: `把 ${colors} 种颜色当成 ${colors} 个抽屉。最倒霉的摸法是“雨露均沾”——每个颜色抽屉先放 1 个，全都刚好差一点点配成对！此时手里最多摸了几个球还没同色？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "抽屉数量", value: `${colors} 个` },
                { label: "最倒霉上限", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `运气最差时，最多能摸出几个球还一个都没配成同色？`,
                worst,
                " 个",
                `${colors} 种颜色各摸 1 个，最多摸出 ${worst} 个球互不同色！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `最不利情况：${colors} 个抽屉每个刚好放 1 个！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: 2,
                  placedCount: worst,
                  phase: "worst-case",
                  itemName: "个球",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "致命一击+1",
              title: `现在 ${colors} 个抽屉各有 1 个球，只要再多摸几个就 100% 同色？`,
              narration: `此时 ${colors} 种颜色已经全被占满 1 个了！下一个摸出来的球，不管它是哪种颜色，放进对应抽屉都会瞬间凑成 2 个同色！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "最不利已摸", value: `${worst} 个`, tone: "blue" },
                { label: "保证同色总数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `至少要摸出多少个球，才能保证一定有 2 个颜色相同？`,
                ans,
                " 个",
                `${worst} + 1 = ${ans} 个球！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `最不利 ${worst} 个 + 1 个 = 必有抽屉凑满 2 个！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: 2,
                  placedCount: worst,
                  phase: "worst-case",
                  itemName: "个球",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "检验无关干扰",
              title: "题目里说「每种颜色各 10 个」，为什么算式里没用到 10？",
              narration: `大发现！只要每种颜色的球都够用（≥ 2 个），不管盒子里各有 10 个还是 1000 个，决定答案的只有「颜色种数（抽屉数）」！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "干扰信息", value: "每种 10 个（无需用）" },
                { label: "真正关键", value: `${colors} 个抽屉`, tone: "teal" },
                { label: "正确答案", value: `${ans} 个`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `放进第 ${ans} 个球时，无论放进哪个抽屉都必成对 ✓`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: 2,
                  placedCount: ans,
                  phase: "guarantee",
                  itemName: "个球",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：至少摸 ${ans} 个球！`,
              narration: `记住抽屉原理的核心武器「最不利原则」：先算出最倒霉还差一步能摸几个，最后再加 1 就 100% 保证成功！`,
              tipTitle: "最不利原则口诀",
              tipBody: "要问「至少保证」几，先想最坏多倒霉；每个抽屉差 1 满，最后再加 1 必成！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "最不利数", value: `${worst} 个` },
                { label: "保证总数", value: `${ans} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `答案：${colors} + 1 = ${ans} 个球 ✓`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: 2,
                  placedCount: ans,
                  phase: "guarantee",
                  itemName: "个球",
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
      modeLabel: "经典变式 · 保证 3 个同色",
      bookPart: "A版",
      tier: "standard",
      title: "3 种颜色的球，至少摸几个保证有 3 个同色？",
      subtitle: "升级难度：要保证凑满 k 个同色，最倒霉时每个抽屉能放 (k − 1) 个！",
      defaultParams: { colors: 3, targetSame: 3 },
      paramDefs: [
        { key: "colors", label: "颜色种数", min: 3, max: 4, step: 1, unit: "种" },
        { key: "targetSame", label: "保证同色个数", min: 3, max: 4, step: 1, unit: "个" },
      ],
      build: (params) => {
        const colors = Math.min(4, Math.max(3, params.colors ?? 3));
        const targetSame = Math.min(4, Math.max(3, params.targetSame ?? 3));
        const boxes = COLOR_BOXES.slice(0, colors);
        const perBoxWorst = targetSame - 1;
        const worst = colors * perBoxWorst;
        const ans = worst + 1;

        return {
          problemStatement: `盒子里有 ${colors} 种颜色的小球各 10 个，闭着眼睛摸球。问：至少要摸出多少个球，才能保证一定有 ${targetSame} 个球颜色相同？`,
          formulas: [
            {
              id: "ph-v1-1",
              latex: `${colors} \\times (${targetSame} - 1) = ${worst}\\text{ (个)}`,
              comment: `最倒霉：每种颜色都恰好摸到 ${perBoxWorst} 个，距离 ${targetSame} 个全差 1 个`,
            },
            {
              id: "ph-v1-2",
              latex: `${worst} + 1 = ${ans}\\text{ (个)}`,
              comment: "再多摸 1 个，必有 1 种颜色突破到目标个数！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题防错",
              title: `保证 ${targetSame} 个同色，最倒霉时每种颜色最多能躲到几个？`,
              narration: `这回目标升级成「保证有 ${targetSame} 个同色」！千万别直接写 ${colors} + ${targetSame}！先想一想：最倒霉的人每种颜色各摸几个，刚好全都没凑满 ${targetSame} 个？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "抽屉数", value: `${colors} 种颜色` },
                { label: "目标同色", value: `${targetSame} 个`, tone: "coral" },
                { label: "至少要摸", value: "? 个" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `目标升级：保证有 ${targetSame} 个同色（点下方按钮试着最倒霉摸！）`,
                pigeonholeSpec: {
                  boxes,
                  targetSame,
                  placedCount: 0,
                  phase: "observe",
                  itemName: "个球",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "算最不利总数",
              title: `每种颜色先各摸 ${perBoxWorst} 个，${colors} 种颜色一共摸了几个？`,
              narration: `每个抽屉最多放 ${targetSame} − 1 = ${perBoxWorst} 个就不会达标！算一算 ${colors} 个抽屉各放 ${perBoxWorst} 个，一共放了多少个球？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "每抽屉差1满", value: `${perBoxWorst} 个`, tone: "blue" },
                { label: "最不利总数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `最不利情况下，最多能摸出多少个球还没凑满 ${targetSame} 个同色？`,
                worst,
                " 个",
                `${colors} × ${perBoxWorst} = ${worst} 个球！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `最倒霉上限：${colors} 个抽屉每个放 ${perBoxWorst} 个 = ? 个`,
                pigeonholeSpec: {
                  boxes,
                  targetSame,
                  placedCount: worst,
                  phase: "worst-case",
                  itemName: "个球",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "再加1必达标",
              title: `最不利已经摸了 ${worst} 个，再加 1 个一共多少个？`,
              narration: `现在每个抽屉都放了 ${perBoxWorst} 个，再摸 1 个无论落进哪一个抽屉，那个抽屉就会立刻变成 ${perBoxWorst} + 1 = ${targetSame} 个！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "最不利数", value: `${worst} 个` },
                { label: "最终保证数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `至少要摸出多少个球才能保证有 ${targetSame} 个同色？`,
                ans,
                " 个",
                `${worst} + 1 = ${ans} 个球！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `最不利 ${worst} 个 + 1 个 = ${ans} 个，必达 ${targetSame} 个同色！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame,
                  placedCount: ans,
                  phase: "guarantee",
                  itemName: "个球",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "提炼通式",
              title: "记住通用模型：抽屉数 × (目标个数 − 1) + 1",
              narration: `不管是保证 2 个同色、3 个同色还是 10 个同色，全都是同一个结构：每个抽屉先塞满「目标 − 1」个，最后加 1！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "抽屉数", value: `${colors}` },
                { label: "目标 − 1", value: `${perBoxWorst}` },
                { label: "答案", value: `${ans} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `通式：${colors} × (${targetSame} − 1) + 1 = ${ans} ✓`,
                pigeonholeSpec: {
                  boxes,
                  targetSame,
                  placedCount: ans,
                  phase: "guarantee",
                  itemName: "个球",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：至少摸 ${ans} 个球！`,
              narration: `考试时千万别忘「目标要减 1」，因为每个抽屉在达标前最多放 (目标 − 1) 个！`,
              tipTitle: "多次同色通式口诀",
              tipBody: "保证同色有 k 个，先算「抽屉 × (k − 1)」；最坏情况全算尽，最后加 1 稳拿分！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "最不利", value: `${worst} 个` },
                { label: "最终答案", value: `${ans} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `答案：至少摸 ${ans} 个球 ✓`,
                pigeonholeSpec: {
                  boxes,
                  targetSame,
                  placedCount: ans,
                  phase: "guarantee",
                  itemName: "个球",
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
      modeLabel: "拓展拔高 · 平均分求至少放几支",
      bookPart: "B版",
      tier: "challenge",
      title: "9 支铅笔放进 4 个文具盒，至少有一个盒子放几支？",
      subtitle: "教材经典鸽巢正题：用「平均分（除法商 + 1）」证明必有盒子超载！",
      defaultParams: { boxes: 4, perBox: 2 },
      paramDefs: [
        { key: "boxes", label: "文具盒数（抽屉）", min: 3, max: 4, step: 1, unit: "个" },
        { key: "perBox", label: "每盒均分支数", min: 2, max: 3, step: 1, unit: "支" },
      ],
      build: (params) => {
        const boxCount = Math.min(4, Math.max(3, params.boxes ?? 4));
        const perBox = Math.min(3, Math.max(2, params.perBox ?? 2));
        const pencils = boxCount * perBox + 1;
        const ans = perBox + 1;
        const boxes = Array.from({ length: boxCount }, (_, i) => ({
          label: `文具盒 #${i + 1}`,
          color: (["coral", "blue", "teal", "amber"] as const)[i],
        }));

        return {
          problemStatement: `把 ${pencils} 支铅笔放进 ${boxCount} 个文具盒里，不管怎么放，总有一个文具盒里至少放进了多少支铅笔？`,
          formulas: [
            {
              id: "ph-v2-1",
              latex: `${pencils} \\div ${boxCount} = ${perBox}\\text{ (支)}\\cdots\\cdots 1\\text{ (支)}`,
              comment: "最均匀地平均分：每个盒子先放商数支，还多出 1 支",
            },
            {
              id: "ph-v2-2",
              latex: `${perBox} + 1 = ${ans}\\text{ (支)}`,
              comment: "剩下那 1 支无论放进哪个盒子，那个盒子都会达到「商 + 1」支！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题想均分",
              title: `要让每个盒子里的铅笔尽量少，应该怎么放这 ${pencils} 支铅笔？`,
              narration: `想求“总有一个盒子至少放几支”，就要尽量把铅笔「平均分」进 ${boxCount} 个文具盒，不让某个盒子堆太高！算一算平均分之后还剩几支？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "铅笔总数", value: `${pencils} 支`, tone: "coral" },
                { label: "文具盒数", value: `${boxCount} 个`, tone: "teal" },
                { label: "至少有 1 盒放", value: "? 支" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `把 ${pencils} 支铅笔尽量平均放进 ${boxCount} 个文具盒`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: ans,
                  placedCount: 0,
                  phase: "observe",
                  itemName: "支铅笔",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "先均分求商",
              title: `${pencils} ÷ ${boxCount}，平均每个文具盒先放几支？还余几支？`,
              narration: `用带余除法平均分：${pencils} ÷ ${boxCount}，每个盒子先稳稳放进几支铅笔？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "铅笔 / 盒子", value: `${pencils} ÷ ${boxCount}` },
                { label: "每盒先放", value: "? 支", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `${pencils} 支铅笔平均放进 ${boxCount} 个盒子里，每个盒子先放几支（商）？`,
                perBox,
                " 支",
                `${pencils} ÷ ${boxCount} = ${perBox}（支）……余 1（支）！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `平均分：每个盒子先放 ${perBox} 支，还剩 1 支没地方放！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: ans,
                  placedCount: boxCount * perBox,
                  phase: "worst-case",
                  itemName: "支铅笔",
                  hideAnswer: true,
                },
              },
            },
            {
              tag: "余数落盒",
              title: `每个盒子都有 ${perBox} 支了，多出的最后 1 支放进去后，那个盒子有几支？`,
              narration: `手里还剩 1 支铅笔，不管放进 1 号、2 号还是哪一个盒子，那个盒子里的铅笔数都会变成 ${perBox} + 1！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每盒已有", value: `${perBox} 支` },
                { label: "还剩铅笔", value: "1 支", tone: "coral" },
                { label: "至少有 1 盒", value: "? 支", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `不管怎么放，总有一个文具盒里至少有几支铅笔？`,
                ans,
                " 支",
                `${perBox} + 1 = ${ans} 支！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `余下的 1 支必须落盒 → 至少有 1 盒达到 ${ans} 支！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: ans,
                  placedCount: pencils,
                  phase: "guarantee",
                  itemName: "支铅笔",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "防错提示",
              title: "如果余数是 2 或 3，结果是「商 + 余数」还是「商 + 1」？",
              narration: `超级高频陷阱！即使余数是 2（比如 10 ÷ 4 = 2……2），剩下的 2 支也能分别放进 2 个不同的盒子里，每个盒子最多只多 1 支，所以只要有余数，永远都是「商 + 1」，而不是「商 + 余数」！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "有余数时", value: "商 + 1（不是商+余）", tone: "coral" },
                { label: "本题答案", value: `${ans} 支`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `牢记：只要有余数，答案永远是「商 + 1」！`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: ans,
                  placedCount: pencils,
                  phase: "guarantee",
                  itemName: "支铅笔",
                  hideAnswer: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：总有一个文具盒至少放 ${ans} 支！`,
              narration: `物数 ÷ 抽屉数：整除就是商，有余数就是「商 + 1」！`,
              tipTitle: "鸽巢分配口诀",
              tipBody: "物体除以抽屉数，整除得商不加 1；只要余数大于 0，不管余几都「商 + 1」！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "除法", value: `${pencils} ÷ ${boxCount} = ${perBox}…1` },
                { label: "至少放进", value: `${ans} 支`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pigeonhole",
                annotation: `答案：总有 1 个文具盒至少放进 ${ans} 支铅笔 ✓`,
                pigeonholeSpec: {
                  boxes,
                  targetSame: ans,
                  placedCount: pencils,
                  phase: "guarantee",
                  itemName: "支铅笔",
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
