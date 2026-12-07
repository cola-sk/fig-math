import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps, type TeachingStep } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const wellClimbLesson: MathLesson = {
  id: "well-climb",
  chapterId: "02-well-climb",
  chapterTitle: "对应思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 2 讲",
  title: "蜗牛爬井问题（周期与最后一天冲顶）",
  summary:
    "白天向上爬、晚上往下滑，但最后一天只要爬到井口就成功逃脱，再也不会滑下来！",
  engine: "well-climb",
  keywords: ["蜗牛爬井", "爬井问题", "周期", "最后一天冲顶", "逆向求井深"],
  editionMappings: EDITION_MAPPINGS["well-climb"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 逐日推演",
      bookPart: "A版",
      tier: "base",
      title: "8 米深的井，白天爬 3 米、夜滑 2 米",
      subtitle: "一天天走一遍，亲眼见证最后一天冲顶不再下滑",
      defaultParams: {},
      paramDefs: [],
      build: () => {
        const wellDepth = 8;
        const dayClimb = 3;
        const nightSlide = 2;

        return {
          problemStatement: `一口深 ${wellDepth} 米的井，井底有一只小蜗牛。它白天向上爬 ${dayClimb} 米，晚上向下滑 ${nightSlide} 米。请问小蜗牛第几天白天才能爬出这口井？`,
          formulas: [
            {
              id: "wc-1",
              latex: `3 - 2 = 1\\text{ (米)}`,
              comment: "前面每天白天爬、晚上下滑，净上升 1 米",
            },
            {
              id: "wc-2",
              latex: `8 - 3 = 5\\text{ (米)}`,
              comment: "只要在最后一天前先爬到 5 米，第二天就能直接冲顶",
            },
            {
              id: "wc-3",
              latex: `5 \\div 1 + 1 = 6\\text{ (天)}`,
              comment: "前 5 天每天净升 1 米到 5 米，第 6 天白天再爬 3 米出井",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: "白天爬到井口后，晚上还会滑回井里吗？",
              narration: `一口深 8 米的井，蜗牛白天向上爬 3 米，晚上向下滑 2 米。想一想：如果白天已经爬到了井口，晚上它还会滑回井里吗？先猜一猜第 1 天它会停在哪里！`,
              tipTitle: "先读清爬井动作",
              tipBody: "白天向上爬，晚上向下滑；先看第 1 天结束在哪里，再一天天往前推。",
              activeFormulaIndices: [],
              liveStats: [
                { label: "井深", value: "8 米" },
                { label: "白天/夜滑", value: "上3 / 滑2" },
                { label: "第1天结束", value: "? 米", tone: "coral" },
                { label: "第几天爬出", value: "? 天" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 0,
                trails: [],
                annotation: "蜗牛在 0 米井底准备出发：第 1 天会爬到哪里？",
              },
            },
            {
              tag: "第 1 天",
              title: "第 1 天：白天爬上 3 米，晚上下滑 2 米",
              narration: `第 1 天白天爬到了 3 米，没出井口；晚上向下滑 2 米。算一算，第 1 天结束时小蜗牛停在几米？每天净爬多少米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "白天最高到", value: "3 米" },
                { label: "晚上下滑", value: "2 米" },
                { label: "每天净上升", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "第 1 天先爬 3 米再滑 2 米，这天净上升了多少米？",
                1,
                " 米",
                "3 − 2 = 1 米！第 1 天结束停在 1 米处。",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 1,
                trails: [{ day: 1, fromH: 0, peakH: 3, endH: 1 }],
                annotation: "第 1 天：0 → 爬到 3 米 → 滑回 1 米",
              },
            },
            {
              tag: "第 2 天",
              title: "第 2 天：从 1 米爬到 4 米，晚上滑回几米？",
              narration: `第 2 天从 1 米出发，白天爬到 4 米，还没到 8 米井口；晚上又滑下 2 米。算一算，第 2 天结束时蜗牛停在几米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "出发高度", value: "1 米" },
                { label: "白天最高到", value: "4 米" },
                { label: "第2天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "第 2 天从 1 米爬到 4 米，再滑下 2 米，结束时停在几米？",
                2,
                " 米",
                "4 − 2 = 2 米！第 2 天结束停在 2 米处。",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 2,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                ],
                annotation: "第 2 天：1 → 爬到 4 米 → 滑回 2 米",
              },
            },
            {
              tag: "第 3 天",
              title: "第 3 天：从 2 米爬到 5 米，晚上滑回几米？",
              narration: `第 3 天从 2 米出发，白天爬到 5 米，还是没到井口；晚上再滑下 2 米。算一算，第 3 天结束时蜗牛停在几米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "出发高度", value: "2 米" },
                { label: "白天最高到", value: "5 米" },
                { label: "第3天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "第 3 天从 2 米爬到 5 米，再滑下 2 米，结束时停在几米？",
                3,
                " 米",
                "5 − 2 = 3 米！第 3 天结束停在 3 米处。",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 3,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                  { day: 3, fromH: 2, peakH: 5, endH: 3 },
                ],
                annotation: "第 3 天：2 → 爬到 5 米 → 滑回 3 米",
              },
            },
            {
              tag: "第 4 天",
              title: "第 4 天：从 3 米爬到 6 米，晚上滑回几米？",
              narration: `第 4 天从 3 米出发，白天爬到 6 米，离 8 米井口还差 2 米；晚上又滑下 2 米。算一算，第 4 天结束时蜗牛停在几米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "出发高度", value: "3 米" },
                { label: "白天最高到", value: "6 米" },
                { label: "第4天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "第 4 天从 3 米爬到 6 米，再滑下 2 米，结束时停在几米？",
                4,
                " 米",
                "6 − 2 = 4 米！第 4 天结束停在 4 米处。",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 4,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                  { day: 3, fromH: 2, peakH: 5, endH: 3 },
                  { day: 4, fromH: 3, peakH: 6, endH: 4 },
                ],
                annotation: "第 4 天：3 → 爬到 6 米 → 滑回 4 米",
              },
            },
            {
              tag: "第 5 天",
              title: "第 5 天结束停在 5 米！注意看上面那个虚线区！",
              narration: `第 5 天从 4 米爬到 7 米，晚上滑到 5 米。现在蜗牛站在 5 米，离 8 米井口只差 3 米了！明天（第 6 天）白天爬 3 米会到达几米？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "第5天结束", value: "5 米", tone: "teal" },
                { label: "离井口还差", value: "3 米", tone: "coral" },
                { label: "第6天白天到", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "站在 5 米处，第 6 天白天再向上爬 3 米会到几米？能出井吗？",
                8,
                " 米",
                "5 + 3 = 8 米！正好到达井口，直接爬出去了！",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 5,
                reserveTopBand: true,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                  { day: 3, fromH: 2, peakH: 5, endH: 3 },
                  { day: 4, fromH: 3, peakH: 6, endH: 4 },
                  { day: 5, fromH: 4, peakH: 7, endH: 5 },
                ],
                annotation: "第 5 天结束停在 5 米，离井口正好只剩 1 天的冲刺区（3米）！",
              },
            },
            {
              tag: "第 6 天",
              title: "第 6 天白天冲顶成功！还要算晚上滑下来吗？",
              narration: `第 6 天白天从 5 米一口气爬上 3 米到达 8 米井口，爬出去啦！既然已经站在井外草地上晒太阳了，晚上就不会再滑回井里！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "前面净爬天数", value: "5 天" },
                { label: "第6天白天", value: "到达 8 米", tone: "teal" },
                { label: "答案", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "所以小蜗牛第几天白天能爬出井口？",
                6,
                " 天",
                "前 5 天爬到 5 米，第 6 天白天直接爬出，答案是第 6 天！",
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 8,
                reserveTopBand: true,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                  { day: 3, fromH: 2, peakH: 5, endH: 3 },
                  { day: 4, fromH: 3, peakH: 6, endH: 4 },
                  { day: 5, fromH: 4, peakH: 7, endH: 5 },
                  { day: 6, fromH: 5, peakH: 8, endH: 8, escaped: true },
                ],
                annotation: "第 6 天白天冲出井口！第 6 天没有蓝色下滑线！",
              },
            },
            {
              tag: "验证与回顾",
              title: "总结爬井规律：以后不用天天画图也能秒算！",
              narration: `先把最后一天冲刺的 3 米预留出来（8 − 3 = 5 米），前面每天净爬 1 米需要 5 ÷ 1 = 5 天，加上冲顶的最后 1 天，一共 5 + 1 = 6 天！`,
              tipTitle: "爬井万能口诀",
              tipBody: "井深先减白天爬，预留最后冲顶区；前面净爬算天数，最后别忘加 1 天！相关母题：周期规律（余数定位）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "预留冲顶区", value: "3 米" },
                { label: "前段需净爬", value: "5 米" },
                { label: "爬出天数", value: "6 天", tone: "coral" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 8,
                reserveTopBand: true,
                trails: [
                  { day: 1, fromH: 0, peakH: 3, endH: 1 },
                  { day: 2, fromH: 1, peakH: 4, endH: 2 },
                  { day: 3, fromH: 2, peakH: 5, endH: 3 },
                  { day: 4, fromH: 3, peakH: 6, endH: 4 },
                  { day: 5, fromH: 4, peakH: 7, endH: 5 },
                  { day: 6, fromH: 5, peakH: 8, endH: 8, escaped: true },
                ],
                annotation: "验算：前 5 天到 5 米，第 6 天白天 +3 = 8 米出井！",
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换问 · 规律算高井",
      bookPart: "A版",
      tier: "standard",
      title: "更深的井怎么用「预留最后一跳」秒算？",
      subtitle: "比母题更深！不用一天天画图，直接用「预留冲刺区」秒算天数",
      defaultParams: { preDays: 5, dayClimb: 4, nightSlide: 2 },
      paramDefs: [
        { key: "preDays", label: "前段完整天数", min: 3, max: 6, step: 1, unit: "天" },
        { key: "dayClimb", label: "白天上爬", min: 3, max: 5, step: 1, unit: "米" },
        { key: "nightSlide", label: "夜晚下滑", min: 1, max: 2, step: 1, unit: "米" },
      ],
      build: (params) => {
        const preDays = params.preDays ?? 5;
        const dayClimb = params.dayClimb ?? 4;
        const nightSlide = Math.min(dayClimb - 1, params.nightSlide ?? 2);
        const netPerDay = dayClimb - nightSlide;
        const preHeight = preDays * netPerDay;
        const wellDepth = preHeight + dayClimb;
        const totalDays = preDays + 1;

        const allTrails = Array.from({ length: totalDays }, (_, idx) => {
          const day = idx + 1;
          const fromH = idx * netPerDay;
          const peakH = fromH + dayClimb;
          const escaped = day === totalDays;
          const endH = escaped ? wellDepth : peakH - nightSlide;
          return { day, fromH, peakH, endH, escaped };
        });

        return {
          problemStatement: `一口深 ${wellDepth} 米的水井，小青蛙每天白天往上跳 ${dayClimb} 米，晚上又滑下 ${nightSlide} 米。请问小青蛙第几天白天能跳出这口井？`,
          formulas: [
            {
              id: "wcv1-1",
              latex: `${wellDepth} - ${dayClimb} = ${preHeight}\\text{ (米)}`,
              comment: "井口预留最后 1 天冲刺距离，前面只需要净爬到这个高度",
            },
            {
              id: "wcv1-2",
              latex: `${dayClimb} - ${nightSlide} = ${netPerDay}\\text{ (米)}`,
              comment: "前面每天净上升高度",
            },
            {
              id: "wcv1-3",
              latex: `${preHeight} \\div ${netPerDay} = ${preDays}\\text{ (天)}`,
              comment: "到达冲刺起点需要的前置天数",
            },
            {
              id: "wcv1-4",
              latex: `${preDays} + 1 = ${totalDays}\\text{ (天)}`,
              comment: "加上最后 1 天白天冲顶",
            },
          ],
          steps: teachingSteps([
            {
              tag: "预留冲顶",
              title: `井深 ${wellDepth} 米，先把「最后 1 天白天跳 ${dayClimb} 米」留出来！`,
              narration: `和母题相比，这口井加深到了 ${wellDepth} 米，一天天画图太慢啦！我们直接用刚刚发现的规律：最后 1 天白天只要一口气能跳 ${dayClimb} 米出井，那前面几天只需要净爬到几米高就够了？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "井深", value: `${wellDepth} 米` },
                { label: "最后1天冲刺", value: `${dayClimb} 米`, tone: "coral" },
                { label: "前面需净爬", value: "? 米", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `井深 ${wellDepth} 米，预留最后 1 天冲刺的 ${dayClimb} 米，前面需要先爬到几米？`,
                preHeight,
                " 米",
                `${wellDepth} − ${dayClimb} = ${preHeight} 米！只要到达 ${preHeight} 米，第二天一跳就出来！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: 0,
                reserveTopBand: false,
                trails: [],
                annotation: `深 ${wellDepth} 米的水井：小青蛙白天向上跳 ${dayClimb} 米，晚上滑下 ${nightSlide} 米`,
              },
            },
            ...allTrails.slice(0, preDays).map((trail, idx): TeachingStep => {
              const day = idx + 1;
              const fromH = (day - 1) * netPerDay;
              return {
                tag: `第 ${day} 天`,
                title: `第 ${day} 天：从 ${fromH} 米跳到 ${trail.peakH} 米，晚上滑回几米？`,
                narration: `第 ${day} 天从 ${fromH} 米出发，白天跳到 ${trail.peakH} 米，还没到 ${wellDepth} 米井口；晚上滑下 ${nightSlide} 米。算一算，第 ${day} 天结束时小青蛙停在几米？`,
                activeFormulaIndices: day === 1 ? [] : [1],
                liveStats: [
                  { label: "出发高度", value: `${fromH} 米` },
                  { label: "白天最高到", value: `${trail.peakH} 米` },
                  { label: `第${day}天结束`, value: "? 米", tone: "coral" },
                ],
                checkpoint: numberCheckpoint(
                  `第 ${day} 天从 ${fromH} 米跳到 ${trail.peakH} 米，再滑下 ${nightSlide} 米，结束时停在几米？`,
                  trail.endH,
                  " 米",
                  `${trail.peakH} − ${nightSlide} = ${trail.endH} 米！`,
                ),
                sceneState: {
                  kind: "well-climb",
                  wellDepth,
                  dayClimb,
                  nightSlide,
                  currentHeight: trail.endH,
                  reserveTopBand: true,
                  trails: allTrails.slice(0, day),
                  dayClimbLabel: `演第 ${day} 天：跳 +${dayClimb}m / 滑 −${nightSlide}m`,
                  annotation: `第 ${day} 天：${fromH} → 跳到 ${trail.peakH} 米 → 滑回 ${trail.endH} 米`,
                },
              };
            }),
            {
              tag: "加上冲顶日",
              title: `站在 ${preHeight} 米，别忘了还要加最后冲顶的那 1 天！`,
              narration: `前 ${preDays} 天结束时小青蛙停在 ${preHeight} 米，还没有出去哦！第 ${totalDays} 天白天往上一跳 ${dayClimb} 米，${preHeight} + ${dayClimb} = ${wellDepth} 米，出井！所以一共第几天跳出？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "前置天数", value: `${preDays} 天`, tone: "teal" },
                { label: "最后冲顶", value: "+1 天" },
                { label: "总天数", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `前 ${preDays} 天到达 ${preHeight} 米，第几天白天跳出井口？`,
                totalDays,
                " 天",
                `${preDays} + 1 = ${totalDays} 天！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: wellDepth,
                reserveTopBand: true,
                trails: allTrails,
                dayClimbLabel: `演第 ${totalDays} 天冲顶`,
                annotation: `前 ${preDays} 天到 ${preHeight} 米，第 ${totalDays} 天白天冲出 ${wellDepth} 米！`,
              },
            },
            {
              tag: "验证与回顾",
              title: "验算过程：前几日有上有滑，最后日只上不滑！",
              narration: `前 ${preDays} 天每天净升 ${netPerDay} 米，共升 ${preDays}×${netPerDay}=${preHeight} 米；第 ${totalDays} 天白天再跳 ${dayClimb} 米刚好 ${wellDepth} 米！`,
              tipTitle: "高井秒算口诀",
              tipBody: "一减冲刺留顶部，二算每天净爬高；三除算出前段天，四加冲顶那 1 天！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "冲刺起跑线", value: `${preHeight} 米` },
                { label: "前段天数", value: `${preDays} 天` },
                { label: "成功出井", value: `第 ${totalDays} 天`, tone: "coral" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb,
                nightSlide,
                currentHeight: wellDepth,
                reserveTopBand: true,
                trails: allTrails,
                annotation: `验算通过：第 ${totalDays} 天白天跳出 ${wellDepth} 米水井`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 换问 · 逆推井深",
      bookPart: "B版",
      tier: "challenge",
      title: "已知第 5 天爬出井口，这口井深几米？",
      subtitle: "换问维度：条件反过来给！已知第几天出井，倒推井有多深",
      defaultParams: { totalDays: 5, dayClimb: 4, nightSlide: 2 },
      paramDefs: [
        { key: "totalDays", label: "第几天恰好爬出", min: 4, max: 6, step: 1, unit: "天" },
        { key: "dayClimb", label: "白天向上爬", min: 3, max: 5, step: 1, unit: "米" },
        { key: "nightSlide", label: "晚上向下滑", min: 1, max: 2, step: 1, unit: "米" },
      ],
      build: (params) => {
        const totalDays = params.totalDays ?? 5;
        const dayClimb = params.dayClimb ?? 4;
        const nightSlide = Math.min(dayClimb - 1, params.nightSlide ?? 2);
        const netPerDay = dayClimb - nightSlide;
        const preDays = totalDays - 1;
        const preHeight = preDays * netPerDay;
        const wellDepth = preHeight + dayClimb;

        const scene = (phase: number, focusRound?: number, hideCurrentEnd?: boolean) => ({
          kind: "early-book" as const,
          mode: "well" as const,
          subject: "蜗牛",
          phase,
          focusRound,
          hideCurrentEnd,
          facts: [
            `白天上爬 ${dayClimb} 米，夜滑 ${nightSlide} 米`,
            `第 ${totalDays} 天白天恰好爬出井口`,
          ],
          middleLabel: `前 ${preDays} 天净爬`,
          middleValue: `${preHeight} 米`,
          finalValue: `${wellDepth} 米`,
          wellSpec: {
            total: wellDepth,
            up: dayClimb,
            down: nightSlide,
            unit: "米",
            vertical: true,
            hideTotal: true,
          },
        });

        return {
          problemStatement: `一只小蜗牛从一口不知多深的井底往上爬，白天爬 ${dayClimb} 米，晚上下滑 ${nightSlide} 米，到了第 ${totalDays} 天白天结束时正好爬出井口。这口井最多有多深？`,
          formulas: [
            {
              id: "wcv2-1",
              latex: `${dayClimb} - ${nightSlide} = ${netPerDay}\\text{ (米)}`,
              comment: `前 ${preDays} 天每天净爬高度`,
            },
            {
              id: "wcv2-2",
              latex: `${preDays} \\times ${netPerDay} = ${preHeight}\\text{ (米)}`,
              comment: `第 ${preDays} 天结束时蜗牛的高度`,
            },
            {
              id: "wcv2-3",
              latex: `${preHeight} + ${dayClimb} = ${wellDepth}\\text{ (米)}`,
              comment: `第 ${totalDays} 天白天再上爬 ${dayClimb} 米恰好到达井口`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清总轮",
              title: `第 ${totalDays} 天白天正好爬出，是不是有 ${totalDays} 天都在滑动？`,
              narration: `和前面“给井深求天数”相反，这回把问题反过来了——不知道井深，只知道第 ${totalDays} 天白天恰好爬出井口！想一想：真正经历“白天爬 + 晚上下滑”完整昼夜的，一共有几天？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "爬出天数", value: `第 ${totalDays} 天` },
                { label: "完整昼夜数", value: "? 天", tone: "coral" },
                { label: "井深", value: "? 米" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "算日净升",
              title: "前几天经历了完整昼夜，每天净爬多少米？",
              narration: `第 ${totalDays} 天白天爬出后晚上不再下滑，所以只有前面 ${totalDays} − 1 = ${preDays} 天既有上爬又有下滑。算一算，这 ${preDays} 天里每天净爬几米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "白天/晚滑", value: `上${dayClimb} / 滑${nightSlide}` },
                { label: "每天净爬", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `白天爬 ${dayClimb} 米、晚上滑 ${nightSlide} 米，每天净爬几米？`,
                netPerDay,
                " 米",
                `${dayClimb} − ${nightSlide} = ${netPerDay} 米！`,
              ),
              sceneState: scene(1, 1, true),
            },
            ...Array.from({ length: preDays }, (_, idx): TeachingStep => {
              const day = idx + 1;
              const fromH = (day - 1) * netPerDay;
              const peakH = fromH + dayClimb;
              const endH = day * netPerDay;
              return {
                tag: `第 ${day} 天`,
                title: `第 ${day} 天：从 ${fromH} 米爬到 ${peakH} 米，晚上滑回几米？`,
                narration: `第 ${day} 天从 ${fromH} 米出发，白天爬到 ${peakH} 米，还没有出井口；晚上滑下 ${nightSlide} 米。算一算，第 ${day} 天结束时蜗牛停在几米？`,
                activeFormulaIndices: day === 1 ? [] : [0],
                liveStats: [
                  { label: "出发高度", value: `${fromH} 米` },
                  { label: "白天最高到", value: `${peakH} 米` },
                  { label: `第${day}天结束`, value: "? 米", tone: "coral" },
                ],
                checkpoint: numberCheckpoint(
                  `第 ${day} 天从 ${fromH} 米爬到 ${peakH} 米，再滑下 ${nightSlide} 米，结束时停在几米？`,
                  endH,
                  " 米",
                  `${peakH} − ${nightSlide} = ${endH} 米！`,
                ),
                sceneState: scene(1, day, true),
              };
            }),
            {
              tag: "前段高度",
              title: `把前 ${preDays} 天合起来看，第 ${preDays} 天结束停在几米？`,
              narration: `第 ${totalDays} 天开始前，蜗牛已经经历完前 ${preDays} 个完整昼夜。把每天的净爬高度合起来，算一算第 ${preDays} 天结束时蜗牛停在几米高？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "前段天数", value: `${preDays} 天` },
                { label: "每天净爬", value: `${netPerDay} 米`, tone: "teal" },
                { label: `第${preDays}天结束`, value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `前 ${preDays} 天每天净爬 ${netPerDay} 米，第 ${preDays} 天结束时到达几米？`,
                preHeight,
                " 米",
                `${preDays} × ${netPerDay} = ${preHeight} 米！`,
              ),
              sceneState: scene(2, preDays, true),
            },
            {
              tag: "加上最后爬",
              title: `站在 ${preHeight} 米处，第 ${totalDays} 天白天爬 ${dayClimb} 米出井，井深几米？`,
              narration: `最关键的一步来啦！第 ${totalDays} 天白天蜗牛从 ${preHeight} 米向上爬了 ${dayClimb} 米，正好爬出井口！那么井深最多是多少米？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: `第${preDays}天结束`, value: `${preHeight} 米`, tone: "teal" },
                { label: `第${totalDays}天白天`, value: `+${dayClimb} 米` },
                { label: "井深最多", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从 ${preHeight} 米再向上爬 ${dayClimb} 米正好到达井口，井深是多少米？`,
                wellDepth,
                " 米",
                `${preHeight} + ${dayClimb} = ${wellDepth} 米！注意千万不能加 ${totalDays} 个 ${netPerDay} 哦！`,
              ),
              sceneState: scene(2, preDays, false),
            },
            {
              tag: "验证与回顾",
              title: `代入井深 ${wellDepth} 米正推一遍，检验第几天出井！`,
              narration: `如果井深 ${wellDepth} 米：前 ${preDays} 天净爬 ${preHeight} 米，第 ${totalDays} 天白天爬 ${dayClimb} 米刚好到 ${wellDepth} 米出井！那第 ${preDays} 天白天到过井口吗？${preHeight - netPerDay + dayClimb} = ${wellDepth - netPerDay} 米 < ${wellDepth} 米，果然没到！`,
              tipTitle: "逆推井深口诀",
              tipBody: "第几天出井，前面就少 1 天；先算前段净爬高，再加上最后白天爬！相关母题：周期规律（余数定位）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: `前${preDays}天净爬`, value: `${preHeight} 米`, tone: "teal" },
                { label: `第${totalDays}天白天`, value: `+${dayClimb} 米` },
                { label: "井深最多", value: `${wellDepth} 米`, tone: "coral" },
              ],
              sceneState: scene(3),
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 加对象 · 两只蜗牛比赛",
      bookPart: "A版",
      tier: "standard",
      title: "爬 4 滑 2，爬 5 滑 3，谁先出井？",
      subtitle: "加对象维度：两只蜗牛同井比赛！白天和晚上的动作都不一样，结果会一样吗？",
      defaultParams: { wellDepth: 11 },
      paramDefs: [
        { key: "wellDepth", label: "水井深度", min: 9, max: 13, step: 2, unit: "米" },
      ],
      build: (params) => {
        const wellDepth = params.wellDepth ?? 11;
        // Red: up 4, down 2 (net 2); Green: up 5, down 3 (net 2)
        const greenPreDays = (wellDepth - 5) / 2;
        const greenDays = greenPreDays + 1;
        const redDays = greenDays + 1;
        const preHeight = greenPreDays * 2;
        const redPeakOnGreenDay = preHeight + 4;

        const trails = Array.from({ length: greenPreDays }, (_, idx) => ({
          day: idx + 1,
          fromH: idx * 2,
          peakH: idx * 2 + 4,
          endH: (idx + 1) * 2,
        }));

        return {
          problemStatement: `一口深 ${wellDepth} 米的水井底有两只蜗牛同时往上爬。小红白天爬 4 米、晚上滑 2 米；小绿白天爬 5 米、晚上滑 3 米。请问哪只蜗牛先爬出井口？它比另一只早几天出井？`,
          formulas: [
            {
              id: "wcv3-1",
              latex: `\\text{小红日净爬 } 4 - 2 = 2\\text{ 米},\\quad \\text{小绿日净爬 } 5 - 3 = 2\\text{ 米}`,
              comment: "两只蜗牛每个完整昼夜净爬的高度一模一样",
            },
            {
              id: "wcv3-2",
              latex: `\\text{小绿：}(${wellDepth} - 5) \\div 2 + 1 = ${greenDays}\\text{ (天)}`,
              comment: `第 ${greenPreDays} 天结束都在 ${preHeight} 米，第 ${greenDays} 天白天小绿 +5 米直接到 ${wellDepth} 米`,
            },
            {
              id: "wcv3-3",
              latex: `\\text{小红第 } ${greenDays} \\text{ 天白天到 } ${preHeight} + 4 = ${redPeakOnGreenDay}\\text{ 米} < ${wellDepth}\\text{ 米} \\Rightarrow \\text{第 } ${redDays} \\text{ 天出井}`,
              comment: `小红差 1 米没出去，晚上又滑下去了，要第 ${redDays} 天才出井`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: "两只蜗牛的爬法不一样，它们会同时爬出井口吗？",
              narration: `前面只有 1 只蜗牛爬井，这一题升级成「两只蜗牛比赛」！小红白天爬 4 米、晚上滑 2 米；小绿白天爬 5 米、晚上滑 3 米。先大胆猜一猜：它们会同一天爬出 ${wellDepth} 米深的水井吗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "水井深度", value: `${wellDepth} 米` },
                { label: "小红", value: "爬4 / 滑2" },
                { label: "小绿", value: "爬5 / 滑3" },
                { label: "谁先出井", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: "小红白天爬 4 晚上滑 2，小绿白天爬 5 晚上滑 3，猜猜谁先出井？",
                options: [
                  "小绿先出井（因为白天冲刺更猛）",
                  "一样快，同一天出井",
                  "小红先出井（因为晚上滑得少）",
                ],
                correctIndex: 0,
                feedbackCorrect: "直觉太准啦！别忘了最后一天只算「白天冲刺」，谁白天爬得高，谁的冲刺区就更大！",
                feedbackWrong: "别急！先想想两只蜗牛在前几天结束后站在同样的高度，最后一天白天谁能一步跨出井口？",
              },
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: 4,
                nightSlide: 2,
                currentHeight: 0,
                trails: [],
                raceSecond: {
                  name: "小绿",
                  dayClimb: 5,
                  nightSlide: 3,
                  currentHeight: 0,
                },
                dayClimbLabel: "同井演一天：小红 +4−2 / 小绿 +5−3",
                annotation: `深 ${wellDepth} 米的井：小红(爬4滑2) vs 小绿(爬5滑3)，谁先到井口？`,
              },
            },
            ...trails.map((trail, idx): TeachingStep => {
              const day = idx + 1;
              const endH = day * 2;
              return {
                tag: `第 ${day} 天`,
                title: `第 ${day} 天：两只蜗牛都净爬 2 米，晚上结束时并排停在几米？`,
                narration: `第 ${day} 天，小红从 ${(day - 1) * 2} 米爬到 ${trail.peakH} 米再滑回 ${endH} 米；小绿也从 ${(day - 1) * 2} 米爬到 ${(day - 1) * 2 + 5} 米再滑回 ${endH} 米。算一算，第 ${day} 天结束时它们并排停在几米？`,
                activeFormulaIndices: day === 1 ? [] : [0],
                liveStats: [
                  { label: "出发高度", value: `${(day - 1) * 2} 米` },
                  { label: "每天净爬", value: "2 米", tone: "teal" },
                  { label: `第${day}天结束`, value: "? 米", tone: "coral" },
                ],
                checkpoint: numberCheckpoint(
                  `第 ${day} 天两只蜗牛每天净爬 2 米，结束时并排停在几米？`,
                  endH,
                  " 米",
                  `${(day - 1) * 2} + 2 = ${endH} 米！它们晚上仍然并排。`,
                ),
                sceneState: {
                  kind: "well-climb",
                  wellDepth,
                  dayClimb: 4,
                  nightSlide: 2,
                  currentHeight: endH,
                  trails: trails.slice(0, day),
                  raceSecond: {
                    name: "小绿",
                    dayClimb: 5,
                    nightSlide: 3,
                    currentHeight: endH,
                  },
                  dayClimbLabel: `演第 ${day} 天：小红 +4−2 / 小绿 +5−3`,
                  annotation: `第 ${day} 天结束，两只蜗牛并排停在 ${endH} 米`,
                },
              };
            }),
            {
              tag: "决胜第N天",
              title: `第 ${greenDays} 天白天从 ${preHeight} 米出发，小绿能爬到几米？小红呢？`,
              narration: `决胜时刻来了！同样从 ${preHeight} 米向上爬：小绿白天一口气爬 5 米，${preHeight} + 5 = ${wellDepth} 米直接冲出井口！那小红白天爬 4 米，能爬到几米？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "出发高度", value: `${preHeight} 米` },
                { label: `小绿第${greenDays}天`, value: `${wellDepth} 米（出井!）`, tone: "teal" },
                { label: `小红第${greenDays}天白天`, value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小红从 ${preHeight} 米出发，第 ${greenDays} 天白天爬 4 米到达几米？`,
                redPeakOnGreenDay,
                " 米",
                `${preHeight} + 4 = ${redPeakOnGreenDay} 米！离 ${wellDepth} 米井口还差 1 米，晚上又滑回去了！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: 4,
                nightSlide: 2,
                currentHeight: redPeakOnGreenDay - 2,
                trails: [
                  ...trails,
                  {
                    day: greenDays,
                    fromH: preHeight,
                    peakH: redPeakOnGreenDay,
                    endH: redPeakOnGreenDay - 2,
                  },
                ],
                raceSecond: {
                  name: "小绿",
                  dayClimb: 5,
                  nightSlide: 3,
                  currentHeight: wellDepth,
                  escaped: true,
                },
                dayClimbLabel: "再看一次决胜对比",
                annotation: `第 ${greenDays} 天：小绿到 ${wellDepth} 米冲顶成功，小红只到 ${redPeakOnGreenDay} 米又滑下去了！`,
              },
            },
            {
              tag: "算小红出井日",
              title: `小红第 ${greenDays} 天晚上滑到 ${redPeakOnGreenDay - 2} 米，第几天才能爬出井？`,
              narration: `第 ${greenDays} 天晚上小红从 ${redPeakOnGreenDay} 米滑下 2 米停在 ${redPeakOnGreenDay - 2} 米；下一天白天再爬 4 米就能超过 ${wellDepth} 米出井！算一算小红第几天出井？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小绿出井", value: `第 ${greenDays} 天`, tone: "teal" },
                { label: "小红出井", value: "? 天", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `小红第几天白天才能爬出 ${wellDepth} 米水井？`,
                redDays,
                " 天",
                `小红要到第 ${redDays} 天才能爬出，小绿比小红早 1 天出井！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: 4,
                nightSlide: 2,
                currentHeight: wellDepth,
                trails: [
                  ...trails,
                  {
                    day: greenDays,
                    fromH: preHeight,
                    peakH: redPeakOnGreenDay,
                    endH: redPeakOnGreenDay - 2,
                  },
                  {
                    day: redDays,
                    fromH: redPeakOnGreenDay - 2,
                    peakH: wellDepth,
                    endH: wellDepth,
                    escaped: true,
                  },
                ],
                raceSecond: {
                  name: "小绿",
                  dayClimb: 5,
                  nightSlide: 3,
                  currentHeight: wellDepth,
                  escaped: true,
                },
                dayClimbLabel: `演小红第 ${redDays} 天冲顶`,
                annotation: `结果揭晓：小绿第 ${greenDays} 天出井，小红第 ${redDays} 天出井！`,
              },
            },
            {
              tag: "验证与回顾",
              title: "小绿胜出！记住「净爬相同，看谁白天冲得高」",
              narration: `虽然两只蜗牛每天净爬都是 2 米，但小绿的「最后冲刺区」有 5 米，比小红的 4 米大，所以小绿提前 1 天冲出井口！`,
              tipTitle: "双蜗牛比赛口诀",
              tipBody: "净爬一样别大意，要比最后冲刺力；白天爬得越高者，预留区大先出井！相关母题：行程追及思维。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小绿出井", value: `第 ${greenDays} 天`, tone: "teal" },
                { label: "小红出井", value: `第 ${redDays} 天`, tone: "coral" },
                { label: "领先优势", value: "小绿早 1 天", tone: "teal" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: 4,
                nightSlide: 2,
                currentHeight: wellDepth,
                reserveTopBand: true,
                trails: [
                  ...trails,
                  {
                    day: greenDays,
                    fromH: preHeight,
                    peakH: redPeakOnGreenDay,
                    endH: redPeakOnGreenDay - 2,
                  },
                  {
                    day: redDays,
                    fromH: redPeakOnGreenDay - 2,
                    peakH: wellDepth,
                    endH: wellDepth,
                    escaped: true,
                  },
                ],
                raceSecond: {
                  name: "小绿",
                  dayClimb: 5,
                  nightSlide: 3,
                  currentHeight: wellDepth,
                  escaped: true,
                },
                annotation: `验算完成：小绿第 ${greenDays} 天先出井，比小红早 1 天！`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 多过程 · 爬升递减",
      bookPart: "B版",
      tier: "challenge",
      title: "蜗牛累了！每天白天少爬 1 米，第几天出井？",
      subtitle: "多过程维度：每天爬得不一样高！不能套除法公式，逐天推演看清转折",
      defaultParams: { firstClimb: 5 },
      paramDefs: [
        { key: "firstClimb", label: "第 1 天白天爬", min: 5, max: 7, step: 1, unit: "米" },
      ],
      build: (params) => {
        const c = params.firstClimb ?? 5;
        const slide = 1;
        // Day 1: 0 -> c -> c-1
        const d1Peak = c;
        const d1End = c - slide;
        // Day 2: d1End -> d1End + (c-1) -> -1
        const d2Climb = c - 1;
        const d2Peak = d1End + d2Climb;
        const d2End = d2Peak - slide;
        // Day 3: d2End -> d2End + (c-2) -> -1
        const d3Climb = c - 2;
        const d3Peak = d2End + d3Climb;
        const d3End = d3Peak - slide;
        // Day 4: d3End -> d3End + (c-3) = wellDepth (escapes!)
        const d4Climb = c - 3;
        const wellDepth = d3End + d4Climb;

        const t1 = { day: 1, fromH: 0, peakH: d1Peak, endH: d1End, climbLabel: `+${c}−1` };
        const t2 = { day: 2, fromH: d1End, peakH: d2Peak, endH: d2End, climbLabel: `+${d2Climb}−1` };
        const t3 = { day: 3, fromH: d2End, peakH: d3Peak, endH: d3End, climbLabel: `+${d3Climb}−1` };
        const t4 = { day: 4, fromH: d3End, peakH: wellDepth, endH: wellDepth, escaped: true, climbLabel: `+${d4Climb}出井` };

        return {
          problemStatement: `一口深 ${wellDepth} 米的井，小蜗牛第 1 天白天爬 ${c} 米，以后因为累了，每天白天都比前一天少爬 1 米；每天晚上都会下滑 1 米。请问小蜗牛第几天白天能爬出井口？`,
          formulas: [
            {
              id: "wcv4-1",
              latex: `\\text{第 1 天：}0 + ${c} - 1 = ${d1End}\\text{ 米}；\\quad \\text{第 2 天：}${d1End} + ${d2Climb} - 1 = ${d2End}\\text{ 米}`,
              comment: "每天爬升不同，逐天记录高度变化",
            },
            {
              id: "wcv4-2",
              latex: `\\text{第 3 天：}${d2End} + ${d3Climb} = ${d3Peak}\\text{ 米} < ${wellDepth}\\text{ 米}，\\text{夜滑到 } ${d3End}\\text{ 米}`,
              comment: "第 3 天白天还没到井口，晚上继续下滑 1 米",
            },
            {
              id: "wcv4-3",
              latex: `\\text{第 4 天白天：}${d3End} + ${d4Climb} = ${wellDepth}\\text{ 米（到达井口出井！）}`,
              comment: "第 4 天白天刚好到达井口，不再下滑",
            },
          ],
          steps: teachingSteps([
            {
              tag: "发现变化",
              title: `每天爬得越来越少，还能用前面的「除法公式」直接算吗？`,
              narration: `前几题小蜗牛每天爬的高度都一样，这回题目变难了：第 1 天爬 ${c} 米，第 2 天爬 ${d2Climb} 米，第 3 天爬 ${d3Climb} 米……每天不一样高，不能直接用除法，要一天天跟着小蜗牛记录！先算第 1 天结束它停在几米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "井深", value: `${wellDepth} 米` },
                { label: "第1天爬/滑", value: `+${c} / −1 米` },
                { label: "第1天结束", value: "? 米", tone: "coral" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: c,
                nightSlide: 1,
                currentHeight: 0,
                trails: [],
                dayClimbLabel: `演第 1 天：爬 +${c}m / 滑 −1m`,
                annotation: `深 ${wellDepth} 米的井：每天白天少爬 1 米，晚上固定滑 1 米`,
              },
            },
            {
              tag: "第 1 天",
              title: `第 1 天：白天爬 ${c} 米，晚上滑 1 米，停在几米？`,
              narration: `第 1 天从 0 米出发，白天爬到 ${d1Peak} 米，还没到 ${wellDepth} 米井口；晚上滑下 1 米。算一算，第 1 天结束时小蜗牛停在几米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "出发高度", value: "0 米" },
                { label: "第1天白天最高", value: `${d1Peak} 米` },
                { label: "第1天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第 1 天从 0 米爬到 ${d1Peak} 米，再滑下 1 米，结束时停在几米？`,
                d1End,
                " 米",
                `${d1Peak} − 1 = ${d1End} 米！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: c,
                nightSlide: 1,
                currentHeight: d1End,
                trails: [t1],
                dayClimbLabel: `演第 1 天：爬 +${c}m / 滑 −1m`,
                annotation: `第 1 天：0 → 爬到 ${d1Peak} 米 → 滑回 ${d1End} 米`,
              },
            },
            {
              tag: "第 2 天",
              title: `第 2 天：白天只爬 ${d2Climb} 米，晚上滑 1 米，停在几米？`,
              narration: `第 2 天小蜗牛累了点，从 ${d1End} 米出发，白天只爬 ${d2Climb} 米，到达 ${d2Peak} 米，还没到 ${wellDepth} 米；晚上又滑下 1 米。算一算第 2 天结束停在几米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "出发高度", value: `${d1End} 米` },
                { label: "第2天白天最高", value: `${d2Peak} 米` },
                { label: "第2天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第 2 天从 ${d1End} 米向上爬 ${d2Climb} 米再滑 1 米，第 2 天结束停在几米？`,
                d2End,
                " 米",
                `${d1End} + ${d2Climb} − 1 = ${d2End} 米！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: d2Climb,
                nightSlide: 1,
                currentHeight: d2End,
                trails: [t1, t2],
                dayClimbLabel: `演第 2 天：爬 +${d2Climb}m / 滑 −1m`,
                annotation: `第 2 天：${d1End} → 爬到 ${d2Peak} 米 → 滑回 ${d2End} 米`,
              },
            },
            {
              tag: "第 3 天",
              title: `第 3 天白天爬 ${d3Climb} 米能到井口吗？晚上滑完停在几米？`,
              narration: `第 2 天结束在 ${d2End} 米。第 3 天白天再少爬 1 米，只爬 ${d3Climb} 米，白天最高到达 ${d2End} + ${d3Climb} = ${d3Peak} 米（离 ${wellDepth} 米井口还差 1 米，真可惜！），晚上又下滑 1 米，停在几米？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "第2天结束", value: `${d2End} 米`, tone: "teal" },
                { label: "第3天白天最高", value: `${d3Peak} 米（差1米）` },
                { label: "第3天结束", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第 3 天最高到 ${d3Peak} 米没出井，晚上滑下 1 米，第 3 天结束停在几米？`,
                d3End,
                " 米",
                `${d3Peak} − 1 = ${d3End} 米！千万别把没出井的第 3 天算成已经出井哦！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: d3Climb,
                nightSlide: 1,
                currentHeight: d2End,
                trails: [t1, t2],
                dayClimbLabel: `演第 3 天：爬 +${d3Climb}m / 滑 −1m`,
                annotation: `第 2 天停在 ${d2End} 米 → 第 3 天爬 ${d3Climb} 米到 ${d3Peak} 米，差 1 米出井！`,
              },
            },
            {
              tag: "第 4 天",
              title: `第 4 天白天只能爬 ${d4Climb} 米了！从 ${d3End} 米出发能冲出井口吗？`,
              narration: `第 3 天结束停在 ${d3End} 米。第 4 天白天又少爬 1 米，只爬 ${d4Climb} 米。快算一算：${d3End} + ${d4Climb} 等于几米？够不够到达 ${wellDepth} 米井口？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "第3天结束", value: `${d3End} 米`, tone: "teal" },
                { label: "第4天白天爬", value: `+${d4Climb} 米` },
                { label: "第4天白天到", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `第 4 天白天从 ${d3End} 米向上爬 ${d4Climb} 米，到达几米？`,
                wellDepth,
                " 米",
                `${d3End} + ${d4Climb} = ${wellDepth} 米！正好冲出井口，不用再滑下来啦！`,
              ),
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: d4Climb,
                nightSlide: 1,
                currentHeight: d3End,
                trails: [t1, t2, t3],
                dayClimbLabel: `演第 4 天：爬 +${d4Climb}m 冲顶！`,
                annotation: `第 3 天停在 ${d3End} 米 → 第 4 天白天爬 ${d4Climb} 米，能否到达 ${wellDepth} 米？`,
              },
            },
            {
              tag: "验证与回顾",
              title: `第 4 天白天成功出井！记住「变步长爬井，逐天列表最稳当」`,
              narration: `核对 4 天轨迹：第 1 天到 ${d1End} 米 → 第 2 天到 ${d2End} 米 → 第 3 天最高 ${d3Peak} 米（没到）滑回 ${d3End} 米 → 第 4 天白天 +${d4Climb} = ${wellDepth} 米冲顶成功！`,
              tipTitle: "变步长爬井口诀",
              tipBody: "每天爬高不一样，别硬套除法公式；画表逐天算高点，一到井口就停滑！相关母题：周期规律（分段推演）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "每天白天爬", value: `${c}→${d2Climb}→${d3Climb}→${d4Climb} 米` },
                { label: "井深", value: `${wellDepth} 米`, tone: "teal" },
                { label: "出井天数", value: "第 4 天", tone: "coral" },
              ],
              sceneState: {
                kind: "well-climb",
                wellDepth,
                dayClimb: d4Climb,
                nightSlide: 1,
                currentHeight: wellDepth,
                trails: [t1, t2, t3, t4],
                dayClimbLabel: "重看第 4 天冲顶时刻",
                annotation: `验证完成：第 4 天白天正好爬到 ${wellDepth} 米出井！`,
              },
            },
          ]),
        };
      },
    },
  ],
};
