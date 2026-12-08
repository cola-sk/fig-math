import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const equalShareLesson: MathLesson = {
  id: "equal-share",
  chapterId: "00-equal-share",
  chapterTitle: "转化思维启蒙 · 移多补少",
  grade: 1,
  gradeLabel: "一年级",
  weekLabel: "思维第 6 讲",
  title: "移多补少（同样多）",
  summary:
    "亲手一颗一颗移糖果，发现「给 1 颗、差距缩小 2 颗」的秘密，轻松学会把多出来的对半分。",
  engine: "segment-bar",
  keywords: ["移多补少", "同样多", "一年级", "二年级", "给几个一样多", "相差"],
  editionMappings: EDITION_MAPPINGS["equal-share"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 给几个同样多",
      bookPart: "A版",
      tier: "base",
      title: "给几颗糖两人才一样多",
      subtitle: "打破「多 6 颗就给 6 颗」的直觉陷阱，动手移一移找到对半分的秘密",
      defaultParams: { row1: 12, row2: 6 },
      paramDefs: [
        { key: "row1", label: "小明糖果数", min: 8, max: 16, step: 2, unit: "颗" },
        { key: "row2", label: "小红糖果数", min: 2, max: 6, step: 2, unit: "颗" },
      ],
      build: (params) => {
        const row2 = Math.max(2, params.row2 ?? 6);
        const rawRow1 = Math.max(row2 + 2, params.row1 ?? 12);
        const row1 = (rawRow1 - row2) % 2 === 0 ? rawRow1 : rawRow1 + 1;
        const diff = row1 - row2;
        const move = diff / 2;
        const equal = row2 + move;

        return {
          problemStatement: `小明有 ${row1} 颗糖，小红有 ${row2} 颗糖。小明要给小红几颗糖，两人的糖才会同样多？`,
          formulas: [
            {
              id: "es-1",
              latex: `${row1} - ${row2} = ${diff}\\text{ (颗)}`,
              comment: "先找小明比小红多出几颗",
            },
            {
              id: "es-2",
              latex: `${diff} \\div 2 = ${move}\\text{ (颗)}`,
              comment: "把多出的糖对半切开，只给一半",
            },
            {
              id: "es-3",
              latex: `${row1} - ${move} = ${row2} + ${move} = ${equal}\\text{ (颗)}`,
              comment: "验算：现在两人一样多",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画图",
              title: "先读题：小明和小红各有多少颗糖？",
              narration: `小明有 ${row1} 颗糖，小红有 ${row2} 颗糖。题目要我们找出：小明给小红几颗后，两人的糖才同样多？先只把两排糖果和题干条件对上，不急着移动、也不急着算。`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小明原有", value: `${row1} 颗`, tone: "coral" },
                { label: "小红原有", value: `${row2} 颗`, tone: "teal" },
                { label: "要给几颗", value: "? 颗" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `题目条件：小明 ${row1} 颗，小红 ${row2} 颗；给几颗后两人同样多？`,
                dotVisual: {
                  unitName: "颗糖",
                  row1Label: "小明",
                  row2Label: "小红",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: 0,
                  showSplitGuide: false,
                  showAlignmentGuide: false,
                  interactive: false,
                  showSurplusColor: false,
                },
                rows: [],
              },
            },
            {
              tag: "找多出部分",
              title: "先把同样多的对齐，红糖果多出几颗？",
              narration: `虚线左边两排完全一样多，都先不用动！数一数虚线右边多出来的红色糖果一共有几颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "对齐部分", value: `各 ${row2} 颗` },
                { label: "多出红糖", value: "? 颗", tone: "coral" },
                { label: "要给几颗", value: "? 颗" },
              ],
              checkpoint: numberCheckpoint(
                `小明 ${row1} 颗比小红 ${row2} 颗多出几颗糖？`,
                diff,
                " 颗",
                `${row1} − ${row2} = ${diff} 颗，这就是多出来的部分！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `虚线左边各 ${row2} 颗一样多，重点看右边多出的红糖！`,
                dotVisual: {
                  unitName: "颗糖",
                  row1Label: "小明",
                  row2Label: "小红",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: 0,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
            {
              tag: "对半切开",
              title: `多出的 ${diff} 颗糖要怎样分，两人才同样多？`,
              narration: `发现秘密了吗？每移下去 1 颗，上面少 1 颗、下面多 1 颗，差距一下缩小 2 颗！所以我们把多出的 ${diff} 颗从正中间对半切开，自己留一半、给小红一半。该给几颗？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "多出红糖", value: `${diff} 颗`, tone: "coral" },
                { label: "每移 1 颗", value: "差距缩 2 颗", tone: "blue" },
                { label: "对半给小红", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把多出的 ${diff} 颗对半分，小明要给小红几颗糖？`,
                move,
                " 颗",
                `把 ${diff} 颗分成一样多的两份，每份是 ${move} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `把多出的 ${diff} 颗对半切开：留一半给小明，移一半给小红！`,
                dotVisual: {
                  unitName: "颗糖",
                  row1Label: "小明",
                  row2Label: "小红",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: 0,
                  showSplitGuide: true,
                },
                rows: [],
              },
            },
            {
              tag: "飞下去验证",
              title: `移下 ${move} 颗后，现在每人各有几颗？`,
              narration: `看！这 ${move} 颗红糖果飞到小红那一排啦！算一算现在小明和小红手里分别有几颗糖？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "已移给小红", value: `${move} 颗`, tone: "coral" },
                { label: "小明现有", value: "? 颗", tone: "blue" },
                { label: "小红现有", value: "? 颗", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `移完 ${move} 颗后，现在两人各有几颗糖？`,
                equal,
                " 颗",
                `${row1} − ${move} = ${equal} 颗，${row2} + ${move} = ${equal} 颗，完全一样多！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `${move} 颗红糖飞给小红，两排严丝合缝对齐啦！`,
                dotVisual: {
                  unitName: "颗糖",
                  row1Label: "小明",
                  row2Label: "小红",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: move,
                  showSplitGuide: true,
                },
                rows: [],
              },
            },
            {
              tag: "总结口诀",
              title: "验算成功！记住移多补少小口诀",
              narration: `小明 ${row1} − ${move} = ${equal} 颗，小红 ${row2} + ${move} = ${equal} 颗！以后遇到“给几个同样多”，千万别把多出的全给出去，一定要先算多几个，再对半分！`,
              tipTitle: "移多补少顺口溜",
              tipBody: "先找多出有几个，千万不能全给它；多出部分对半分，留一半来给一半！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "相差数", value: `${diff} 颗` },
                { label: "移动数", value: `${move} 颗`, tone: "coral" },
                { label: "现在各有", value: `${equal} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `答案：给 ${move} 颗糖，现在两人各有 ${equal} 颗！`,
                dotVisual: {
                  unitName: "颗糖",
                  row1Label: "小明",
                  row2Label: "小红",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: move,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 反求原来多几个",
      bookPart: "A版",
      tier: "standard",
      title: "给了 4 颗后一样多，原来多几颗？",
      subtitle: "逆向考法最高频陷阱：给了 4 颗，原来可不是只多 4 颗哦！",
      defaultParams: { move: 4, base: 5 },
      paramDefs: [
        { key: "move", label: "哥哥给弟弟的颗数", min: 2, max: 6, step: 1, unit: "颗" },
      ],
      build: (params) => {
        const move = Math.max(2, params.move ?? 4);
        const base = params.base ?? 5;
        const diff = move * 2;
        const equal = base + move;
        const row1 = base + diff;

        return {
          problemStatement: `哥哥给弟弟 ${move} 颗弹珠后，两人的弹珠就同样多了。问：原来哥哥比弟弟多几颗弹珠？`,
          formulas: [
            {
              id: "es-v1-1",
              latex: `${move} + ${move} = ${diff}\\text{ (颗)}`,
              comment: "自己留一份、给弟弟一份，原来多出 2 个移动数",
            },
            {
              id: "es-v1-2",
              latex: `${move} \\times 2 = ${diff}\\text{ (颗)}`,
              comment: "相差数 = 移动数 × 2",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题设疑",
              title: `哥哥给了弟弟 ${move} 颗就一样多，原来只多 ${move} 颗吗？`,
              narration: `很多小朋友会猜“原来多 ${move} 颗”。先别急！把时间倒流，让那 ${move} 颗弹珠从弟弟手里飞回哥哥手里看看会发生什么？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "给出去的弹珠", value: `${move} 颗`, tone: "coral" },
                { label: "给完后的状态", value: "两人同样多", tone: "teal" },
                { label: "原来多几颗", value: "? 颗" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `给完 ${move} 颗后两排齐平，现在试着把 ${move} 颗还回上面！`,
                dotVisual: {
                  unitName: "颗弹珠",
                  row1Label: "哥哥",
                  row2Label: "弟弟",
                  row1Count: row1,
                  row2Count: base,
                  movedCount: move,
                  showSplitGuide: false,
                  showAlignmentGuide: false,
                  interactive: false,
                  showSurplusColor: false,
                },
                rows: [],
              },
            },
            {
              tag: "倒放还回",
              title: "看！弟弟手里变少了，哥哥手里变多了！",
              narration: `现在弟弟把这 ${move} 颗还给哥哥：弟弟少了 ${move} 颗，哥哥又多了 ${move} 颗！想一想，一增一减之后，两排之间拉开了几份「${move} 颗」的差距？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "弟弟少了", value: `${move} 颗`, tone: "teal" },
                { label: "哥哥多了", value: `${move} 颗`, tone: "coral" },
                { label: "原来相差", value: "? 颗", tone: "coral" },
              ],
              checkpoint: {
                question: `弟弟还回 ${move} 颗给哥哥后，哥哥多出来的部分有几个 ${move} 颗？`,
                options: ["只有 1 个", "有 2 个（一增一减）", "有 3 个"],
                correctIndex: 1,
                feedbackCorrect: `太敏锐了！哥哥拿到 ${move} 颗，弟弟少掉 ${move} 颗，一增一减合起来是 2 个 ${move} 颗！`,
                feedbackWrong: `注意看虚线右边多出来的红弹珠：左边一份是原本哥哥留下的，右边一份是刚还回来的，一共 2 份哦！`,
              },
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `还回去以后，虚线右边整齐地出现两份「${move} 颗」！`,
                dotVisual: {
                  unitName: "颗弹珠",
                  row1Label: "哥哥",
                  row2Label: "弟弟",
                  row1Count: row1,
                  row2Count: base,
                  movedCount: 0,
                  showSplitGuide: true,
                },
                rows: [],
              },
            },
            {
              tag: "算出原差",
              title: `两份 ${move} 颗合起来，原来哥哥比弟弟多几颗？`,
              narration: `看虚线右边，切开线的左边有 ${move} 颗，右边也有 ${move} 颗。把这两份加起来就是原来多的颗数！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "左边一份", value: `${move} 颗` },
                { label: "右边一份", value: `${move} 颗` },
                { label: "原来相差", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `原来哥哥比弟弟多几颗弹珠？`,
                diff,
                " 颗",
                `${move} + ${move} = ${diff} 颗（也就是 ${move} × 2 = ${diff} 颗）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `一份 ${move} 颗 + 一份 ${move} 颗 = ? 颗`,
                dotVisual: {
                  unitName: "颗弹珠",
                  row1Label: "哥哥",
                  row2Label: "弟弟",
                  row1Count: row1,
                  row2Count: base,
                  movedCount: 0,
                  showSplitGuide: true,
                },
                rows: [],
              },
            },
            {
              tag: "代入验算",
              title: `假设弟弟原来有 ${base} 颗，再演一遍验证！`,
              narration: `如果弟弟原来有 ${base} 颗，哥哥多 ${diff} 颗就是 ${row1} 颗。哥哥再给弟弟 ${move} 颗：哥哥剩 ${equal} 颗，弟弟变成 ${equal} 颗，果然一样多！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "假设弟弟原有", value: `${base} 颗` },
                { label: "哥哥原有", value: `${row1} 颗` },
                { label: "给完各有", value: `${equal} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `验算：${row1} − ${move} = ${equal}，${base} + ${move} = ${equal} ✓`,
                dotVisual: {
                  unitName: "颗弹珠",
                  row1Label: "哥哥",
                  row2Label: "弟弟",
                  row1Count: row1,
                  row2Count: base,
                  movedCount: move,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
            {
              tag: "口诀收官",
              title: "牢记「相差数 = 移动数 × 2」",
              narration: `只要听见“给 A 个以后两人同样多”，立刻反应：原来多出来的不是 A，而是 A + A（2 个 A）！`,
              tipTitle: "反求相差口诀",
              tipBody: "给完之后一样多，原来相差是双倍：移动几个就乘 2！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "移动数", value: `${move} 颗` },
                { label: "原来多出", value: `${diff} 颗`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `答案：原来哥哥比弟弟多 ${diff} 颗弹珠！`,
                dotVisual: {
                  unitName: "颗弹珠",
                  row1Label: "哥哥",
                  row2Label: "弟弟",
                  row1Count: row1,
                  row2Count: base,
                  movedCount: 0,
                  showSplitGuide: true,
                },
                rows: [],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 给完还多几颗",
      bookPart: "B版",
      tier: "challenge",
      title: "给了 2 朵以后，姐姐还比妹妹多几朵？",
      subtitle: "不一定要给到一样多！学会算「给完之后新差距」",
      defaultParams: { row1: 14, row2: 6, give: 2 },
      paramDefs: [
        { key: "row1", label: "姐姐花朵数", min: 12, max: 16, step: 2, unit: "朵" },
        { key: "give", label: "给妹妹几朵", min: 1, max: 3, step: 1, unit: "朵" },
      ],
      build: (params) => {
        const row2 = 6;
        const row1 = Math.max(12, params.row1 ?? 14);
        const give = Math.min(3, Math.max(1, params.give ?? 2));
        const initDiff = row1 - row2;
        const shrink = give * 2;
        const remainDiff = initDiff - shrink;

        return {
          problemStatement: `姐姐有 ${row1} 朵小红花，妹妹有 ${row2} 朵小红花。姐姐送给妹妹 ${give} 朵后，姐姐还比妹妹多几朵？`,
          formulas: [
            {
              id: "es-v2-1",
              latex: `${row1} - ${row2} = ${initDiff}\\text{ (朵)}`,
              comment: "原来姐姐比妹妹多出的朵数",
            },
            {
              id: "es-v2-2",
              latex: `${give} \\times 2 = ${shrink}\\text{ (朵)}`,
              comment: "给 1 朵差距缩 2 朵，给出去使差距缩小了这么多",
            },
            {
              id: "es-v2-3",
              latex: `${initDiff} - ${shrink} = ${remainDiff}\\text{ (朵)}`,
              comment: "现在姐姐还比妹妹多的朵数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画图",
              title: "先读题：姐姐和妹妹各有多少朵花？",
              narration: `姐姐原来有 ${row1} 朵小红花，妹妹原来有 ${row2} 朵小红花。题目说姐姐送给妹妹 ${give} 朵后，问姐姐还比妹妹多几朵。先只把原来的两排花和题干条件看清楚，不急着移动。`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "姐姐原有", value: `${row1} 朵`, tone: "coral" },
                { label: "妹妹原有", value: `${row2} 朵`, tone: "teal" },
                { label: "送给妹妹", value: `${give} 朵`, tone: "blue" },
                { label: "现在还多", value: "? 朵" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `题目条件：姐姐 ${row1} 朵，妹妹 ${row2} 朵；送给 ${give} 朵后还多几朵？`,
                dotVisual: {
                  unitName: "朵花",
                  row1Label: "姐姐",
                  row2Label: "妹妹",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: 0,
                  showSplitGuide: false,
                  showAlignmentGuide: false,
                  interactive: false,
                  showSurplusColor: false,
                },
                rows: [],
              },
            },
            {
              tag: "先求原差",
              title: "第一步：没送花之前，姐姐比妹妹多几朵？",
              narration: `先看原来的两排小红花：姐姐 ${row1} 朵，妹妹 ${row2} 朵，原来多出几朵？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原来多出", value: "? 朵", tone: "coral" },
                { label: "送出朵数", value: `${give} 朵` },
              ],
              checkpoint: numberCheckpoint(
                `原来姐姐比妹妹多几朵花？`,
                initDiff,
                " 朵",
                `${row1} − ${row2} = ${initDiff} 朵！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `先算原来的差距：${row1} − ${row2} = ? 朵`,
                dotVisual: {
                  unitName: "朵花",
                  row1Label: "姐姐",
                  row2Label: "妹妹",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: 0,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
            {
              tag: "看差距变化",
              title: `送给妹妹 ${give} 朵，差距一共缩小了几朵？`,
              narration: `看图：姐姐少了 ${give} 朵，同时妹妹多了 ${give} 朵！这一来一回，两人的差距一共缩小了几朵？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "原来多出", value: `${initDiff} 朵` },
                { label: "送给妹妹", value: `${give} 朵`, tone: "blue" },
                { label: "差距缩小", value: "? 朵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `姐姐给妹妹 ${give} 朵后，两人的差距缩小了几朵？`,
                shrink,
                " 朵",
                `姐姐少 ${give} 朵、妹妹多 ${give} 朵，差距缩小 ${give} + ${give} = ${shrink} 朵！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `${give} 朵飞到妹妹这排：上少 ${give}、下多 ${give}，差距缩小双倍！`,
                dotVisual: {
                  unitName: "朵花",
                  row1Label: "姐姐",
                  row2Label: "妹妹",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: give,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
            {
              tag: "求现在多几",
              title: `原来多 ${initDiff} 朵，差距缩小了 ${shrink} 朵，现在还多几朵？`,
              narration: `直接用原来的差距减去缩小的差距，或者看图用现在姐姐的 ${row1 - give} 朵减去妹妹的 ${row2 + give} 朵！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "姐姐现有", value: `${row1 - give} 朵` },
                { label: "妹妹现有", value: `${row2 + give} 朵` },
                { label: "现在还多", value: "? 朵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `现在姐姐还比妹妹多几朵花？`,
                remainDiff,
                " 朵",
                `${initDiff} − ${shrink} = ${remainDiff} 朵（验算：${row1 - give} − ${row2 + give} = ${remainDiff} 朵）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `姐姐 ${row1 - give} 朵 vs 妹妹 ${row2 + give} 朵，还多几朵？`,
                dotVisual: {
                  unitName: "朵花",
                  row1Label: "姐姐",
                  row2Label: "妹妹",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: give,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
            {
              tag: "验算与口诀",
              title: "双方法验证一致！",
              narration: `方法一：差距 ${initDiff} − ${give}×2 = ${remainDiff} 朵；方法二：姐姐变 ${row1 - give} 朵、妹妹变 ${row2 + give} 朵，相差 ${remainDiff} 朵！两种办法结果一样！`,
              tipTitle: "给完算新差口诀",
              tipBody: "只要一人给另一人，每给 1 个差缩 2；新差 = 原差 − 移动数 × 2！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "原来多出", value: `${initDiff} 朵` },
                { label: "差距缩小", value: `${shrink} 朵` },
                { label: "现在还多", value: `${remainDiff} 朵`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `答案：姐姐现在还比妹妹多 ${remainDiff} 朵！`,
                dotVisual: {
                  unitName: "朵花",
                  row1Label: "姐姐",
                  row2Label: "妹妹",
                  row1Count: row1,
                  row2Count: row2,
                  movedCount: give,
                  showSplitGuide: false,
                },
                rows: [],
              },
            },
          ]),
        };
      },
    },
    {
      id: "give-and-overtake",
      modeLabel: "经典变式 · 藏条件 · 给完反而比对方少（跨过同样多）",
      bookPart: "A版",
      tier: "standard",
      title: "哥哥给妹妹 5 颗糖后，妹妹反而比哥哥多 2 颗：原来哥哥多几颗？",
      subtitle: "这次哥哥给得太慷慨，不但拉平了差距，还“给过头”让妹妹反超 2 颗！倒推回来别忘减掉反超的 2 颗！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "哥哥原来比妹妹多一些糖果。哥哥大方地给了妹妹 5 颗糖后，结果妹妹反而比哥哥多出 2 颗糖。请问原来哥哥比妹妹多几颗糖？",
        formulas: [
          { id: "f1", latex: "\\text{若给 5 颗正好一样多} \\implies \\text{原差} = 5 \\times 2 = 10\\text{（颗）}", comment: "先算拉平同样多时的标准两倍差" },
          { id: "f2", latex: "\\text{妹妹反超 2 颗} \\implies \\text{原差} = 10 - 2 = 8\\text{（颗）}", comment: "说明其实给 4 颗就一样多了，多给了 1 颗导致妹妹反超 2 颗" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "给完不是一样多，而是妹妹反超 2 颗！原来哥哥比妹妹多 10 颗吗？",
            narration:
              "前面学过：哥哥给妹妹 5 颗后如果“同样多”，原来哥哥多 5 × 2 = 10 颗。但这回哥哥给完 5 颗后，妹妹竟然反超多出 2 颗！说明哥哥给多了还是给少了？原来的差比 10 颗大还是小？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "哥哥给出", value: "5 颗" },
              { label: "原来多几颗", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：哥哥给妹妹 5 颗后，妹妹反比哥哥多 2 颗，求原差",
              rows: [
                { id: "b", label: "后来哥哥", color: "blue", parts: 1, partLabel: "现存", visualTotalRatio: 0.7 },
                { id: "s", label: "后来妹妹", color: "coral", parts: 1, partLabel: "反超多 2 颗", visualTotalRatio: 0.9 },
              ],
            },
          },
          {
            step: 2,
            tag: "从后来倒推回去",
            title: "让妹妹把刚才收到的 5 颗糖退还给哥哥！差距怎么变？",
            narration:
              "太直观了！现在是妹妹比哥哥多 2 颗。把时间倒带——让妹妹把刚才的 5 颗糖全部还给哥哥！哥哥立刻多 5 颗，妹妹立刻少 5 颗，一增一减哥哥一下子追回 5 × 2 = 10 颗的差距！",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "退还 5 颗差距变化", value: "哥哥追回 10 颗", tone: "teal" },
              { label: "追平妹妹多出的 2 颗后", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "现在妹妹比哥哥多 2 颗，把 5 颗糖退回给哥哥（拉回 10 颗差距）后，原来哥哥比妹妹多几颗？",
              options: ["8 颗", "10 颗", "12 颗"],
              correctIndex: 0,
              feedbackCorrect: "太清醒了！先用 2 颗把妹妹反超的追平，剩下 10 − 2 = 8 颗就是原来哥哥多出的！",
              feedbackWrong: "本来妹妹领先 2 颗，哥哥追回 10 颗差距后，先追平 2 颗，还反超 10 − 2 颗！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "时间倒带：妹妹还回 5 颗，哥哥追回 10 颗差距 → 10 − 2 = ?",
              rows: [
                { id: "b", label: "原来哥哥", color: "coral", parts: 1, partLabel: "和妹妹同长", extraValue: 8, extraLabel: "+原多?", extraState: "highlighted", visualTotalRatio: 1 },
                { id: "s", label: "原来妹妹", color: "teal", parts: 1, partLabel: "原来妹妹", visualTotalRatio: 0.55 },
              ],
            },
          },
          {
            step: 3,
            tag: "具体数字试一试",
            title: "用具体糖果验证！设妹妹原有 4 颗、哥哥原有 12 颗（差 8 颗）",
            narration:
              "动手试一遍超踏实：假设妹妹原有 4 颗，哥哥比她多 8 颗也就是 12 颗。哥哥给妹妹 5 颗后：哥哥剩 12 − 5 = 7 颗，妹妹变成 4 + 5 = 9 颗！9 − 7 = 2 颗，妹妹果然反超几颗？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "假设原数", value: "哥 12 / 妹 4 (差8)", tone: "teal" },
              { label: "给 5 颗后", value: "哥 7 / 妹 9", tone: "coral" },
            ],
            checkpoint: {
              question: "哥哥 12 颗给妹妹 4 颗后，妹妹变成 9 颗、哥哥剩 7 颗，妹妹正好比哥哥多几颗？",
              options: ["1 颗", "2 颗", "4 颗"],
              correctIndex: 1,
              feedbackCorrect: "完全吻合！9 − 7 = 2 颗！如果是原来多 12 颗，给 5 颗后应该是哥哥还多 2 颗，不是妹妹多 2 颗！",
              feedbackWrong: "算一算妹妹后来的 9 颗减去哥哥后来的 7 颗：9 − 7 = ?",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "特值验算：哥 12 颗给 5 颗剩 7 颗，妹 4 颗收 5 颗变 9 颗（反超 2 颗 ✓）",
              rows: [
                { id: "b", label: "后来哥哥 (7颗)", color: "blue", parts: 1, partLabel: "12 − 5 = 7", visualTotalRatio: 7 / 12 },
                { id: "s", label: "后来妹妹 (9颗)", color: "coral", parts: 1, partLabel: "4 + 5 = 9", visualTotalRatio: 9 / 12 },
              ],
              diffGuide: { label: "妹妹反超 2 颗 ✓", fromRow: 0, toRow: 1, highlight: true },
            },
          },
          {
            step: 4,
            tag: "对比两种情形",
            title: "一秒分清“给完哥哥还多 2”和“给完妹妹反超 2”！",
            narration:
              "给完哥哥还多 2 颗（没给够）→ 原差 = 5×2 + 2 = 12 颗；给完妹妹反超 2 颗（给过头了！）→ 原差 = 5×2 − 2 = 8 颗！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "没给够(哥还多2)", value: "5×2 + 2 = 12", tone: "blue" },
              { label: "给过头(妹反超2)", value: "5×2 − 2 = 8 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原来哥哥比妹妹多 5 × 2 − 2 = 8 颗 ✓",
              rows: [
                { id: "b", label: "原哥哥", color: "coral", parts: 1, partLabel: "比妹妹多 8 颗", visualTotalRatio: 1 },
                { id: "s", label: "原妹妹", color: "teal", parts: 1, partLabel: "基准", visualTotalRatio: 0.55 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：原来哥哥比妹妹多 8 颗糖！",
            narration:
              "记住“先算给数 × 2，看清给完谁更多”：自己还多就加上，对方反超就减去！",
            tipTitle: "反超移多补少口诀",
            tipBody: "给完一样多：原差 = 给数 × 2；给完自己还多就加剩差，给过头被反超就减反超！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "原差算式", value: "5 × 2 − 2", tone: "teal" },
              { label: "原来多出", value: "8 颗", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原来哥哥比妹妹多 8 颗糖 ✓",
              rows: [
                { id: "b", label: "原哥哥 (12)", color: "coral", parts: 1, partLabel: "多 8 颗", visualTotalRatio: 1 },
                { id: "s", label: "原妹妹 (4)", color: "teal", parts: 1, partLabel: "4 颗", visualTotalRatio: 4 / 12 },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "three-kids-equal-share",
      modeLabel: "拓展拔高 · 加对象 · 三人移多补少（衔接平均数）",
      bookPart: "B版",
      tier: "challenge",
      title: "小明 14 颗、小红 10 颗、小刚 6 颗：怎么移让三人都一样多？",
      subtitle: "从两个人扩到三个人！先把三人的糖合在一起定出“一样多的线”，再看谁多给谁！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "小明有 14 颗糖，小红有 10 颗糖，小刚有 6 颗糖。怎样移动糖果，才能让三个小朋友手里的糖一样多？每人最后有几颗？",
        formulas: [
          { id: "f1", latex: "\\text{三人总糖数} = 14 + 10 + 6 = 30\\text{（颗）}", comment: "移来移去总糖数永远不变" },
          { id: "f2", latex: "\\text{每人一样多} = 30 \\div 3 = 10\\text{（颗）}", comment: "把 30 颗平分给 3 人，每人应该有 10 颗" },
          { id: "f3", latex: "\\text{小明给小刚 } 14 - 10 = 4\\text{（颗）}，\\quad \\text{小红不用动！}", comment: "小红正好 10 颗不动，小明把多出的 4 颗给小刚" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "变成三个人啦！14 颗、10 颗、6 颗拉平后，每人有几颗？",
            narration:
              "这次从两个人变成了三个人：小明 14 颗，小红 10 颗，小刚 6 颗！先看一看三个人的糖：小红刚好夹在中间，那三个人一样多时，每人应该有几颗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "三人原有", value: "14、10、6 颗" },
              { label: "拉平后每人", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：小明 14 颗、小红 10 颗、小刚 6 颗",
              rows: [
                { id: "a", label: "小明 (14)", color: "coral", parts: 1, partLabel: "14 颗", visualTotalRatio: 1 },
                { id: "b", label: "小红 (10)", color: "teal", parts: 1, partLabel: "10 颗", visualTotalRatio: 10 / 14 },
                { id: "c", label: "小刚 (6)", color: "blue", parts: 1, partLabel: "6 颗", visualTotalRatio: 6 / 14 },
              ],
            },
          },
          {
            step: 2,
            tag: "合总定均线",
            title: "三人合起来一共 14 + 10 + 6 = 30 颗，平分给 3 人每人几颗？",
            narration:
              "糖只在三个人之间搬家，总数 14 + 10 + 6 = 30 颗一点没变！把 30 颗糖平均分给 3 个人，拉平后每人应该有几颗？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "三人总糖数", value: "30 颗", tone: "teal" },
              { label: "每人一样多", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "30 颗糖平均分给 3 个小朋友，拉平后每人有几颗？",
              options: ["8 颗", "10 颗", "12 颗"],
              correctIndex: 1,
              feedbackCorrect: "算得又快又准！30 ÷ 3 = 10 颗，小红本来就是 10 颗，根本不用动！",
              feedbackWrong: "想一想 3 乘以几等于 30？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "三人一共 30 颗糖，平均分给 3 人 → 每人 = ?",
              rows: [
                { id: "a", label: "小明", color: "coral", parts: 1, partLabel: "14 颗", visualTotalRatio: 1 },
                { id: "b", label: "小红", color: "teal", parts: 1, partLabel: "10 颗", visualTotalRatio: 10 / 14 },
                { id: "c", label: "小刚", color: "blue", parts: 1, partLabel: "6 颗", visualTotalRatio: 6 / 14 },
              ],
              totalBrace: { label: "共 30 颗 ÷ 3 = ?", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "动手调配",
            title: "目标每人 10 颗！小明要给小刚几颗糖，小红要动吗？",
            narration:
              "对照 10 颗目标线：小红正好 10 颗（坐着不动！），小明有 14 颗多出 4 颗，小刚有 6 颗正好缺 4 颗！小明给小刚几颗糖就能让三人齐平？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "目标线", value: "每人 10 颗", tone: "teal" },
              { label: "小明给小刚", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "小明有 14 颗、小刚有 6 颗，小明要给小刚几颗糖才能让三人都变成 10 颗？",
              options: ["2 颗", "4 颗", "8 颗"],
              correctIndex: 1,
              feedbackCorrect: "全对！小明给小刚 4 颗后：14 − 4 = 10 颗，6 + 4 = 10 颗，三人全部变成 10 颗！",
              feedbackWrong: "小明比 10 颗多出 14 − 10 = 4 颗，把多出的 4 颗全部给小刚就行！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把小明高出 10 颗的那 4 颗搬给小刚！",
              rows: [
                { id: "a", label: "小明 (14)", color: "coral", parts: 1, partLabel: "10", extraValue: 4, extraLabel: "多4→给小刚", extraState: "detached", visualTotalRatio: 1 },
                { id: "b", label: "小红 (10)", color: "teal", parts: 1, partLabel: "正好 10", visualTotalRatio: 10 / 14 },
                { id: "c", label: "小刚 (6)", color: "blue", parts: 1, partLabel: "6 (缺4)", visualTotalRatio: 6 / 14 },
              ],
            },
          },
          {
            step: 4,
            tag: "齐平验算",
            title: "移完检验：小明 10、小红 10、小刚 10，一共还是 30 颗！",
            narration:
              "14 − 4 = 10，小红 10，6 + 4 = 10，三个人一样多！这就是三年级马上要学的“平均数”的亲身预演！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "调配方案", value: "小明给小刚 4 颗", tone: "coral" },
              { label: "最终每人", value: "10 颗 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "齐平完成：三人各有 10 颗 ✓",
              rows: [
                { id: "a", label: "小明", color: "coral", parts: 1, partLabel: "10 颗", visualTotalRatio: 10 / 14 },
                { id: "b", label: "小红", color: "teal", parts: 1, partLabel: "10 颗", visualTotalRatio: 10 / 14 },
                { id: "c", label: "小刚", color: "blue", parts: 1, partLabel: "10 颗", visualTotalRatio: 10 / 14 },
              ],
              totalBrace: { label: "3 × 10 = 30 颗 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：小明给小刚 4 颗，最后每人 10 颗！",
            narration:
              "两人移多补少看差除以 2，三人以上移多补少先算总数定“平均线”，高出多少就搬多少！",
            tipTitle: "多人移多补少口诀",
            tipBody: "多人移多补少，先合总数除以人数定目标；高的把多出部分搬给矮的！（相关母题：三年级平均数问题）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "移动方案", value: "小明给小刚 4 颗", tone: "coral" },
              { label: "每人最终", value: "10 颗", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "每人 10 颗，小明给小刚 4 颗 ✓",
              rows: [
                { id: "a", label: "小明 10 颗", color: "coral", parts: 1, partLabel: "10", visualTotalRatio: 10 / 14 },
                { id: "b", label: "小红 10 颗", color: "teal", parts: 1, partLabel: "10", visualTotalRatio: 10 / 14 },
                { id: "c", label: "小刚 10 颗", color: "blue", parts: 1, partLabel: "10", visualTotalRatio: 10 / 14 },
              ],
              totalBrace: { label: "三人齐平 10 颗 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
