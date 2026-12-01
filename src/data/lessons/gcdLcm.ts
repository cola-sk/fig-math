import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const gcdLcmLesson: MathLesson = {
  id: "gcd-lcm",
  chapterId: "grade4-gcd-lcm",
  chapterTitle: "公因数与公倍数应用",
  grade: 4,
  gradeLabel: "四年级",
  weekLabel: "思维第 5 讲",
  title: "公因数与公倍数（裁切铺砖与周期重逢）",
  summary:
    "把抽象的最大公因数与最小公倍数放进铺方砖、拼正方形、带余分组和发车重逢里，一眼分清什么时候往小找公因数、什么时候往大找公倍数。",
  engine: "geometry-grid",
  keywords: ["最大公因数", "最小公倍数", "铺砖裁切", "周期重逢", "带余分组"],
  editionMappings: EDITION_MAPPINGS["gcd-lcm"],
  variants: [
    {
      id: "rect-max-square-tile",
      modeLabel: "基础母题 · 长方形铺最大正方形（最大公因数）",
      bookPart: "A版",
      tier: "base",
      title: "84×60 厘米长方形铺满正方形纸片，最大边长多少？",
      subtitle: "往里切必须同时整除长和宽，所以正方形最大边长就是长和宽的最大公因数。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一张长 84 厘米、宽 60 厘米的长方形画板，要用同样大的正方形纸片铺满，既不重叠也不裁剪。正方形纸片的边长最大是多少厘米？一共需要多少张？",
        formulas: [
          { id: "f1", latex: "\\gcd(84, 60) = 12\\text{（厘米）}", comment: "同时整除 84 和 60 的最大数是 12" },
          { id: "f2", latex: "\\text{横排张数} = 84 \\div 12 = 7，\\quad \\text{竖排张数} = 60 \\div 12 = 5", comment: "分别算出沿长、沿宽能排几张" },
          { id: "f3", latex: "\\text{总张数} = 7 \\times 5 = 35\\text{（张）}", comment: "横排数 × 竖排数 = 总张数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "不能裁剪也不能留缝，正方形边长必须满足什么秘密？",
            narration:
              "长方形画板长 84 厘米、宽 60 厘米，要用完全一样的正方形纸片铺满且不裁剪。想一想：如果用边长 10 厘米的纸片，宽 60 厘米能正好铺满，那长 84 厘米能正好铺满吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "画板尺寸", value: "84 × 60 厘米" },
              { label: "最大边长 / 张数", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 84,
              heightVal: 60,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "gcd-cut", tileW: 12, tileH: 12, cols: 7, rows: 5, showGrid: false, hideResult: true },
              annotation: "原始条件：长 84 厘米、宽 60 厘米，用同样大正方形铺满不裁剪",
            },
          },
          {
            step: 2,
            tag: "找最大公因数",
            title: "既要整除 84，又要整除 60，最大边长是多少？",
            narration:
              "沿长边不裁剪，边长必须是 84 的因数；沿宽边不裁剪，边长也必须是 60 的因数！合起来就是找 84 和 60 的“最大公因数”。用短除法或辗转相减（84 − 60 = 24，60 − 24 = 36，36 − 24 = 12）试试，最大公因数是多少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "84 与 60 的关系", value: "同找最大公因数" },
              { label: "最大边长", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "84 和 60 的最大公因数（正方形最大边长）是多少厘米？",
              options: ["6 厘米", "12 厘米", "15 厘米"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！84 = 12 × 7，60 = 12 × 5，7 和 5 互质，所以最大边长是 12 厘米！",
              feedbackWrong: "检查 15 能整除 84 吗？6 虽然都能整除，但 12 比 6 更大且也能同时整除 84 和 60！",
            },
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 84,
              heightVal: 60,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "gcd-cut", tileW: 12, tileH: 12, cols: 7, rows: 5, showGrid: true, hideResult: true },
              annotation: "边长必须同时整除 84 和 60：求最大公因数 gcd(84, 60) = ?",
            },
          },
          {
            step: 3,
            tag: "分边数张数",
            title: "边长 12 厘米：横排 7 张、竖排 5 张，一共几张？",
            narration:
              "揭晓最大边长 = 12 厘米！沿着长 84 厘米可以摆 84 ÷ 12 = 7 张，沿着宽 60 厘米可以摆 60 ÷ 12 = 5 行。那铺满整块画板一共需要多少张正方形纸片？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最大边长", value: "12 厘米", tone: "teal" },
              { label: "总张数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "横排 7 张、竖排 5 行，一共需要多少张正方形纸片？",
              options: ["12 张", "35 张", "42 张"],
              correctIndex: 1,
              feedbackCorrect: "全对！7 × 5 = 35 张，正好把整块画板严丝合缝铺满！",
              feedbackWrong: "有 5 行，每行 7 张，要用乘法 7 × 5，不是 7 + 5 哦！",
            },
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 84,
              heightVal: 60,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "gcd-cut", tileW: 12, tileH: 12, cols: 7, rows: 5, showGrid: true, hideResult: true },
              annotation: "横排 84÷12=7 张，竖排 60÷12=5 行，共需 ? 张",
            },
          },
          {
            step: 4,
            tag: "面积交叉验算",
            title: "用总面积再验算一遍，万无一失！",
            narration:
              "大画板面积 = 84 × 60 = 5040 平方厘米；每张纸片面积 = 12 × 12 = 144 平方厘米；35 × 144 = 5040 平方厘米，分毫不差！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最大边长", value: "12 厘米", tone: "teal" },
              { label: "需要张数", value: "35 张", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 84,
              heightVal: 60,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "gcd-cut", tileW: 12, tileH: 12, cols: 7, rows: 5, showGrid: true, hideResult: false },
              annotation: "面积验算：35 × (12×12) = 5040 = 84 × 60 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最大边长 12 厘米，需要 35 张！",
            narration:
              "把大图形“往里切”成同样大的正方形，边长比原长宽小，找的是最大公因数！",
            tipTitle: "大往小切找公因数",
            tipBody: "大长方形切方砖，边长同时除长宽；最大边长最大公因数，张数等于两商相乘！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最大边长", value: "12 厘米", tone: "teal" },
              { label: "需要张数", value: "35 张", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 84,
              heightVal: 60,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "gcd-cut", tileW: 12, tileH: 12, cols: 7, rows: 5, showGrid: true, hideResult: false },
              annotation: "gcd(84, 60) = 12 厘米，共 7 × 5 = 35 张 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "tiles-pack-min-square",
      modeLabel: "经典变式 · 换问 · 小长方形拼最小正方形（最小公倍数）",
      bookPart: "A版",
      tier: "standard",
      title: "用 12×8 厘米瓷砖拼成一个大正方形，边长最小多少？",
      subtitle: "和母题方向正好相反：这次是“小往大拼”，边长必须找最小公倍数！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "有许多块长 12 厘米、宽 8 厘米的相同长方形瓷砖，同方向摆放（不能旋转裁剪），要拼成一个实心的大正方形。这个大正方形的边长最小是多少厘米？至少需要多少块瓷砖？",
        formulas: [
          { id: "f1", latex: "\\operatorname{lcm}(12, 8) = 24\\text{（厘米）}", comment: "大正方形边长同时是 12 和 8 的倍数" },
          { id: "f2", latex: "\\text{横排} = 24 \\div 12 = 2\\text{（块）}，\\quad \\text{竖排} = 24 \\div 8 = 3\\text{（块）}", comment: "算出每边分别拼几块" },
          { id: "f3", latex: "\\text{总块数} = 2 \\times 3 = 6\\text{（块）}", comment: "横排数 × 竖排数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题对比",
            title: "方向反过来了！这次是大往小切，还是小往大拼？",
            narration:
              "和上一题把大画板切小不同，这次手里拿的是长 12 厘米、宽 8 厘米的小瓷砖，要往大拼成一个正方形！大正方形的边长一定比 12 和 8 大（或相等），所以它是 12 和 8 的公因数还是公倍数？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "小瓷砖尺寸", value: "12 × 8 厘米" },
              { label: "最小边长 / 块数", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 24,
              heightVal: 24,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "lcm-pack", tileW: 12, tileH: 8, cols: 2, rows: 3, showGrid: false, hideResult: true },
              annotation: "原始条件：用 12×8 厘米小瓷砖同向拼最小大正方形",
            },
          },
          {
            step: 2,
            tag: "求最小公倍数",
            title: "边长既是 12 的倍数又是 8 的倍数，最小是多少？",
            narration:
              "横着拼几块 12 厘米，总长就是 12 的倍数（12、24、36…）；竖着拼几块 8 厘米，总高就是 8 的倍数（8、16、24…）。两个数列第一个撞在一起的数是多少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "12 的倍数", value: "12, 24, 36…" },
              { label: "最小边长", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "12 和 8 的最小公倍数（拼出的最小正方形边长）是多少厘米？",
              options: ["16 厘米", "24 厘米", "48 厘米"],
              correctIndex: 1,
              feedbackCorrect: "太准了！24 既是 12×2 又是 8×3，是最先对齐的正方形边长！",
              feedbackWrong: "48 虽然也是公倍数但不是最小的，再看看 12×2 和 8×3 等于几！",
            },
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 24,
              heightVal: 24,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "lcm-pack", tileW: 12, tileH: 8, cols: 2, rows: 3, showGrid: true, hideResult: true },
              annotation: "找 12 和 8 的最小公倍数 lcm(12, 8) = ?",
            },
          },
          {
            step: 3,
            tag: "算瓷砖块数",
            title: "边长 24 厘米：横放 2 块、竖放 3 行，至少几块？",
            narration:
              "大正方形边长 24 厘米已经敲定！横向要放 24 ÷ 12 = 2 块，纵向要放 24 ÷ 8 = 3 行，算一算一共需要多少块小瓷砖？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最小边长", value: "24 厘米", tone: "teal" },
              { label: "至少块数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "拼出边长 24 厘米的大正方形，至少需要多少块 12×8 的瓷砖？",
              options: ["5 块", "6 块", "12 块"],
              correctIndex: 1,
              feedbackCorrect: "答对了！横 2 块 × 竖 3 行 = 6 块！",
              feedbackWrong: "横排 2 块，一共排 3 行，2 × 3 是几块呢？",
            },
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 24,
              heightVal: 24,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "lcm-pack", tileW: 12, tileH: 8, cols: 2, rows: 3, showGrid: true, hideResult: true },
              annotation: "横排 2 块 × 竖排 3 行 = ? 块",
            },
          },
          {
            step: 4,
            tag: "对比辨析",
            title: "把母题和本题放一起比一比：一秒分清公因数和公倍数！",
            narration:
              "母题是“大长方形往里裁小正方形”→ 变小找公因数；本题是“小瓷砖往外拼大正方形”→ 变大找公倍数！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "大往小切", value: "最大公因数", tone: "blue" },
              { label: "小往大拼", value: "最小公倍数", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 24,
              heightVal: 24,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "lcm-pack", tileW: 12, tileH: 8, cols: 2, rows: 3, showGrid: true, hideResult: false },
              annotation: "面积验算：6 × (12×8) = 576 = 24 × 24 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最小边长 24 厘米，至少 6 块瓷砖！",
            narration:
              "只要问自己一句“答案比原来大还是小”，就永远不会把公因数和公倍数搞混！",
            tipTitle: "公因数 vs 公倍数速判口诀",
            tipBody: "往小裁切找公因数，往大拼接找公倍数；块数都要横乘竖！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最小边长", value: "24 厘米", tone: "teal" },
              { label: "至少块数", value: "6 块", tone: "coral" },
            ],
            sceneState: {
              kind: "geometry-grid",
              variant: "tile-cut",
              widthVal: 24,
              heightVal: 24,
              unit: "厘米",
              shiftedHorizontal: false,
              shiftedVertical: false,
              highlightInnerEdges: false,
              showOuterRect: false,
              tileSpec: { mode: "lcm-pack", tileW: 12, tileH: 8, cols: 2, rows: 3, showGrid: true, hideResult: false },
              annotation: "lcm(12, 8) = 24 厘米，至少需要 2 × 3 = 6 块 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "gcd-with-remainder",
      modeLabel: "经典变式 · 藏条件 · 带余数与缺额的分组公因数",
      bookPart: "A版",
      tier: "standard",
      title: "分糖余 3 颗、分饼干缺 3 块：最多分给几个小朋友？",
      subtitle: "不能直接对 45 和 33 求公因数！先把多余的拿走、缺少的补上，变成恰好整除！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "老师把 45 颗糖果和 33 块饼干平均分给若干名小朋友，结果糖果多出 3 颗，饼干还缺 3 块。最多有多少名小朋友？",
        formulas: [
          { id: "f1", latex: "\\text{正好分完的糖果} = 45 - 3 = 42\\text{（颗）}", comment: "把多出的 3 颗先收起来" },
          { id: "f2", latex: "\\text{正好分完的饼干} = 33 + 3 = 36\\text{（块）}", comment: "把缺少的 3 块先借来补上" },
          { id: "f3", latex: "\\gcd(42, 36) = 6\\text{（名）}", comment: "人数必须同时整除 42 和 36，且大于余数 3" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "有剩余也有缺少，能直接对 45 和 33 求最大公因数吗？",
            narration:
              "这次题目把“正好整除”藏起来了：45 颗糖果多出 3 颗，33 块饼干还缺 3 块！要想让糖果和饼干都能正好平均分完，该怎么调整这两个数？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原糖果 / 饼干", value: "45 颗(余3) / 33 块(缺3)" },
              { label: "最多人数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：45颗糖多3颗，33块饼干缺3块，还没对齐整除！",
              rows: [
                { id: "s", label: "糖果 (余3)", color: "coral", parts: 1, partLabel: "45 颗", visualTotalRatio: 1 },
                { id: "c", label: "饼干 (缺3)", color: "teal", parts: 1, partLabel: "33 块", visualTotalRatio: 33 / 45 },
              ],
            },
          },
          {
            step: 2,
            tag: "多退少补",
            title: "多出的拿走、缺少的补上，变成哪两个正好整除的数？",
            narration:
              "45 颗糖多出 3 颗，把多出的 3 颗先收走，剩下的 45 − 3 = 42 颗就能正好分完！那 33 块饼干还缺 3 块，要怎么调才能正好分完？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "整除糖果数", value: "42 颗", tone: "teal" },
              { label: "整除饼干数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "33 块饼干还缺 3 块，调成多少块才能正好平均分完？",
              options: ["30 块", "36 块", "39 块"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！缺 3 块就补上 3 块：33 + 3 = 36 块，这就是“多减、缺加”的精髓！",
              feedbackWrong: "注意是“缺”3 块，不是“多”3 块，要借来 3 块补齐才够分哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "多退少补：糖果 45−3 = 42，饼干 33+3 = ?",
              rows: [
                { id: "s", label: "糖果 − 3", color: "coral", parts: 1, partLabel: "42", extraValue: 3, extraLabel: "拿走3", extraState: "detached", visualTotalRatio: 1 },
                { id: "c", label: "饼干 + 3", color: "teal", parts: 1, partLabel: "33", extraValue: 3, extraLabel: "补上3", extraState: "highlighted", visualTotalRatio: 36 / 45 },
              ],
            },
          },
          {
            step: 3,
            tag: "求最大公因数",
            title: "42 和 36 都能被人数整除，最多有几个小朋友？",
            narration:
              "现在人数必须既是 42 的因数，又是 36 的因数！求一求 42 和 36 的最大公因数是多少？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "整除两数", value: "42 与 36", tone: "teal" },
              { label: "最大公因数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "42 和 36 的最大公因数是多少？",
              options: ["4 名", "6 名", "9 名"],
              correctIndex: 1,
              feedbackCorrect: "全对！42 = 6 × 7，36 = 6 × 6，7 和 6 互质，所以最多有 6 名小朋友！",
              feedbackWrong: "检验一下 9 能整除 42 吗？4 能整除 42 吗？试试 6！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "转化完成：求 gcd(42, 36) = ?",
              rows: [
                { id: "s", label: "42 颗糖", color: "coral", parts: 6, partLabel: "7", visualTotalRatio: 1 },
                { id: "c", label: "36 块饼", color: "teal", parts: 6, partLabel: "6", visualTotalRatio: 36 / 42 },
              ],
            },
          },
          {
            step: 4,
            tag: "别忘查余数",
            title: "额外防坑检查：人数 6 比余数 3 大吗？",
            narration:
              "余数必须小于除数！这里有 6 名小朋友，比余数 3 大，所以成立！顺带验算：45 ÷ 6 = 7 颗余 3 颗；33 ÷ 6 = 5 块余 3 块（再添 3 块就够每人 6 块），完全吻合！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最多人数", value: "6 名", tone: "coral" },
              { label: "余数校验", value: "6 > 3 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "6 人每人分 7 颗糖余 3 颗，差 3 块饼干就够每人 6 块 ✓",
              rows: [
                { id: "s", label: "6人×7颗+3", color: "coral", parts: 6, partLabel: "7", visualTotalRatio: 1 },
                { id: "c", label: "6人×6块−3", color: "teal", parts: 6, partLabel: "6", visualTotalRatio: 36 / 42 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最多有 6 名小朋友！",
            narration:
              "带余数和缺额的公因数题，第一步永远是“多减缺加”化整除！",
            tipTitle: "带余公因数口诀",
            tipBody: "余多少就减多少，缺多少就加多少；转化整除求公因，最后莫忘除数大于余！（相关母题：五年级余数与同余）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "转化两数", value: "42 与 36", tone: "teal" },
              { label: "最多人数", value: "6 名", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "gcd(45−3, 33+3) = gcd(42, 36) = 6 名 ✓",
              rows: [
                { id: "s", label: "42 = 6×7", color: "coral", parts: 6, partLabel: "7", visualTotalRatio: 1 },
                { id: "c", label: "36 = 6×6", color: "teal", parts: 6, partLabel: "6", visualTotalRatio: 36 / 42 },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "three-rods-cut",
      modeLabel: "拓展拔高 · 加对象 · 三根木条截等长最大段",
      bookPart: "B版",
      tier: "challenge",
      title: "36、48、60 厘米三根木条截等长无剩余，共截几段？",
      subtitle: "从两个数扩展到三个数的最大公因数，既要找最长段长，还要把三根段数相加。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "有三根木条，长度分别是 36 厘米、48 厘米和 60 厘米。要把它们截成同样长的小段，且都没有剩余。每小段最长是多少厘米？一共可以截成多少段？",
        formulas: [
          { id: "f1", latex: "\\gcd(36, 48, 60) = 12\\text{（厘米）}", comment: "同时整除三个数的最大公因数" },
          { id: "f2", latex: "\\text{各截段数} = 36\\div 12 = 3，\\ 48\\div 12 = 4，\\ 60\\div 12 = 5", comment: "分别算出每根截几段" },
          { id: "f3", latex: "\\text{总段数} = 3 + 4 + 5 = 12\\text{（段）}", comment: "三根木条段数相加（注意不是相乘！）" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "变成了三根木条！每段最长必须同时照顾谁？",
            narration:
              "和母题铺长方形相比，对象从 2 条边变成了 3 根木条：36、48、60 厘米。而且注意，这次是三根分开截，最后求总段数时该把每根段数相加还是相乘？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "三根木条", value: "36、48、60 厘米" },
              { label: "每段最长 / 总段数", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：三根木条长 36、48、60 厘米，截成等长小段无剩余",
              rows: [
                { id: "r1", label: "木条甲 (36)", color: "blue", parts: 1, partLabel: "36 厘米", visualTotalRatio: 36 / 60 },
                { id: "r2", label: "木条乙 (48)", color: "teal", parts: 1, partLabel: "48 厘米", visualTotalRatio: 48 / 60 },
                { id: "r3", label: "木条丙 (60)", color: "coral", parts: 1, partLabel: "60 厘米", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "三数公因数",
            title: "找 36、48、60 三个数的最大公因数！",
            narration:
              "观察三个相邻木条的差：48 − 36 = 12，60 − 48 = 12！试试看 12 能不能同时整除 36、48 和 60？每段最长是多少厘米？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "相邻长度差", value: "12 厘米", tone: "teal" },
              { label: "最大段长", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "36、48、60 的最大公因数（每段最长）是多少厘米？",
              options: ["6 厘米", "12 厘米", "18 厘米"],
              correctIndex: 1,
              feedbackCorrect: "真敏锐！36=12×3、48=12×4、60=12×5，最大公因数正好是 12 厘米！",
              feedbackWrong: "18 不能整除 48 哦，试试用 12 分别去除 36、48、60！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "三根木条每段最长 = gcd(36, 48, 60) = ?",
              rows: [
                { id: "r1", label: "木条甲 (36)", color: "blue", parts: 3, partLabel: "?", visualTotalRatio: 36 / 60 },
                { id: "r2", label: "木条乙 (48)", color: "teal", parts: 4, partLabel: "?", visualTotalRatio: 48 / 60 },
                { id: "r3", label: "木条丙 (60)", color: "coral", parts: 5, partLabel: "?", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "算总段数",
            title: "三根分别截出 3 段、4 段、5 段，一共几段？",
            narration:
              "每段长 12 厘米：36 厘米截 3 段，48 厘米截 4 段，60 厘米截 5 段。把三根截出的小段全部堆在一起，一共多少段？（小心别和面积铺砖的乘法混掉哦！）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "各截段数", value: "3、4、5 段", tone: "teal" },
              { label: "总段数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "三根木条一共可以截成多少段？",
              options: ["12 段", "60 段", "9 段"],
              correctIndex: 0,
              feedbackCorrect: "全对！3 + 4 + 5 = 12 段！一维线段分开截是相加，二维平面铺砖才是相乘！",
              feedbackWrong: "三根木条各自截成 3 段、4 段、5 段，把它们合在一起数要用加法 3 + 4 + 5！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "每段 12 厘米：3 段 + 4 段 + 5 段 = ? 段",
              rows: [
                { id: "r1", label: "甲：3 段", color: "blue", parts: 3, partLabel: "12", visualTotalRatio: 36 / 60 },
                { id: "r2", label: "乙：4 段", color: "teal", parts: 4, partLabel: "12", visualTotalRatio: 48 / 60 },
                { id: "r3", label: "丙：5 段", color: "coral", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "进阶顺带一问",
            title: "如果问“一共要锯几刀”，你会避开植树坑吗？",
            narration:
              "跨专题串联一下：甲截 3 段要锯 2 刀，乙截 4 段要锯 3 刀，丙截 5 段要锯 4 刀，一共锯 2 + 3 + 4 = 9 刀（每根刀数 = 段数 − 1）！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "总段数", value: "12 段", tone: "coral" },
              { label: "若问锯几刀", value: "9 刀", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "总长度 (36+48+60)=144 厘米，144 ÷ 12 = 12 段 ✓",
              rows: [
                { id: "r1", label: "甲 (3段/2刀)", color: "blue", parts: 3, partLabel: "12", visualTotalRatio: 36 / 60 },
                { id: "r2", label: "乙 (4段/3刀)", color: "teal", parts: 4, partLabel: "12", visualTotalRatio: 48 / 60 },
                { id: "r3", label: "丙 (5段/4刀)", color: "coral", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 12 段 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：每段最长 12 厘米，一共截成 12 段！",
            narration:
              "三数公因数可以两两先找，也可以观察相邻差，算完段数再用总长 ÷ 段长一秒验算！",
            tipTitle: "线截相加 vs 面铺相乘",
            tipBody: "木条截段一维相加，画板铺砖二维相乘；三数最大公因数必同时整除相邻差！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "每段最长", value: "12 厘米", tone: "teal" },
              { label: "一共截成", value: "12 段", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "gcd(36, 48, 60) = 12 厘米，共 3 + 4 + 5 = 12 段 ✓",
              rows: [
                { id: "r1", label: "甲 36cm", color: "blue", parts: 3, partLabel: "12", visualTotalRatio: 36 / 60 },
                { id: "r2", label: "乙 48cm", color: "teal", parts: 4, partLabel: "12", visualTotalRatio: 48 / 60 },
                { id: "r3", label: "丙 60cm", color: "coral", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "总计 12 段 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "bus-schedule-lcm",
      modeLabel: "拓展拔高 · 跨模型 · 公倍数发车重逢与植树计数",
      bookPart: "B版",
      tier: "challenge",
      title: "12 分钟和 18 分钟两路公交：1 小时内同时发车几次？",
      subtitle: "把最小公倍数、周期规律与植树两端计次融为一题！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "公交总站早上 8:00 同时发出一辆 1 路车和一辆 2 路车。以后 1 路车每 12 分钟发一班，2 路车每 18 分钟发一班。从 8:00 到 9:30（含首尾时刻），两路车一共有多少次同时发车？",
        formulas: [
          { id: "f1", latex: "\\operatorname{lcm}(12, 18) = 36\\text{（分钟）}", comment: "每隔 36 分钟两路车同时发车一次" },
          { id: "f2", latex: "\\text{总时长} = 90\\text{（分钟）}，\\quad 90 \\div 36 = 2\\text{（个间隔）}\\cdots\\cdots 18\\text{（分）}", comment: "90 分钟内包含 2 个完整的 36 分钟周期" },
          { id: "f3", latex: "\\text{同时发车次数} = 2 + 1 = 3\\text{（次）}", comment: "加上起点 8:00 那一次：8:00、8:36、9:12" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "两路车发车间隔不同，多久才会再次同时出发？",
            narration:
              "这次把最小公倍数搬到了公交发车表里！1 路车每 12 分钟一班，2 路车每 18 分钟一班，早上 8:00 一起出发。想一想：下次同时发车，经过的分钟数必须满足什么条件？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "发车间隔", value: "12 分 / 18 分" },
              { label: "同时发车次数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "cycle",
              annotation: "原始条件：1路每12分，2路每18分，8:00同时发车",
              cycleSpec: {
                pattern: [{ label: "发", color: "coral" }],
                totalCount: 12,
                dualCycle: {
                  row1Label: "1路(每12分)",
                  row2Label: "2路(每18分)",
                  period1: 2,
                  period2: 3,
                  maxTick: 12,
                  unit: "×6分",
                  revealMatch: false,
                },
              },
            },
          },
          {
            step: 2,
            tag: "找重逢周期",
            title: "12 和 18 的最小公倍数是多少分钟？",
            narration:
              "1 路车在 12、24、36、48、60、72… 分钟发车，2 路车在 18、36、54、72… 分钟发车。每隔多少分钟两路车会再次同时发车？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "1 路 / 2 路", value: "12 分 / 18 分" },
              { label: "重逢间隔", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "12 和 18 的最小公倍数（同时发车的间隔）是多少分钟？",
              options: ["24 分钟", "36 分钟", "54 分钟"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！36 = 12 × 3 = 18 × 2，每隔 36 分钟就会同时发车一次！",
              feedbackWrong: "检查一下 24 能被 18 整除吗？试试 18 × 2 = 36！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "cycle",
              annotation: "每格代表 6 分钟：1路每2格、2路每3格，每6格(36分)重逢一次！",
              cycleSpec: {
                pattern: [{ label: "发", color: "coral" }],
                totalCount: 12,
                dualCycle: {
                  row1Label: "1路(每12分)",
                  row2Label: "2路(每18分)",
                  period1: 2,
                  period2: 3,
                  maxTick: 12,
                  unit: "×6分",
                  revealMatch: true,
                },
              },
            },
          },
          {
            step: 3,
            tag: "跨越 90 分钟",
            title: "8:00 到 9:30 共 90 分钟，别忘了算上 8:00 那一次！",
            narration:
              "从 8:00 到 9:30 一共经过 90 分钟。90 ÷ 36 = 2 个间隔余 18 分钟。像植树问题一样，有 2 个 36 分钟间隔，加上最开始 8:00 那一次，一共同时发车几次？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "重逢周期", value: "36 分钟", tone: "teal" },
              { label: "共同时发车", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从 8:00 到 9:30（含首尾），两路车一共有几次同时发车？",
              options: ["2 次", "3 次", "4 次"],
              correctIndex: 1,
              feedbackCorrect: "全对！2 + 1 = 3 次，分别是 8:00、8:36 和 9:12！",
              feedbackWrong: "算完 90 ÷ 36 = 2（次重逢），别忘了把 8:00 起点那 1 次也加上哦！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "8:00 到 9:30 共 90 分钟，每隔 36 分钟一次",
              rows: [
                { label: "第 1 次同时发车（起点）", badge: "8:00", active: true },
                { label: "第 2 次同时发车（+36分）", badge: "8:36", active: true },
                { label: "第 3 次同时发车（+72分）", badge: "9:12", active: true },
                { label: "再加 36 分是 9:48（超过 9:30）", badge: "超出范围" },
              ],
            },
          },
          {
            step: 4,
            tag: "时刻表核对",
            title: "对照时刻表：9:12 再加 36 分是 9:48，刚好出界！",
            narration:
              "把三次时刻写出来最踏实：8:00、8:36、9:12，下一次要等到 9:48，已经超过 9:30 了，所以整段时间内正好是 3 次！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "重逢时刻", value: "8:00 / 8:36 / 9:12", tone: "teal" },
              { label: "总次数", value: "3 次", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "时刻表核对：8:00、8:36、9:12 共 3 次 ✓",
              cards: [
                { id: "t1", text: "8:00", tone: "teal" },
                { id: "t2", text: "8:36", tone: "teal" },
                { id: "t3", text: "9:12", tone: "coral" },
                { id: "t4", text: "9:48(超时)", tone: "muted" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：一共有 3 次同时发车！",
            narration:
              "这道题把“最小公倍数 + 周期重逢 + 植树加 1”三招合体，记住含起点一定要 +1！",
            tipTitle: "周期重逢计次口诀",
            tipBody: "双周期重逢找最小公倍数；算总次数 = 总时长 ÷ 公倍数（取商）+ 1（含起点）！（相关母题：二年级植树、周期双周期）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "重逢间隔", value: "36 分钟", tone: "teal" },
              { label: "同时发车", value: "3 次", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "90 ÷ 36 = 2……18，含 8:00 共 2 + 1 = 3 次 ✓",
              rows: [
                { label: "8:00 → 8:36 → 9:12", badge: "共 3 次 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
  ],
};
