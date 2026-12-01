import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const oddEvenLesson: MathLesson = {
  id: "odd-even",
  chapterId: "00-odd-even",
  chapterTitle: "数论启蒙 · 奇与偶",
  grade: 1,
  gradeLabel: "一年级",
  weekLabel: "思维第 9 讲",
  title: "奇偶性趣题（单数与双数）",
  summary:
    "通过拉台灯开关、糖果两两配对和翻杯子游戏，直观感受单数与双数的「变与不变」。",
  engine: "combo-visual",
  keywords: ["单数", "双数", "奇偶性", "拉开关", "翻杯子", "一年级", "高思课本"],
  editionMappings: EDITION_MAPPINGS["odd-even"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 拉台灯开关",
      bookPart: "A版",
      tier: "base",
      title: "关着的台灯连拉 15 下，是亮还是灭？",
      subtitle: "不用真拉 15 下！动手试拉前几下，发现「拉单数下变、拉双数下回原样」",
      defaultParams: { pulls: 15 },
      paramDefs: [
        { key: "pulls", label: "拉开关次数", min: 9, max: 20, step: 1, unit: "下" },
      ],
      build: (params) => {
        const pulls = Math.max(9, params.pulls ?? 15);
        const isOdd = pulls % 2 === 1;
        const resultText = isOdd ? "亮着" : "关着";

        return {
          problemStatement: `书桌上的台灯原本是关着的，淘气的小猫连续拉了 ${pulls} 下开关绳。问：现在台灯是亮着还是关着？`,
          formulas: [
            {
              id: "oe-1",
              latex: `\\text{1 下亮，2 下灭，3 下亮，4 下灭}\\cdots`,
              comment: "每拉 2 下（双数）就会回到原来的状态",
            },
            {
              id: "oe-2",
              latex: `${pulls}\\text{ 是${isOdd ? "单数" : "双数"}} \\Rightarrow \\text{台灯现在${resultText}}`,
              comment: "原状态关着：拉单数下变亮，拉双数下依然关着",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题试拉",
              title: `连拉 ${pulls} 下开关，台灯会是什么状态？`,
              narration: `台灯一开始是关着的。不用一口气数 ${pulls} 下，先点画布下方「拉一下开关试一试」按钮，亲自拉 1 下、2 下、3 下、4 下，看看有什么好玩的变化规律？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "初始状态", value: "关着 🌙", tone: "blue" },
                { label: "共拉次数", value: `${pulls} 下`, tone: "coral" },
                { label: "最终状态", value: "?" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `点下方按钮拉几下开关，记下每次亮灭规律！`,
                oddEvenSpec: {
                  scenario: "lamp",
                  count: pulls,
                  initialOn: false,
                  showPairs: false,
                  hideResult: true,
                },
              },
            },
            {
              tag: "找前几下规律",
              title: "拉 1 下亮、拉 2 下灭……拉 4 下台灯是亮还是灭？",
              narration: `仔细看右边的记录表：拉 1 下变亮，拉 2 下变灭，拉 3 下又变亮！按照这个节奏，拉 4 下时台灯是亮还是灭？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "拉 1 / 3 下", value: "亮着 💡", tone: "coral" },
                { label: "拉 2 下", value: "关着 🌙" },
                { label: "拉 4 下", value: "?" },
              ],
              checkpoint: {
                question: "原来关着的台灯，连续拉 4 下之后是什么状态？",
                options: ["亮着 💡", "关着 🌙"],
                correctIndex: 1,
                feedbackCorrect: "太棒了！拉 2 下灭、拉 4 下也灭，每拉双数下就会回到原来的关着状态！",
                feedbackWrong: "试着数一数：1 亮、2 灭、3 亮、4 灭哦！",
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `观察单数下与双数下的对应状态！`,
                oddEvenSpec: {
                  scenario: "lamp",
                  count: pulls,
                  initialOn: false,
                  showPairs: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "辨别单双数",
              title: `关键判断：${pulls} 是单数还是双数？`,
              narration: `我们已经发现：拉单数下（1、3、5…）状态改变变成亮着，拉双数下（2、4、6…）回到原样依然关着。先判断 ${pulls} 是单数还是双数？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "单数下", value: "状态改变（亮）" },
                { label: "双数下", value: "恢复原样（灭）" },
                { label: `${pulls} 是`, value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `数字 ${pulls} 是单数还是双数？`,
                options: ["单数", "双数"],
                correctIndex: isOdd ? 0 : 1,
                feedbackCorrect: `看个位数字就能秒判：${pulls} 是${isOdd ? "单数" : "双数"}！`,
                feedbackWrong: `看个位：1、3、5、7、9 是单数，0、2、4、6、8 是双数哦！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `判断 ${pulls} 是单数还是双数！`,
                oddEvenSpec: {
                  scenario: "lamp",
                  count: pulls,
                  initialOn: false,
                  showPairs: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "推出结果",
              title: `${pulls} 是${isOdd ? "单数" : "双数"}，所以拉 ${pulls} 下后台灯是？`,
              narration: `最后一步对照规律：原本关着，拉${isOdd ? "单数" : "双数"}下，台灯现在应该是亮着还是关着？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "原状态", value: "关着" },
                { label: "次数奇偶", value: isOdd ? "单数" : "双数", tone: "teal" },
                { label: "现在状态", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `原本关着的台灯拉了 ${pulls} 下，现在是亮着还是关着？`,
                options: ["亮着 💡", "关着 🌙"],
                correctIndex: isOdd ? 0 : 1,
                feedbackCorrect: `完全正确！拉 ${pulls} 下后，台灯现在${resultText}！`,
                feedbackWrong: `单数下状态会变，双数下恢复原样，再对照一下哦！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `${pulls} 是${isOdd ? "单数" : "双数"} → 状态会改变吗？`,
                oddEvenSpec: {
                  scenario: "lamp",
                  count: pulls,
                  initialOn: false,
                  showPairs: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "揭晓与口诀",
              title: `答案揭晓：台灯现在${resultText}！`,
              narration: `拉灯开关、过河摆渡、翻卡片都是同一个道理：每 2 次抵消回原样，所以根本不用傻傻数完，直接看次数的单双就行！`,
              tipTitle: "开关单双口诀",
              tipBody: "两次抵消回原样，不用从头慢慢数；双数次数不变样，单数次数变反面！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "拉动次数", value: `${pulls} 下（${isOdd ? "单" : "双"}）` },
                { label: "最终结果", value: resultText, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `答案：连拉 ${pulls} 下后，台灯${resultText}！`,
                oddEvenSpec: {
                  scenario: "lamp",
                  count: pulls,
                  initialOn: false,
                  showPairs: true,
                  hideResult: false,
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 两两配对分糖果",
      bookPart: "A版",
      tier: "standard",
      title: "两袋糖合起来，能正好平分给 2 个小朋友吗？",
      subtitle: "理解「单 + 单 = 双」「单 + 双 = 单」的生活直觉！",
      defaultParams: { bagA: 5, bagB: 4 },
      paramDefs: [
        { key: "bagA", label: "第一袋糖数", min: 3, max: 7, step: 1, unit: "颗" },
        { key: "bagB", label: "第二袋糖数", min: 2, max: 6, step: 1, unit: "颗" },
      ],
      build: (params) => {
        const bagA = Math.max(3, params.bagA ?? 5);
        const bagB = Math.max(2, params.bagB ?? 4);
        const total = bagA + bagB;
        const canSplit = total % 2 === 0;
        const aOdd = bagA % 2 === 1;
        const bOdd = bagB % 2 === 1;

        return {
          problemStatement: `妈妈买了两袋糖果，第一袋有 ${bagA} 颗，第二袋有 ${bagB} 颗。把两袋倒在一起，能正好平分给 2 个小朋友（不切开糖果）吗？`,
          formulas: [
            {
              id: "oe-v1-1",
              latex: `${bagA} + ${bagB} = ${total}\\text{ (颗)}`,
              comment: "两袋糖果合起来的总颗数",
            },
            {
              id: "oe-v1-2",
              latex: `\\text{${aOdd ? "单数" : "双数"}} + \\text{${bOdd ? "单数" : "双数"}} = \\text{${canSplit ? "双数（能平分）" : "单数（落单 1 颗，不能平分）"}}`,
              comment: "只有双数才能两两配对、正好平分给 2 人",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: `${bagA} 颗和 ${bagB} 颗倒在一起，两两配对会剩落单的吗？`,
              narration: `想要平分给 2 个小朋友，就相当于把所有糖果「两颗两颗拉手配对」，一人拿一对里的 1 颗！点画布下方按钮拉手配对看看！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第一袋", value: `${bagA} 颗（${aOdd ? "单" : "双"}）` },
                { label: "第二袋", value: `${bagB} 颗（${bOdd ? "单" : "双"}）` },
                { label: "能不能平分", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `一共 ${total} 颗糖，点下方按钮两两配对看看有没有落单！`,
                oddEvenSpec: {
                  scenario: "candies",
                  count: total,
                  showPairs: false,
                  hideResult: true,
                },
              },
            },
            {
              tag: "先求总糖数",
              title: `两袋合起来一共多少颗糖？`,
              narration: `第一袋 ${bagA} 颗，第二袋 ${bagB} 颗，先把两袋合起来算一算总数！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "两袋合计", value: "? 颗", tone: "coral" },
                { label: "能否平分", value: "?" },
              ],
              checkpoint: numberCheckpoint(
                `两袋糖合起来一共有多少颗？`,
                total,
                " 颗",
                `${bagA} + ${bagB} = ${total} 颗糖！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `两袋合起来共 ${total} 颗糖果`,
                oddEvenSpec: {
                  scenario: "candies",
                  count: total,
                  showPairs: false,
                  hideResult: true,
                },
              },
            },
            {
              tag: "看落单秘密",
              title: "两颗两颗拉手配对后，有没有落单的糖果？",
              narration: `观察配对结果：第一袋（${aOdd ? "单数，落单 1 颗" : "双数，不落单"}）遇到第二袋（${bOdd ? "单数，落单 1 颗" : "双数，不落单"}），合起来一共 ${total} 颗，能正好平分给 2 人吗？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "总糖数", value: `${total} 颗` },
                { label: "配成几对", value: `${Math.floor(total / 2)} 对` },
                { label: "落单糖果", value: `${total % 2} 颗`, tone: "coral" },
              ],
              checkpoint: {
                question: `${total} 颗糖能正好平分给 2 个小朋友吗？`,
                options: ["能，刚好平分", "不能，会多出 1 颗落单"],
                correctIndex: canSplit ? 0 : 1,
                feedbackCorrect: canSplit
                  ? `太棒了！${total} 是双数，刚好配成 ${total / 2} 对，每人 ${total / 2} 颗！`
                  : `火眼金睛！${total} 是单数，配成 ${Math.floor(total / 2)} 对后还落单 1 颗，不能平分！`,
                feedbackWrong: `看画布最后那颗糖果有没有小伙伴跟它配对哦！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `两两配对：${canSplit ? "全部成双成对！" : "最后有 1 颗红色落单糖！"}`,
                oddEvenSpec: {
                  scenario: "candies",
                  count: total,
                  showPairs: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "归纳加法奇偶",
              title: "不用算具体得数，也能预言单双！",
              narration: `想一想：两袋都是单数时，各自落单的那 1 颗刚好凑成一对，所以「单 + 单 = 双」！而一单一双时，那 1 颗孤零零的还是找不到伴，所以「单 + 双 = 单」！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "奇偶规律", value: `${aOdd ? "单" : "双"} + ${bOdd ? "单" : "双"} = ${canSplit ? "双" : "单"}`, tone: "teal" },
                { label: "结论", value: canSplit ? "能平分" : "不能平分", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `奇偶规律：${aOdd ? "单" : "双"} + ${bOdd ? "单" : "双"} = ${canSplit ? "双" : "单"}`,
                oddEvenSpec: {
                  scenario: "candies",
                  count: total,
                  showPairs: true,
                  hideResult: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: `答案：${canSplit ? "能正好平分" : "不能正好平分（会剩 1 颗）"}！`,
              narration: `记住单双数相加的小秘密，以后看到大数字不用加完也能瞬间判断单双！`,
              tipTitle: "单双相加口诀",
              tipBody: "双加双得双，单加单变双（两颗落单牵成对）；只有单加双，结果才是单！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总糖数", value: `${total} 颗` },
                { label: "最终结论", value: canSplit ? "能平分 ✓" : "不能平分 ✗", tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `答案：${total} 颗糖${canSplit ? "能" : "不能"}平分给 2 个小朋友！`,
                oddEvenSpec: {
                  scenario: "candies",
                  count: total,
                  showPairs: true,
                  hideResult: false,
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 翻杯子不变量",
      bookPart: "B版",
      tier: "challenge",
      title: "3 个杯子朝下，每次翻 2 个，能全部翻朝上吗？",
      subtitle: "体验奥数最迷人的「奇偶不变量」：怎么翻，朝上的杯子数永远是双数！",
      defaultParams: { cups: 3 },
      paramDefs: [],
      build: () => {
        return {
          problemStatement: `桌上有 3 个杯子，杯口全部朝下。规定每次必须同时翻转任意 2 个杯子。问：经过若干次翻转后，能不能让 3 个杯子的杯口全部朝上？`,
          formulas: [
            {
              id: "oe-v2-1",
              latex: `\\text{每次翻 2 个，朝上个数变化为 } +2、0\\text{ 或 } -2`,
              comment: "每次变化量都是双数，不会改变奇偶性！",
            },
            {
              id: "oe-v2-2",
              latex: `\\text{初始 } 0\\text{ 个朝上（双数）} \\neq 3\\text{ 个朝上（单数）} \\Rightarrow \\text{不可能！}`,
              comment: "双数永远变不成单数 3",
            },
          ],
          steps: teachingSteps([
            {
              tag: "动手试翻",
              title: "先自己动手翻一翻：你能把 3 个杯子全翻朝上吗？",
              narration: `点画布下方「翻 #1 和 #2」「翻 #2 和 #3」「翻 #1 和 #3」三个按钮亲自挑战！翻几次之后观察一下：朝上的杯子个数总是几？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "初始朝上", value: "0 个（双数）", tone: "blue" },
                { label: "每次翻转", value: "2 个杯子" },
                { label: "目标朝上", value: "3 个（单数）", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `挑战一下：点下方按钮每次翻 2 个，能全部翻朝上吗？`,
                oddEvenSpec: {
                  scenario: "cups",
                  count: 3,
                  hideResult: true,
                },
              },
            },
            {
              tag: "盯紧变化量",
              title: "每次翻 2 个杯子，朝上的杯子数量可能怎样变化？",
              narration: `分三种情况看：① 翻 2 个朝下的 → 朝上多 2 个（+2）；② 翻 2 个朝上的 → 朝上少 2 个（−2）；③ 翻 1 上 1 下 → 朝上个数不变（0）！发现这三个数字的共同点了吗？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "可能变化", value: "+2 / 0 / −2", tone: "teal" },
                { label: "变化奇偶", value: "全都是双数" },
              ],
              checkpoint: {
                question: "每次同时翻 2 个杯子，朝上杯子的个数能不能正好 +1 或 −1？",
                options: ["可以，每次能多 1 个", "不可能，只能 +2、−2 或不变"],
                correctIndex: 1,
                feedbackCorrect: "神发现！每次变化量都是双数（+2、0、−2），绝不可能只变 1 个！",
                feedbackWrong: "试一试三种翻法：2 下变 2 上(+2)、2 上变 2 下(−2)、1 上 1 下互换(不变)，都是双数哦！",
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `每次翻 2 个 → 朝上杯数只可能 +2、0 或 −2！`,
                oddEvenSpec: {
                  scenario: "cups",
                  count: 3,
                  hideResult: true,
                },
              },
            },
            {
              tag: "锁定不变量",
              title: "开始有 0 个朝上（双数），翻完后朝上个数永远是单数还是双数？",
              narration: `0 是双数，双数加上双数（或减双数）永远还是双数！所以无论翻 10 次还是 1000 次，朝上的杯子只可能是 0 个或 2 个！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "开始朝上", value: "0 个（双数）" },
                { label: "翻后朝上", value: "只能 0 或 2 个", tone: "teal" },
                { label: "能变成 3 吗", value: "?" },
              ],
              checkpoint: {
                question: "经过若干次翻转，能不能让 3 个杯子全部朝上？",
                options: ["能，多翻几次就行", "绝对不能，因为 3 是单数而朝上永远是双数"],
                correctIndex: 1,
                feedbackCorrect: "太厉害了！你已经掌握了高年级竞赛都在用的「奇偶不变量」思维！",
                feedbackWrong: "0 加减 2 永远是双数（0 或 2），而目标 3 是单数，所以永远到不了哦！",
              },
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `不变量锁定：朝上个数永远是双数（0 或 2）！`,
                oddEvenSpec: {
                  scenario: "cups",
                  count: 3,
                  hideResult: false,
                },
              },
            },
            {
              tag: "思维延伸",
              title: "如果一开始有 4 个杯子全朝下，每次翻 2 个呢？",
              narration: `如果是 4 个杯子全朝下，目标 4 是双数！第 1 次翻 #1#2，第 2 次翻 #3#4，2 次就全朝上啦！区别全在于目标数量是单数还是双数！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "3 个杯子", value: "不可能（单数）", tone: "coral" },
                { label: "4 个杯子", value: "2 次搞定（双数）", tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `奇数 3 个永远不行，偶数 4 个 2 次就行！`,
                oddEvenSpec: {
                  scenario: "cups",
                  count: 3,
                  hideResult: false,
                },
              },
            },
            {
              tag: "口诀收官",
              title: "答案：不可能全部朝上！",
              narration: `不要傻傻试一万次，先找「操作中永远不变的单双性」，一秒就能证明行不行！`,
              tipTitle: "奇偶不变量口诀",
              tipBody: "每次翻俩变双数，单双性质永不变；开头双数变不单，三杯全上不可能！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "不变量", value: "朝上个数恒为双数" },
                { label: "最终结论", value: "不可能", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "odd-even",
                annotation: `答案：3 个杯子不可能全部翻朝上！`,
                oddEvenSpec: {
                  scenario: "cups",
                  count: 3,
                  hideResult: false,
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "ferry-odd-even",
      modeLabel: "经典变式 · 多过程 · 渡河往返奇偶判断",
      bookPart: "A版",
      tier: "standard",
      title: "小船从南岸出发来回渡河 11 次：最后停在南岸还是北岸？",
      subtitle: "把拉台灯开关的奇偶本领搬到过河上！第 1、3、5 次（单数次）在彼岸，第 2、4、6 次（双数次）回原地！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一只渡船最初停在河的南岸，船夫把乘客一次次从南岸摆渡到北岸、再从北岸摆渡回南岸。如果一共渡河 11 次，最后小船停在南岸还是北岸？",
        formulas: [
          { id: "f1", latex: "\\text{第 }1, 3, 5,\\dots\\text{（单数次）}\\implies \\text{北岸（对岸）}", comment: "每渡单数次就离开出发岸到达对岸" },
          { id: "f2", latex: "\\text{第 }2, 4, 6,\\dots\\text{（双数次）}\\implies \\text{南岸（原岸）}", comment: "每渡双数次正好一去一回回到原岸" },
          { id: "f3", latex: "11\\text{ 是单数} \\implies \\text{最后停在北岸}", comment: "不用死数 11 次，看奇偶性一秒判断！" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "小船从南岸出发，一共来回渡河 11 次，最后停在哪一岸？",
            narration:
              "这次从拉台灯开关变成了小船过河！小船起初停在南岸：第 1 次划到北岸，第 2 次划回南岸，第 3 次又划到北岸……一共渡河 11 次，不掰手指头也能一眼判断它在哪一岸吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "出发岸 / 次数", value: "南岸 / 11 次" },
              { label: "最终停靠", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始条件：小船从南岸出发，来回渡河 11 次，最后停在哪一岸？",
              cards: [
                { id: "s0", text: "起点：南岸", tone: "teal" },
                { id: "s1", text: "渡 11 次 → ?", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "试前 4 次找规律",
            title: "先试前 4 次：1次北、2次南、3次北、4次南，双数次全在哪？",
            narration:
              "像拉台灯一样列出前 4 次：第 1 次到北岸，第 2 次回南岸，第 3 次到北岸，第 4 次又回南岸！看一看：第 2、4、6、8、10 次（双数次）渡完后，小船全停在哪一岸？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "前 4 次位置", value: "北、南、北、南", tone: "teal" },
              { label: "第 10 次位置", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "小船从南岸出发，渡完第 10 次（双数次）后，停在哪一岸？",
              options: ["南岸（出发岸）", "北岸（对岸）", "河正中间"],
              correctIndex: 0,
              feedbackCorrect: "太棒了！每 2 次正好一去一回，10 是双数（5 个来回），一定回到出发的南岸！",
              feedbackWrong: "2 次回南岸、4 次回南岸……10 是双数，正好 5 个完整来回，回到哪里？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "单数次（1,3,5…）到北岸；双数次（2,4,6…）回南岸！",
              rows: [
                { label: "第 1 次 → 北岸，第 3 次 → 北岸（单数次）", badge: "在对岸", active: true },
                { label: "第 2 次 → 南岸，第 4 次 → 南岸（双数次）", badge: "回原岸", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "11 是单数还是双数？渡完第 11 次小船停在哪一岸？",
            narration:
              "第 10 次正好回到南岸，第 11 次再划过河去——而且 11 本身是单数！最后小船停在哪一岸？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "11 的奇偶性", value: "单数（奇数）", tone: "teal" },
              { label: "最终停靠", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从南岸出发渡河 11 次后，小船最后停在哪一岸？",
              options: ["南岸", "北岸"],
              correctIndex: 1,
              feedbackCorrect: "全对！11 是单数，所以小船最后稳稳停在北岸！",
              feedbackWrong: "10 次回到南岸，第 11 次从南岸划过去就到了北岸！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "第 10 次回南岸 → 第 11 次（单数）停在 ?",
              cards: [
                { id: "c10", text: "第 10 次：南岸", tone: "teal" },
                { id: "c11", text: "第 11 次：?", tone: "coral" },
              ],
            },
          },
          {
            step: 4,
            tag: "周期互验",
            title: "用周期余数也能验算：11 ÷ 2 = 5 个来回……余 1 次！",
            narration:
              "5 个完整来回让船回到南岸，余下的 1 次把它送到了北岸！拉开关、渡河、跳格往返，背后全都是同一个奇偶交替模型！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "11 ÷ 2", value: "5 来回余 1", tone: "teal" },
              { label: "最终位置", value: "北岸 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "5 个来回回到南岸 + 余 1 次到达北岸 ✓",
              rows: [
                { label: "11 = 2 × 5 + 1（单数次）", badge: "停在北岸 ✓", active: true },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最后小船停在北岸！",
            narration:
              "不管题目问渡河 11 次还是 99 次，只要看次数的单双就能一秒破案！",
            tipTitle: "往返交替奇偶口诀",
            tipBody: "两点来回反复走，偶数次必回原地，奇数次必在对面！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "单数次", value: "北岸（对岸）", tone: "coral" },
              { label: "双数次", value: "南岸（原岸）", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "11 次（单数）→ 停在北岸 ✓",
              rows: [
                { label: "南岸出发 → 渡河 11 次", badge: "停在北岸 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "sum-diff-same-parity",
      modeLabel: "拓展拔高 · 藏条件 · 和差同奇偶不可能判定",
      bookPart: "B版",
      tier: "challenge",
      title: "15 颗糖分给哥弟，哥哥比弟弟多 4 颗：能整颗分成功吗？",
      subtitle: "不硬试也能秒判“能不能”！两数之和与两数之差永远同奇同偶，一奇一偶直接判不可能！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "妈妈把 15 颗完整的糖果分给哥哥和弟弟两人，要求哥哥分到的糖果比弟弟正好“多 4 颗”（不能把糖掰成半颗）。能办到吗？为什么？",
        formulas: [
          { id: "f1", latex: "\\text{拿走多出的 4 颗后剩下：}15 - 4 = 11\\text{（颗，是单数）}", comment: "把多出的 4 颗先给哥哥，剩下 11 颗要平分给两人" },
          { id: "f2", latex: "11\\text{ 是单数，不能平均分成两个整数} \\implies \\text{办不到！}", comment: "和(15)是奇数、差(4)是偶数，和与差奇偶不同，一定无整数解" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题猜想",
            title: "总共 15 颗糖，想让哥哥比弟弟多 4 颗，先猜猜能分出来吗？",
            narration:
              "这次问的是“能不能办到”！总共 15 颗糖，哥哥要比弟弟多 4 颗，且不能掰半颗。试着像和差问题那样想：先把哥哥多出来的 4 颗放进哥哥手里，剩下的糖还能平分给哥弟俩吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "总数 / 差", value: "15 颗 / 多 4 颗" },
              { label: "能否办到", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始条件：共 15 颗整糖，哥哥比弟弟多 4 颗，能不能分出来？",
              cards: [
                { id: "t", text: "总和 15 (单数)", tone: "coral" },
                { id: "d", text: "相差 4 (双数)", tone: "teal" },
                { id: "q", text: "能分吗？", tone: "blue" },
              ],
            },
          },
          {
            step: 2,
            tag: "拿走多出段检验",
            title: "先给哥哥 4 颗，手里还剩 15 − 4 = 11 颗！11 颗能平均分成 2 份吗？",
            narration:
              "按二年级和差问题的方法：先拿走多出的 4 颗给哥哥，剩下 15 − 4 = 11 颗必须一模一样平分给哥哥和弟弟！但是 11 是单数还是双数，能整颗平分成两半吗？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "拿走 4 颗后剩", value: "11 颗", tone: "coral" },
              { label: "能否整颗平分", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "剩下 11 颗完整糖果要平分给哥哥和弟弟两人，能平分吗？",
              options: ["能，每人 5 颗", "不能，11 是单数平分会多出 1 颗", "能，每人 6 颗"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！11 是单数，平分给 2 人每人 5 颗还多 1 颗（5.5 颗），不掰开绝对办不到！",
              feedbackWrong: "试一试 5 + 5 = 10（少了 1 颗），6 + 6 = 12（多了 1 颗），11 是单数没法整颗平分！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "15 − 4 = 11 颗（单数），没法整颗平分成 2 份！",
              rows: [
                { label: "先给哥哥 4 颗，剩余 15 − 4 = 11 颗", badge: "11 是单数！", active: true },
                { label: "尝试平分：5 + 5 = 10（不够），6 + 6 = 12（超了）", badge: "无法平分 ✕" },
              ],
            },
          },
          {
            step: 3,
            tag: "悟出和差同奇偶",
            title: "把哥哥多 4 颗改成多 3 颗（或 5 颗）行不行？发现惊人规律！",
            narration:
              "看！如果差改成奇数 3 颗：15 − 3 = 12（双数），平分每人 6 颗，弟弟 6 颗、哥哥 9 颗，立刻分成功！为什么？因为任何两个整数，它们的“和”和“差”的奇偶性一定怎么样？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "原题(和15差4)", value: "办不到 ✕", tone: "coral" },
              { label: "和与差奇偶关系", value: "?", tone: "teal" },
            ],
            checkpoint: {
              question: "任意两个整数的“和”与“差”，它们的奇偶性有什么铁律？",
              options: ["一定同奇同偶（同为单数或同为双数）", "总是一个单数一个双数", "没有规律"],
              correctIndex: 0,
              feedbackCorrect: "绝妙！两个整数的和与差永远同奇同偶！本题和 15（单）与差 4（双）矛盾，一秒判不可能！",
              feedbackWrong: "随便试几对：9+6=15(单)、9−6=3(单)；8+4=12(双)、8−4=4(双)——永远同奇同偶！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "和差同奇偶：单+单=双、单−单=双；单+双=单、单−双=单！",
              rows: [
                { label: "9 + 6 = 15（单），9 − 6 = 3（单）", badge: "同为单数 ✓", active: true },
                { label: "8 + 4 = 12（双），8 − 4 = 4（双）", badge: "同为双数 ✓", active: true },
                { label: "本题：和 = 15（单），差 = 4（双）", badge: "奇偶打架 ✕", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "枚举彻底死心",
            title: "把所有和是 15 的分法全排出来，看看差全都是单数！",
            narration:
              "14+1(差13)、13+2(差11)、12+3(差9)、11+4(差7)、10+5(差5)、9+6(差3)、8+7(差1)——差从 13 到 1 全都是单数，永远不可能出现双数 4！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "所有可能的差", value: "1,3,5,7,9,11,13", tone: "teal" },
              { label: "结论", value: "办不到 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "和为 15 时，两数之差只能是 1, 3, 5, 7, 9, 11, 13，不可能是 4 ✓",
              cards: [
                { id: "a", text: "8 与 7 (差1)", tone: "teal" },
                { id: "b", text: "9 与 6 (差3)", tone: "teal" },
                { id: "c", text: "10 与 5 (差5)", tone: "teal" },
                { id: "d", text: "无差 4 ✕", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：办不到！因为和(15)与差(4)奇偶性不同！",
            narration:
              "掌握“和差同奇偶”这把尚方宝剑，以后做和差问题或竞赛证明题，一眼就能识破“不可能”的陷阱！",
            tipTitle: "和差同奇偶口诀",
            tipBody: "两数之和与两数之差，永远同单或同双！一单一双直接判不可能！（相关母题：二年级和差问题）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "和 / 差", value: "15(单) / 4(双)", tone: "teal" },
              { label: "判定结论", value: "办不到", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "和差同奇偶 → 15 颗糖不能分出差 4 颗 ✓",
              rows: [
                { label: "和 = 15（单数）vs 差 = 4（双数）", badge: "办不到 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
  ],
};
