import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

const FLAG_PATTERN = [
  { label: "红", color: "coral" as const },
  { label: "黄", color: "amber" as const },
  { label: "蓝", color: "blue" as const },
  { label: "绿", color: "teal" as const },
];

const BEAD_PATTERN = [
  { label: "红", color: "coral" as const },
  { label: "红", color: "coral" as const },
  { label: "蓝", color: "blue" as const },
  { label: "黄", color: "amber" as const },
  { label: "绿", color: "teal" as const },
];

const WEEK_PATTERN = [
  { label: "三", color: "coral" as const },
  { label: "四", color: "amber" as const },
  { label: "五", color: "blue" as const },
  { label: "六", color: "teal" as const },
  { label: "日", color: "coral" as const },
  { label: "一", color: "amber" as const },
  { label: "二", color: "blue" as const },
];

export const cyclePatternLesson: MathLesson = {
  id: "cycle-pattern",
  chapterId: "02-cycle",
  chapterTitle: "规律与周期思维",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 9 讲",
  title: "周期问题（余数找规律）",
  summary:
    "把重复出现的图案打包成一个个「周期」，用带余除法秒定位第 N 个颜色、个数与星期几。",
  engine: "combo-visual",
  keywords: ["周期问题", "余数", "彩旗", "珠子", "星期几", "找规律"],
  editionMappings: EDITION_MAPPINGS["cycle-pattern"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 彩旗余数定位",
      bookPart: "A版",
      tier: "base",
      title: "第 23 面彩旗是什么颜色？",
      subtitle: "找到重复周期打包分组，记住「余几看第几个，没余看最后一个」",
      defaultParams: { target: 23 },
      paramDefs: [
        { key: "target", label: "第几面彩旗", min: 13, max: 27, step: 1, unit: "面" },
      ],
      build: (params) => {
        const target = Math.max(13, params.target ?? 23);
        const period = 4;
        const groups = Math.floor(target / period);
        const rem = target % period;
        const answerIdx = rem === 0 ? period - 1 : rem - 1;
        const answerColor = FLAG_PATTERN[answerIdx].label;

        return {
          problemStatement: `校门口按「红、黄、蓝、绿、红、黄、蓝、绿……」的顺序插彩旗。问：第 ${target} 面彩旗是什么颜色？`,
          formulas: [
            {
              id: "cp-1",
              latex: `\\text{周期} = 4\\text{ 面（红、黄、蓝、绿）}`,
              comment: "先数清几面彩旗重复一次",
            },
            {
              id: "cp-2",
              latex:
                rem === 0
                  ? `${target} \\div 4 = ${groups}\\text{ (组)}`
                  : `${target} \\div 4 = ${groups}\\text{ (组)}\\cdots\\cdots ${rem}\\text{ (面)}`,
              comment: "用总数除以周期，看分了几整组、余几面",
            },
            {
              id: "cp-3",
              latex:
                rem === 0
                  ? `\\text{没余数} \\Rightarrow \\text{每组最后 1 面（${answerColor}旗）}`
                  : `\\text{余 } ${rem} \\Rightarrow \\text{每组第 } ${rem} \\text{ 面（${answerColor}旗）}`,
              comment: "根据余数直接锁定颜色",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题找周期",
              title: `彩旗一路排到第 ${target} 面，需要一面一面画出来吗？`,
              narration: `仔细看彩旗的颜色顺序：红、黄、蓝、绿、红、黄、蓝、绿……它们像小火车车厢一样不断重复！先点画布下方按钮把重复的一组打包起来，看看几面彩旗是一组？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "目标位置", value: `第 ${target} 面`, tone: "coral" },
                { label: "1 个周期", value: "? 面" },
                { label: "第 " + target + " 面颜色", value: "?" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `观察彩旗排列规律：一共数到第 ${target} 面`,
                cycleSpec: {
                  pattern: FLAG_PATTERN,
                  totalCount: target,
                  showGrouping: false,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "面",
                },
              },
            },
            {
              tag: "打包找周期",
              title: "每几面彩旗完全重复一次？",
              narration: `我们把「红、黄、蓝、绿」框成一个大包裹，叫做 1 个「周期」。算一算，${target} 面彩旗里，每 4 面打一包，最多能打成几整包？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每组周期", value: "4 面", tone: "teal" },
                { label: "完整组数", value: "? 组", tone: "blue" },
                { label: "余下几面", value: "? 面" },
              ],
              checkpoint: numberCheckpoint(
                `${target} 面彩旗每 4 面一组，能分成几整组？`,
                groups,
                " 组",
                `${groups} × 4 = ${groups * 4}，最多能分成 ${groups} 整组！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `每 4 面（红黄蓝绿）打包成 1 个周期！`,
                cycleSpec: {
                  pattern: FLAG_PATTERN,
                  totalCount: target,
                  showGrouping: true,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "面",
                },
              },
            },
            {
              tag: "算出余数",
              title: `分完 ${groups} 整组用掉 ${groups * 4} 面，还余下几面？`,
              narration: `${groups} 整组刚好用掉 ${groups * 4} 面彩旗。用总数 ${target} 减去 ${groups * 4}，看看多出来的尾巴有几面？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "完整组数", value: `${groups} 组`, tone: "teal" },
                { label: "整组用掉", value: `${groups * 4} 面` },
                { label: "余数", value: "? 面", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${target} ÷ 4 商 ${groups}，余数是多少？`,
                rem,
                " 面",
                `${target} − ${groups * 4} = ${rem}，余数是 ${rem}！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `打包完 ${groups} 整组，看看余下区有几面彩旗！`,
                cycleSpec: {
                  pattern: FLAG_PATTERN,
                  totalCount: target,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "面",
                },
              },
            },
            {
              tag: "余数定颜色",
              title:
                rem === 0
                  ? "没有余数（余 0），该看周期里的哪一面？"
                  : `余数是 ${rem}，新一组第 ${rem} 面是什么颜色？`,
              narration:
                rem === 0
                  ? `余数是 0 表示第 ${target} 面刚好是第 ${groups} 组的最后 1 面！对照「红、黄、蓝、绿」，猜猜它是什么颜色？`
                  : `新一组的彩旗依然从头按「红、黄、蓝、绿」插起。余数是 ${rem}，数到第 ${rem} 面，它是什么颜色？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "除法结果", value: rem === 0 ? `${groups} 组` : `${groups} 组余 ${rem}` },
                { label: "第 " + target + " 面颜色", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `第 ${target} 面彩旗是什么颜色？`,
                options: [
                  `${answerColor}色`,
                  `${FLAG_PATTERN[(answerIdx + 1) % 4].label}色`,
                  `${FLAG_PATTERN[(answerIdx + 2) % 4].label}色`,
                ],
                correctIndex: 0,
                feedbackCorrect: `答对啦！是${answerColor}色！`,
                feedbackWrong:
                  rem === 0
                    ? "没有余数时，要看每组的最后一面（绿）哦！"
                    : `从「1红、2黄、3蓝、4绿」里数第 ${rem} 个就能找到！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `对照周期顺序「红、黄、蓝、绿」，锁定目标颜色！`,
                cycleSpec: {
                  pattern: FLAG_PATTERN,
                  totalCount: target,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "面",
                },
              },
            },
            {
              tag: "揭晓与口诀",
              title: `揭晓答案：第 ${target} 面是${answerColor}旗！`,
              narration: `不管是第 23 面还是第 100 面，只要先找到周期，再用带余除法一除，就能瞬间找到颜色！`,
              tipTitle: "周期定位口诀",
              tipBody: "先找周期有几个，总数除以周期数；余几就看第几个，没有余数看最后！相关母题：蜗牛爬井（周期循环）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "周期长度", value: "4 面" },
                { label: "整组与余数", value: rem === 0 ? `${groups}组余0` : `${groups}组余${rem}` },
                { label: "最终颜色", value: `${answerColor}旗`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `答案揭晓：第 ${target} 面彩旗是「${answerColor}」色！`,
                cycleSpec: {
                  pattern: FLAG_PATTERN,
                  totalCount: target,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "面",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换问 · 周期内某色总数",
      bookPart: "A版",
      tier: "standard",
      title: "前 26 颗珠子里有几颗红珠子？",
      subtitle: "换问维度：从求第 N 个颜色，变成数清前 N 个里红珠子一共几颗！",
      defaultParams: { total: 26 },
      paramDefs: [
        { key: "total", label: "珠子总颗数", min: 17, max: 32, step: 1, unit: "颗" },
      ],
      build: (params) => {
        const total = Math.max(17, params.total ?? 26);
        const period = 5;
        const groups = Math.floor(total / period);
        const rem = total % period;
        const redInGroup = 2;
        const redInRem = Math.min(rem, 2);
        const totalRed = groups * redInGroup + redInRem;

        return {
          problemStatement: `一串珠子按「红、红、蓝、黄、绿」的规律重复穿起来。问：前 ${total} 颗珠子中，一共有多少颗红珠子？`,
          formulas: [
            {
              id: "cp-v1-1",
              latex:
                rem === 0
                  ? `${total} \\div 5 = ${groups}\\text{ (组)}`
                  : `${total} \\div 5 = ${groups}\\text{ (组)}\\cdots\\cdots ${rem}\\text{ (颗)}`,
              comment: "5 颗一组，求完整组数与余数",
            },
            {
              id: "cp-v1-2",
              latex: `${groups} \\times 2 = ${groups * 2}\\text{ (颗)}`,
              comment: "每整组有 2 颗红珠子",
            },
            {
              id: "cp-v1-3",
              latex: `${groups * 2} + ${redInRem} = ${totalRed}\\text{ (颗)}`,
              comment: "加上余数里藏着的红珠子",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题观察",
              title: `每组里藏着 2 颗红珠子，前 ${total} 颗里一共有几颗红的？`,
              narration: `母题只问「最后第 N 个是什么颜色」，这一题升级成数清「前 ${total} 颗里一共出现几颗红珠子」！这串珠子每 5 颗（红、红、蓝、黄、绿）为一周期。猜一猜，除了整组里的红珠子，还可能漏掉哪里的红珠子？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "珠子总数", value: `${total} 颗` },
                { label: "每组周期", value: "5 颗（含2红）", tone: "teal" },
                { label: "红珠子总数", value: "? 颗", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `每 5 颗「红、红、蓝、黄、绿」循环，共 ${total} 颗珠子`,
                cycleSpec: {
                  pattern: BEAD_PATTERN,
                  totalCount: total,
                  showGrouping: false,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "颗",
                },
              },
            },
            {
              tag: "整组算红珠",
              title: `${total} 颗分成 ${groups} 整组余 ${rem} 颗，先算整组里有多少颗红珠？`,
              narration: `${total} ÷ 5 = ${groups} 组……余 ${rem} 颗。每个完整周期里都有 2 颗红珠子，那么这 ${groups} 个整组里一共有几颗红珠子？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "完整组数", value: `${groups} 组`, tone: "teal" },
                { label: "余下珠子", value: `${rem} 颗`, tone: "blue" },
                { label: "整组红珠", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${groups} 个完整周期，每组 2 颗红珠，整组里共有几颗红珠？`,
                groups * 2,
                " 颗",
                `${groups} × 2 = ${groups * 2} 颗红珠子！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `先算 ${groups} 个完整周期里的红珠子（每组 2 颗）`,
                cycleSpec: {
                  pattern: BEAD_PATTERN,
                  totalCount: total,
                  showGrouping: true,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "颗",
                },
              },
            },
            {
              tag: "查余数红珠",
              title: `别忘了检查余下的 ${rem} 颗！里面藏着几颗红珠子？`,
              narration: `余下的 ${rem} 颗按顺序从「红、红、蓝、黄、绿」开头往后数。仔细看余下区，这 ${rem} 颗里藏着几颗红珠子？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "整组红珠", value: `${groups * 2} 颗`, tone: "teal" },
                { label: "余下珠子", value: `${rem} 颗` },
                { label: "余数里红珠", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `余下的 ${rem} 颗珠子里，有几颗是红色的？`,
                redInRem,
                " 颗",
                rem === 0
                  ? "没有余数，所以额外增加 0 颗红珠！"
                  : `周期最前面 2 颗都是红珠，余下的 ${rem} 颗里有 ${redInRem} 颗红珠！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `放大看余下区 ${rem} 颗珠子，数清里面的红珠子！`,
                cycleSpec: {
                  pattern: BEAD_PATTERN,
                  totalCount: total,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "颗",
                },
              },
            },
            {
              tag: "合体求和",
              title: `整组 ${groups * 2} 颗 + 余数里 ${redInRem} 颗，一共几颗红珠子？`,
              narration: `把两部分的红珠子合起来，就是前 ${total} 颗里的全部红珠子数量！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "整组红珠", value: `${groups * 2} 颗` },
                { label: "余数红珠", value: `${redInRem} 颗` },
                { label: "红珠总数", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `前 ${total} 颗珠子里一共有几颗红珠子？`,
                totalRed,
                " 颗",
                `${groups * 2} + ${redInRem} = ${totalRed} 颗红珠子！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `整组红珠 ${groups * 2} 颗 + 余数红珠 ${redInRem} 颗 = ? 颗`,
                cycleSpec: {
                  pattern: BEAD_PATTERN,
                  totalCount: total,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "颗",
                },
              },
            },
            {
              tag: "防坑总结",
              title: `答案揭晓：共有 ${totalRed} 颗红珠子！`,
              narration: `算周期内某种颜色总数，一定要分两步走：① 完整组数 × 每组个数；② 千万别忘检查余数里还有没有！`,
              tipTitle: "周期计数防坑口诀",
              tipBody: "整组乘完别收工，回头细查余数中；两块个数加起来，一颗红珠也不漏！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "整组红珠", value: `${groups * 2} 颗` },
                { label: "余数红珠", value: `${redInRem} 颗` },
                { label: "红珠总数", value: `${totalRed} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `答案：前 ${total} 颗珠子中共有 ${totalRed} 颗红珠子！`,
                cycleSpec: {
                  pattern: BEAD_PATTERN,
                  totalCount: total,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "颗",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 跨模型 · 星期几推算",
      bookPart: "B版",
      tier: "challenge",
      title: "今天星期二，再过 30 天是星期几？",
      subtitle: "跨模型迁移：把日历看成 7 天一周期，搞清「再过 1 天是星期三」防错起点",
      defaultParams: { days: 30 },
      paramDefs: [
        { key: "days", label: "再过几天", min: 15, max: 35, step: 1, unit: "天" },
      ],
      build: (params) => {
        const days = Math.max(15, params.days ?? 30);
        const weeks = Math.floor(days / 7);
        const rem = days % 7;
        const ansIdx = rem === 0 ? 6 : rem - 1;
        const ansWeek = `星期${WEEK_PATTERN[ansIdx].label}`;

        return {
          problemStatement: `今天是星期二，再过 ${days} 天是星期几？`,
          formulas: [
            {
              id: "cp-v2-1",
              latex: `\\text{1 星期} = 7\\text{ 天（再过 7 天又回到星期二）}`,
              comment: "星期每 7 天循环一次",
            },
            {
              id: "cp-v2-2",
              latex:
                rem === 0
                  ? `${days} \\div 7 = ${weeks}\\text{ (周)}`
                  : `${days} \\div 7 = ${weeks}\\text{ (周)}\\cdots\\cdots ${rem}\\text{ (天)}`,
              comment: "看经过了几个整星期、还多出几天",
            },
            {
              id: "cp-v2-3",
              latex: `\\text{星期二往后数 } ${rem} \\text{ 天} \\Rightarrow \\text{${ansWeek}}`,
              comment: "从星期二往后数余数天",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题避坑",
              title: "今天星期二，“再过 1 天”是星期二还是星期三？",
              narration: `前两题都在数彩旗和珠子，这回把周期搬进日历里！日期周期最容易错在起点：今天是星期二，每过 7 天就又回到星期二。那么“再过 1 天”是明天（星期三），“再过 ${days} 天”该怎么用 7 天一周期来算？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "今天", value: "星期二", tone: "blue" },
                { label: "再过天数", value: `${days} 天`, tone: "coral" },
                { label: "周期", value: "7 天" },
                { label: "那天星期", value: "?" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `从明天（星期三）起，每 7 天一循环：三、四、五、六、日、一、二`,
                cycleSpec: {
                  pattern: WEEK_PATTERN,
                  totalCount: days,
                  showGrouping: false,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "除以7求余",
              title: `${days} 天里藏着几个整星期？还余几天？`,
              narration: `每过 7 天就神奇地回到星期二！先算一算 ${days} ÷ 7 商几、余几？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "整星期数", value: `${weeks} 周`, tone: "teal" },
                { label: "多出天数", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${days} ÷ 7 商 ${weeks}，余数是几天？`,
                rem,
                " 天",
                `${weeks} × 7 = ${weeks * 7}，${days} − ${weeks * 7} = ${rem} 天！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `去掉 ${weeks} 个整星期（回到星期二），重点看余数！`,
                cycleSpec: {
                  pattern: WEEK_PATTERN,
                  totalCount: days,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "往后数余数",
              title: `经过 ${weeks} 个整星期回到星期二，再往后数 ${rem} 天是星期几？`,
              narration:
                rem === 0
                  ? `余数是 0 天！说明刚好过完 ${weeks} 个整星期，稳稳落回星期二！`
                  : `从星期二往后数 ${rem} 天（第 1 天星期三、第 2 天星期四……），数一数是星期几？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "整周落点", value: "星期二", tone: "teal" },
                { label: "往后数", value: `${rem} 天`, tone: "coral" },
                { label: "目标星期", value: "?" },
              ],
              checkpoint: {
                question: `从星期二往后数 ${rem} 天是星期几？`,
                options: [
                  ansWeek,
                  `星期${WEEK_PATTERN[(ansIdx + 1) % 7].label}`,
                  `星期${WEEK_PATTERN[(ansIdx + 6) % 7].label}`,
                ],
                correctIndex: 0,
                feedbackCorrect: `太棒了！从星期二往后数 ${rem} 天正好是${ansWeek}！`,
                feedbackWrong: `记得今天是第 0 天（星期二），往后第 1 天是星期三，慢慢往后数 ${rem} 天哦！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `从星期二往后数 ${rem} 天 → 锁定星期几！`,
                cycleSpec: {
                  pattern: WEEK_PATTERN,
                  totalCount: days,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "核对周期表",
              title: `核对落点：余下区第 ${rem === 0 ? 7 : rem} 格就是${ansWeek}`,
              narration: `你看画布里的周期表，每组按「三、四、五、六、日、一、二」排列，第 ${days} 天正好落在「${WEEK_PATTERN[ansIdx].label}」上！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "经过整周", value: `${weeks} 周` },
                { label: "余数天数", value: `${rem} 天` },
                { label: "最终结果", value: ansWeek, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `答案揭晓：再过 ${days} 天是${ansWeek}！`,
                cycleSpec: {
                  pattern: WEEK_PATTERN,
                  totalCount: days,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "口诀收官",
              title: "星期推算万能法",
              narration: `记住：再过 N 天求星期几，直接用 N ÷ 7 算余数，然后从今天往后数余数天（余 0 就是今天）！`,
              tipTitle: "星期推算口诀",
              tipBody: "经过天数除以 7，整周不管只看余；从今往后数余天，余 0 不动是今天！相关母题：蜗牛爬井、轮流做工。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "起点", value: "星期二" },
                { label: "再过", value: `${days} 天` },
                { label: "结果", value: ansWeek, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `验证完成：今天星期二 + ${days} 天 = ${ansWeek} ✓`,
                cycleSpec: {
                  pattern: WEEK_PATTERN,
                  totalCount: days,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "天",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 加对象 · 双周期重逢",
      bookPart: "A版",
      tier: "standard",
      title: "红灯每 3 秒亮、绿灯每 4 秒亮，几秒后再次同时亮？",
      subtitle: "加对象维度：两个不同周期同时跑！找它们在时间轴上对齐重逢的时刻",
      defaultParams: { period2: 4 },
      paramDefs: [
        { key: "period2", label: "绿灯周期", min: 4, max: 5, step: 1, unit: "秒" },
      ],
      build: (params) => {
        const p1 = 3;
        const p2 = params.period2 ?? 4;
        const lcm = p1 * p2; // 3 and 4 -> 12; 3 and 5 -> 15
        const secondMeet = lcm * 2;

        const redTicks = Array.from({ length: p2 }, (_, i) => (i + 1) * p1).join("、");
        const greenTicks = Array.from({ length: p1 }, (_, i) => (i + 1) * p2).join("、");

        const dualScene = (revealMatch: boolean, annotation: string) => ({
          kind: "combo-visual" as const,
          mode: "cycle" as const,
          annotation,
          cycleSpec: {
            pattern: FLAG_PATTERN,
            totalCount: lcm,
            dualCycle: {
              row1Label: `红灯(每${p1}秒)`,
              row2Label: `绿灯(每${p2}秒)`,
              period1: p1,
              period2: p2,
              maxTick: lcm,
              unit: "秒",
              revealMatch,
            },
          },
        });

        return {
          problemStatement: `广场上有红、绿两盏彩灯。第 0 秒时两盏灯同时亮了一次，之后红灯每隔 ${p1} 秒亮一次，绿灯每隔 ${p2} 秒亮一次。请问最少再过多少秒，两盏灯会再次同时亮起？那第二次再次同时亮是在第几秒？`,
          formulas: [
            {
              id: "cp-v3-1",
              latex: `\\text{红灯亮起时刻：}${redTicks}\\text{ 秒}`,
              comment: `红灯只在 ${p1} 的倍数秒亮起`,
            },
            {
              id: "cp-v3-2",
              latex: `\\text{绿灯亮起时刻：}${greenTicks}\\text{ 秒}`,
              comment: `绿灯只在 ${p2} 的倍数秒亮起`,
            },
            {
              id: "cp-v3-3",
              latex: `\\text{首次重逢：}${lcm}\\text{ 秒},\\quad \\text{第二次重逢：}${lcm} \\times 2 = ${secondMeet}\\text{ 秒}`,
              comment: `每过 ${lcm} 秒两盏灯就重新同时亮一次（大周期！）`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "看双周期",
              title: "两盏灯闪得不一样快，什么时候会「上下同时亮」？",
              narration: `前面只有 1 条规律在循环，这回变成了「两个周期同时跑」！红灯每 ${p1} 秒闪一次，绿灯每 ${p2} 秒闪一次。点一下画布上方的「再往后看 ${p1} 秒」，找一找上下两排哪一列同时亮起！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "红灯周期", value: `每 ${p1} 秒`, tone: "coral" },
                { label: "绿灯周期", value: `每 ${p2} 秒`, tone: "teal" },
                { label: "再次同亮", value: "? 秒" },
              ],
              sceneState: dualScene(
                false,
                `红灯每 ${p1} 秒亮、绿灯每 ${p2} 秒亮，找它们第一次对齐的刻度！`,
              ),
            },
            {
              tag: "列红灯时刻",
              title: `红灯每 ${p1} 秒亮一次，前 3 次分别在第几秒亮？`,
              narration: `我们先听红灯的节奏：第 ${p1} 秒亮、第 ${p1 * 2} 秒亮、第 ${p1 * 3} 秒亮……那第 ${p2} 次亮的时候，刚好在第几秒？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "红灯节奏", value: `${p1}, ${p1 * 2}, ${p1 * 3}...` },
                { label: `红灯第${p2}次亮`, value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `红灯每 ${p1} 秒亮一次，第 ${p2} 次亮是在第几秒？`,
                lcm,
                " 秒",
                `${p1} × ${p2} = ${lcm} 秒！`,
              ),
              sceneState: dualScene(
                false,
                `红灯亮在 ${p1} 的倍数秒，绿灯亮在 ${p2} 的倍数秒`,
              ),
            },
            {
              tag: "对齐找重逢",
              title: `对照绿灯（${greenTicks} 秒），两盏灯第一次再次同时亮是在第几秒？`,
              narration: `把红灯时刻（${redTicks}）和绿灯时刻（${greenTicks}）上下一对齐，哪个数字同时出现在两行里？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "红灯时刻", value: redTicks },
                { label: "绿灯时刻", value: greenTicks },
                { label: "首次同时亮", value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `两盏灯最少再过多少秒会再次同时亮起？`,
                lcm,
                " 秒",
                `第 ${lcm} 秒！${lcm} 既是 ${p1} 的倍数，又是 ${p2} 的倍数，两盏灯刚好重逢！`,
              ),
              sceneState: dualScene(
                true,
                `找到啦！第 ${lcm} 秒两盏灯上下对齐同时亮起！`,
              ),
            },
            {
              tag: "追问大周期",
              title: `每过 ${lcm} 秒就同时亮一次，那第二次再次同时亮是在第几秒？`,
              narration: `原来两个小周期凑在一起，竟然合成了一个新的「${lcm} 秒大周期」！第 ${lcm} 秒是第 1 次重逢，再过 1 个大周期，第 2 次重逢在第几秒？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "大周期长度", value: `${lcm} 秒`, tone: "teal" },
                { label: "第二次同亮", value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `每过 ${lcm} 秒同时亮一次，第二次再次同时亮是在第几秒？`,
                secondMeet,
                " 秒",
                `${lcm} + ${lcm} = ${secondMeet} 秒（也就是 ${lcm} × 2 = ${secondMeet} 秒）！`,
              ),
              sceneState: dualScene(
                true,
                `每 ${lcm} 秒构成 1 个大周期：第 ${lcm} 秒、第 ${secondMeet} 秒都会同时亮！`,
              ),
            },
            {
              tag: "验证与回顾",
              title: `验证：第 ${lcm} 秒红灯闪了 ${p2} 次、绿灯闪了 ${p1} 次，正好同亮！`,
              narration: `以后遇到两个周期问“什么时候同时发生”，只要找出第一个既是 A 的倍数又是 B 的倍数的数，这就是高年级要学的「最小公倍数」哦！`,
              tipTitle: "双周期重逢口诀",
              tipBody: "两个周期各自跑，列表对齐找碰头；碰头时刻变大周，倍倍相加全都有！相关母题：植树问题（改间距几棵不用移）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "首次重逢", value: `第 ${lcm} 秒`, tone: "teal" },
                { label: "第二次重逢", value: `第 ${secondMeet} 秒`, tone: "coral" },
              ],
              sceneState: dualScene(
                true,
                `验证完成：第 ${lcm} 秒首次重逢，之后每 ${lcm} 秒重逢一次 ✓`,
              ),
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 多过程 · 跨年星期几",
      bookPart: "B版",
      tier: "challenge",
      title: "今年儿童节星期一，经过闰年 366 天后明年儿童节星期几？",
      subtitle: "多过程进阶：先算平年 365 天余 1 天，再识破「闰年多出 2 月 29 日」余 2 天！",
      defaultParams: { startDay: 1 },
      paramDefs: [
        { key: "startDay", label: "今年儿童节星期几(1-4)", min: 1, max: 4, step: 1, unit: "" },
      ],
      build: (params) => {
        const startDay = params.startDay ?? 1;
        const weekNames = ["日", "一", "二", "三", "四", "五", "六"];
        const startName = `星期${weekNames[startDay]}`;
        const normalNextName = `星期${weekNames[(startDay + 1) % 7]}`;
        const leapNextName = `星期${weekNames[(startDay + 2) % 7]}`;

        const rotatedPattern = Array.from({ length: 7 }, (_, idx) => {
          const d = (startDay + 1 + idx) % 7;
          const colors: Array<"coral" | "amber" | "blue" | "teal"> = [
            "coral",
            "amber",
            "blue",
            "teal",
            "coral",
            "amber",
            "blue",
          ];
          return { label: weekNames[d], color: colors[idx] };
        });

        return {
          problemStatement: `今年 6 月 1 日儿童节是${startName}。如果从今年儿童节到明年儿童节之间恰好经过了闰年的 2 月 29 日（一共经过 366 天），请问明年的 6 月 1 日是星期几？（顺便想一想：平年 365 天又是星期几？）`,
          formulas: [
            {
              id: "cp-v4-1",
              latex: `\\text{平年：}365 \\div 7 = 52\\text{ (周)}\\cdots\\cdots 1\\text{ (天)}`,
              comment: "普通平年 365 天正好是 52 个整星期多 1 天",
            },
            {
              id: "cp-v4-2",
              latex: `\\text{闰年：}366 \\div 7 = 52\\text{ (周)}\\cdots\\cdots 2\\text{ (天)}`,
              comment: "经过闰年 2 月 29 日多出 1 天，一共 366 天余 2 天",
            },
            {
              id: "cp-v4-3",
              latex: `\\text{${startName} 往后数 2 天} \\Rightarrow \\text{${leapNextName}}`,
              comment: "去掉 52 个整星期回到原星期，再往后数余数 2 天",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清跨年天数",
              title: "从今年儿童节到明年儿童节，为什么有时是 365 天，有时是 366 天？",
              narration: `上一题只往后算了 30 天，这一题直接跨过整整 1 年！普通平年 2 月有 28 天，全年 365 天；闰年 2 月多出 2 月 29 日，全年 366 天。先算算：平年 365 天里，52 个整星期用掉 52 × 7 = 364 天，还余几天？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "今年儿童节", value: startName, tone: "blue" },
                { label: "经过天数", value: "366 天（含闰日）" },
                { label: "52 周共", value: "364 天" },
                { label: "明年儿童节", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `今年 6 月 1 日是${startName}，经过闰年 366 天后，明年儿童节是星期几？`,
                cycleSpec: {
                  pattern: rotatedPattern,
                  totalCount: 366,
                  showGrouping: false,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "算闰年余数",
              title: "52 个整星期一共 364 天，那闰年 366 天除以 7 余几天？",
              narration: `记住这个超好用的“魔法数”：52 × 7 = 364 天！所以平年 365 天余 1 天；而这题经过了闰年 2 月 29 日，一共是 366 天，366 − 364 余下几天？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "平年 365 天", value: "52周余 1 天" },
                { label: "闰年 366 天", value: "52周余 ? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "52 个星期是 364 天，闰年 366 天除以 7 商 52，余数是几天？",
                2,
                " 天",
                "366 − 364 = 2 天！平年跨年余 1 天，闰年跨年多 1 天就余 2 天！",
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `366 天 = 52 个整星期 + 余下区（? 天）`,
                cycleSpec: {
                  pattern: rotatedPattern,
                  totalCount: 366,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "往后数余天",
              title: `经过 52 个整星期又回到${startName}，再往后数 2 天是星期几？`,
              narration: `52 个整星期过后，日期稳稳地落回${startName}！如果是平年（余 1 天）就会往后推 1 天变成${normalNextName}；但今天是闰年（余 2 天），从${startName}往后数 2 天，是星期几？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "52周后回到", value: startName, tone: "teal" },
                { label: "闰年再往后", value: "+2 天", tone: "coral" },
                { label: "明年儿童节", value: "?" },
              ],
              checkpoint: {
                question: `从${startName}往后数 2 天，明年儿童节是星期几？`,
                options: [
                  leapNextName,
                  normalNextName,
                  `星期${weekNames[(startDay + 3) % 7]}`,
                ],
                correctIndex: 0,
                feedbackCorrect: `答对了！${startName}往后数 1 天是${normalNextName}，数第 2 天就是${leapNextName}！`,
                feedbackWrong: `记得今天是${startName}，往后第 1 天是${normalNextName}，第 2 天再往后推 1 天哦！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `从${startName}往后数 2 天，锁定明年儿童节！`,
                cycleSpec: {
                  pattern: rotatedPattern,
                  totalCount: 366,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "对比平闰年",
              title: `平年顺推 1 天（${normalNextName}），闰年顺推 2 天（${leapNextName}）！`,
              narration: `核对画布最底下的余下区：第 365 天落在「${weekNames[(startDay + 1) % 7]}」，第 366 天正好落在「${weekNames[(startDay + 2) % 7]}」！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "平年跨年", value: `${normalNextName} (+1)` },
                { label: "闰年跨年", value: `${leapNextName} (+2)`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `答案揭晓：经过闰年 366 天后，明年儿童节是${leapNextName}！`,
                cycleSpec: {
                  pattern: rotatedPattern,
                  totalCount: 366,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "天",
                },
              },
            },
            {
              tag: "口诀收官",
              title: "记住 52 周 = 364 天，跨年星期几秒算！",
              narration: `以后不用拿厚厚的日历翻一整年啦：先看中间过不过 2 月 29 日，不过就是平年 +1 天，过了就是闰年 +2 天！`,
              tipTitle: "跨年星期口诀",
              tipBody: "一年五十二整周，三六四天回原位；平年顺加 1 天走，遇上闰日加 2 天！相关母题：余数与同余。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "今年儿童节", value: startName },
                { label: "经过天数", value: "366 天" },
                { label: "明年儿童节", value: leapNextName, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `验算通过：${startName} + 366 天 = ${leapNextName} ✓`,
                cycleSpec: {
                  pattern: rotatedPattern,
                  totalCount: 366,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "天",
                },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-5",
      modeLabel: "拓展拔高 · 跨模型 · 2ⁿ 的个位周期",
      bookPart: "B版",
      tier: "challenge",
      title: "15 个 2 连乘起来，得数的个位数字是几？",
      subtitle: "跨模型进阶：数字太大算不出？只看「尾巴数字」藏着的 4 个一循环！",
      defaultParams: { count: 15 },
      paramDefs: [
        { key: "count", label: "几个 2 连乘", min: 11, max: 19, step: 1, unit: "个" },
      ],
      build: (params) => {
        const count = params.count ?? 15;
        const unitPattern = [
          { label: "2", color: "coral" as const },
          { label: "4", color: "amber" as const },
          { label: "8", color: "blue" as const },
          { label: "6", color: "teal" as const },
        ];
        const groups = Math.floor(count / 4);
        const rem = count % 4;
        const ansIdx = rem === 0 ? 3 : rem - 1;
        const ansDigit = Number(unitPattern[ansIdx].label);

        return {
          problemStatement: `把 ${count} 个 2 连续相乘（2 × 2 × 2 × …… × 2，一共 ${count} 个 2），得到的数非常大！请问这个大数的个位（最后一位）数字是几？`,
          formulas: [
            {
              id: "cp-v5-1",
              latex: `\\text{个位规律：}2 \\to 4 \\to 8 \\to 6 \\to 2 \\to 4 \\dots\\text{（每 4 个一周期）}`,
              comment: "每次只用上一次的个位数字乘 2，发现「2, 4, 8, 6」四步一循环",
            },
            {
              id: "cp-v5-2",
              latex:
                rem === 0
                  ? `${count} \\div 4 = ${groups}\\text{ (组)}`
                  : `${count} \\div 4 = ${groups}\\text{ (组)}\\cdots\\cdots ${rem}\\text{ (个)}`,
              comment: "用 2 的总个数除以周期 4，算出商和余数",
            },
            {
              id: "cp-v5-3",
              latex:
                rem === 0
                  ? `\\text{余 0 看第 4 个} \\Rightarrow \\text{个位是 } ${ansDigit}`
                  : `\\text{余 } ${rem} \\text{ 看第 } ${rem} \\text{ 个} \\Rightarrow \\text{个位是 } ${ansDigit}`,
              comment: "按余数定位「2, 4, 8, 6」中的数字",
            },
          ],
          steps: teachingSteps([
            {
              tag: "发现尾巴秘密",
              title: `${count} 个 2 连乘得数上万啦！用把整个大数全算出来吗？`,
              narration: `这题看起来像一道超难的大数乘法，其实里面藏着周期！算乘法时，十位、百位上的数字根本影响不到个位，我们只要每次拿「个位尾巴 × 2」就行了：1个2是2，2个2是4，3个2是8，4个2是16（尾巴是6）……猜一猜，5个2的尾巴（6 × 2 = 12）会变成几？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "连乘个数", value: `${count} 个 2` },
                { label: "前4次个位", value: "2 → 4 → 8 → 6" },
                { label: "第5次个位", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "第 4 次个位是 6，再乘一个 2（6 × 2 = 12），第 5 次的个位数字是几？",
                2,
                "",
                "6 × 2 = 12，个位又回到 2 啦！所以个位按「2、4、8、6」每 4 个一循环！",
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `把 ${count} 个 2 连乘起来（2×2×2×……），得数的个位数字是几？`,
                cycleSpec: {
                  pattern: unitPattern,
                  totalCount: count,
                  showGrouping: false,
                  highlightRemainder: false,
                  hideResult: true,
                  itemUnit: "次",
                },
              },
            },
            {
              tag: "锁定周期4",
              title: `个位按「2、4、8、6」每 4 个一周期！${count} ÷ 4 余几？`,
              narration: `太酷了！大数乘法竟然瞬间变成了彩旗周期题！每 4 个 2 为一个完整周期（2、4、8、6）。先算算 ${count} ÷ 4 商 ${groups} 组，余数是几？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "个位周期", value: "2, 4, 8, 6 (共4个)", tone: "teal" },
                { label: "完整组数", value: `${groups} 组` },
                { label: "余数", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${count} ÷ 4 商 ${groups}，余数是多少？`,
                rem,
                "",
                `${groups} × 4 = ${groups * 4}，${count} − ${groups * 4} = ${rem}，余数是 ${rem}！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `每 4 个（2, 4, 8, 6）打包成 1 个周期，共 ${count} 个 2`,
                cycleSpec: {
                  pattern: unitPattern,
                  totalCount: count,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "次",
                },
              },
            },
            {
              tag: "余数定个位",
              title:
                rem === 0
                  ? "没有余数（余 0），看「2、4、8、6」里的第几个？"
                  : `余数是 ${rem}，对照「2、4、8、6」第 ${rem} 个数字是几？`,
              narration:
                rem === 0
                  ? `余数是 0，代表正好落在一组的最后一个！对照「1→2、2→4、3→8、4→6」，个位数字是几？`
                  : `余数是 ${rem}，代表新一组里的第 ${rem} 个！对照「第1个是2、第2个是4、第3个是8、第4个是6」，答案是几？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "除法结果", value: rem === 0 ? `${groups} 组余 0` : `${groups} 组余 ${rem}` },
                { label: "最终个位", value: "?", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${count} 个 2 连乘，得数的个位数字是几？`,
                ansDigit,
                "",
                `答案是 ${ansDigit}！完全不用死算几万的大数，3 秒搞定！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `对照周期「2、4、8、6」锁定第 ${count} 次的个位数字`,
                cycleSpec: {
                  pattern: unitPattern,
                  totalCount: count,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: true,
                  itemUnit: "次",
                },
              },
            },
            {
              tag: "核对周期表",
              title: `揭晓答案：${count} 个 2 连乘的个位是 ${ansDigit}！`,
              narration: `看画布里的周期分组：整整 ${groups} 组「2、4、8、6」之后，第 ${count} 个正好落在数字「${ansDigit}」上！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "周期长度", value: "4（2,4,8,6）" },
                { label: "整组与余数", value: `${groups}组余${rem}` },
                { label: "个位数字", value: `${ansDigit}`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `答案揭晓：${count} 个 2 连乘，个位数字是 ${ansDigit}！`,
                cycleSpec: {
                  pattern: unitPattern,
                  totalCount: count,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "次",
                },
              },
            },
            {
              tag: "口诀收官",
              title: "连乘找个位，先写前几个找循环！",
              narration: `不管是 2 连乘、3 连乘还是 7 连乘，求个位都只需要列前 5 个找循环周期，再用除法找余数就能瞬间秒杀！`,
              tipTitle: "个位周期口诀",
              tipBody: "大数连乘求个位，只拿尾巴往下乘；写出前五找周期，总数除周看余数！相关母题：余数与同余（数论思维线）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "连乘个数", value: `${count} 个 2` },
                { label: "周期循环", value: "2 → 4 → 8 → 6" },
                { label: "个位答案", value: `${ansDigit}`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "cycle",
                annotation: `验证完成：${count} 个 2 连乘的个位数字 = ${ansDigit} ✓`,
                cycleSpec: {
                  pattern: unitPattern,
                  totalCount: count,
                  showGrouping: true,
                  highlightRemainder: true,
                  hideResult: false,
                  itemUnit: "次",
                },
              },
            },
          ]),
        };
      },
    },
  ],
};
