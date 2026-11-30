import type { MathLesson, SegmentBarSceneState } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const sumDiffLesson: MathLesson = {
  id: "sum-diff",
  chapterId: "g2-transform-thinking",
  chapterTitle: "转化思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 5 讲",
  title: "和差问题（线段图去多补齐）",
  summary:
    "已知两数的「和」与「差」，先把多出来的那一截拿掉，剩下的两段一样长，平均分就求出小数！",
  engine: "segment-bar",
  keywords: ["和差问题", "线段图", "去多补齐", "隐藏差", "转化思维"],
  editionMappings: EDITION_MAPPINGS["sum-diff"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 去多补齐",
      bookPart: "A版",
      tier: "base",
      title: "已知两数之和与差，求大小两数",
      subtitle: "把多出的那段拿掉，剩下两份一样多",
      defaultParams: { small: 9, diff: 8 },
      paramDefs: [
        { key: "small", label: "小艾铅笔数", min: 5, max: 16, step: 1, unit: "支" },
        { key: "diff", label: "哥哥比小艾多几支", min: 4, max: 12, step: 2, unit: "支" },
      ],
      build: (params) => {
        const small = params.small ?? 9;
        const diff = params.diff ?? 8;
        const big = small + diff;
        const total = small + big;
        const equal = total - diff;
        const ratios = { big: 0.84, small: (0.84 * small) / big };

        const scene = (phase: number): SegmentBarSceneState => {
          if (phase === 0) {
            return {
              kind: "segment-bar",
              annotation: `小艾和哥哥共有 ${total} 支铅笔，哥哥比小艾多 ${diff} 支`,
              rows: [
                {
                  id: "big",
                  label: "哥哥",
                  color: "coral",
                  parts: 1,
                  partLabel: "?",
                  visualTotalRatio: ratios.big,
                },
                {
                  id: "small",
                  label: "小艾",
                  color: "teal",
                  parts: 1,
                  partLabel: "?",
                  visualTotalRatio: ratios.small,
                },
              ],
              diffGuide: {
                fromRow: 0,
                toRow: 1,
                label: `多 ${diff} 支`,
              },
              totalBrace: {
                label: `共 ${total} 支`,
                state: "normal",
              },
            };
          }
          return {
            kind: "segment-bar",
            annotation:
              phase === 1
                ? "把多出的部分暂时拿掉"
                : phase === 2
                  ? "剩下两段完全一样长！"
                  : phase === 3
                    ? "把多出的部分接回哥哥"
                    : "和与差验算完成",
            rows: [
              {
                id: "big",
                label: "哥哥",
                color: "coral",
                parts: 1,
                partLabel: phase >= 3 ? `${small}` : "?",
                extraValue: phase === 2 ? 0 : diff,
                extraLabel: `${diff}支`,
                extraState:
                  phase === 1 ? "detached" : phase === 3 ? "highlighted" : "normal",
                baseValue: small,
                visualTotalRatio: phase === 2 ? ratios.small : ratios.big,
              },
              {
                id: "small",
                label: "小艾",
                color: "teal",
                parts: 1,
                partLabel: phase >= 3 ? `${small}` : "?",
                visualTotalRatio: ratios.small,
              },
            ],
            totalBrace: {
              label: phase === 2 ? `共 ${equal} 支` : `共 ${total} 支`,
              state: phase === 4 ? "solved" : phase >= 1 ? "adjusted" : "normal",
            },
          };
        };

        return {
          problemStatement: `小艾和哥哥一共有 ${total} 支铅笔，哥哥的铅笔比小艾多 ${diff} 支。小艾和哥哥各有多少支铅笔？`,
          formulas: [
            {
              id: "sd-1",
              latex: `${total} - ${diff} = ${equal}\\text{ (支)}`,
              comment: "拿掉多出的部分，剩下 2 份一样多的铅笔",
            },
            {
              id: "sd-2",
              latex: `${equal} \\div 2 = ${small}\\text{ (支)}`,
              comment: "平均分成 2 份求出小艾的数量",
            },
            {
              id: "sd-3",
              latex: `${small} + ${diff} = ${big}\\text{ (支)}`,
              comment: "小艾的数量加上多出的部分 = 哥哥的数量",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画图",
              title: "先观察：两人的线段哪里不一样长？",
              narration: `小艾和哥哥合起来一共 ${total} 支，哥哥比小艾多 ${diff} 支。两根线段一长一短不好平分，怎样才能让它们变得一样长？`,
              tipTitle: "和差思路",
              tipBody: "一长一短不好分，把多出来的一截先藏起来！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "两数之和", value: `${total} 支` },
                { label: "两数之差", value: `${diff} 支`, tone: "coral" },
                { label: "小艾", value: "? 支" },
                { label: "哥哥", value: "? 支" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "去多留等",
              title: `把哥哥多出的 ${diff} 支拿走，还剩多少支？`,
              narration: `如果从总和 ${total} 支里把哥哥多出的 ${diff} 支先拿走，剩下的就是两段一样长的线段！算一算现在还剩多少支？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "两数之和", value: `${total} 支` },
                { label: "拿掉多出", value: `${diff} 支`, tone: "coral" },
                { label: "剩下两份共", value: "? 支", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `拿掉多出的 ${diff} 支后，剩下的两段一共多少支？`,
                equal,
                " 支",
                `${total} − ${diff} = ${equal} 支！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "平均分求小",
              title: `剩下的 ${equal} 支正好是 2 份同样多，小艾有几支？`,
              narration: `刚才拿走的是哥哥多出的 ${diff} 支，为什么平分出来的却是小艾呢？看图：拿走那 ${diff} 支后，哥哥剩下的这截和小艾变得一模一样长！把 ${equal} 支平均分成 2 份，小艾有多少支？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两份一样多", value: `${equal} 支`, tone: "teal" },
                { label: "小艾（小数）", value: "? 支", tone: "coral" },
                { label: "哥哥（大数）", value: "? 支" },
              ],
              checkpoint: numberCheckpoint(
                `把 ${equal} 支平均分成 2 份，小艾有多少支？`,
                small,
                " 支",
                `${equal} ÷ 2 = ${small} 支！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "接回求大",
              title: `小艾有 ${small} 支，把多出的 ${diff} 支接回给哥哥！`,
              narration: `小艾已经求出是 ${small} 支啦！别忘了哥哥刚才被拿走的那 ${diff} 支要接回来。算一算哥哥一共有多少支？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小艾（小数）", value: `${small} 支`, tone: "teal" },
                { label: "接回多出", value: `+${diff} 支` },
                { label: "哥哥（大数）", value: "? 支", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${small} 支接回多出的 ${diff} 支，哥哥有多少支？`,
                big,
                " 支",
                `${small} + ${diff} = ${big} 支！`,
              ),
              sceneState: scene(3),
            },
            {
              tag: "验证与回顾",
              title: "揭晓答案，用和与差双重验算！",
              narration: `小艾 ${small} 支，哥哥 ${big} 支！验算：${small} + ${big} = ${total} 支（和正确），${big} − ${small} = ${diff} 支（差正确）！`,
              tipTitle: "和差口诀",
              tipBody: "和减去差，平均分成两份先求小；小数加回差，大数立刻找到！相关母题：移多补少、和倍差倍（找准 1 份）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小艾", value: `${small} 支`, tone: "teal" },
                { label: "哥哥", value: `${big} 支`, tone: "coral" },
                { label: "和差验算", value: `${total} / ${diff}`, tone: "teal" },
              ],
              sceneState: scene(4),
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 藏条件 · 隐蔽差",
      bookPart: "A版",
      tier: "standard",
      title: "吃掉同样多后，藏起来的差是多少？",
      subtitle: "藏条件维度：不直接告诉原来的差，藏在「吃掉同样多后剩下的差」里！",
      defaultParams: { eaten: 6, smallLeft: 4, diff: 8 },
      paramDefs: [
        { key: "eaten", label: "各自吃掉的糖数", min: 3, max: 10, step: 1, unit: "颗" },
        { key: "smallLeft", label: "小雅还剩几颗", min: 2, max: 8, step: 1, unit: "颗" },
        { key: "diff", label: "壮壮比小雅多剩", min: 4, max: 12, step: 2, unit: "颗" },
      ],
      build: (params) => {
        const eaten = params.eaten ?? 6;
        const smallLeft = params.smallLeft ?? 4;
        const diff = params.diff ?? 8;
        const bigLeft = smallLeft + diff;
        const smallOrig = smallLeft + eaten;
        const bigOrig = bigLeft + eaten;
        const total = smallOrig + bigOrig;
        const equal = total - diff;
        const ratios = { big: 0.84, small: (0.84 * smallOrig) / bigOrig };

        return {
          problemStatement: `壮壮和小雅原来一共有 ${total} 颗糖，两人吃掉同样多的糖后，壮壮还剩 ${bigLeft} 颗，小雅还剩 ${smallLeft} 颗。壮壮和小雅原来各有多少颗糖？`,
          formulas: [
            {
              id: "sdv1-1",
              latex: `${bigLeft} - ${smallLeft} = ${diff}\\text{ (颗)}`,
              comment: "吃掉一样多，剩下的差等于原来的差",
            },
            {
              id: "sdv1-2",
              latex: `${total} - ${diff} = ${equal}\\text{ (颗)}`,
              comment: "拿掉原本相差的部分",
            },
            {
              id: "sdv1-3",
              latex: `${equal} \\div 2 = ${smallOrig}\\text{ (颗)}`,
              comment: "求出小雅原来的糖数",
            },
            {
              id: "sdv1-4",
              latex: `${smallOrig} + ${diff} = ${bigOrig}\\text{ (颗)}`,
              comment: "求出壮壮原来的糖数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "找隐蔽差",
              title: "不知道吃了几颗，两人吃掉一样多后相差会变吗？",
              narration: `母题直接告诉了「两数之差」，这一题把「差」藏起来了！做个小实验：假如壮壮和小雅本来差几颗糖，现在「你吃 1 颗、我也吃 1 颗」一对一抵消，壮壮多出来的那段尾巴动过没有？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原来总和", value: `${total} 颗` },
                { label: "壮壮剩 / 小雅剩", value: `${bigLeft} / ${smallLeft}` },
                { label: "原来的差", value: "? 颗", tone: "coral" },
              ],
              checkpoint: {
                question: "两人吃掉一模一样多的糖后，壮壮比小雅多的颗数会怎样变化？",
                options: ["变少了很多", "一样多（没有变）", "变得更多了"],
                correctIndex: 1,
                feedbackCorrect: "太聪明了！你吃 1 颗我也吃 1 颗，一比一抵消掉了，多出的尾巴还是那么多！",
                feedbackWrong: "试着摆一摆：你有 5 颗、我有 3 颗（多 2 颗）；各自吃掉 1 颗后剩 4 颗和 2 颗，还是多 2 颗哦！",
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `原来共 ${total} 颗糖；吃掉同样多后，壮壮剩 ${bigLeft} 颗、小雅剩 ${smallLeft} 颗`,
                rows: [
                  {
                    id: "big",
                    label: "壮壮原有",
                    color: "coral",
                    parts: 1,
                    partLabel: `? (剩 ${bigLeft} 颗)`,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小雅原有",
                    color: "teal",
                    parts: 1,
                    partLabel: `? (剩 ${smallLeft} 颗)`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 颗`, state: "normal" },
              },
            },
            {
              tag: "求原来的差",
              title: `原来壮壮比小雅多几颗糖？`,
              narration: `两人吃掉的糖一样多，抵消之后，现在剩下的差就是原来的差！算一算：现在壮壮比小雅多剩几颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原来总和", value: `${total} 颗` },
                { label: "剩下的差", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `壮壮剩 ${bigLeft} 颗，小雅剩 ${smallLeft} 颗，原来两人相差几颗？`,
                diff,
                " 颗",
                `${bigLeft} − ${smallLeft} = ${diff} 颗！吃掉一样多，差永远不变！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `同减一个数差不变：差 = ${bigLeft} − ${smallLeft}`,
                rows: [
                  {
                    id: "big",
                    label: "壮壮原有",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    extraValue: diff,
                    extraLabel: `${diff}颗`,
                    extraState: "detached",
                    baseValue: smallOrig,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小雅原有",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 颗`, state: "adjusted" },
              },
            },
            {
              tag: "去多平分",
              title: `知道了和 ${total} 颗、差 ${diff} 颗，先求小雅原有几颗？`,
              narration: `把多出的 ${diff} 颗拿走，剩下 ${total} − ${diff} = ${equal} 颗正好是小雅原糖数的 2 倍！算一算小雅原来有多少颗糖？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "原来的差", value: `${diff} 颗`, tone: "teal" },
                { label: "去差后还剩", value: `${equal} 颗` },
                { label: "小雅原有", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${equal} 颗平均分成 2 份，小雅原来有几颗糖？`,
                smallOrig,
                " 颗",
                `${equal} ÷ 2 = ${smallOrig} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `拿掉 ${diff} 颗后剩 ${equal} 颗，平均分给两人`,
                rows: [
                  {
                    id: "big",
                    label: "壮壮去差",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                  {
                    id: "small",
                    label: "小雅原有",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${equal} 颗`, state: "adjusted" },
              },
            },
            {
              tag: "接回求壮壮",
              title: `小雅原有 ${smallOrig} 颗，壮壮原来有几颗？`,
              narration: `小雅原有 ${smallOrig} 颗，壮壮比小雅多 ${diff} 颗，把那 ${diff} 颗接回来，壮壮原来有几颗？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小雅原有", value: `${smallOrig} 颗`, tone: "teal" },
                { label: "多出部分", value: `${diff} 颗` },
                { label: "壮壮原有", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${smallOrig} 颗加上多出的 ${diff} 颗，壮壮原有几颗糖？`,
                bigOrig,
                " 颗",
                `${smallOrig} + ${diff} = ${bigOrig} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回多出的 ${diff} 颗求出壮壮原有数量`,
                rows: [
                  {
                    id: "big",
                    label: "壮壮原有",
                    color: "coral",
                    parts: 1,
                    partLabel: `${smallOrig}`,
                    extraValue: diff,
                    extraLabel: `+${diff}颗`,
                    extraState: "highlighted",
                    baseValue: smallOrig,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小雅原有",
                    color: "teal",
                    parts: 1,
                    partLabel: `${smallOrig}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 颗`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "验算吃掉的糖，看看是不是一样多！",
              narration: `壮壮原有 ${bigOrig} 颗、小雅原有 ${smallOrig} 颗！检验：壮壮吃了 ${bigOrig} − ${bigLeft} = ${eaten} 颗，小雅吃了 ${smallOrig} − ${smallLeft} = ${eaten} 颗，果然吃掉一样多！`,
              tipTitle: "隐蔽差转化口诀",
              tipBody: "同吃同加差不变，先从余数找出差；套用标准和差法，大数小数全拿下！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "壮壮原有", value: `${bigOrig} 颗`, tone: "coral" },
                { label: "小雅原有", value: `${smallOrig} 颗`, tone: "teal" },
                { label: "各自吃掉", value: `${eaten} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：壮壮 ${bigOrig} 颗，小雅 ${smallOrig} 颗`,
                rows: [
                  {
                    id: "big",
                    label: "壮壮原有",
                    color: "coral",
                    parts: 1,
                    partLabel: `${smallOrig}`,
                    extraValue: diff,
                    extraLabel: `${diff}颗`,
                    extraState: "highlighted",
                    baseValue: smallOrig,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小雅原有",
                    color: "teal",
                    parts: 1,
                    partLabel: `${smallOrig}`,
                    visualTotalRatio: ratios.small,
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
      modeLabel: "拓展拔高 · 藏条件 · 先转单日和",
      bookPart: "B版",
      tier: "challenge",
      title: "2 天共拔 18 根，怎么先求 1 天和？",
      subtitle: "藏条件维度：天数与每天差不匹配！先统一成「1 天之和」再算和差",
      defaultParams: { smallDaily: 3, diffDaily: 3, days: 2 },
      paramDefs: [
        { key: "smallDaily", label: "小白兔每天拔", min: 2, max: 8, step: 1, unit: "根" },
        { key: "diffDaily", label: "每天多拔几根", min: 2, max: 6, step: 2, unit: "根" },
        { key: "days", label: "一共拔了几天", min: 2, max: 4, step: 1, unit: "天" },
      ],
      build: (params) => {
        const smallDaily = params.smallDaily ?? 3;
        const diffDaily = params.diffDaily ?? 3;
        const days = params.days ?? 2;
        const bigDaily = smallDaily + diffDaily;
        const dailyTotal = smallDaily + bigDaily;
        const grandTotal = dailyTotal * days;
        const equal = dailyTotal - diffDaily;
        const ratios = { big: 0.84, small: (0.84 * smallDaily) / bigDaily };

        return {
          problemStatement: `小黑兔和小白兔一起拔胡萝卜，它们 ${days} 天一共拔了 ${grandTotal} 根。已知小黑兔每天比小白兔多拔 ${diffDaily} 根，且两只兔子每天拔的速度不变。它们每天各拔几根胡萝卜？`,
          formulas: [
            {
              id: "sdv2-1",
              latex: `${grandTotal} \\div ${days} = ${dailyTotal}\\text{ (根)}`,
              comment: "先求出两只兔子 1 天一共拔几根",
            },
            {
              id: "sdv2-2",
              latex: `${dailyTotal} - ${diffDaily} = ${equal}\\text{ (根)}`,
              comment: "拿掉每天多拔的差额",
            },
            {
              id: "sdv2-3",
              latex: `${equal} \\div 2 = ${smallDaily}\\text{ (根)}`,
              comment: "小白兔每天拔的根数",
            },
            {
              id: "sdv2-4",
              latex: `${smallDaily} + ${diffDaily} = ${bigDaily}\\text{ (根)}`,
              comment: "小黑兔每天拔的根数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看单位坑",
              title: `总量是「${days} 天的」，差却是「每天的」，能直接相减吗？`,
              narration: `上一题藏起了「差」，这一题藏起了「1 天的和」！千万小心：${grandTotal} 根是两只兔子 ${days} 天的总和，而 ${diffDaily} 根只是每天的差，时间单位不对齐！第一步应该先把谁算出来？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: `${days}天总和`, value: `${grandTotal} 根` },
                { label: "每天相差", value: `${diffDaily} 根` },
                { label: "1天之和", value: "? 根", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `两只兔子 ${days} 天共拔 ${grandTotal} 根，小黑兔每天比小白兔多拔 ${diffDaily} 根`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                diffGuide: {
                  fromRow: 0,
                  toRow: 1,
                  label: `每天多 ${diffDaily} 根`,
                },
                totalBrace: { label: `${days}天共 ${grandTotal} 根`, state: "normal" },
              },
            },
            {
              tag: "求单日和",
              title: `${days} 天共拔 ${grandTotal} 根且速度不变，1 天共拔几根？`,
              narration: `因为每天速度不变，把 ${days} 天一共拔的 ${grandTotal} 根平均分成 ${days} 天，两只兔子 1 天合起来拔多少根？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: `${days}天总和`, value: `${grandTotal} 根` },
                { label: "1天之和", value: "? 根", tone: "coral" },
                { label: "每天差", value: `${diffDaily} 根` },
              ],
              checkpoint: numberCheckpoint(
                `两只兔子 ${days} 天共拔 ${grandTotal} 根，它们 1 天一共拔几根？`,
                dailyTotal,
                " 根",
                `${grandTotal} ÷ ${days} = ${dailyTotal} 根！现在和与差都是「每天」的啦！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `先把 ${days} 天的总数平均分成每天：${grandTotal} ÷ ${days}`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    extraValue: diffDaily,
                    extraLabel: `${diffDaily}根`,
                    extraState: "detached",
                    baseValue: smallDaily,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: "1天共 ?", state: "adjusted" },
              },
            },
            {
              tag: "拿掉每天差",
              title: `1 天之和是 ${dailyTotal} 根，拿掉每天多拔的 ${diffDaily} 根剩几根？`,
              narration: `单位对齐后变成标准和差题！把小黑兔每天多拔的 ${diffDaily} 根先拿掉，剩下的 2 份一样多合起来是多少根？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1天之和", value: `${dailyTotal} 根`, tone: "teal" },
                { label: "拿掉每天差", value: `${diffDaily} 根` },
                { label: "两份一样多", value: "? 根", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${dailyTotal} 根拿掉 ${diffDaily} 根，剩下两份一共几根？`,
                equal,
                " 根",
                `${dailyTotal} − ${diffDaily} = ${equal} 根！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `1天之和 ${dailyTotal} − 差 ${diffDaily} = 两份一样多`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ? 根`, state: "adjusted" },
              },
            },
            {
              tag: "平分求小白",
              title: `两份一样多一共 ${equal} 根，小白兔每天拔几根？`,
              narration: `把 ${equal} 根平均分成 2 份，先求数量较少的小白兔每天拔多少根？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "两份共", value: `${equal} 根`, tone: "teal" },
                { label: "小白兔/天", value: "? 根", tone: "coral" },
                { label: "小黑兔/天", value: "? 根" },
              ],
              checkpoint: numberCheckpoint(
                `${equal} 根平均分 2 份，小白兔每天拔几根？`,
                smallDaily,
                " 根",
                `${equal} ÷ 2 = ${smallDaily} 根！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `平均分成 2 份求出小白兔每天的数量`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    extraValue: diffDaily,
                    extraLabel: `+${diffDaily}根`,
                    extraState: "highlighted",
                    baseValue: smallDaily,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `1天共 ${dailyTotal} 根`, state: "normal" },
              },
            },
            {
              tag: "接回求小黑",
              title: `小白兔每天 ${smallDaily} 根，小黑兔每天拔几根？`,
              narration: `把每天多拔的 ${diffDaily} 根接回给小黑兔，小黑兔每天拔几根？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小白兔/天", value: `${smallDaily} 根`, tone: "teal" },
                { label: "小黑兔/天", value: "? 根", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${smallDaily} + ${diffDaily} 等于几根？`,
                bigDaily,
                " 根",
                `${smallDaily} + ${diffDaily} = ${bigDaily} 根！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回每天多拔的 ${diffDaily} 根`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    extraValue: diffDaily,
                    extraLabel: `${diffDaily}根`,
                    extraState: "highlighted",
                    baseValue: smallDaily,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `1天共 ${dailyTotal} 根`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: `代入 ${days} 天验算总数！`,
              narration: `小白兔每天 ${smallDaily} 根，小黑兔每天 ${bigDaily} 根！验算：1 天共 ${smallDaily} + ${bigDaily} = ${dailyTotal} 根，${days} 天一共 ${dailyTotal} × ${days} = ${grandTotal} 根，完全正确！`,
              tipTitle: "先对齐再和差",
              tipBody: "几天之和配每天差，先除以天数求单日和；和与差标准对齐，再做和差不会错！相关母题：移多补少、和倍差倍。",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "小白兔/天", value: `${smallDaily} 根`, tone: "teal" },
                { label: "小黑兔/天", value: `${bigDaily} 根`, tone: "coral" },
                { label: `${days}天总验算`, value: `${grandTotal} 根`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：每天共 ${dailyTotal} 根，${days} 天共 ${grandTotal} 根`,
                rows: [
                  {
                    id: "big",
                    label: "小黑兔/天",
                    color: "coral",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    extraValue: diffDaily,
                    extraLabel: `${diffDaily}根`,
                    extraState: "highlighted",
                    baseValue: smallDaily,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小白兔/天",
                    color: "teal",
                    parts: 1,
                    partLabel: `${smallDaily}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `1天 ${dailyTotal} 根`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 跨模型 · 和差与移多补少",
      bookPart: "A版",
      tier: "standard",
      title: "甲给乙 3 本书后一样多，原来各有几本？",
      subtitle: "跨模型合体：先用「移多补少」找出藏起来的差（给 3 差 6），再套和差！",
      defaultParams: { small: 8, give: 3 },
      paramDefs: [
        { key: "small", label: "乙原来书本数", min: 6, max: 14, step: 1, unit: "本" },
        { key: "give", label: "甲给乙几本一样多", min: 2, max: 5, step: 1, unit: "本" },
      ],
      build: (params) => {
        const small = params.small ?? 8;
        const give = params.give ?? 3;
        const diff = give * 2;
        const big = small + diff;
        const total = small + big;
        const equal = total - diff;
        const ratios = { big: 0.84, small: (0.84 * small) / big };

        return {
          problemStatement: `小明和小亮一共有 ${total} 本绘本。如果小明给小亮 ${give} 本绘本，两人的绘本就一样多。请问小明和小亮原来各有多少本绘本？`,
          formulas: [
            {
              id: "sdv3-1",
              latex: `${give} \\times 2 = ${diff}\\text{ (本)}`,
              comment: `给 ${give} 本一样多，说明原来相差「给的 × 2 = ${diff} 本」`,
            },
            {
              id: "sdv3-2",
              latex: `(${total} - ${diff}) \\div 2 = ${small}\\text{ (本)}`,
              comment: "拿掉多出的差额再平分，求出小亮原来的绘本数",
            },
            {
              id: "sdv3-3",
              latex: `${small} + ${diff} = ${big}\\text{ (本)}`,
              comment: "小亮原来的本数加回差额，求出小明原来的绘本数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清移多补少",
              title: `小明给小亮 ${give} 本后两人一样多，原来小明比小亮多 ${give} 本吗？`,
              narration: `这回把「移多补少」和「和差问题」合二为一啦！大陷阱来了：小明给出去 ${give} 本（自己少了 ${give} 本），小亮同时拿进了 ${give} 本（自己多了 ${give} 本），两人一减一加，原来的差距其实是几个 ${give} 本？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "两人总绘本", value: `${total} 本` },
                { label: "小明给小亮", value: `${give} 本` },
                { label: "原来相差", value: "? 本", tone: "coral" },
              ],
              checkpoint: {
                question: `小明给小亮 ${give} 本后两人就一样多，原来小明比小亮多几本？`,
                options: [
                  `多 ${diff} 本（${give} + ${give} = ${diff} 本）`,
                  `多 ${give} 本`,
                  `多 ${give + 1} 本`,
                ],
                correctIndex: 0,
                feedbackCorrect: `躲开大陷阱啦！给出去 ${give} 本，一个少 ${give}、一个多 ${give}，原来正好相差 ${give} × 2 = ${diff} 本！`,
                feedbackWrong: `把多的那截对半切，一半（${give} 本）留给自己、一半（${give} 本）给小亮，所以原来一共多出 ${give} + ${give} = ${diff} 本哦！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `小明和小亮共有 ${total} 本绘本；小明给小亮 ${give} 本后两人一样多`,
                rows: [
                  {
                    id: "big",
                    label: "小明原有",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.big,
                    transferNote: `给小亮 ${give} 本 → 一样多`,
                  },
                  {
                    id: "small",
                    label: "小亮原有",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 本`, state: "normal" },
              },
            },
            {
              tag: "去差求小亮",
              title: `找到隐藏差 ${diff} 本！从总和 ${total} 本里拿掉 ${diff} 本，还剩几本？`,
              narration: `原来相差 ${diff} 本找出来了，立刻变成我们最拿手的标准和差题！把小明多出的 ${diff} 本先拿走，剩下两段一样长合起来是多少本？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两人之和", value: `${total} 本` },
                { label: "原来之差", value: `${diff} 本`, tone: "teal" },
                { label: "两份一样多", value: "? 本", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${total} 本拿掉多出的 ${diff} 本，剩下两份一样多共几本？`,
                equal,
                " 本",
                `${total} − ${diff} = ${equal} 本！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `拿掉多出的 ${diff} 本 → 剩下两段一样长`,
                rows: [
                  {
                    id: "big",
                    label: "小明原有",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    extraValue: diff,
                    extraLabel: `−${diff}本`,
                    extraState: "detached",
                    baseValue: small,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小亮原有",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 本`, state: "adjusted" },
              },
            },
            {
              tag: "平分求小亮",
              title: `剩下两份一共 ${equal} 本，平均分成 2 份，小亮原来有几本？`,
              narration: `把 ${equal} 本平均分成 2 份，小亮原来有多少本绘本？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两份共", value: `${equal} 本`, tone: "teal" },
                { label: "小亮原有", value: "? 本", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${equal} 本平均分成 2 份，小亮原来有几本绘本？`,
                small,
                " 本",
                `${equal} ÷ 2 = ${small} 本！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `两段一样长共 ${equal} 本 → 平分求出小亮`,
                rows: [
                  {
                    id: "big",
                    label: "小明去差",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                  {
                    id: "small",
                    label: "小亮原有",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${equal} 本`, state: "adjusted" },
              },
            },
            {
              tag: "接回求小明",
              title: `小亮原有 ${small} 本，接回多出的 ${diff} 本，小明原有几本？`,
              narration: `把小明多出的 ${diff} 本接回去，算一算小明原来有多少本绘本？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小亮原有", value: `${small} 本`, tone: "teal" },
                { label: "加上差额", value: `+${diff} 本` },
                { label: "小明原有", value: "? 本", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${small} + ${diff} 等于几本？小明原来有几本？`,
                big,
                " 本",
                `${small} + ${diff} = ${big} 本！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回多出的 ${diff} 本求出小明原有数量`,
                rows: [
                  {
                    id: "big",
                    label: "小明原有",
                    color: "coral",
                    parts: 1,
                    partLabel: `${small}`,
                    extraValue: diff,
                    extraLabel: `+${diff}本`,
                    extraState: "highlighted",
                    baseValue: small,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小亮原有",
                    color: "teal",
                    parts: 1,
                    partLabel: `${small}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `共 ${total} 本`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: `亲手给一次验算：小明 ${big} 本给小亮 ${give} 本！`,
              narration: `小明给出去 ${give} 本还剩 ${big} − ${give} = ${big - give} 本；小亮拿到 ${give} 本变成 ${small} + ${give} = ${small + give} 本，两人刚好一样多，且总数 ${big} + ${small} = ${total} 本！`,
              tipTitle: "移多补少 + 和差口诀",
              tipBody: "甲给乙几一样多，原来相差给的 2 倍；先找隐藏差，再套和差秒解答！相关母题：移多补少（一年级基础母题）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小明原有", value: `${big} 本`, tone: "coral" },
                { label: "小亮原有", value: `${small} 本`, tone: "teal" },
                { label: `给${give}本后`, value: `各 ${small + give} 本`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：小明 ${big} 本、小亮 ${small} 本`,
                rows: [
                  {
                    id: "big",
                    label: "小明原有",
                    color: "coral",
                    parts: 1,
                    partLabel: `${small}`,
                    extraValue: diff,
                    extraLabel: `${diff}本`,
                    extraState: "highlighted",
                    baseValue: small,
                    visualTotalRatio: ratios.big,
                  },
                  {
                    id: "small",
                    label: "小亮原有",
                    color: "teal",
                    parts: 1,
                    partLabel: `${small}`,
                    visualTotalRatio: ratios.small,
                  },
                ],
                totalBrace: { label: `${total} 本`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 加对象 · 三个数的和差",
      bookPart: "B版",
      tier: "challenge",
      title: "小红、小兰、小刚共有 31 张贴纸，三人各有几张？",
      subtitle: "加对象维度：从 2 条线段扩展到 3 条线段！都向最短的那一条对齐剪齐",
      defaultParams: { red: 7, d1: 3, d2: 4 },
      paramDefs: [
        { key: "red", label: "小红贴纸数（最少）", min: 5, max: 11, step: 1, unit: "张" },
        { key: "d1", label: "小兰比小红多", min: 2, max: 5, step: 1, unit: "张" },
        { key: "d2", label: "小刚比小兰多", min: 2, max: 5, step: 1, unit: "张" },
      ],
      build: (params) => {
        const red = params.red ?? 7;
        const d1 = params.d1 ?? 3;
        const d2 = params.d2 ?? 4;
        const lan = red + d1;
        const gangDiffFromRed = d1 + d2;
        const gang = red + gangDiffFromRed;
        const total = red + lan + gang;
        const extraTotal = d1 + gangDiffFromRed;
        const equal3 = total - extraTotal;

        const rGang = 0.84;
        const rLan = (0.84 * lan) / gang;
        const rRed = (0.84 * red) / gang;

        return {
          problemStatement: `小红、小兰、小刚三人一共有 ${total} 张贴纸。已知小兰比小红多 ${d1} 张，小刚比小兰多 ${d2} 张。请问三人各有多少张贴纸？`,
          formulas: [
            {
              id: "sdv4-1",
              latex: `${d1} + ${d2} = ${gangDiffFromRed}\\text{ (张)}`,
              comment: "先以最少的小红为标准，算出小刚比小红多几张",
            },
            {
              id: "sdv4-2",
              latex: `${total} - ${d1} - ${gangDiffFromRed} = ${equal3}\\text{ (张)}`,
              comment: "把小兰和小刚多出的部分全拿掉，剩下 3 段和小红一样长",
            },
            {
              id: "sdv4-3",
              latex: `\\text{小红：}${equal3} \\div 3 = ${red}，\\quad \\text{小兰：}${red} + ${d1} = ${lan}，\\quad \\text{小刚：}${lan} + ${d2} = ${gang}`,
              comment: "除以 3 求出最少的小红，再依次加回求小兰和小刚",
            },
          ],
          steps: teachingSteps([
            {
              tag: "三线对齐",
              title: "三人贴纸不一样多！小刚比最少的小红一共多几张？",
              narration: `前面只有 2 个人比多少，现在增加到了 3 个人（小红最少、小兰居中、小刚最多）！要想把 3 条线段都剪成和小红一样长，得先知道：小兰比小红多 ${d1} 张，小刚又比小兰多 ${d2} 张，那小刚比小红一共多几张？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "三人总和", value: `${total} 张` },
                { label: "小兰比小红多", value: `${d1} 张` },
                { label: "小刚比小红多", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小兰比小红多 ${d1} 张，小刚比小兰多 ${d2} 张，小刚比小红一共多几张？`,
                gangDiffFromRed,
                " 张",
                `${d1} + ${d2} = ${gangDiffFromRed} 张！像上两级台阶一样，把两段差加起来！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `三人共 ${total} 张贴纸：小兰比小红多 ${d1} 张，小刚比小兰多 ${d2} 张`,
                rows: [
                  {
                    id: "red",
                    label: "小红",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "lan",
                    label: "小兰",
                    color: "blue",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rLan,
                  },
                  {
                    id: "gang",
                    label: "小刚",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rGang,
                  },
                ],
                diffGuides: [
                  { fromRow: 0, toRow: 1, label: `比小红多 ${d1} 张` },
                  { fromRow: 1, toRow: 2, label: `比小兰多 ${d2} 张` },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "normal" },
              },
            },
            {
              tag: "剪齐三段",
              title: `拿走小兰多出的 ${d1} 张和小刚多出的 ${gangDiffFromRed} 张，还剩几张？`,
              narration: `从总和 ${total} 张里，同时剪掉小兰多出的 ${d1} 张、小刚多出的 ${gangDiffFromRed} 张（一共剪掉 ${extraTotal} 张），剩下的 3 条线段就和小红一模一样长啦！算一算剩下几张？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "三人总和", value: `${total} 张` },
                { label: "共拿掉多出", value: `${d1} + ${gangDiffFromRed} = ${extraTotal} 张` },
                { label: "3 段等长共", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${total} 张拿掉 ${d1} 张再拿掉 ${gangDiffFromRed} 张，剩下 3 段等长一共几张？`,
                equal3,
                " 张",
                `${total} − ${d1} − ${gangDiffFromRed} = ${equal3} 张！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `同时拿掉小兰多出的 ${d1} 张和小刚多出的 ${gangDiffFromRed} 张`,
                rows: [
                  {
                    id: "red",
                    label: "小红",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "lan",
                    label: "小兰",
                    color: "blue",
                    parts: 1,
                    partLabel: "?",
                    extraValue: d1,
                    extraLabel: `−${d1}`,
                    extraState: "detached",
                    baseValue: red,
                    visualTotalRatio: rLan,
                  },
                  {
                    id: "gang",
                    label: "小刚",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    extraValue: gangDiffFromRed,
                    extraLabel: `−${gangDiffFromRed}`,
                    extraState: "detached",
                    baseValue: red,
                    visualTotalRatio: rGang,
                  },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "adjusted" },
              },
            },
            {
              tag: "除以3求小红",
              title: `剩下 3 段一模一样长共 ${equal3} 张，小红有几张？`,
              narration: `这回是 3 个人，所以要平均分成 3 份！把 ${equal3} 张平均分成 3 份，最少的小红有多少张贴纸？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "3 段等长共", value: `${equal3} 张`, tone: "teal" },
                { label: "小红（最少）", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${equal3} 张平均分成 3 份，小红有多少张贴纸？`,
                red,
                " 张",
                `${equal3} ÷ 3 = ${red} 张！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `3 段一样长共 ${equal3} 张 → 除以 3 求出小红！`,
                rows: [
                  {
                    id: "red",
                    label: "小红",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "lan",
                    label: "小兰去差",
                    color: "blue",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "gang",
                    label: "小刚去差",
                    color: "coral",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: rRed,
                  },
                ],
                totalBrace: { label: `共 ${equal3} 张`, state: "adjusted" },
              },
            },
            {
              tag: "依次加回",
              title: `小红有 ${red} 张，小兰是 ${lan} 张，那最多的小刚有几张？`,
              narration: `把剪掉的尾巴接回去：小兰比小红多 ${d1} 张，所以小兰有 ${red} + ${d1} = ${lan} 张；小刚又比小兰多 ${d2} 张，算一算小刚有多少张贴纸？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "小红", value: `${red} 张`, tone: "teal" },
                { label: "小兰", value: `${lan} 张`, tone: "blue" },
                { label: "小刚", value: "? 张", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小兰有 ${lan} 张，小刚比小兰多 ${d2} 张，小刚有多少张贴纸？`,
                gang,
                " 张",
                `${lan} + ${d2} = ${gang} 张（或 ${red} + ${gangDiffFromRed} = ${gang} 张）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回多出的贴纸，求出小兰与小刚！`,
                rows: [
                  {
                    id: "red",
                    label: "小红",
                    color: "teal",
                    parts: 1,
                    partLabel: `${red}`,
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "lan",
                    label: "小兰",
                    color: "blue",
                    parts: 1,
                    partLabel: `${red}`,
                    extraValue: d1,
                    extraLabel: `+${d1}`,
                    extraState: "highlighted",
                    baseValue: red,
                    visualTotalRatio: rLan,
                  },
                  {
                    id: "gang",
                    label: "小刚",
                    color: "coral",
                    parts: 1,
                    partLabel: `${red}`,
                    extraValue: gangDiffFromRed,
                    extraLabel: `+${gangDiffFromRed}`,
                    extraState: "highlighted",
                    baseValue: red,
                    visualTotalRatio: rGang,
                  },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: `把三人贴纸合起来验算：${red} + ${lan} + ${gang} = ${total} 张！`,
              narration: `小红 ${red} 张、小兰 ${lan} 张、小刚 ${gang} 张！总和正好 ${total} 张，两两相差也全部符合！`,
              tipTitle: "三数和差口诀",
              tipBody: "三个数比多少，先找最少当标准；剪齐多余除以 3，再把尾巴接回来！相关母题：和倍差倍（多量基准法）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小红 / 小兰", value: `${red} / ${lan} 张`, tone: "teal" },
                { label: "小刚", value: `${gang} 张`, tone: "coral" },
                { label: "总和验算", value: `${total} 张`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：小红 ${red}、小兰 ${lan}、小刚 ${gang} 张`,
                rows: [
                  {
                    id: "red",
                    label: "小红",
                    color: "teal",
                    parts: 1,
                    partLabel: `${red}`,
                    visualTotalRatio: rRed,
                  },
                  {
                    id: "lan",
                    label: "小兰",
                    color: "blue",
                    parts: 1,
                    partLabel: `${red}`,
                    extraValue: d1,
                    extraLabel: `+${d1}`,
                    extraState: "normal",
                    baseValue: red,
                    visualTotalRatio: rLan,
                  },
                  {
                    id: "gang",
                    label: "小刚",
                    color: "coral",
                    parts: 1,
                    partLabel: `${red}`,
                    extraValue: gangDiffFromRed,
                    extraLabel: `+${gangDiffFromRed}`,
                    extraState: "normal",
                    baseValue: red,
                    visualTotalRatio: rGang,
                  },
                ],
                totalBrace: { label: `共 ${total} 张`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
  ],
};
