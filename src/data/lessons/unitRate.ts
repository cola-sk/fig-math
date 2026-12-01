import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const unitRateLesson: MathLesson = {
  id: "unit-rate",
  chapterId: "grade3-unit-rate",
  chapterTitle: "归一与归总问题",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 8 讲",
  title: "归一与归总问题（单份效率与总量守恒）",
  summary:
    "先找“1 人 1 天”的单一量（双归一），或先算不变的总工程量（归总），稳步过渡到中途增人提前完工。",
  engine: "segment-bar",
  keywords: ["归一问题", "双归一", "归总问题", "工作效率", "中途增人"],
  editionMappings: EDITION_MAPPINGS["unit-rate"],
  variants: [
    {
      id: "double-unit-rate",
      modeLabel: "基础母题 · 双归一求总产量",
      bookPart: "A版",
      tier: "base",
      title: "3 名工人 4 天做 60 个零件，5 人 6 天做多少个？",
      subtitle: "人数和天数都在变，先剥洋葱算出“1 名工人 1 天”做几个，后面一路顺风。",
      defaultParams: { perDayPerWorker: 5 },
      paramDefs: [
        { key: "perDayPerWorker", label: "每人每天产量", min: 3, max: 8, step: 1, unit: "个" },
      ],
      build: ({ perDayPerWorker }) => {
        const initTotal = 3 * 4 * perDayPerWorker; // default 60
        const oneWorker4Days = 4 * perDayPerWorker; // 20
        const ans = 5 * 6 * perDayPerWorker; // 150
        return {
          problemStatement: `3 名工人 4 天制作 ${initTotal} 个零件。每人的工作效率相同且保持不变，5 名工人 6 天能制作多少个零件？`,
          formulas: [
            { id: "f1", latex: `\\text{1 人 4 天} = ${initTotal} \\div 3 = ${oneWorker4Days}\\text{（个）}`, comment: "先固定天数，求 1 名工人 4 天做的个数" },
            { id: "f2", latex: `\\text{1 人 1 天} = ${oneWorker4Days} \\div 4 = ${perDayPerWorker}\\text{（个）}`, comment: "再除以天数，求出“单一量”" },
            { id: "f3", latex: `\\text{5 人 6 天} = ${perDayPerWorker} \\times 5 \\times 6 = ${ans}\\text{（个）}`, comment: "单一量 × 新人数 × 新天数" },
          ],
          steps: [
            {
              step: 1,
              tag: "审题画图",
              title: "人数变了，天数也变了，先抓住哪个不变的“小基准”？",
              narration: `原来是 3 名工人干 4 天做出 ${initTotal} 个，现在问 5 名工人干 6 天能做多少个。两个条件都在变，如果先算出“1 名工人 1 天”能做几个，是不是后面就好算多了？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "已知条件", value: `3人 × 4天 = ${initTotal} 个` },
                { label: "5 人 6 天产量", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `3名工人干4天共做 ${initTotal} 个，求5名工人干6天做几个`,
                rows: [
                  { id: "r1", label: "3 人 × 4 天", color: "teal", parts: 1, partLabel: `${initTotal} 个`, visualTotalRatio: initTotal / ans },
                  { id: "r2", label: "5 人 × 6 天", color: "coral", parts: 1, partLabel: "? 个", visualTotalRatio: 1 },
                ],
              },
            },
            {
              step: 2,
              tag: "两次归一",
              title: "剥两层皮：先除以 3 人，再除以 4 天！",
              narration: `3 名工人 4 天做 ${initTotal} 个，那么 1 名工人 4 天做 ${initTotal} ÷ 3 = ${oneWorker4Days} 个。接着再除以 4 天，1 名工人 1 天能做多少个零件？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1 人 4 天", value: `${oneWorker4Days} 个`, tone: "teal" },
                { label: "1 人 1 天", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `1 名工人 4 天做 ${oneWorker4Days} 个，1 名工人 1 天做几个？`,
                options: [`${perDayPerWorker - 1} 个`, `${perDayPerWorker} 个`, `${perDayPerWorker + 2} 个`],
                correctIndex: 1,
                feedbackCorrect: `算对了！${oneWorker4Days} ÷ 4 = ${perDayPerWorker} 个，这就是最核心的“单一量”！`,
                feedbackWrong: `用 1 人 4 天的 ${oneWorker4Days} 个再平均分给 4 天试试！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `先 ÷3 得 1 人 4 天 (${oneWorker4Days}个)，再 ÷4 求 1 人 1 天 = ?`,
                rows: [
                  { id: "w3", label: "3 人 4 天", color: "blue", parts: 3, partLabel: `${oneWorker4Days}`, visualTotalRatio: 1 },
                  { id: "w1", label: "1 人 4 天", color: "teal", parts: 4, partLabel: "?", visualTotalRatio: 1 / 3 },
                ],
              },
            },
            {
              step: 3,
              tag: "单人单日揭晓",
              title: `揭晓单一量：1 人 1 天做 ${perDayPerWorker} 个！`,
              narration: `知道了 1 人 1 天做 ${perDayPerWorker} 个，现在换成 5 名工人一起干，他们 1 天合起来能做 5 × ${perDayPerWorker} = ${5 * perDayPerWorker} 个零件！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "1 人 1 天", value: `${perDayPerWorker} 个`, tone: "teal" },
                { label: "5 人 1 天", value: `${5 * perDayPerWorker} 个`, tone: "blue" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `1人1天做 ${perDayPerWorker} 个 → 5人1天做 ${5 * perDayPerWorker} 个`,
                rows: [
                  { id: "u1", label: "1 人 1 天", color: "teal", parts: 1, partLabel: `${perDayPerWorker} 个`, visualTotalRatio: 0.2 },
                  { id: "u5", label: "5 人 1 天", color: "blue", parts: 5, partLabel: `${perDayPerWorker}`, visualTotalRatio: 1 },
                ],
              },
            },
            {
              step: 4,
              tag: "终局追问",
              title: `5 人 1 天做 ${5 * perDayPerWorker} 个，连干 6 天共做多少个？`,
              narration: `5 名工人每天做 ${5 * perDayPerWorker} 个，连续干 6 天，一共能做多少个零件？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "5 人 1 天", value: `${5 * perDayPerWorker} 个`, tone: "teal" },
                { label: "5 人 6 天", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `5 名工人每天做 ${5 * perDayPerWorker} 个，6 天一共制作多少个？`,
                options: [`${ans - 5 * perDayPerWorker} 个`, `${ans} 个`, `${ans + 5 * perDayPerWorker} 个`],
                correctIndex: 1,
                feedbackCorrect: `太棒了！${5 * perDayPerWorker} × 6 = ${ans} 个，双归一轻松拿下！`,
                feedbackWrong: `用 ${5 * perDayPerWorker} × 6 再仔细乘一遍哦！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `每天做 ${5 * perDayPerWorker} 个，干 6 天一共 = ?`,
                rows: [
                  { id: "d6", label: "5 人 6 天", color: "coral", parts: 6, partLabel: `${5 * perDayPerWorker}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: "6 天总量 = ?", state: "adjusted" },
              },
            },
            {
              step: 5,
              tag: "验算口诀",
              title: `揭晓答案：5 名工人 6 天能制作 ${ans} 个零件！`,
              narration: `换个角度验算：3 人 4 天共 3 × 4 = 12 个“人·天”，做 ${initTotal} 个，每个“人·天”做 ${perDayPerWorker} 个；5 人 6 天共 30 个“人·天”，30 × ${perDayPerWorker} = ${ans} 个，严丝合缝！`,
              tipTitle: "双归一万能口诀",
              tipBody: "双归一别心慌，连除两次求单量（1 人 1 天）；再连乘新人数和新天数！（相关母题：五年级工程问题）",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "单人单日", value: `${perDayPerWorker} 个`, tone: "teal" },
                { label: "5 人 6 天", value: `${ans} 个`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：5 人 × 6 天 × ${perDayPerWorker} 个 = ${ans} 个 ✓`,
                rows: [
                  { id: "init", label: "原 3 人 4 天", color: "blue", parts: 1, partLabel: `${initTotal} 个`, visualTotalRatio: initTotal / ans },
                  { id: "res", label: "现 5 人 6 天", color: "teal", parts: 1, partLabel: `${ans} 个`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: `共制作 ${ans} 个 ✓`, state: "solved" },
              },
            },
          ],
        };
      },
    },
    {
      id: "reverse-days",
      modeLabel: "经典变式 · 换问 · 双归一反求天数",
      bookPart: "A版",
      tier: "standard",
      title: "同样效率，6 名工人做 180 个零件要几天？",
      subtitle: "把未知量从“总产量”换成“天数”，先求单人单日，再求新队伍每天产量。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "3 名工人 4 天制作 60 个零件。照这样的效率，6 名工人制作 180 个零件需要多少天？",
        formulas: [
          { id: "f1", latex: "\\text{1 人 1 天} = 60 \\div 3 \\div 4 = 5\\text{（个）}", comment: "先求单一量" },
          { id: "f2", latex: "\\text{6 人 1 天} = 5 \\times 6 = 30\\text{（个）}", comment: "算出 6 名工人每天合力做几个" },
          { id: "f3", latex: "\\text{需要天数} = 180 \\div 30 = 6\\text{（天）}", comment: "总任务 ÷ 每天产量 = 天数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "换问法啦：这次给了目标 180 个，反过来求天数！",
            narration:
              "和母题相比，效率条件没变（3 人 4 天 60 个），但新问题是已知 6 名工人和总任务 180 个，反求需要几天。第一步仍然要先算出什么？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "目标产量", value: "180 个" },
              { label: "需要天数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "3人4天做60个 → 6人做180个需要几天？",
              rows: [
                { id: "r1", label: "3 人 4 天", color: "blue", parts: 1, partLabel: "60 个", visualTotalRatio: 60 / 180 },
                { id: "r2", label: "6 人 ? 天", color: "coral", parts: 1, partLabel: "180 个", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "求每天合力",
            title: "1 人 1 天做 5 个，那 6 名工人 1 天合起来做几个？",
            narration:
              "由 60 ÷ 3 ÷ 4 = 5 个，知道每人每天做 5 个。现在有 6 名工人同时开工，每天一共能做多少个零件？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "1 人 1 天", value: "5 个", tone: "teal" },
              { label: "6 人 1 天", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "6 名工人 1 天合起来做多少个零件？",
              options: ["25 个", "30 个", "36 个"],
              correctIndex: 1,
              feedbackCorrect: "没错！5 × 6 = 30 个，6 个人合力速度翻倍！",
              feedbackWrong: "每人每天 5 个，6 个人每天就是 5 × 6！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "1人1天做5个，6人每天合力做 5×6 = ?",
              rows: [
                { id: "d1", label: "6 人 1 天", color: "teal", parts: 6, partLabel: "5", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "按天分段",
            title: "总任务 180 个，每天完成 30 个，要干几天？",
            narration:
              "一共要做 180 个零件，每天能完成 30 个，看看 180 里面有几个 30！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "6 人每天", value: "30 个", tone: "teal" },
              { label: "需要天数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每天做 30 个，完成 180 个零件需要多少天？",
              options: ["5 天", "6 天", "9 天"],
              correctIndex: 1,
              feedbackCorrect: "全对！180 ÷ 30 = 6 天！",
              feedbackWrong: "想想 30 乘几等于 180？三六十八哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "每天完成 30 个，把 180 个按每段 30 个切开",
              rows: [
                { id: "day1", label: "6 人 1 天", color: "teal", parts: 1, partLabel: "30 个", visualTotalRatio: 30 / 180 },
                { id: "tot", label: "目标总量", color: "coral", parts: 1, partLabel: "180 个", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "倍比巧验",
            title: "发现倍比捷径了吗？",
            narration:
              "如果 6 名工人干 4 天（人数翻倍），就能做 60 × 2 = 120 个；现在要做 180 个，是 120 的 1.5 倍，天数也是 4 × 1.5 = 6 天！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "6 人 6 天", value: "30 × 6 = 180 ✓", tone: "teal" },
              { label: "需要天数", value: "6 天", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "6 段 30 个正好拼满 180 个！",
              rows: [
                { id: "tot", label: "6 天完工", color: "teal", parts: 6, partLabel: "30", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "6 × 30 = 180 个 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：需要 6 天！",
            narration:
              "反求天数或人数时，先算“新队伍 1 天做多少”，再用总任务一除就搞定！",
            tipTitle: "反求归一口诀",
            tipBody: "求天数：先算 1 人 1 天，再乘新人数得“新队日产”，最后用总任务一除！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "新队日产", value: "30 个/天", tone: "teal" },
              { label: "所需天数", value: "6 天", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "180 ÷ (5 × 6) = 6 天 ✓",
              rows: [
                { id: "tot", label: "6 人 × 6 天", color: "teal", parts: 6, partLabel: "30 个", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "完工 180 个 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "total-invariant",
      modeLabel: "经典变式 · 藏条件 · 归总问题（总量不变）",
      bookPart: "A版",
      tier: "standard",
      title: "修同一条路：12 人 10 天修完，8 天修完要几人？",
      subtitle: "没给具体米数！把“1 人干 1 天”记作 1 份工作量，先算不变的总工作量。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "工程队修一条路，如果安排 12 名工人，10 天正好修完。现在工期提前，要求 8 天修完这条路，需要安排多少名工人？",
        formulas: [
          { id: "f1", latex: "\\text{总工作量} = 12 \\times 10 = 120\\text{（份）}", comment: "把 1 人 1 天的工作量看作 1 份，先“归总”" },
          { id: "f2", latex: "\\text{需要人数} = 120 \\div 8 = 15\\text{（名）}", comment: "总工作量 ÷ 新天数 = 需要人数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "没说这条路长多少米，怎么算？",
            narration:
              "和前两题不一样，题目根本没告诉我们这条路有多少米！不过不管是 10 天还是 8 天，修的都是“同一条路”。想一想：工期从 10 天缩短到 8 天，工人人数应该变多还是变少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原计划", value: "12 人 × 10 天" },
              { label: "8 天需人数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "同一条路总工作量不变：12人干10天 = ?人干8天",
              rows: [
                { id: "p1", label: "原方案 (10天)", color: "blue", parts: 1, partLabel: "12 人 × 10 天", visualTotalRatio: 1 },
                { id: "p2", label: "新方案 (8天)", color: "coral", parts: 1, partLabel: "? 人 × 8 天", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "归总建模",
            title: "设 1 人干 1 天 = 1 份，这条路一共是多少份？",
            narration:
              "既然没给米数，我们就设 1 名工人干 1 天的工作量是“1 份”（1 个人·天）。12 名工人干 10 天，这条路的总工作量一共是多少份？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "单人单日", value: "1 份", tone: "teal" },
              { label: "总工作量", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "12 名工人干 10 天，总工作量是多少份？",
              options: ["22 份", "120 份", "140 份"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！12 × 10 = 120 份，这就是“归总”的第一步——算出不变的总量！",
              feedbackWrong: "12 名工人每天完成 12 份，10 天一共完成 12 × 10 份！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把 1 人 1 天当成 1 份：12 人 × 10 天 = ? 份",
              rows: [
                { id: "p1", label: "总工作量", color: "teal", parts: 10, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "总工作量 = ?", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "总量分给 8 天",
            title: "还是 120 份工作，现在只有 8 天，每天必须完成几份？",
            narration:
              "修的是同一条路，所以总工作量依然是 120 份！现在要求 8 天干完，把 120 份平均分到 8 天里，每天必须完成多少份（也就是需要几名工人）？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "不变总量", value: "120 份", tone: "teal" },
              { label: "需要人数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "120 份工作要在 8 天修完，需要安排多少名工人？",
              options: ["14 名", "15 名", "16 名"],
              correctIndex: 1,
              feedbackCorrect: "算得真准！120 ÷ 8 = 15 名工人，比原来多了 3 人！",
              feedbackWrong: "试试拆开除：120 = 80 + 40，80 ÷ 8 = 10，40 ÷ 8 = 5！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "120 份平均分进 8 天：每份就是需要的人数",
              rows: [
                { id: "p2", label: "新方案 (8天)", color: "coral", parts: 8, partLabel: "?", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "总工作量 = 120 份", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：15 人 × 8 天正好等于 120 份！",
            narration:
              "15 × 8 = 120 份，和原来 12 × 10 = 120 份分毫不差！还可以多问一句：比原来需要“增加”几名工人？是 15 − 12 = 3 名，读题时一定要看清问“需要几名”还是“增加几名”！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "需要总人数", value: "15 名", tone: "coral" },
              { label: "比原增加", value: "3 名", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "两方案总长完全对齐：12×10 = 15×8 = 120 份 ✓",
              rows: [
                { id: "p1", label: "原 12人×10天", color: "blue", parts: 1, partLabel: "120 份", visualTotalRatio: 1 },
                { id: "p2", label: "新 15人×8天", color: "teal", parts: 1, partLabel: "120 份", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：需要安排 15 名工人！",
            narration:
              "归一和归总就像一对好兄弟：归一先除找“1 份”，归总先乘找“总量”！",
            tipTitle: "归一 vs 归总口诀",
            tipBody: "单量不变用归一（先除再乘）；总量不变用归总（先乘再除）！（相关母题：五年级工程设份数）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "不变总量", value: "120 份", tone: "teal" },
              { label: "需要工人", value: "15 名", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "总量 120 ÷ 8 天 = 15 名工人 ✓",
              rows: [
                { id: "p2", label: "8 天完工", color: "teal", parts: 8, partLabel: "15", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "8 × 15 = 120 份 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "midway-add-workers",
      modeLabel: "拓展拔高 · 多过程 · 中途增人提前完工",
      bookPart: "B版",
      tier: "challenge",
      title: "干了 3 天后增援 4 人：剩下的还要干几天？",
      subtitle: "把工程切分成“增人前”和“增人后”两段，先算剩余工作量再除以新人数。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "修一段水渠，原计划 8 名工人 12 天修完。他们一起干了 3 天后，又调来 4 名效率相同的工人加入。剩下的水渠还需要几天才能修完？",
        formulas: [
          { id: "f1", latex: "\\text{总工作量} = 8 \\times 12 = 96\\text{（份）}", comment: "先归总算出全部工作量" },
          { id: "f2", latex: "\\text{剩余工作量} = 96 - 8 \\times 3 = 72\\text{（份）}", comment: "减去前 3 天已经完成的 24 份（或 8×9）" },
          { id: "f3", latex: "\\text{剩下天数} = 72 \\div (8 + 4) = 72 \\div 12 = 6\\text{（天）}", comment: "剩下工作量 ÷ 增援后的 12 人" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "过程分成两段了！中途增援 4 人后，工期会提前还是延后？",
            narration:
              "和上一题不同，这次不是从头到尾都用新人数，而是前 3 天只有 8 人干，后面才增援 4 人变成 12 人！先把整条水渠分成“前 3 天已完成”和“剩下的”两截来看，猜猜剩下的还会要 9 天吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原计划", value: "8 人 × 12 天" },
              { label: "剩余需几天", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：8人原需12天，干了3天后又调来4人",
              rows: [
                { id: "all", label: "整段水渠", color: "blue", parts: 1, partLabel: "8 人 × 12 天", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "算剩余工作量",
            title: "干了 3 天后，还剩多少份工作量？",
            narration:
              "设 1 人干 1 天为 1 份，整段水渠一共 8 × 12 = 96 份。前 3 天 8 个人干了 8 × 3 = 24 份（其实也就是原本 8 人还要干 12 − 3 = 9 天的量）。算一算还剩多少份？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "总工作量", value: "96 份", tone: "blue" },
              { label: "剩余工作量", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "干了 3 天后，剩下的水渠还有多少份工作量？",
              options: ["64 份", "72 份", "84 份"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！96 − 24 = 72 份，或者直接算 8 × (12 − 3) = 72 份，更快捷！",
              feedbackWrong: "总共 96 份，前 3 天完成了 8 × 3 = 24 份，96 − 24 是多少？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "前 3 天完成 24 份，还剩 8人×9天 = ? 份",
              rows: [
                { id: "done", label: "前 3 天 (已完成)", color: "teal", parts: 1, partLabel: "24 份", visualTotalRatio: 24 / 96 },
                { id: "rem", label: "剩余水渠", color: "coral", parts: 1, partLabel: "? 份", visualTotalRatio: 72 / 96 },
              ],
              totalBrace: { label: "共 96 份", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "更新人数",
            title: "注意“又调来 4 人”，现在一共有几名工人？",
            narration:
              "剩下 72 份工作，后面不再是 8 个人干啦！原有 8 人加上新调来的 4 人，现在每天有 8 + 4 = 12 名工人同时开工。",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "剩余工作量", value: "72 份", tone: "teal" },
              { label: "现有工人", value: "12 名", tone: "blue" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "剩余 72 份由 8 + 4 = 12 名工人合作完成",
              rows: [
                { id: "rem", label: "剩余 72 份", color: "coral", parts: 1, partLabel: "每天 12 份", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "终局追问",
            title: "72 份工作，12 名工人一起干，还需要几天？",
            narration:
              "每天能完成 12 份，把剩下的 72 份全部干完，还需要多少天？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "剩余 / 每天", value: "72 份 / 12 份" },
              { label: "还需天数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "剩下的水渠还需要几天修完？",
              options: ["5 天", "6 天", "9 天"],
              correctIndex: 1,
              feedbackCorrect: "答对了！72 ÷ 12 = 6 天！比原计划剩下的 9 天整整提前了 3 天！",
              feedbackWrong: "想一想 12 乘以几等于 72？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "72 ÷ 12 = ? 天",
              rows: [
                { id: "rem", label: "增援后每天12份", color: "coral", parts: 6, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 72 份", state: "adjusted" },
            },
          },
          {
            step: 5,
            tag: "验算口诀",
            title: "揭晓答案：剩下的还需要 6 天！",
            narration:
              "验算：前 3 天 8 × 3 = 24 份，后 6 天 12 × 6 = 72 份，合起来 24 + 72 = 96 份 = 8 × 12，完美！同时注意：总共用了 3 + 6 = 9 天，提前了 12 − 9 = 3 天。",
            tipTitle: "分段归总口诀",
            tipBody: "中途人数有变化，先砍掉已干的，抓“剩余工作量 ÷ 现有人数”！（相关母题：五年级工程先合后独）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "还需天数", value: "6 天", tone: "coral" },
              { label: "提前天数", value: "3 天", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "前 3 天 (24份) + 后 6 天 (72份) = 96 份 ✓",
              rows: [
                { id: "done", label: "前 3 天 (8人)", color: "blue", parts: 1, partLabel: "24 份", visualTotalRatio: 24 / 96 },
                { id: "after", label: "后 6 天 (12人)", color: "teal", parts: 1, partLabel: "72 份", visualTotalRatio: 72 / 96 },
              ],
              totalBrace: { label: "总计 96 份 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "compare-and-pack",
      modeLabel: "拓展拔高 · 跨模型 · 双归一遇上增效与限期",
      bookPart: "B版",
      tier: "challenge",
      title: "限期 5 天做 240 个零件：还差几名工人？",
      subtitle: "把“双归一求单量”和“归总反求差额人数”合二为一，考验完整建模。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "车间里 4 名工人 3 天能装配 72 台玩具车。现在接到紧急订单，要在 5 天内装配完 240 台玩具车，至少需要再增加多少名同样效率的工人？",
        formulas: [
          { id: "f1", latex: "\\text{1 人 1 天} = 72 \\div 4 \\div 3 = 6\\text{（台）}", comment: "先用双归一算出每人每天产量" },
          { id: "f2", latex: "\\text{1 人 5 天} = 6 \\times 5 = 30\\text{（台）}", comment: "算出 1 名工人在 5 天内能完成多少台" },
          { id: "f3", latex: "\\text{共需人数} = 240 \\div 30 = 8\\text{（名）}，\\quad \\text{需增加} = 8 - 4 = 4\\text{（名）}", comment: "别忘了减去原有的 4 名工人" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "既要算单人效率，又问“再增加几名”，第一步该先算什么？",
            narration:
              "这道题把前面的本领串起来了：先用“4 人 3 天 72 台”求出单人单日效率，再算 5 天完成 240 台一共要几人，最后特别留神——题目问的是“再增加”多少名工人，而不是一共多少人！先想一想：1 人 1 天能装配几台？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原有效率", value: "4人3天 = 72台" },
              { label: "需增加人数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "4人3天72台 → 5天做240台，需要再增加几人？",
              rows: [
                { id: "a", label: "原 4 人 3 天", color: "blue", parts: 1, partLabel: "72 台", visualTotalRatio: 72 / 240 },
                { id: "b", label: "订单 ? 人 5 天", color: "coral", parts: 1, partLabel: "240 台", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "先求单量",
            title: "4 人 3 天做 72 台，1 名工人 1 天做几台？",
            narration:
              "第一步双归一：先用 72 ÷ 4 = 18 台（1 人 3 天），再除以 3 天，每人每天装配几台玩具车？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "1 人 3 天", value: "18 台", tone: "blue" },
              { label: "1 人 1 天", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "1 名工人 1 天能装配几台玩具车？",
              options: ["4 台", "6 台", "8 台"],
              correctIndex: 1,
              feedbackCorrect: "准确！72 ÷ 4 ÷ 3 = 6 台/人·天！",
              feedbackWrong: "先算 72 ÷ 4 = 18，再算 18 ÷ 3！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "先 ÷4 再 ÷3，算出每人每天的单一量",
              rows: [
                { id: "r1", label: "1 人 3 天 (18台)", color: "teal", parts: 3, partLabel: "?", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "求单人5天产",
            title: "每人每天 6 台，那 1 名工人 5 天能做 30 台，共需几人？",
            narration:
              "既然工期限定 5 天，1 名工人 5 天一共可以做 6 × 5 = 30 台。要完成 240 台订单，车间里一共需要多少名工人？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "1 人 5 天", value: "30 台", tone: "teal" },
              { label: "共需工人", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每人 5 天做 30 台，完成 240 台一共需要多少名工人？",
              options: ["6 名", "8 名", "10 名"],
              correctIndex: 1,
              feedbackCorrect: "真棒！240 ÷ 30 = 8 名工人！不过先别急着交卷，看看题目问的是什么！",
              feedbackWrong: "算一算 240 ÷ 30，三八二十四哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "1人5天做30台，240台一共需要 240 ÷ 30 = ? 名工人",
              rows: [
                { id: "one", label: "1 人 5 天", color: "teal", parts: 1, partLabel: "30 台", visualTotalRatio: 30 / 240 },
                { id: "all", label: "订单总量", color: "coral", parts: 1, partLabel: "240 台", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "最后防坑",
            title: "一共需要 8 名工人，车间原来已有 4 名，要再增加几名？",
            narration:
              "题目问的是“至少需要再增加多少名工人”，不是一共多少名！8 − 4 = 4 名，避开最后一步审题大坑！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "共需 / 原有", value: "8 名 / 4 名", tone: "blue" },
              { label: "需要增加", value: "4 名", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "共需 8 人 − 原有 4 人 = 再增加 4 人！",
              rows: [
                { id: "old", label: "原有 4 人", color: "blue", parts: 4, partLabel: "30", visualTotalRatio: 0.5 },
                { id: "need", label: "共需 8 人", color: "teal", parts: 8, partLabel: "30", visualTotalRatio: 1 },
              ],
              diffGuide: { label: "需增加 4 人", fromRow: 0, toRow: 1, highlight: true },
            },
          },
          {
            step: 5,
            tag: "验算口诀",
            title: "揭晓答案：至少需要再增加 4 名工人！",
            narration:
              "顺着验算：(4 + 4) 名工人 × 5 天 × 6 台 = 8 × 30 = 240 台，不多不少正好按期交货！",
            tipTitle: "增人订单题避坑提醒",
            tipBody: "求完“一共需要几人”，一定回头圈出题干是问“一共要几人”还是“再增加几人”！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "共需人数", value: "8 名", tone: "teal" },
              { label: "再增加人数", value: "4 名", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "8 人 × 5 天 × 6 台 = 240 台 ✓",
              rows: [
                { id: "res", label: "8 人 5 天", color: "teal", parts: 8, partLabel: "30", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "完成 240 台 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
