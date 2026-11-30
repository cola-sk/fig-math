import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const substitutionLesson: MathLesson = {
  id: "substitution",
  chapterId: "g2-substitution-thinking",
  chapterTitle: "代换思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 7 讲",
  title: "等量代换（天平搭桥与消元思想）",
  summary:
    "把相等的两个东西互相“替身交换”，把两种图形变成只剩一种图形，或者上下相减消掉相同项，一下子就能算出答案！",
  engine: "balance-puzzle",
  keywords: ["等量代换", "天平", "跷跷板", "图形算式", "消元思想"],
  editionMappings: EDITION_MAPPINGS["substitution"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 图形代换",
      bookPart: "A版",
      tier: "base",
      title: "已知 △ = ○ + ○ + ○，且 △ + ○ = 20",
      subtitle: "用 3 个 ○ 当替身换掉 △，变成只剩 ○ 的算式",
      defaultParams: { total: 20 },
      paramDefs: [
        { key: "total", label: "△ + ○ 的和", min: 8, max: 40, step: 4, unit: "" },
      ],
      build: (params) => {
        const total = params.total ?? 20;
        const circle = Math.floor(total / 4);
        const tri = circle * 3;

        return {
          problemStatement: `已知 1 个 △ 等于 3 个 ○ 相加（△ = ○ + ○ + ○），并且 △ + ○ = ${total}。请问 △ 和 ○ 分别代表几？`,
          formulas: [
            {
              id: "sub-1",
              latex: `\\triangle = \\bigcirc + \\bigcirc + \\bigcirc`,
              comment: "1 个 △ 可以换成 3 个 ○",
            },
            {
              id: "sub-2",
              latex: `\\bigcirc + \\bigcirc + \\bigcirc + \\bigcirc = ${total}`,
              comment: `换完后一共有 4 个 ○ 合起来是 ${total}`,
            },
            {
              id: "sub-3",
              latex: `\\bigcirc = ${total} \\div 4 = ${circle}, \\quad \\triangle = ${circle} \\times 3 = ${tri}`,
              comment: "先求 ○，再乘 3 求出 △",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题找替身",
              title: "两个未知图形混在一个算式里，谁能帮它们变成同一种？",
              narration: `第二行里有 △ 和 ○ 两个不同的图形，怎么算呢？看第一行：1 个 △ 就等于 3 个 ○！如果把第二行里的 △ 拿走，换成 ○，会出现多少个 ○？`,
              tipTitle: "代换魔法",
              tipBody: "把两个相等的量当成「替身」，把算式变成只剩一种图形！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "△ + ○", value: `${total}` },
                { label: "换完后有 ○", value: "? 个", tone: "coral" },
                { label: "○ / △", value: "? / ?" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "△", right: "○ + ○ + ○", highlight: false },
                  { left: "△ + ○", right: `${total}`, highlight: false },
                ],
                annotation: `已知条件：△ = ○ + ○ + ○，且 △ + ○ = ${total}`,
              },
            },
            {
              tag: "代换计数",
              title: "把 △ 抱走换成 3 个 ○ 后，第二行左边一共有几个 ○？",
              narration: `想象把第二行里的 1 个 △ 抱走，原地放进 3 个 ○！千万看仔细：旁边原本还站着 1 个 ○ 没动呢！数一数，现在第二行左边一共几个 ○？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "替身换出", value: "3 个 ○" },
                { label: "原本就有", value: "1 个 ○" },
                { label: "一共有 ○", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把 △ 换成 3 个 ○ 后，第二行合起来一共有几个 ○？`,
                4,
                " 个",
                "3 + 1 = 4 个 ○！最容易漏掉原本旁边的那个 ○ 哦！",
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "△", right: "○ + ○ + ○", highlight: true },
                  { left: "(○ + ○ + ○) + ○", right: `${total}`, highlight: true },
                ],
                annotation: "用 3 个 ○ 替掉 △，现在一共是几个 ○？",
              },
            },
            {
              tag: "求出 ○",
              title: `4 个一模一样的 ○ 合起来是 ${total}，1 个 ○ 是几？`,
              narration: `太棒了！现在算式里只剩一种图形 ○ 了！4 个 ○ 的和是 ${total}，用除法算一算 1 个 ○ 代表几？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "4 个 ○ 的和", value: `${total}`, tone: "blue" },
                { label: "1 个 ○", value: "?", tone: "coral" },
                { label: "1 个 △", value: "?" },
              ],
              checkpoint: numberCheckpoint(
                `4 个 ○ 合起来是 ${total}，1 个 ○ 代表几？`,
                circle,
                "",
                `${total} ÷ 4 = ${circle}！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "4 个 ○", right: `${total}`, highlight: true },
                  { left: "1 个 ○", right: "?", highlight: false },
                ],
                annotation: `${total} 平均分成 4 份，求 1 个 ○`,
              },
            },
            {
              tag: "再求 △",
              title: `已经算出 ○ = ${circle}，那 1 个 △ 代表几？`,
              narration: `代回第一行「△ = ○ + ○ + ○」，1 个 △ 等于 3 个 ${circle} 相加。算一算 △ 是几？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "1 个 ○", value: `${circle}`, tone: "teal" },
                { label: "1 个 △", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `○ = ${circle}，1 个 △ 等于 3 个 ○，△ 是几？`,
                tri,
                "",
                `${circle} × 3 = ${tri}！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 个 ○", right: `${circle}`, highlight: false },
                  { left: "△ = 3 × ○", right: "?", highlight: true },
                ],
                annotation: `代回第一行求 △ = 3 × ${circle}`,
              },
            },
            {
              tag: "验证与回顾",
              title: `代回原题两个等式验算：${tri} + ${circle} = ${total}！`,
              narration: `△ = ${tri}，○ = ${circle}！检验：${tri} = ${circle} + ${circle} + ${circle}（成立），${tri} + ${circle} = ${total}（也成立）！`,
              tipTitle: "图形代换口诀",
              tipBody: "找准相等两兄弟，换掉一个留一个；算出单个再代回，两个图形全揭晓！相关母题：和倍差倍（份数转化思维）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "○ 代表", value: `${circle}`, tone: "teal" },
                { label: "△ 代表", value: `${tri}`, tone: "coral" },
                { label: "和验算", value: `${total}`, tone: "teal" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "○", right: `${circle}`, highlight: true },
                  { left: "△", right: `${tri}`, highlight: true },
                ],
                annotation: `验算通过：○ = ${circle}，△ = ${tri}`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 搭桥 · 动物跷跷板",
      bookPart: "A版",
      tier: "standard",
      title: "1 只小狗 = 2 只小猫，1 只小猫 = 3 只小鸭",
      subtitle: "加桥梁过渡：从 2 种图形变成 3 种动物，用小猫当桥梁把狗和鸭连起来！",
      defaultParams: { catPerDog: 2, duckPerCat: 3 },
      paramDefs: [
        { key: "catPerDog", label: "1只狗换几只猫", min: 2, max: 3, step: 1, unit: "只" },
        { key: "duckPerCat", label: "1只猫换几只鸭", min: 2, max: 4, step: 1, unit: "只" },
      ],
      build: (params) => {
        const catPerDog = params.catPerDog ?? 2;
        const duckPerCat = params.duckPerCat ?? 3;
        const duckPerDog = catPerDog * duckPerCat;
        const duckForTwoDogs = duckPerDog * 2;

        return {
          problemStatement: `森林跷跷板上：1 只小狗和 ${catPerDog} 只小猫一样重，1 只小猫和 ${duckPerCat} 只小鸭一样重。请问 1 只小狗和几只小鸭一样重？那 2 只小狗呢？`,
          formulas: [
            {
              id: "subv1-1",
              latex: `1\\text{ 狗} = ${catPerDog}\\text{ 猫} = ${catPerDog} \\times ${duckPerCat} = ${duckPerDog}\\text{ 鸭}`,
              comment: "以小猫为桥梁，算出 1 只小狗等于几只小鸭",
            },
            {
              id: "subv1-2",
              latex: `2\\text{ 狗} = 2 \\times ${duckPerDog} = ${duckForTwoDogs}\\text{ 鸭}`,
              comment: "再算出 2 只小狗等于几只小鸭",
            },
          ],
          steps: teachingSteps([
            {
              tag: "找准桥梁",
              title: "小狗和小鸭谁更重？谁是连接它们的「中间桥梁」？",
              narration: `母题只有 2 种图形直接互换，这回增加到了 3 种小动物！第一块跷跷板上「1 狗 = ${catPerDog} 猫」，第二块跷跷板上「1 猫 = ${duckPerCat} 鸭」。谁同时出现在两块跷跷板上，可以当小狗和小鸭的传话桥梁？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "1 狗等于", value: `${catPerDog} 猫` },
                { label: "1 猫等于", value: `${duckPerCat} 鸭` },
                { label: "中间桥梁", value: "小猫", tone: "teal" },
                { label: "1 狗 = ? 鸭", value: "? 只", tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: 0,
                leftItems: ["1只小狗"],
                rightItems: [`${catPerDog}只小猫`],
                annotation: `第一架天平平衡：1 只小狗 = ${catPerDog} 只小猫`,
              },
            },
            {
              tag: "用桥换鸭",
              title: `已知 1 只小猫 = ${duckPerCat} 只小鸭，那 ${catPerDog} 只小猫能换几只小鸭？`,
              narration: `第二架天平说 1 只小猫等于 ${duckPerCat} 只小鸭。现在小狗对面站着 ${catPerDog} 只小猫——第 1 只小猫换 ${duckPerCat} 只小鸭，第 2 只小猫再换 ${duckPerCat} 只小鸭……合起来一共能换出几只小鸭？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "待换小猫", value: `${catPerDog} 只` },
                { label: "1猫换鸭", value: `${duckPerCat} 只` },
                { label: `${catPerDog}猫换鸭`, value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `1 只小猫 = ${duckPerCat} 只小鸭，${catPerDog} 只小猫能换几只小鸭？`,
                duckPerDog,
                " 只",
                `${catPerDog} × ${duckPerCat} = ${duckPerDog} 只小鸭！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: 0,
                leftItems: [`${catPerDog}只小猫`],
                rightItems: [`${duckPerDog}只小鸭`],
                annotation: `把 ${catPerDog} 只小猫换成小鸭：${catPerDog} × ${duckPerCat} = ? 只`,
              },
            },
            {
              tag: "接通两端",
              title: `既然 1 狗 = ${catPerDog} 猫，而 ${catPerDog} 猫 = ${duckPerDog} 鸭，那么 1 狗 = 几鸭？`,
              narration: `小猫这座桥梁太给力了！直接把小狗和小鸭放上同一架跷跷板，1 只小狗和 ${duckPerDog} 只小鸭完全平衡！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1 只小狗", value: `${duckPerDog} 只小鸭`, tone: "teal" },
                { label: "2 只小狗", value: "? 只小鸭", tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: 0,
                leftItems: ["1只小狗"],
                rightItems: [`${duckPerDog}只小鸭`],
                annotation: `桥梁搭通！1 只小狗 = ${duckPerDog} 只小鸭`,
              },
            },
            {
              tag: "翻倍追问",
              title: `现在有 2 只小狗一起站上左边，右边需要几只小鸭？`,
              narration: `1 只小狗能换 ${duckPerDog} 只小鸭。现在左边站着 2 只小狗，右边需要站多少只小鸭才能压平跷跷板？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1 狗换鸭", value: `${duckPerDog} 只` },
                { label: "2 狗换鸭", value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `2 只小狗和多少只小鸭一样重？`,
                duckForTwoDogs,
                " 只",
                `2 × ${duckPerDog} = ${duckForTwoDogs} 只小鸭！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: -10,
                leftItems: ["2只小狗"],
                rightItems: [`${duckPerDog}只小鸭`],
                annotation: "2 只小狗比 1 份小鸭重，右盘还要加鸭子！",
              },
            },
            {
              tag: "验证与回顾",
              title: "天平重新平衡，记住「搭桥代换」顺口溜！",
              narration: `1 只小狗 = ${duckPerDog} 只小鸭，2 只小狗 = ${duckForTwoDogs} 只小鸭！最重的动物是小狗，最轻的是小鸭！`,
              tipTitle: "天平搭桥口诀",
              tipBody: "两架天平没直接比，先找两边都有的「桥梁」；逐级换算连成线，谁重谁轻一目了然！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "1 狗 = ", value: `${duckPerDog} 只小鸭`, tone: "teal" },
                { label: "2 狗 = ", value: `${duckForTwoDogs} 只小鸭`, tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: 0,
                leftItems: ["2只小狗"],
                rightItems: [`${duckForTwoDogs}只小鸭`],
                annotation: `天平完全平衡：2 只小狗 = ${duckForTwoDogs} 只小鸭`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 消元 · 水果消元思想",
      bookPart: "B版",
      tier: "challenge",
      title: "1 苹果 + 2 梨 = 14 元，1 苹果 + 4 梨 = 22 元",
      subtitle: "换思路消元：没有直接替身时，上下两行一对比，把相同的苹果「消掉」！",
      defaultParams: { apple: 6, pear: 4 },
      paramDefs: [
        { key: "apple", label: "1个苹果价格", min: 4, max: 10, step: 1, unit: "元" },
        { key: "pear", label: "1个梨价格", min: 2, max: 6, step: 1, unit: "元" },
      ],
      build: (params) => {
        const apple = params.apple ?? 6;
        const pear = params.pear ?? 4;
        const sum1 = apple + pear * 2;
        const sum2 = apple + pear * 4;
        const diffMoney = sum2 - sum1;

        return {
          problemStatement: `妈妈买水果：买 1 个苹果和 2 个梨一共花了 ${sum1} 元；如果买 1 个苹果和 4 个梨，一共花了 ${sum2} 元。请问 1 个苹果和 1 个梨各多少钱？`,
          formulas: [
            {
              id: "subv2-1",
              latex: `(1\\text{苹果}+4\\text{梨}) - (1\\text{苹果}+2\\text{梨}) = 2\\text{梨}`,
              comment: "上下两行消掉相同的 1 个苹果和 2 个梨，只剩多出的 2 个梨",
            },
            {
              id: "subv2-2",
              latex: `${sum2} - ${sum1} = ${diffMoney}\\text{ (元)}`,
              comment: "多出的 2 个梨一共花掉的钱",
            },
            {
              id: "subv2-3",
              latex: `${diffMoney} \\div 2 = ${pear}\\text{ (元)}`,
              comment: "求出 1 个梨的价格",
            },
            {
              id: "subv2-4",
              latex: `${sum1} - ${pear} \\times 2 = ${apple}\\text{ (元)}`,
              comment: "代回第一行求出 1 个苹果的价格",
            },
          ],
          steps: teachingSteps([
            {
              tag: "上下对比",
              title: "两行算式里都有苹果和梨，比一比哪里一模一样、哪里变多了？",
              narration: `前面题目都给了「1 个等于几个」的直接替身，这题换了玩法——只给两张购物总价！第一行「1 苹果 + 2 梨」，第二行「1 苹果 + 4 梨」。发现没有？苹果都是 1 个！如果把相同的部分抵消掉，多出来的是什么水果？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "1苹果 + 2梨", value: `${sum1} 元` },
                { label: "1苹果 + 4梨", value: `${sum2} 元` },
                { label: "多出几个梨", value: "? 个", tone: "coral" },
                { label: "苹果 / 梨", value: "? / ?" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 苹果 + 2 梨", right: `${sum1} 元`, highlight: false },
                  { left: "1 苹果 + 4 梨", right: `${sum2} 元`, highlight: false },
                ],
                annotation: `已知：1 苹果 + 2 梨 = ${sum1} 元，1 苹果 + 4 梨 = ${sum2} 元`,
              },
            },
            {
              tag: "消掉相同",
              title: "消去相同的「1 苹果 + 2 梨」，第二行比第一行多几个梨？",
              narration: `把两行里相同的 1 个苹果和 2 个梨全部盖住抵消！算一算，第二行比第一行整整多出了几个梨？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "苹果抵消", value: "1 − 1 = 0" },
                { label: "多出的梨", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第二行（1 苹果 + 4 梨）比第一行（1 苹果 + 2 梨）多出几个梨？`,
                2,
                " 个",
                "4 − 2 = 2 个梨！苹果刚好一模一样抵消掉了！",
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 苹果 + 2 梨", right: `${sum1} 元`, highlight: false },
                  { left: "(1 苹果 + 2 梨) + 2 梨", right: `${sum2} 元`, highlight: true },
                ],
                annotation: "消掉相同的部分，只剩下多出的 2 个梨！",
              },
            },
            {
              tag: "算多出钱",
              title: `多出的 2 个梨，对应多花了几元钱？`,
              narration: `第二行总共 ${sum2} 元，第一行总共 ${sum1} 元。把相同的 ${sum1} 元减掉，多出的 2 个梨一共值多少钱？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "第二行总价", value: `${sum2} 元` },
                { label: "第一行总价", value: `${sum1} 元` },
                { label: "2个梨的价钱", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${sum2} 元减去 ${sum1} 元，多出的 2 个梨一共多少元？`,
                diffMoney,
                " 元",
                `${sum2} − ${sum1} = ${diffMoney} 元！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "多出 2 个梨", right: `${sum2} − ${sum1} = ? 元`, highlight: true },
                ],
                annotation: `2 个梨的价格 = ${sum2} − ${sum1}`,
              },
            },
            {
              tag: "求出梨价",
              title: `2 个梨一共 ${diffMoney} 元，1 个梨多少钱？`,
              narration: `太清楚了！2 个梨一共值 ${diffMoney} 元，除以 2，算一算 1 个梨是多少元？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "2个梨总价", value: `${diffMoney} 元`, tone: "blue" },
                { label: "1 个梨", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `2 个梨 ${diffMoney} 元，1 个梨多少钱？`,
                pear,
                " 元",
                `${diffMoney} ÷ 2 = ${pear} 元！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "2 个梨", right: `${diffMoney} 元`, highlight: false },
                  { left: "1 个梨", right: "?", highlight: true },
                ],
                annotation: `求出 1 个梨的价格后，就能代回去求苹果啦！`,
              },
            },
            {
              tag: "代回求苹果",
              title: `已知 1 个梨 ${pear} 元，代回第一行求 1 个苹果多少钱？`,
              narration: `第一行说「1 个苹果 + 2 个梨 = ${sum1} 元」。其中 2 个梨占了 ${pear} × 2 = ${pear * 2} 元，那剩下的 1 个苹果是多少元？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "1 个梨", value: `${pear} 元`, tone: "teal" },
                { label: "2 个梨共", value: `${pear * 2} 元` },
                { label: "1 个苹果", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${sum1} 元减去 2 个梨的 ${pear * 2} 元，1 个苹果多少钱？`,
                apple,
                " 元",
                `${sum1} − ${pear * 2} = ${apple} 元！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: `1 苹果 + ${pear * 2} 元`, right: `${sum1} 元`, highlight: true },
                  { left: "1 苹果", right: "?", highlight: false },
                ],
                annotation: `把梨的价格代回第一行，算出苹果价格`,
              },
            },
            {
              tag: "验证与回顾",
              title: "代入第二行交叉验算，掌握小学「消元思想」！",
              narration: `苹果 ${apple} 元，梨 ${pear} 元！检验第二行：${apple} + 4 × ${pear} = ${apple} + ${pear * 4} = ${sum2} 元，完全正确！这就是中学方程「加减消元法」的小学萌芽！`,
              tipTitle: "消元代换口诀",
              tipBody: "两行算式摆对齐，找准相同消掉它；先求剩下的那一个，再代回去求另一个！相关母题：鸡兔同笼（假设替换思维）。",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "1 个梨", value: `${pear} 元`, tone: "teal" },
                { label: "1 个苹果", value: `${apple} 元`, tone: "coral" },
                { label: "第二行验算", value: `${sum2} 元`, tone: "teal" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 个苹果", right: `${apple} 元`, highlight: true },
                  { left: "1 个梨", right: `${pear} 元`, highlight: true },
                ],
                annotation: `验算通过：苹果 ${apple} 元，梨 ${pear} 元`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 加对象 · 三层链式代换",
      bookPart: "A版",
      tier: "standard",
      title: "1 只小羊 = 2 只大鹅，1 只大鹅 = 3 只小鸭，1 只小鸭 = 2 只小鸡",
      subtitle: "加对象维度：从 2 座天平升级到 3 座天平连环搭桥！一级一级往下换",
      defaultParams: { goosePerSheep: 2, duckPerGoose: 3 },
      paramDefs: [
        { key: "goosePerSheep", label: "1羊换几鹅", min: 2, max: 3, step: 1, unit: "只" },
        { key: "duckPerGoose", label: "1鹅换几鸭", min: 2, max: 3, step: 1, unit: "只" },
      ],
      build: (params) => {
        const g = params.goosePerSheep ?? 2;
        const d = params.duckPerGoose ?? 3;
        const c = 2;
        const duckPerSheep = g * d;
        const chickenPerSheep = duckPerSheep * c;

        return {
          problemStatement: `农场称重比赛：1 只小羊和 ${g} 只大鹅一样重，1 只大鹅和 ${d} 只小鸭一样重，1 只小鸭和 ${c} 只小鸡一样重。请问 1 只小羊和多少只小鸡一样重？`,
          formulas: [
            {
              id: "subv3-1",
              latex: `1\\text{ 羊} = ${g}\\text{ 鹅} = ${g} \\times ${d} = ${duckPerSheep}\\text{ 鸭}`,
              comment: "第一级搭桥：先把大鹅全部换成小鸭",
            },
            {
              id: "subv3-2",
              latex: `${duckPerSheep}\\text{ 鸭} = ${duckPerSheep} \\times ${c} = ${chickenPerSheep}\\text{ 鸡}`,
              comment: "第二级搭桥：再把小鸭全部换成小鸡",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清接力链",
              title: "小羊和小鸡隔了两座桥，我们要按什么顺序换过去？",
              narration: `刚才的跷跷板只有 1 座中间桥梁（小猫），这回升级成「三层连环接力」：小羊 → 大鹅 → 小鸭 → 小鸡！不要一口气跳到小鸡，先看前两座天平：谁能先帮小羊换成小鸭？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "1 羊等于", value: `${g} 鹅` },
                { label: "1 鹅等于", value: `${d} 鸭` },
                { label: "1 鸭等于", value: `${c} 鸡` },
                { label: "1 羊 = ? 鸡", value: "? 只", tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 只小羊", right: `${g} 只大鹅`, highlight: false },
                  { left: "1 只大鹅", right: `${d} 只小鸭`, highlight: false },
                  { left: "1 只小鸭", right: `${c} 只小鸡`, highlight: false },
                ],
                annotation: `已知：1 羊 = ${g} 鹅，1 鹅 = ${d} 鸭，1 鸭 = ${c} 鸡，求 1 羊 = ? 鸡`,
              },
            },
            {
              tag: "第一级搭桥",
              title: `1 只小羊 = ${g} 只大鹅，每只大鹅换 ${d} 只小鸭，1 只小羊能换几只小鸭？`,
              narration: `先过第一座桥（大鹅桥）！第 1 只大鹅换 ${d} 只小鸭，第 2 只大鹅再换 ${d} 只小鸭……${g} 只大鹅一共能换出几只小鸭？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "1 羊 = ", value: `${g} 只大鹅` },
                { label: "1 鹅换鸭", value: `${d} 只` },
                { label: "1 羊 = ? 鸭", value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `1 只小羊 = ${g} 只大鹅，1 只大鹅 = ${d} 只小鸭，1 只小羊等于几只小鸭？`,
                duckPerSheep,
                " 只",
                `${g} × ${d} = ${duckPerSheep} 只小鸭！第一座桥过关！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 只小羊", right: `${g} 只大鹅`, highlight: false },
                  { left: `${g} 只大鹅`, right: `${g} × ${d} = ? 只小鸭`, highlight: true },
                  { left: "1 只小鸭", right: `${c} 只小鸡`, highlight: false },
                ],
                annotation: `第一级代换：先把 ${g} 只大鹅全部换成小鸭`,
              },
            },
            {
              tag: "接通鸭桥",
              title: `已经知道 1 只小羊 = ${duckPerSheep} 只小鸭！接下来该用哪座桥？`,
              narration: `三层接力已经变成简单的两层啦：1 只小羊 = ${duckPerSheep} 只小鸭，而每 1 只小鸭又能换成 ${c} 只小鸡！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "已打通", value: `1 羊 = ${duckPerSheep} 鸭`, tone: "teal" },
                { label: "下一座桥", value: `1 鸭 = ${c} 鸡` },
                { label: "1 羊 = ? 鸡", value: "? 只", tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "seesaw",
                tiltDeg: 0,
                leftItems: ["1只小羊"],
                rightItems: [`${duckPerSheep}只小鸭`],
                annotation: `第一座桥接通：1 只小羊 = ${duckPerSheep} 只小鸭！`,
              },
            },
            {
              tag: "第二级搭桥",
              title: `${duckPerSheep} 只小鸭，每只都能换 ${c} 只小鸡，一共能换几只小鸡？`,
              narration: `每 1 只小鸭换成 ${c} 只小鸡，一共有 ${duckPerSheep} 只小鸭！算一算，1 只小羊最终能换出多少只小鸡？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "待换小鸭", value: `${duckPerSheep} 只`, tone: "teal" },
                { label: "1 鸭换鸡", value: `${c} 只` },
                { label: "1 羊 = ? 鸡", value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${duckPerSheep} 只小鸭，每只换 ${c} 只小鸡，一共能换几只小鸡？`,
                chickenPerSheep,
                " 只",
                `${duckPerSheep} × ${c} = ${chickenPerSheep} 只小鸡！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 只小羊", right: `${duckPerSheep} 只小鸭`, highlight: false },
                  { left: `${duckPerSheep} 只小鸭`, right: `${duckPerSheep} × ${c} = ? 只小鸡`, highlight: true },
                ],
                annotation: `第二级代换：把 ${duckPerSheep} 只小鸭全部换成小鸡`,
              },
            },
            {
              tag: "验证与回顾",
              title: `顺着连乘验算一遍：${g} × ${d} × ${c} = ${chickenPerSheep} 只小鸡！`,
              narration: `三层接力一气呵成：1 羊 → ${g} 鹅 → ${duckPerSheep} 鸭 → ${chickenPerSheep} 鸡！不管中间隔几层，只要顺着箭头一级一级乘下去，绝不会迷路！`,
              tipTitle: "链式代换口诀",
              tipBody: "多层天平排成链，一层一层往下换；先用前桥换中间，再接后桥到终点！相关母题：和倍差倍（多量倍数链）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "1 羊 = 鸭", value: `${duckPerSheep} 只`, tone: "teal" },
                { label: "1 羊 = 鸡", value: `${chickenPerSheep} 只`, tone: "coral" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 只小羊", right: `${g} 只大鹅`, highlight: false },
                  { left: "1 只小羊", right: `${duckPerSheep} 只小鸭`, highlight: false },
                  { left: "1 只小羊", right: `${chickenPerSheep} 只小鸡`, highlight: true },
                ],
                annotation: `验算通过：1 只小羊 = ${chickenPerSheep} 只小鸡`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 跨模型 · 购物组合价差",
      bookPart: "B版",
      tier: "challenge",
      title: "3 支铅笔 + 2 个本 = 22 元，3 支铅笔 + 5 个本 = 37 元",
      subtitle: "跨模型进阶：两种商品数量都不是 1！消去 3 支铅笔后，别忘了最后还要除以 3！",
      defaultParams: { pen: 4, book: 5 },
      paramDefs: [
        { key: "pen", label: "1支铅笔价格", min: 2, max: 5, step: 1, unit: "元" },
        { key: "book", label: "1个本子价格", min: 3, max: 6, step: 1, unit: "元" },
      ],
      build: (params) => {
        const pen = params.pen ?? 4;
        const book = params.book ?? 5;
        const sum1 = 3 * pen + 2 * book;
        const sum2 = 3 * pen + 5 * book;
        const diffMoney = sum2 - sum1;
        const threePensCost = sum1 - 2 * book;

        return {
          problemStatement: `文具店里，小乐买 3 支铅笔和 2 个练习本一共花了 ${sum1} 元；小美买同样的 3 支铅笔和 5 个练习本一共花了 ${sum2} 元。请问 1 支铅笔和 1 个练习本各多少元？`,
          formulas: [
            {
              id: "subv4-1",
              latex: `(3\\text{笔}+5\\text{本}) - (3\\text{笔}+2\\text{本}) = 3\\text{本} = ${sum2} - ${sum1} = ${diffMoney}\\text{ (元)}`,
              comment: "两张小票里 3 支铅笔完全相同，相减直接消掉",
            },
            {
              id: "subv4-2",
              latex: `1\\text{个本子} = ${diffMoney} \\div 3 = ${book}\\text{ (元)}`,
              comment: "多出的 3 个本子花了多出的钱，除以 3 得本子单价",
            },
            {
              id: "subv4-3",
              latex: `3\\text{支铅笔} = ${sum1} - 2 \\times ${book} = ${threePensCost}\\text{ (元)},\\quad 1\\text{支铅笔} = ${threePensCost} \\div 3 = ${pen}\\text{ (元)}`,
              comment: "代回第一张小票算出 3 支铅笔的总价，再除以 3 求 1 支铅笔！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "对比两张小票",
              title: "两张文具小票里谁的数量一模一样？消掉之后多出几个本子？",
              narration: `刚才水果题里苹果只有 1 个，这回升级成「3 支铅笔和多个本子」的组合购物单！对比小乐（3 笔 + 2 本 = ${sum1} 元）和小美（3 笔 + 5 本 = ${sum2} 元）：两人都买了 3 支铅笔！把相同部分消掉，小美比小乐多买了几个练习本？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小乐小票", value: `3笔+2本 = ${sum1}元` },
                { label: "小美小票", value: `3笔+5本 = ${sum2}元` },
                { label: "多出本子数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "小美（3 笔 + 5 本）比小乐（3 笔 + 2 本）多买了几个练习本？",
                3,
                " 个",
                "5 − 2 = 3 个练习本！3 支铅笔正好一模一样抵消掉了！",
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "3 支铅笔 + 2 个本", right: `${sum1} 元`, highlight: false },
                  { left: "3 支铅笔 + 5 个本", right: `${sum2} 元`, highlight: false },
                ],
                annotation: `已知：3 笔 + 2 本 = ${sum1} 元，3 笔 + 5 本 = ${sum2} 元`,
              },
            },
            {
              tag: "先求本子单价",
              title: `多出 3 个本子多花了 ${sum2} − ${sum1} = ${diffMoney} 元，1 个本子多少钱？`,
              narration: `小美比小乐多花了 ${sum2} − ${sum1} = ${diffMoney} 元，这正好是那多出的 3 个练习本的价钱！算一算 1 个练习本多少钱？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "多花钱数", value: `${diffMoney} 元`, tone: "blue" },
                { label: "对应多出", value: "3 个练习本" },
                { label: "1 个本子", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `3 个练习本一共 ${diffMoney} 元，1 个练习本多少钱？`,
                book,
                " 元",
                `${diffMoney} ÷ 3 = ${book} 元！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "多出 3 个本子", right: `${diffMoney} 元`, highlight: true },
                  { left: "1 个本子", right: "?", highlight: false },
                ],
                annotation: `3 个本子 = ${diffMoney} 元 → 除以 3 求 1 个本子`,
              },
            },
            {
              tag: "求3支铅笔总价",
              title: `代回小乐小票（3 笔 + 2 本 = ${sum1} 元），3 支铅笔一共多少钱？`,
              narration: `已经算出 1 个本子 ${book} 元，那小乐买的 2 个本子花了 2 × ${book} = ${2 * book} 元。从总价 ${sum1} 元里减去 ${2 * book} 元，剩下的就是 3 支铅笔的总价——是多少元？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "2 个本子共", value: `${2 * book} 元`, tone: "teal" },
                { label: "小乐总花费", value: `${sum1} 元` },
                { label: "3 支铅笔共", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${sum1} 元减去 2 个本子的 ${2 * book} 元，3 支铅笔一共多少钱？`,
                threePensCost,
                " 元",
                `${sum1} − ${2 * book} = ${threePensCost} 元！注意这是 3 支铅笔的钱，还没完哦！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: `3 支铅笔 + ${2 * book} 元`, right: `${sum1} 元`, highlight: true },
                  { left: "3 支铅笔", right: "?", highlight: false },
                ],
                annotation: `先算 3 支铅笔一共多少钱：${sum1} − ${2 * book}`,
              },
            },
            {
              tag: "除以3求1支笔",
              title: `3 支铅笔一共 ${threePensCost} 元，1 支铅笔多少钱？`,
              narration: `最容易粗心停步的地方来了！${threePensCost} 元买的是 3 支铅笔，还要再除以 3，算一算 1 支铅笔多少元？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "3 支铅笔共", value: `${threePensCost} 元`, tone: "blue" },
                { label: "1 支铅笔", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `3 支铅笔一共 ${threePensCost} 元，1 支铅笔多少元？`,
                pen,
                " 元",
                `${threePensCost} ÷ 3 = ${pen} 元！`,
              ),
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "3 支铅笔", right: `${threePensCost} 元`, highlight: false },
                  { left: "1 支铅笔", right: "?", highlight: true },
                ],
                annotation: `最后别忘除以 3，算出 1 支铅笔的单价！`,
              },
            },
            {
              tag: "验证与回顾",
              title: `代入小美小票验算：3×${pen} + 5×${book} = ${sum2} 元！`,
              narration: `铅笔 ${pen} 元/支，本子 ${book} 元/个！验算小美：3 支笔 ${3 * pen} 元 + 5 个本 ${5 * book} 元 = ${sum2} 元，分毫不差！`,
              tipTitle: "组合价差口诀",
              tipBody: "相同整组直接消，价差除以数量差；代回算出另一组，莫忘再除求单个！相关母题：盈亏问题（两次分配找差额）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "1 个本子", value: `${book} 元`, tone: "teal" },
                { label: "1 支铅笔", value: `${pen} 元`, tone: "coral" },
                { label: "小美验算", value: `${sum2} 元 ✓`, tone: "teal" },
              ],
              sceneState: {
                kind: "balance-puzzle",
                mode: "swap",
                swapRows: [
                  { left: "1 支铅笔", right: `${pen} 元`, highlight: true },
                  { left: "1 个练习本", right: `${book} 元`, highlight: true },
                ],
                annotation: `验算通过：铅笔 ${pen} 元，练习本 ${book} 元`,
              },
            },
          ]),
        };
      },
    },
  ],
};
