import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const queueOverlapLesson: MathLesson = {
  id: "queue-overlap",
  chapterId: "g2-whole-thinking",
  chapterTitle: "整体思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 1 讲",
  title: "排队与方阵问题（重叠计数与二维阵列）",
  summary:
    "排队画小人对齐位置，千万别漏算主角自己，也别重复数两次！二维方阵先横后竖，把十字补成方阵！",
  engine: "early-book",
  keywords: ["排队问题", "第几", "之间几人", "方阵", "二维排队", "重叠计数"],
  editionMappings: EDITION_MAPPINGS["queue-overlap"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 双向报数",
      bookPart: "A版",
      tier: "base",
      title: "从前往后第 7 个，从后往前第 9 个",
      subtitle: "两次都数到了小明自己！怎么把多算的 1 次减掉？",
      defaultParams: { fromFront: 7, fromBack: 9 },
      paramDefs: [
        { key: "fromFront", label: "从前往后第几个", min: 4, max: 10, step: 1, unit: "个" },
        { key: "fromBack", label: "从后往前第几个", min: 5, max: 11, step: 1, unit: "个" },
      ],
      build: (params) => {
        const fromFront = params.fromFront ?? 7;
        const fromBack = params.fromBack ?? 9;
        const rawSum = fromFront + fromBack;
        const total = rawSum - 1;
        const before = fromFront - 1;
        const after = fromBack - 1;

        const scene = (phase: number) => ({
          kind: "early-book" as const,
          mode: "queue" as const,
          phase,
          facts: [`从前数第 ${fromFront} 个`, `从后数第 ${fromBack} 个`],
          middleLabel: "两次合计人次",
          middleValue: `${rawSum} 人次`,
          finalValue: `${total} 人`,
          queueSegments: {
            before,
            target: "小明",
            after,
            reverseCount: true,
          },
        });

        return {
          problemStatement: `小朋友排成一排做操。从前往后数，小明排在第 ${fromFront} 个；从后往前数，小明排在第 ${fromBack} 个。这一排一共有多少名小朋友？`,
          formulas: [
            {
              id: "qo-1",
              latex: `${fromFront} + ${fromBack} = ${rawSum}\\text{ (人次)}`,
              comment: "从前数和从后数，都把小明算进去了",
            },
            {
              id: "qo-2",
              latex: `${rawSum} - 1 = ${total}\\text{ (人)}`,
              comment: "小明被多算了 1 次，减掉 1 才是真实总人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画人",
              title: "从前数第 7 个和前面有 7 人一样吗？小明被数进去了吗？",
              narration: `红衣服的是小明！从前往后数到小明是第 ${fromFront} 个（连小明前面的人带小明自己一共有 ${fromFront} 人），从后往前数到小明是第 ${fromBack} 个（也包含小明自己）。先猜一猜：如果直接把 ${fromFront} + ${fromBack}，小明被数了几次？`,
              tipTitle: "画图法宝",
              tipBody: "排队题目容易重复或漏人，先标出主角位置再数段数！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "从前数", value: `第 ${fromFront} 个` },
                { label: "从后数", value: `第 ${fromBack} 个` },
                { label: "小明被数", value: "? 次", tone: "coral" },
                { label: "总人数", value: "? 人" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "看清重复",
              title: "逐个点数看一看：为什么不能直接用相加的结果？",
              narration: `左边这段 ${fromFront} 人包括了小明，右边这段 ${fromBack} 人也包括了小明！请问小明一共被数了几次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "前段含小明", value: `${fromFront} 人` },
                { label: "后段含小明", value: `${fromBack} 人` },
                { label: "重复情况", value: "? 次", tone: "coral" },
              ],
              checkpoint: {
                question: "从前往后数一次，从后往前又数一次，小明一共被数了几次？",
                options: ["只数了 1 次", "被数了 2 次（多算了 1 次）", "1 次也没数"],
                correctIndex: 1,
                feedbackCorrect: "火眼金睛！两次数数都把小明算在里面，所以他被数了 2 次！",
                feedbackWrong: "数到第几名时，「第几个」是包含主角自己的，两边都数就数了 2 次哦！",
              },
              sceneState: scene(1),
            },
            {
              tag: "先加起来",
              title: `如果先把 ${fromFront} 和 ${fromBack} 加起来，一共数出几人次？`,
              narration: `先把两段报数合起来，算一算一共有多少“人次”（里面多算了 1 次小明）？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "两次相加", value: "? 人次", tone: "blue" },
                { label: "总人数", value: "? 人" },
              ],
              checkpoint: numberCheckpoint(
                `${fromFront} + ${fromBack} 一共数出多少人次？`,
                rawSum,
                " 人次",
                `${fromFront} + ${fromBack} = ${rawSum} 人次！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "去掉重复",
              title: `一共数出 ${rawSum} 人次，减掉多算的 1 次小明，共几人？`,
              narration: `既然小明被多算了 1 次，只要从 ${rawSum} 里减掉 1，就能得到这一排真正的人数！算一算共有多少人？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两次合计", value: `${rawSum} 人次` },
                { label: "减多算小明", value: "−1" },
                { label: "总人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `减去多算的 1 次小明，这一排一共有多少人？`,
                total,
                " 人",
                `${rawSum} − 1 = ${total} 人！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验证与回顾",
              title: "用「前 + 我 + 后」再数一遍验算！",
              narration: `小明前面有 ${before} 人，后面有 ${after} 人，加上小明自己 1 人：${before} + 1 + ${after} = ${total} 人，两种方法结果完全一样！`,
              tipTitle: "双向报数口诀",
              tipBody: "从前第几加从后第几，主角被算两次；别忘减掉多算的 1，总人数就是它！相关母题：容斥原理（重叠减 1）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小明前面", value: `${before} 人` },
                { label: "小明后面", value: `${after} 人` },
                { label: "总人数", value: `${total} 人`, tone: "coral" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换问 · 之间几人",
      bookPart: "A版",
      tier: "standard",
      title: "排第 5 和排第 14，两人之间有几人？",
      subtitle: "和母题相比，这次不求全队总数，改为只求两人「中间夹着」几人！",
      defaultParams: { pos1: 5, between: 8 },
      paramDefs: [
        { key: "pos1", label: "小明排第几", min: 3, max: 7, step: 1, unit: "名" },
        { key: "between", label: "中间隔几人", min: 4, max: 9, step: 1, unit: "人" },
      ],
      build: (params) => {
        const pos1 = params.pos1 ?? 5;
        const between = params.between ?? 8;
        const pos2 = pos1 + between + 1;
        const diff = pos2 - pos1;

        const scene = (phase: number) => ({
          kind: "early-book" as const,
          mode: "queue" as const,
          phase,
          facts: [`小明第 ${pos1}`, `小红第 ${pos2}`],
          middleLabel: `到小红共比小明多`,
          middleValue: `${diff} 人`,
          finalValue: `${between} 人`,
          queueSegments: {
            before: pos1 - 1,
            target: "小明",
            between,
            secondTarget: "小红",
            after: 2,
            hideBetween: phase < 4,
          },
        });

        return {
          problemStatement: `小朋友们排队买票。从前面数，小明排在第 ${pos1} 个，小红排在第 ${pos2} 个。请问小明和小红「之间」有多少个小朋友？`,
          formulas: [
            {
              id: "qov1-1",
              latex: `${pos2} - ${pos1} = ${diff}\\text{ (人)}`,
              comment: "去掉小明和前面的人，剩下「中间的人 + 小红」",
            },
            {
              id: "qov1-2",
              latex: `${diff} - 1 = ${between}\\text{ (人)}`,
              comment: "再减去右端的小红自己，得到两人之间的人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "理解题意",
              title: `问两人「之间」有几人，包不包括小明和小红？`,
              narration: `和上一题「求整排总人数」不同，这回只问小明（第 ${pos1}）和小红（第 ${pos2}）中间夹着几个人！先想一想：“两人之间”的意思，包不包括小明和小红他俩自己？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小明位置", value: `第 ${pos1} 个` },
                { label: "小红位置", value: `第 ${pos2} 个` },
                { label: "之间人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "求小明和小红「之间」有几个人，包不包括小明和小红？",
                options: ["都不包括", "只包括小红", "两个都包括"],
                correctIndex: 0,
                feedbackCorrect: "太准了！“之间”就像夹在两块饼干中间的夹心，两边的人都不算！",
                feedbackWrong: "“之间”只算夹在两人中间的小伙伴，两头的主角都不能算进去哦！",
              },
              sceneState: scene(0),
            },
            {
              tag: "先减前面",
              title: `用 ${pos2} − ${pos1} = ? 算出的是哪一部分的人数？`,
              narration: `我们先从第 ${pos2} 个里减掉到小明为止的前 ${pos1} 个人。算一算 ${pos2} − ${pos1} 等于几？注意看看图上剩下的是谁！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: `${pos2} − ${pos1}`, value: "? 人", tone: "blue" },
                { label: "里面还包含", value: "中间 + 小红" },
              ],
              checkpoint: numberCheckpoint(
                `${pos2} − ${pos1} 等于多少？`,
                diff,
                " 人",
                `${pos2} − ${pos1} = ${diff} 人。但注意这 ${diff} 人里还带着小红自己呢！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "发现带小红",
              title: `留下的 ${diff} 人里还多算着小红！还要请走谁？`,
              narration: `刚刚用 ${pos2} − ${pos1} = ${diff}，相当于把第 1 号到第 ${pos1} 号连同小明一起请走了！可是看图：剩下的这 ${diff} 个人最右边还站着小红呢！要想只留“中间夹着的小朋友”，还要再请走几个人？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "切掉小明及以前", value: `剩 ${diff} 人` },
                { label: "还要减掉小红", value: "−1" },
                { label: "之间人数", value: "? 人", tone: "coral" },
              ],
              sceneState: scene(2),
            },
            {
              tag: "算出之间",
              title: `把小红也扣掉后，小明和小红之间有几人？`,
              narration: `从 ${diff} 人里再减去右端的小红自己，算一算他们俩之间真正夹着几个小朋友？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "中间+小红", value: `${diff} 人` },
                { label: "减掉小红", value: "−1" },
                { label: "之间人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `再减掉 1 个小红，两人之间一共有几人？`,
                between,
                " 人",
                `${diff} − 1 = ${between} 人！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验证与回顾",
              title: `从第 ${pos1 + 1} 个数到第 ${pos2 - 1} 个，一个个数清验算！`,
              narration: `我们拉开中间的帘子，把夹在中间的小伙伴逐个请出来数一遍：第 ${pos1 + 1} 到第 ${pos2 - 1} 个，正好一共有 ${between} 个人！`,
              tipTitle: "之间几人口诀",
              tipBody: "求两人之间有几人，大数减小数再减 1；头尾主角都不算，夹心人数最清晰！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小明 / 小红", value: `第${pos1} / 第${pos2}` },
                { label: "之间人数", value: `${between} 人`, tone: "coral" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "经典变式 · 加维度 · 二维方阵",
      bookPart: "A版",
      tier: "standard",
      title: "前后左右都有人：做操方阵共几人？",
      subtitle: "从「一排」升级为「多排多列」：先画十字图，再补全成完整方阵！",
      defaultParams: { sideOffset: 3 },
      paramDefs: [
        { key: "sideOffset", label: "四周各站几人", min: 2, max: 4, step: 1, unit: "人" },
      ],
      build: (params) => {
        const offset = params.sideOffset ?? 3;
        const perLine = offset + 1 + offset;
        const total = perLine * perLine;

        const scene = (phase: number) => ({
          kind: "early-book" as const,
          mode: "queue" as const,
          phase,
          facts: [
            `小艾前面、后面各有 ${offset} 人`,
            `左边、右边各有 ${offset} 人`,
          ],
          middleLabel: "每行人数",
          middleValue: `${perLine} 人`,
          secondMiddleLabel: "每列（共几排）",
          secondMiddleValue: `${perLine} 排`,
          finalValue: `${total} 人`,
          queueGrid: {
            target: "小艾",
            front: offset,
            back: offset,
            left: offset,
            right: offset,
            firstAxis: "horizontal" as const,
            axis1Label: "这一行",
            axis2Label: "这一列",
            unit1: "人",
            unit2: "排",
          },
        });

        return {
          problemStatement: `同学们排成一个整齐的长方形（正方形）队列做广播操。小艾站在里面，她的前面、后面、左边、右边都各有 ${offset} 名同学。做操的队伍一共有多少名同学？`,
          formulas: [
            {
              id: "qov2-1",
              latex: `${offset} + 1 + ${offset} = ${perLine}\\text{ (人)}`,
              comment: "先算横向一排（左 + 小艾 + 右）有多少人",
            },
            {
              id: "qov2-2",
              latex: `${offset} + 1 + ${offset} = ${perLine}\\text{ (排)}`,
              comment: "再算纵向一列（前 + 小艾 + 后）有多少排",
            },
            {
              id: "qov2-3",
              latex: `${perLine} \\times ${perLine} = ${total}\\text{ (人)}`,
              comment: "每排人数 × 排数 = 方阵总人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "十字方位图",
              title: "先画十字图：小艾的前后左右各站了几人？",
              narration: `前两题都在一条直线上排队，这次升级成「横竖交错的二维方阵」！先把小艾放在中间，她的前面、后面、左边、右边各站 ${offset} 个人，先别急着猜总数，我们先沿着小艾所在的「横着这一排」看一看！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "左 / 右各有", value: `${offset} / ${offset} 人` },
                { label: "前 / 后各有", value: `${offset} / ${offset} 人` },
                { label: "每排人数", value: "? 人", tone: "coral" },
                { label: "总人数", value: "? 人" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "先算一排",
              title: `看横向这 1 排：左边 ${offset} 人、右边 ${offset} 人，一共几人？`,
              narration: `把小艾左边的人、小艾自己、右边的人合起来，这一排一共站了多少个小朋友？千万别漏掉小艾自己哦！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "左边 / 右边", value: `${offset} / ${offset} 人` },
                { label: "中间主角", value: "小艾 1 人" },
                { label: "每排人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小艾左边 ${offset} 人、右边 ${offset} 人，加上小艾自己，一排有几人？`,
                perLine,
                " 人",
                `${offset} + 1 + ${offset} = ${perLine} 人！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "再算几排",
              title: `每排站 ${perLine} 人！再看纵向这一列，一共有几排？`,
              narration: `横向算好了，每排都是 ${perLine} 人！现在看竖着这一列：小艾前面有 ${offset} 排，后面也有 ${offset} 排，加上小艾自己所在的这一排，一共有几排？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每排人数", value: `${perLine} 人`, tone: "teal" },
                { label: "前面 / 后面", value: `${offset} / ${offset} 排` },
                { label: "一共有几排", value: "? 排", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小艾前面 ${offset} 人、后面 ${offset} 人，纵向一共有几排？`,
                perLine,
                " 排",
                `${offset} + 1 + ${offset} = ${perLine} 排！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "补全方阵",
              title: `把十字补成完整方阵：${perLine} 排，每排 ${perLine} 人，共几人？`,
              narration: `太神奇了！把空位全部站满小朋友，这就是一个整齐的 ${perLine} 排 × ${perLine} 人的方阵！算一算一共有多少名同学？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "每排人数", value: `${perLine} 人`, tone: "teal" },
                { label: "总排数", value: `${perLine} 排`, tone: "teal" },
                { label: "方阵总人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${perLine} 排，每排 ${perLine} 人，做操的一共有多少名同学？`,
                total,
                " 人",
                `${perLine} × ${perLine} = ${total} 人！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验证与回顾",
              title: "十字变方阵成功，记牢二维排队口诀！",
              narration: `一共 ${total} 名同学！下次碰到“前几后几、左几右几”的方阵题，先横着加 1 算每排，再竖着加 1 算几排，最后乘起来就大功告成！`,
              tipTitle: "二维方阵口诀",
              tipBody: "先算横排左加右加 1，再算竖列前加后加 1；每排人数乘以排数，方阵总数立刻出！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "每排人数", value: `${perLine} 人`, tone: "teal" },
                { label: "总排数", value: `${perLine} 排`, tone: "teal" },
                { label: "方阵总人数", value: `${total} 人`, tone: "coral" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "拓展拔高 · 换问 · 方阵加一行一列",
      bookPart: "B版",
      tier: "challenge",
      title: "正方形方阵增加 1 行和 1 列，要补几人？",
      subtitle: "换问维度：从求原方阵总数，变成求「外面再加 1 行 1 列」要补多少人！",
      defaultParams: { side: 4 },
      paramDefs: [
        { key: "side", label: "原来每边人数", min: 3, max: 6, step: 1, unit: "人" },
      ],
      build: (params) => {
        const side = params.side ?? 4;
        const twoEdges = side + side;
        const added = twoEdges + 1;
        const newSide = side + 1;

        const scene = (phase: number) => ({
          kind: "early-book" as const,
          mode: "queue" as const,
          phase,
          facts: [
            `原方阵：${side} 行 × ${side} 列`,
            `目标：再加 1 行和 1 列变成更大方阵`,
          ],
          middleLabel: "新 1 行 + 新 1 列（不含交角）",
          middleValue: `${side} + ${side} = ${twoEdges} 人`,
          finalValue: `${added} 人`,
          squareMatrix: {
            kind: "expand-one" as const,
            side,
            hideAdded: phase === 0,
          },
        });

        return {
          problemStatement: `同学们站成一个每边 ${side} 人的正方形方阵。现在老师想给这个方阵增加 1 行和 1 列，让它变成一个更大的正方形方阵。一共需要增加多少名同学？`,
          formulas: [
            {
              id: "qov3-1",
              latex: `${side} + ${side} = ${twoEdges}\\text{ (人)}`,
              comment: `底边补 1 行 ${side} 人，右边补 1 列 ${side} 人`,
            },
            {
              id: "qov3-2",
              latex: `${twoEdges} + 1 = ${added}\\text{ (人)}`,
              comment: "别忘了行和列相交的右下角还缺 1 个交角人！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: `原方阵每边 ${side} 人，加 1 行和 1 列是不是直接补 ${side} + ${side} 人？`,
              narration: `上一题算的是方阵总人数，这一题换个问法：原方阵是 ${side} × ${side}，现在想在外面再加 1 行和 1 列，变成一个更大的正方形方阵！先直觉猜一猜：只补 ${side} + ${side} 个人，能拼成完整的正方形吗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原方阵每边", value: `${side} 人` },
                { label: "新增目标", value: "加 1 行 1 列" },
                { label: "需补总人数", value: "? 人", tone: "coral" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "先补两边",
              title: `在底边补 1 行 ${side} 人、右边补 1 列 ${side} 人，先补了多少人？`,
              narration: `看动画：我们先沿着原方阵底边贴上 ${side} 个人，再沿着右边贴上 ${side} 个人。算一算，这两条长条一共先补进了多少名同学？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "底边新行", value: `${side} 人` },
                { label: "右边新列", value: `${side} 人` },
                { label: "两长条共补", value: "? 人", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `底边补 ${side} 人、右边补 ${side} 人，两条长条一共补了几人？`,
                twoEdges,
                " 人",
                `${side} + ${side} = ${twoEdges} 人！现在抬头看看右下角！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "发现交角",
              title: "快看右下角！只补两条长条，新方阵完整吗？",
              narration: `底边 ${side} 人和右边 ${side} 人都站好了，但右下角凹进去了一块！要想变成完整的正方形方阵，右下角虚线圆圈那里还要补几个人？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "行与列两条", value: `${twoEdges} 人`, tone: "teal" },
                { label: "右下角缺口", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "补完底边 1 行和右边 1 列后，右下角交角处还差几个人才变成完整正方形？",
                options: ["还差 1 个人", "已经齐了，差 0 个人", "还差 2 个人"],
                correctIndex: 0,
                feedbackCorrect: "火眼金睛！行和列交叉的右下角正好缺 1 个红衣服的「交角人」！",
                feedbackWrong: "看看画布右下角凹进去的虚线位置，那里正好空着 1 个位置哦！",
              },
              sceneState: scene(2),
            },
            {
              tag: "合算总补",
              title: `底边 ${side} 人 + 右边 ${side} 人 + 右下交角 1 人，共需增加几人？`,
              narration: `把红衣服的「交角人」补进右下角，新正方形瞬间完整啦！把两条长条的 ${twoEdges} 人和右下角那 1 个交角人合起来，算一算一共需要增加多少名同学？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "行和列两条", value: `${twoEdges} 人`, tone: "teal" },
                { label: "补齐交角", value: "+1 人" },
                { label: "一共需补", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把交角 1 人加上，一共需要增加多少名同学？`,
                added,
                " 人",
                `${twoEdges} + 1 = ${added} 人！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验算与口诀",
              title: `用新旧方阵总人数相减验算：${newSide}×${newSide} − ${side}×${side} = ${added}！`,
              narration: `原来方阵有 ${side} × ${side} = ${side * side} 人，增加 1 行 1 列后变成 ${newSide} × ${newSide} = ${newSide * newSide} 人，正好多了 ${newSide * newSide} − ${side * side} = ${added} 人！`,
              tipTitle: "方阵加行列口诀",
              tipBody: "方阵增加一行列，原边加原边再加 1；行尾列尾有交角，千万别漏那 1 人！相关母题：容斥原理（边角重叠思维）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "原方阵总数", value: `${side * side} 人` },
                { label: "新方阵总数", value: `${newSide * newSide} 人`, tone: "teal" },
                { label: "需增加人数", value: `${added} 人`, tone: "coral" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 多过程 · 空心方阵",
      bookPart: "B版",
      tier: "challenge",
      title: "两层空心方阵（最外层每边 6 人），共几人？",
      subtitle: "多过程分层拆解：先算最外层一圈，再算往里缩一层（每边少 2 人）！",
      defaultParams: { outerSide: 6 },
      paramDefs: [
        { key: "outerSide", label: "最外层每边人数", min: 5, max: 7, step: 1, unit: "人" },
      ],
      build: (params) => {
        const outerSide = params.outerSide ?? 6;
        const outerCount = (outerSide - 1) * 4;
        const innerSide = outerSide - 2;
        const innerCount = (innerSide - 1) * 4;
        const total = outerCount + innerCount;

        const scene = (phase: number) => ({
          kind: "early-book" as const,
          mode: "queue" as const,
          phase,
          facts: [
            `2 层空心方阵，中间是空的`,
            `最外层每边 ${outerSide} 人`,
          ],
          middleLabel: "最外层一圈人数",
          middleValue: `${outerCount} 人`,
          finalValue: `${total} 人`,
          squareMatrix: {
            kind: "hollow" as const,
            side: outerSide,
            layers: 2,
            splitMode: phase >= 1 ? ("corner-overlap" as const) : ("raw" as const),
          },
        });

        return {
          problemStatement: `运动会入场，同学们排成一个 2 层空心正方形方阵（中间空着不站人），已知最外层每条边站了 ${outerSide} 名同学。这个 2 层空心方阵一共有多少名同学？`,
          formulas: [
            {
              id: "qov4-1",
              latex: `(${outerSide} - 1) \\times 4 = ${outerCount}\\text{ (人)}`,
              comment: "最外层每边先减 1 个角，再乘 4 条边避免四角重复",
            },
            {
              id: "qov4-2",
              latex: `${outerSide} - 2 = ${innerSide}\\text{ (人)}`,
              comment: "往里缩 1 层，两边各少 1 人，所以内层每边少 2 人",
            },
            {
              id: "qov4-3",
              latex: `(${innerSide} - 1) \\times 4 = ${innerCount}\\text{ (人)}, \\quad ${outerCount} + ${innerCount} = ${total}\\text{ (人)}`,
              comment: "算出内层人数，两层相加就是空心方阵总人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "认识空心方阵",
              title: `中间是空的！能直接算 ${outerSide} × ${outerSide} 吗？`,
              narration: `前面学的都是实心方阵，这次变成了中间空心的「2 层空心方阵」！我们可以像剥洋葱一样一层一层来算：先只看最外面这一圈（每边 ${outerSide} 人），4 个角会被重复数吗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "方阵层数", value: "2 层（空心）" },
                { label: "最外层每边", value: `${outerSide} 人` },
                { label: "最外层一圈", value: "? 人", tone: "coral" },
                { label: "总人数", value: "? 人" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "算最外层",
              title: `最外层每边 ${outerSide} 人，去掉重复的 4 个角，这一圈有几人？`,
              narration: `看风车 4 边分组动画！如果直接算 ${outerSide} × 4 = ${outerSide * 4}，红衣服的 4 个角会被重复数两次；像风车一样让每条边只管自己一头的角（每组 ${outerSide} − 1 = ${outerSide - 1} 人），4 组正好不重不漏！算一算最外层一圈共有多少人？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最外层每边", value: `${outerSide} 人` },
                { label: "每边去 1 角", value: `${outerSide - 1} 人` },
                { label: "最外层人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `最外层每边 ${outerSide} 人，不重不漏算一圈共有几人？`,
                outerCount,
                " 人",
                `(${outerSide} − 1) × 4 = ${outerCount} 人（或 ${outerSide}×4 − 4 = ${outerCount} 人）！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "找内层每边",
              title: `往里缩 1 层变成内圈，内圈每条边比最外层少几人？`,
              narration: `外层已经被「剥开」变淡啦！看里面亮起来的内圈：左边缩进 1 格，右边也缩进 1 格！所以内圈每条边站的人数比最外层的 ${outerSide} 人少 2 人，内层每边站几人？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "最外层人数", value: `${outerCount} 人`, tone: "teal" },
                { label: "往里缩一层", value: "左右各少 1 人" },
                { label: "内层每边", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `最外层每边 ${outerSide} 人，往里缩 1 层后内层每边站几人？`,
                innerSide,
                " 人",
                `${outerSide} − 2 = ${innerSide} 人！每往里 1 层，每边都少 2 人（一圈就少 8 人）！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "算内层与合体",
              title: `内层每边 ${innerSide} 人共有 ${innerCount} 人，两层合起来一共几人？`,
              narration: `同样用「每边减 1 乘 4」，内层有 (${innerSide} − 1) × 4 = ${innerCount} 人（正好比最外层 ${outerCount} 人少了 8 人！）。现在把最外层 ${outerCount} 人和内层 ${innerCount} 人加起来，一共几人？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "最外层人数", value: `${outerCount} 人`, tone: "teal" },
                { label: "内层人数", value: `${innerCount} 人`, tone: "teal" },
                { label: "空心方阵共", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `最外层 ${outerCount} 人加上内层 ${innerCount} 人，这个空心方阵一共几人？`,
                total,
                " 人",
                `${outerCount} + ${innerCount} = ${total} 人！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验算与口诀",
              title: `用「大实心 − 中间空心」再验算一遍！`,
              narration: `看中间空心区浮现的虚线小人：如果把中间空着的 ${outerSide - 4} × ${outerSide - 4} = ${(outerSide - 4) * (outerSide - 4)} 个位置补满，整个大正方形有 ${outerSide} × ${outerSide} = ${outerSide * outerSide} 人；减掉中间空心的 ${(outerSide - 4) * (outerSide - 4)} 人，正好也是 ${total} 人！`,
              tipTitle: "空心方阵黄金口诀",
              tipBody: "一圈人数 = (每边 − 1) × 4；往里缩一层，每边少 2、一圈少 8！相关母题：容斥原理（四角重复）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "最外层 / 内层", value: `${outerCount} / ${innerCount} 人` },
                { label: "相邻两层相差", value: "8 人", tone: "teal" },
                { label: "空心方阵总数", value: `${total} 人`, tone: "coral" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
  ],
};
