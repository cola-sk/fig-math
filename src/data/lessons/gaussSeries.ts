import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const gaussSeriesLesson: MathLesson = {
  id: "gauss-series",
  chapterId: "03-gauss",
  chapterTitle: "巧算与配对思维",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 8 讲",
  title: "等差数列与高斯求和",
  summary:
    "把斜坡一样的等差数列倒扣配对成大长方形，看懂「(首项+末项)×项数÷2」与「中间数×项数」。",
  engine: "combo-visual",
  keywords: ["高斯求和", "等差数列", "首尾配对", "中间数", "巧算", "座位"],
  editionMappings: EDITION_MAPPINGS["gauss-series"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 首尾配对求和",
      bookPart: "A版",
      tier: "base",
      title: "倒扣阶梯巧算 1+2+3+…+10",
      subtitle: "不硬背公式！亲手倒扣一座一样的阶梯，一眼看懂为什么要除以 2",
      defaultParams: { count: 10 },
      paramDefs: [
        { key: "count", label: "加到几（项数）", min: 6, max: 12, step: 2, unit: "项" },
      ],
      build: (params) => {
        const count = Math.max(6, params.count ?? 10);
        const terms = Array.from({ length: count }, (_, i) => i + 1);
        const pairSum = 1 + count;
        const doubled = pairSum * count;
        const total = doubled / 2;

        return {
          problemStatement: `巧算连加：1 + 2 + 3 + … + ${count} = ？`,
          formulas: [
            {
              id: "gs-1",
              latex: `1 + ${count} = ${pairSum}`,
              comment: "倒扣配对后，每一竖排的高都一样（首项 + 末项）",
            },
            {
              id: "gs-2",
              latex: `${pairSum} \\times ${count} = ${doubled}`,
              comment: "两座一样的阶梯拼成大长方形的总数",
            },
            {
              id: "gs-3",
              latex: `${doubled} \\div 2 = ${total}`,
              comment: "只求原来 1 座阶梯，记得除以 2！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题观察",
              title: `从 1 加到 ${count} 像一座小楼梯，怎样不用挨个死加？`,
              narration: `把 1、2、3……${count} 排成一座越来越高的蓝色阶梯。如果拿一座一模一样的红色阶梯倒扣在它上面，你猜会拼成一个什么规整的图形？先点下方按钮试试看！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "首项 / 末项", value: `1 / ${count}` },
                { label: "项数", value: `${count} 个数`, tone: "blue" },
                { label: "总和", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `蓝色阶梯：1 + 2 + … + ${count}（点下方按钮倒扣配对！）`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  hideResult: true,
                },
              },
            },
            {
              tag: "倒扣拼长方形",
              title: "倒扣配对后，每一竖排的高度都是多少？",
              narration: `哇！把倒过来的红色阶梯盖上去，最矮的 1 刚好配上最高的 ${count}，第 2 排的 2 配上 ${count - 1}……算一算，每一竖排合起来都是几？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "每排之和", value: "?", tone: "coral" },
                { label: "一共几排", value: `${count} 排`, tone: "teal" },
                { label: "原阶梯和", value: "?" },
              ],
              checkpoint: numberCheckpoint(
                `倒扣配对后，每一竖排合起来都是多少？`,
                pairSum,
                "",
                `1 + ${count} = ${pairSum}，而且 2 + ${count - 1} = ${pairSum}，每一排都齐平！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `两座阶梯拼成齐平的大长方形：每排都是 1 + ${count}`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: false,
                  hideResult: true,
                },
              },
            },
            {
              tag: "求长方形总数",
              title: `大长方形有 ${count} 排、每排 ${pairSum}，两座阶梯合起来是多少？`,
              narration: `现在不用挨个加了，直接用乘法算出整个大长方形（两座阶梯合起来）一共是多少！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每排之和", value: `${pairSum}`, tone: "teal" },
                { label: "总排数", value: `${count} 排` },
                { label: "两座阶梯和", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `每排 ${pairSum}、共 ${count} 排，两座阶梯合起来是多少？`,
                doubled,
                "",
                `${pairSum} × ${count} = ${doubled}！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `大长方形总和 = ${pairSum} × ${count}（包含 2 座阶梯哦！）`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "别忘除以2",
              title: `关键一步：我们只要原来的 1 座蓝色阶梯，结果是多少？`,
              narration: `大长方形 ${doubled} 是把原阶梯复制成两座拼出来的！所以必须除以 2 才得到原来的和。算一算最终得数是多少？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "两座阶梯和", value: `${doubled}`, tone: "blue" },
                { label: "只要 1 座", value: "除以 2" },
                { label: "最终总和", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把两座阶梯的总和 ${doubled} 除以 2，1+2+…+${count} 等于多少？`,
                total,
                "",
                `${doubled} ÷ 2 = ${total}！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `两座阶梯是 ${doubled}，除以 2 就得到蓝色原阶梯！`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "揭晓与公式",
              title: `高斯求和秒解：总和 = ${total}！`,
              narration: `这就是大数学家高斯小时候发现的秘密：只要每相邻两个数相差一样（等差数列），就能倒扣成大长方形，用「(首项 + 末项) × 项数 ÷ 2」一秒算出来！`,
              tipTitle: "高斯求和口诀",
              tipBody: "首尾配对一样高，乘上项数拼方块；两座梯子算两遍，最后千万除以 2！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "首项 + 末项", value: `${pairSum}` },
                { label: "项数", value: `${count}` },
                { label: "总和", value: `${total}`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `答案：1 + 2 + … + ${count} = (${1}+${count}) × ${count} ÷ 2 = ${total}`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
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
      modeLabel: "经典变式 · 剧院座位（先求末项）",
      bookPart: "A版",
      tier: "standard",
      title: "每排多 2 个座位，8 排共多少座位？",
      subtitle: "公差不是 1 且没给最后一排！先借植树间隔思想算出末项，再配对求和",
      defaultParams: { first: 10, diff: 2, rows: 8 },
      paramDefs: [
        { key: "first", label: "第 1 排座位数", min: 6, max: 14, step: 2, unit: "个" },
        { key: "rows", label: "总排数", min: 6, max: 10, step: 2, unit: "排" },
      ],
      build: (params) => {
        const first = Math.max(6, params.first ?? 10);
        const diff = params.diff ?? 2;
        const rows = Math.max(6, params.rows ?? 8);
        const terms = Array.from({ length: rows }, (_, i) => first + i * diff);
        const last = terms[terms.length - 1];
        const pairSum = first + last;
        const total = (pairSum * rows) / 2;

        return {
          problemStatement: `小剧场第 1 排有 ${first} 个座位，往后每一排都比前一排多 ${diff} 个座位，一共有 ${rows} 排。这个小剧场共有多少个座位？`,
          formulas: [
            {
              id: "gs-v1-1",
              latex: `${first} + (${rows} - 1) \\times ${diff} = ${last}\\text{ (个)}`,
              comment: `从第 1 排到第 ${rows} 排间隔 ${rows - 1} 次，求出末项`,
            },
            {
              id: "gs-v1-2",
              latex: `(${first} + ${last}) \\times ${rows} \\div 2 = ${total}\\text{ (个)}`,
              comment: "首尾配对求出总座位数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题找缺口",
              title: "想用高斯首尾配对，还缺哪一个关键数？",
              narration: `我们知道第 1 排有 ${first} 个座位（首项），共 ${rows} 排（项数），但题目没有直接告诉我们最后一排（第 ${rows} 排）有几个座位！得先算出最后一排！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第 1 排（首项）", value: `${first} 个` },
                { label: "每排多（公差）", value: `+${diff} 个`, tone: "blue" },
                { label: "第 " + rows + " 排（末项）", value: "? 个", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `每排递增 ${diff} 个座位，共 ${rows} 排`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  hideResult: true,
                  unit: "座位",
                },
              },
            },
            {
              tag: "防坑求间隔",
              title: `从第 1 排走到第 ${rows} 排，一共增加了几个「${diff}」？`,
              narration: `小心植树陷阱！第 1 排还没增加，第 2 排加了 1 个 ${diff}，第 3 排加了 2 个 ${diff}……走到第 ${rows} 排，一共加了几个 ${diff}？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "起始排", value: "第 1 排" },
                { label: "终点排", value: `第 ${rows} 排` },
                { label: "增加次数", value: "? 次", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从第 1 排到第 ${rows} 排，公差 ${diff} 一共加了几次？`,
                rows - 1,
                " 次",
                `就像植树间隔一样：${rows} − 1 = ${rows - 1} 次（不是 ${rows} 次哦）！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `从 #1 到 #${rows} 只有 ${rows - 1} 个间隔！`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  hideResult: true,
                  unit: "座位",
                },
              },
            },
            {
              tag: "算出末项",
              title: `第 ${rows} 排一共有多少个座位？`,
              narration: `第 1 排有 ${first} 个，往后加了 ${rows - 1} 次 ${diff}（共多出 ${(rows - 1) * diff} 个），算一算第 ${rows} 排有几个座位？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第 1 排", value: `${first} 个` },
                { label: "一共多出", value: `${(rows - 1) * diff} 个` },
                { label: `第 ${rows} 排`, value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `最后一排（第 ${rows} 排）有几个座位？`,
                last,
                " 个",
                `${first} + ${rows - 1} × ${diff} = ${last} 个座位！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `末项 = ${first} + (${rows}−1)×${diff} = ${last}`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: false,
                  hideResult: true,
                  unit: "座位",
                },
              },
            },
            {
              tag: "首尾配对",
              title: `首项 ${first}、末项 ${last}、共 ${rows} 排，剧场共有多少座位？`,
              narration: `倒扣配对后每排都是 ${first} + ${last} = ${pairSum} 个，乘上 ${rows} 排再除以 2，快算出总座位数！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "首项 + 末项", value: `${pairSum} 个`, tone: "teal" },
                { label: "总排数", value: `${rows} 排` },
                { label: "总座位数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小剧场一共有多少个座位？`,
                total,
                " 个",
                `(${first} + ${last}) × ${rows} ÷ 2 = ${total} 个座位！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `配对每排 ${pairSum} 个，${rows} 排除以 2 = ?`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  hideResult: true,
                  unit: "座位",
                },
              },
            },
            {
              tag: "总结回顾",
              title: `答案揭晓：共有 ${total} 个座位！`,
              narration: `没有给末项也别慌！先用「首项 + (项数 − 1) × 公差」找到末项，再套高斯求和公式就能一气呵成！`,
              tipTitle: "末项防坑口诀",
              tipBody: "求末项，别忘记：间隔总比项数少 1；先求末项再配对，除以 2 得出总和！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "末项", value: `${last} 个` },
                { label: "每对之和", value: `${pairSum} 个` },
                { label: "总座位数", value: `${total} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `答案：小剧场一共有 ${total} 个座位！`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  hideResult: false,
                  unit: "座位",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 奇数项找中间数",
      bookPart: "B版",
      tier: "challenge",
      title: "连续 7 个数相加，一秒找中间数！",
      subtitle: "当项数是奇数时，移多补少让每个数都变成正中间那个数！",
      defaultParams: { mid: 8, count: 7 },
      paramDefs: [
        { key: "mid", label: "正中间的数", min: 5, max: 12, step: 1, unit: "" },
        { key: "count", label: "连续个数（奇数）", min: 5, max: 9, step: 2, unit: "个" },
      ],
      build: (params) => {
        const count = params.count && params.count % 2 === 1 ? params.count : 7;
        const half = (count - 1) / 2;
        const mid = Math.max(half + 1, params.mid ?? 8);
        const terms = Array.from({ length: count }, (_, i) => mid - half + i);
        const total = mid * count;

        return {
          problemStatement: `不用列竖式，快速口算连续 ${count} 个自然数的和：${terms.join(" + ")} = ？`,
          formulas: [
            {
              id: "gs-v2-1",
              latex: `\\text{正中间的数} = ${mid}`,
              comment: `共有奇数（${count}）个数，正中间是第 ${half + 1} 个数`,
            },
            {
              id: "gs-v2-2",
              latex: `${mid} \\times ${count} = ${total}`,
              comment: "两头移多补少全部齐平为中间数，直接「中间数 × 项数」",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题发现",
              title: `一共 ${count} 个数，正中间站着哪一个数？`,
              narration: `仔细观察这一串连续自然数：${terms.join("、")}。一共有奇数个（${count} 个），左右完全对称！找一找正中间那个高亮的数是谁？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "项数", value: `${count} 个（奇数）`, tone: "blue" },
                { label: "中间数", value: "?", tone: "coral" },
                { label: "总和", value: "?" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `奇数个等差数列：看看正中间那根柱子！`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  highlightMiddle: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "移多补少拉平",
              title: "把右头多出来的移给左头，每一根都变成几？",
              narration: `看最右边 ${terms[count - 1]} 比中间数 ${mid} 多 ${half}，最左边 ${terms[0]} 正好比 ${mid} 少 ${half}！把多的移给少的，这 ${count} 个数是不是全都能拉平成同一个数？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "正中间数", value: `${mid}`, tone: "coral" },
                { label: "拉平后每个数", value: "?", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `把左右两头移多补少拉平后，这 ${count} 个数全都变成几？`,
                mid,
                "",
                `全部拉平变成了正中间的数 ${mid}！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `左右对称移多补少 → 每根柱子都齐平为中间数 ${mid}！`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  highlightMiddle: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "一步秒算",
              title: `${count} 个 ${mid} 合起来是多少？`,
              narration: `既然这 ${count} 个数拉平以后全都是 ${mid}，那么它们的总和就是 ${mid} × ${count}！算一算等于多少？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "中间数", value: `${mid}` },
                { label: "个数", value: `${count} 个` },
                { label: "总和", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${terms.join(" + ")} 的总和是多少？`,
                total,
                "",
                `${mid} × ${count} = ${total}，口算一秒出答案！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `中间数 ${mid} × ${count} 项 = ?`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  highlightMiddle: true,
                  hideResult: true,
                },
              },
            },
            {
              tag: "对照高斯公式",
              title: "和倒扣阶梯法算出来的一样吗？",
              narration: `用高斯公式验算：(${terms[0]} + ${terms[count - 1]}) × ${count} ÷ 2 = ${terms[0] + terms[count - 1]} × ${count} ÷ 2 = ${total}！完全一样，因为 (首项+末项)÷2 正好就是中间数！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "(首+末)÷2", value: `${mid}`, tone: "teal" },
                { label: "总和验算", value: `${total}`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `两种方法完全一致：总和 = ${total} ✓`,
                gaussSpec: {
                  terms,
                  showMirror: true,
                  showPairSum: true,
                  highlightMiddle: true,
                  hideResult: false,
                },
              },
            },
            {
              tag: "秒算口诀",
              title: "奇数项等差数列必杀技！",
              narration: `以后看到 3 个、5 个、7 个、9 个等差数连加（甚至反过来给你总和求这几个数），直接找正中间的数！`,
              tipTitle: "中间数秒算口诀",
              tipBody: "等差数列奇数项，总和等于「中间数 × 项数」；反过来用「总和 ÷ 项数」秒找中间数！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "中间数", value: `${mid}` },
                { label: "项数", value: `${count}` },
                { label: "总和", value: `${total}`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "gauss-stairs",
                annotation: `答案：${terms.join(" + ")} = ${total}`,
                gaussSpec: {
                  terms,
                  showMirror: false,
                  showPairSum: false,
                  highlightMiddle: true,
                  hideResult: false,
                },
              },
            },
          ]),
        };
      },
    },
  ],
};
