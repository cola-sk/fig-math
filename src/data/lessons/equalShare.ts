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
              tag: "审题动手",
              title: `小明比小红多 ${diff} 颗，如果全给小红会怎样？`,
              narration: `小明有 ${row1} 颗糖，小红有 ${row2} 颗糖。很多小朋友会脱口而出“给 ${diff} 颗”！先点画布下方按钮，试着一颗一颗往下移，看看如果把多出的全给了小红会发生什么？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小明原有", value: `${row1} 颗`, tone: "coral" },
                { label: "小红原有", value: `${row2} 颗`, tone: "teal" },
                { label: "多出的糖", value: "? 颗" },
                { label: "要给几颗", value: "? 颗" },
              ],
              sceneState: {
                kind: "segment-bar",
                visualMode: "dots",
                annotation: `比一比：小明 ${row1} 颗，小红 ${row2} 颗（点下方按钮试着移一移！）`,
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
              tag: "审题猜想",
              title: `姐姐给妹妹 ${give} 朵后，两人的差距只缩小 ${give} 朵吗？`,
              narration: `姐姐原来有 ${row1} 朵，妹妹原来有 ${row2} 朵。如果姐姐送给妹妹 ${give} 朵，点下方按钮试着移 ${give} 朵下去，观察两人的差距变小了几朵？`,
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
                annotation: `点下方按钮移 ${give} 朵下去，观察差距缩小了几朵！`,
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
  ],
};
