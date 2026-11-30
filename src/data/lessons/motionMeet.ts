import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const motionMeetLesson: MathLesson = {
  id: "motion-meet",
  chapterId: "03-intervals",
  chapterTitle: "模型思维 · 行程问题",
  grade: 4,
  gradeLabel: "四年级",
  weekLabel: "思维第 9 讲",
  title: "行程问题（相遇、追及与火车过桥）",
  summary:
    "两人面对面跑靠「速度和」吃掉总距离；同向追赶靠「速度差」拉近距离差；火车过桥要多走一个车身长！",
  engine: "number-line",
  keywords: ["行程问题", "相遇", "追及", "火车过桥", "速度和", "速度差"],
  editionMappings: EDITION_MAPPINGS["motion-meet"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 相向相遇",
      bookPart: "A版",
      tier: "base",
      title: "相向而行：几分钟相遇？",
      subtitle: "每分钟两人共同缩短「速度和」那么长一段路",
      defaultParams: { time: 4, speedA: 60, speedB: 40 },
      paramDefs: [
        { key: "time", label: "相遇时间", min: 3, max: 6, step: 1, unit: "分" },
        { key: "speedA", label: "小明速度", min: 40, max: 80, step: 10, unit: "米/分" },
        { key: "speedB", label: "小红速度", min: 30, max: 70, step: 10, unit: "米/分" },
      ],
      build: (params) => {
        const time = params.time ?? 4;
        const speedA = params.speedA ?? 60;
        const speedB = params.speedB ?? 40;
        const combinedSpeed = speedA + speedB;
        const totalDistance = combinedSpeed * time;
        const posA1 = speedA / totalDistance;
        const posB1 = 1 - speedB / totalDistance;
        const posA2 = (speedA * 2) / totalDistance;
        const posB2 = 1 - (speedB * 2) / totalDistance;
        const meetRatio = (speedA * time) / totalDistance;

        return {
          problemStatement: `A、B 两地相距 ${totalDistance} 米。小明以 ${speedA} 米/分的速度从 A 地出发，小红以 ${speedB} 米/分的速度从 B 地同时相向而行，几分钟后两人相遇？`,
          formulas: [
            {
              id: "mm-1",
              latex: `${speedA} + ${speedB} = ${combinedSpeed}\\text{ (米/分)}`,
              comment: "两人合作，每分钟一共走的路程（速度和）",
            },
            {
              id: "mm-2",
              latex: `${totalDistance} \\div ${combinedSpeed} = ${time}\\text{ (分)}`,
              comment: "相遇时间 = 总路程 ÷ 速度和",
            },
          ],
          steps: teachingSteps([
            {
              tag: "准备出发",
              title: "站在两端面对面走，两人之间的距离是拉近还是拉远？",
              narration: `小明在左端 A（速度 ${speedA} 米/分），小红在右端 B（速度 ${speedB} 米/分），中间隔着 ${totalDistance} 米。他们同时面对面出发，1 分钟后两人之间的距离会缩短多少？`,
              tipTitle: "相遇核心思想",
              tipBody: "面对面同时走，两人合力「吃掉」中间的路程！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "两地总距", value: `${totalDistance} 米` },
                { label: "两人速度", value: `${speedA} / ${speedB}` },
                { label: "1分钟拉近", value: "? 米", tone: "coral" },
                { label: "相遇时间", value: "? 分" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDistance,
                unitLabel: "米",
                actors: [
                  { id: "a", name: "小明", posRatio: 0, color: "coral", speedLabel: `${speedA}米/分`, direction: "right" },
                  { id: "b", name: "小红", posRatio: 1, color: "teal", speedLabel: `${speedB}米/分`, direction: "left" },
                ],
                markers: [
                  { id: "mA", posRatio: 0, label: "A地" },
                  { id: "mB", posRatio: 1, label: "B地" },
                ],
              },
            },
            {
              tag: "第 1 分钟",
              title: `第 1 分钟过去：小明走 ${speedA} 米，小红走 ${speedB} 米，拉近几米？`,
              narration: `看轨道：小明向右走了 ${speedA} 米，同时小红向左走了 ${speedB} 米。合起来看，两人每分钟把距离缩短了多少米（速度和）？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "已用时间", value: "1 分" },
                { label: "1分钟拉近", value: "? 米", tone: "coral" },
                { label: "还剩距离", value: `${totalDistance - combinedSpeed} 米` },
              ],
              checkpoint: numberCheckpoint(
                `第 1 分钟两人合起来一共缩短了多少米距离（速度和）？`,
                combinedSpeed,
                " 米",
                `${speedA} + ${speedB} = ${combinedSpeed} 米！这就是「速度和」！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDistance,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: posA1,
                  toRatio: posB1,
                  label: `还剩 ${totalDistance - combinedSpeed} 米`,
                },
                actors: [
                  { id: "a", name: "小明", posRatio: posA1, color: "coral", speedLabel: `+${speedA}米`, direction: "right" },
                  { id: "b", name: "小红", posRatio: posB1, color: "teal", speedLabel: `+${speedB}米`, direction: "left" },
                ],
                markers: [
                  { id: "mA", posRatio: 0, label: "A地" },
                  { id: "mB", posRatio: 1, label: "B地" },
                ],
              },
            },
            {
              tag: "继续推进",
              title: `第 2 分钟又缩短 ${combinedSpeed} 米！照这样几分钟走完 ${totalDistance} 米？`,
              narration: `每分钟两人都稳稳地合力缩短 ${combinedSpeed} 米！算一算总路程 ${totalDistance} 米里包含几个「速度和（${combinedSpeed} 米）」？也就是几分钟相遇？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "速度和", value: `${combinedSpeed} 米/分`, tone: "blue" },
                { label: "两地总距", value: `${totalDistance} 米` },
                { label: "相遇时间", value: "? 分", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `总距离 ${totalDistance} 米，每分钟缩短 ${combinedSpeed} 米，几分钟后相遇？`,
                time,
                " 分",
                `${totalDistance} ÷ ${combinedSpeed} = ${time} 分钟！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDistance,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: posA2,
                  toRatio: posB2,
                  label: `第 2 分后剩 ${totalDistance - combinedSpeed * 2} 米`,
                },
                actors: [
                  { id: "a", name: "小明", posRatio: posA2, color: "coral", speedLabel: `${speedA * 2}米`, direction: "right" },
                  { id: "b", name: "小红", posRatio: posB2, color: "teal", speedLabel: `${speedB * 2}米`, direction: "left" },
                ],
                markers: [
                  { id: "mA", posRatio: 0, label: "A地" },
                  { id: "mB", posRatio: 1, label: "B地" },
                ],
              },
            },
            {
              tag: "各自路程",
              title: `相遇用了 ${time} 分钟，两人各自走了多少米？`,
              narration: `两人走了 ${time} 分钟在途中碰头！小明走了 ${speedA} × ${time} = ${speedA * time} 米，小红走了 ${speedB} × ${time} = ${speedB * time} 米，看看合起来是不是总长？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "相遇时间", value: `${time} 分`, tone: "teal" },
                { label: "小明走了", value: `${speedA * time} 米`, tone: "coral" },
                { label: "小红走了", value: `${speedB * time} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDistance,
                unitLabel: "米",
                actors: [
                  { id: "a", name: "小明", posRatio: meetRatio - 0.02, color: "coral", speedLabel: `${speedA * time}米`, direction: "right" },
                  { id: "b", name: "小红", posRatio: meetRatio + 0.02, color: "teal", speedLabel: `${speedB * time}米`, direction: "left" },
                ],
                markers: [
                  { id: "mA", posRatio: 0, label: "A地" },
                  { id: "meet", posRatio: meetRatio, label: `相遇点(${speedA * time}米)` },
                  { id: "mB", posRatio: 1, label: "B地" },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: "总路程验算通过，记牢相遇公式！",
              narration: `${speedA * time} + ${speedB * time} = ${totalDistance} 米，分毫不差！`,
              tipTitle: "相遇问题口诀",
              tipBody: "面对面走靠合作，每秒每分「速度和」；总路程除以速度和，相遇时间立马得！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "速度和", value: `${combinedSpeed} 米/分` },
                { label: "相遇时间", value: `${time} 分钟`, tone: "coral" },
                { label: "总路程验算", value: `${totalDistance} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDistance,
                unitLabel: "米",
                actors: [
                  { id: "a", name: "小明", posRatio: meetRatio - 0.02, color: "coral", speedLabel: `${speedA * time}米`, direction: "right" },
                  { id: "b", name: "小红", posRatio: meetRatio + 0.02, color: "teal", speedLabel: `${speedB * time}米`, direction: "left" },
                ],
                markers: [
                  { id: "mA", posRatio: 0, label: "A地" },
                  { id: "meet", posRatio: meetRatio, label: `相遇点(${speedA * time}米)` },
                  { id: "mB", posRatio: 1, label: "B地" },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 同向追及",
      bookPart: "B版",
      tier: "standard",
      title: "同向追及：几分钟追上？",
      subtitle: "往同一个方向跑，弟弟也在往前走！哥哥靠「速度差」追近",
      defaultParams: { time: 4, fast: 80, slow: 50 },
      paramDefs: [
        { key: "time", label: "追及时间", min: 3, max: 6, step: 1, unit: "分" },
        { key: "fast", label: "哥哥速度", min: 70, max: 100, step: 10, unit: "米/分" },
        { key: "slow", label: "弟弟速度", min: 40, max: 60, step: 10, unit: "米/分" },
      ],
      build: (params) => {
        const time = params.time ?? 4;
        const fast = params.fast ?? 80;
        const slow = Math.min(fast - 10, params.slow ?? 50);
        const speedDiff = fast - slow;
        const initialGap = speedDiff * time;
        const catchDist = fast * time;

        return {
          problemStatement: `弟弟在前面 ${initialGap} 米处，以 ${slow} 米/分的速度往前走。哥哥在后面以 ${fast} 米/分的速度同向去追他，几分钟能追上？`,
          formulas: [
            {
              id: "mc-1",
              latex: `${fast} - ${slow} = ${speedDiff}\\text{ (米/分)}`,
              comment: "哥哥每分钟比弟弟多走的距离（速度差）",
            },
            {
              id: "mc-2",
              latex: `${initialGap} \\div ${speedDiff} = ${time}\\text{ (分)}`,
              comment: "追及时间 = 路程差 ÷ 速度差",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清路程差",
              title: `起步时哥哥落后 ${initialGap} 米，往同一方向跑时距离差怎么变？`,
              narration: `这回两人朝同一个方向跑！弟弟在前面 ${initialGap} 米也没停下来等哥哥，而是以 ${slow} 米/分往前走。猜一猜：1 分钟后哥哥能追近 ${fast} 米吗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "起初路程差", value: `${initialGap} 米`, tone: "coral" },
                { label: "哥哥 / 弟弟", value: `${fast} / ${slow}` },
                { label: "每分净追近", value: "? 米", tone: "blue" },
                { label: "追及时间", value: "? 分" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: catchDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: 0,
                  toRatio: initialGap / catchDist,
                  label: `落后 ${initialGap} 米`,
                },
                actors: [
                  { id: "fast", name: "哥哥", posRatio: 0, color: "coral", speedLabel: `${fast}米/分`, direction: "right" },
                  { id: "slow", name: "弟弟", posRatio: initialGap / catchDist, color: "teal", speedLabel: `${slow}米/分`, direction: "right" },
                ],
                markers: [
                  { id: "s0", posRatio: 0, label: "起点" },
                  { id: "e0", posRatio: 1, label: "追上点" },
                ],
              },
            },
            {
              tag: "算速度差",
              title: `第 1 分钟哥哥跑 ${fast} 米，弟弟也走了 ${slow} 米，净追近几米？`,
              narration: `因为弟弟也在往前跑 ${slow} 米，所以哥哥跑的 ${fast} 米里有一部分被弟弟抵消了！算一算，1 分钟后两人之间的距离缩小了多少米（速度差）？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "已用时间", value: "1 分" },
                { label: "每分净追近", value: "? 米", tone: "coral" },
                { label: "还差距离", value: `${initialGap - speedDiff} 米` },
              ],
              checkpoint: numberCheckpoint(
                `哥哥每分钟走 ${fast} 米，弟弟往前走 ${slow} 米，哥哥每分钟净追近多少米？`,
                speedDiff,
                " 米",
                `${fast} − ${slow} = ${speedDiff} 米！这就是「速度差」！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: catchDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: fast / catchDist,
                  toRatio: (initialGap + slow) / catchDist,
                  label: `还差 ${initialGap - speedDiff} 米`,
                },
                actors: [
                  { id: "fast", name: "哥哥", posRatio: fast / catchDist, color: "coral", speedLabel: `${fast}米`, direction: "right" },
                  { id: "slow", name: "弟弟", posRatio: (initialGap + slow) / catchDist, color: "teal", speedLabel: `${initialGap + slow}米`, direction: "right" },
                ],
                markers: [
                  { id: "s0", posRatio: 0, label: "起点" },
                  { id: "e0", posRatio: 1, label: "追上点" },
                ],
              },
            },
            {
              tag: "算追及时间",
              title: `最初落后 ${initialGap} 米，每分钟净追近 ${speedDiff} 米，几分钟追上？`,
              narration: `起初落后的 ${initialGap} 米就是「路程差」，每分钟能啃掉 ${speedDiff} 米！算一算一共要追多少分钟才能把路程差清零？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "起初路程差", value: `${initialGap} 米` },
                { label: "速度差", value: `${speedDiff} 米/分`, tone: "blue" },
                { label: "追及时间", value: "? 分", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `路程差 ${initialGap} 米，速度差 ${speedDiff} 米/分，几分钟追上？`,
                time,
                " 分",
                `${initialGap} ÷ ${speedDiff} = ${time} 分钟！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: catchDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: (fast * 2) / catchDist,
                  toRatio: (initialGap + slow * 2) / catchDist,
                  label: `第 2 分后差 ${initialGap - speedDiff * 2} 米`,
                },
                actors: [
                  { id: "fast", name: "哥哥", posRatio: (fast * 2) / catchDist, color: "coral", speedLabel: `${fast * 2}米`, direction: "right" },
                  { id: "slow", name: "弟弟", posRatio: (initialGap + slow * 2) / catchDist, color: "teal", speedLabel: `${initialGap + slow * 2}米`, direction: "right" },
                ],
                markers: [
                  { id: "s0", posRatio: 0, label: "起点" },
                  { id: "e0", posRatio: 1, label: "追上点" },
                ],
              },
            },
            {
              tag: "核对总路程",
              title: `追上了！${time} 分钟后两人都在 ${catchDist} 米处碰头！`,
              narration: `哥哥跑了 ${fast} × ${time} = ${catchDist} 米，弟弟走了 ${slow} × ${time} = ${slow * time} 米。看看两人走的路程差：${catchDist} − ${slow * time} = ${initialGap} 米，正好补平起初的差距！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "追及时间", value: `${time} 分`, tone: "teal" },
                { label: "哥哥共跑", value: `${catchDist} 米`, tone: "coral" },
                { label: "弟弟共走", value: `${slow * time} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: catchDist,
                unitLabel: "米",
                actors: [
                  { id: "fast", name: "哥哥", posRatio: 0.98, color: "coral", speedLabel: "追上啦!", direction: "right" },
                  { id: "slow", name: "弟弟", posRatio: 1, color: "teal", speedLabel: `${catchDist}米处`, direction: "right" },
                ],
                markers: [
                  { id: "s0", posRatio: 0, label: "起点" },
                  { id: "e0", posRatio: 1, label: `追上(${catchDist}米)` },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: "相遇 vs 追及对照，再也不混！",
              narration: `相向而行距离越走越近用「速度和」；同向追及一边跑一边追用「速度差」！`,
              tipTitle: "追及问题口诀",
              tipBody: "同向追及看差距，速度相减算「速度差」；路程差除以速度差，几分追上立马知！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "速度差", value: `${speedDiff} 米/分` },
                { label: "追及时间", value: `${time} 分钟`, tone: "coral" },
                { label: "路程差验算", value: `${initialGap} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: catchDist,
                unitLabel: "米",
                actors: [
                  { id: "fast", name: "哥哥", posRatio: 0.98, color: "coral", speedLabel: "追上啦!", direction: "right" },
                  { id: "slow", name: "弟弟", posRatio: 1, color: "teal", speedLabel: `${catchDist}米处`, direction: "right" },
                ],
                markers: [
                  { id: "s0", posRatio: 0, label: "起点" },
                  { id: "e0", posRatio: 1, label: `追上(${catchDist}米)` },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 火车过桥",
      bookPart: "B版",
      tier: "challenge",
      title: "火车过桥：千万别只算「桥长」！",
      subtitle: "从车头上桥到车尾离开桥，车头一共走了多远？",
      defaultParams: { trainLen: 120, bridgeLen: 380, speed: 20 },
      paramDefs: [
        { key: "trainLen", label: "火车车身长", min: 100, max: 160, step: 20, unit: "米" },
        { key: "bridgeLen", label: "大桥长度", min: 300, max: 420, step: 20, unit: "米" },
        { key: "speed", label: "火车速度", min: 10, max: 20, step: 10, unit: "米/秒" },
      ],
      build: (params) => {
        const trainLen = params.trainLen ?? 120;
        const bridgeLen = params.bridgeLen ?? 380;
        const speed = params.speed ?? 20;
        const totalDist = bridgeLen + trainLen;
        const time = totalDist / speed;
        const bridgeRatio = bridgeLen / totalDist;

        return {
          problemStatement: `一列长 ${trainLen} 米的火车，以每秒 ${speed} 米的速度匀速通过一座长 ${bridgeLen} 米的大桥。从车头上桥到车尾完全离开桥，一共需要多少秒？`,
          formulas: [
            {
              id: "tr-1",
              latex: `${bridgeLen} + ${trainLen} = ${totalDist}\\text{ (米)}`,
              comment: "完全过桥的总路程 = 桥长 + 车身长",
            },
            {
              id: "tr-2",
              latex: `${totalDist} \\div ${speed} = ${time}\\text{ (秒)}`,
              comment: "过桥时间 = 总路程 ÷ 火车速度",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清起点",
              title: "车头刚踏上桥头，什么时候才算「完全通过大桥」？",
              narration: `火车可不是一个小圆点，它有整整 ${trainLen} 米长呢！车头刚踩上桥头开始计时，当车头到达桥尾时，整列火车都在桥外面了吗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "火车车身长", value: `${trainLen} 米` },
                { label: "大桥长度", value: `${bridgeLen} 米` },
                { label: "火车速度", value: `${speed} 米/秒` },
                { label: "实际走过总长", value: "? 米", tone: "coral" },
              ],
              checkpoint: {
                question: "什么时候才算这列火车「完全通过」了大桥？",
                options: [
                  "车头刚到达桥尾的时候",
                  "车尾完全离开桥尾的时候",
                  "火车开到桥正中间的时候",
                ],
                correctIndex: 1,
                feedbackCorrect: "真棒！车头到桥尾时，整个车身还压在桥上，必须等车尾也离开桥才算完全过桥！",
                feedbackWrong: "想象一列长长的火车：车头刚到桥尾时，后面整个车厢还在桥上呢！",
              },
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: 0,
                  toRatio: bridgeRatio,
                  label: `大桥长 ${bridgeLen} 米`,
                },
                actors: [
                  { id: "head", name: "车头", posRatio: 0, color: "coral", speedLabel: `${speed}米/秒`, direction: "right" },
                ],
                markers: [
                  { id: "m0", posRatio: 0, label: "桥头" },
                  { id: "m1", posRatio: bridgeRatio, label: `桥尾(${bridgeLen}m)` },
                  { id: "m2", posRatio: 1, label: "完全出桥" },
                ],
              },
            },
            {
              tag: "车头到桥尾",
              title: `当车头开到桥尾时，火车走了 ${bridgeLen} 米——车身还在哪儿？`,
              narration: `看轨道：车头开到了桥尾（走了 ${bridgeLen} 米），但是整整 ${trainLen} 米长的车身还留在桥上！为了让车尾也离开桥尾，车头还要往前开多少米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "车头已走", value: `${bridgeLen} 米` },
                { label: "车身还在桥上", value: `${trainLen} 米`, tone: "coral" },
                { label: "还要再开", value: `${trainLen} 米` },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: bridgeRatio,
                  toRatio: 1,
                  label: `还要再开 1 个车身 (${trainLen} 米)`,
                },
                actors: [
                  { id: "tail", name: "车尾", posRatio: Math.max(0.05, bridgeRatio - trainLen / totalDist), color: "teal", speedLabel: "还在桥上", direction: "right" },
                  { id: "head", name: "车头", posRatio: bridgeRatio, color: "coral", speedLabel: "刚到桥尾", direction: "right" },
                ],
                markers: [
                  { id: "m0", posRatio: 0, label: "桥头" },
                  { id: "m1", posRatio: bridgeRatio, label: "桥尾" },
                  { id: "m2", posRatio: 1, label: "完全出桥" },
                ],
              },
            },
            {
              tag: "求总路程",
              title: `盯紧「车头」：从桥头走到完全出桥，车头一共走了多远？`,
              narration: `太清楚了！车头先走完桥长 ${bridgeLen} 米，再向前多开出 1 个车身长 ${trainLen} 米，这时车尾就正好站在桥尾！算一算车头一共走了多少米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "大桥长度", value: `${bridgeLen} 米` },
                { label: "火车车身", value: `+${trainLen} 米` },
                { label: "过桥总路程", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `过桥总路程 = 桥长 + 车身长，一共是多少米？`,
                totalDist,
                " 米",
                `${bridgeLen} + ${trainLen} = ${totalDist} 米！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "米",
                highlightGap: {
                  fromRatio: 0,
                  toRatio: 1,
                  label: `车头一共要走 ${bridgeLen} + ${trainLen} = ? 米`,
                },
                actors: [
                  { id: "tail", name: "车尾", posRatio: bridgeRatio, color: "teal", speedLabel: "到桥尾啦", direction: "right" },
                  { id: "head", name: "车头", posRatio: 1, color: "coral", speedLabel: "出桥啦!", direction: "right" },
                ],
                markers: [
                  { id: "m0", posRatio: 0, label: "桥头" },
                  { id: "m1", posRatio: bridgeRatio, label: "桥尾" },
                  { id: "m2", posRatio: 1, label: "车头终点" },
                ],
              },
            },
            {
              tag: "求出时间",
              title: `火车总共要走 ${totalDist} 米，每秒走 ${speed} 米，需要几秒？`,
              narration: `总路程是 ${totalDist} 米，速度是每秒 ${speed} 米。算一算，整列火车完全通过大桥一共要几秒？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "过桥总路程", value: `${totalDist} 米`, tone: "teal" },
                { label: "火车速度", value: `${speed} 米/秒` },
                { label: "过桥时间", value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalDist} 米除以每秒 ${speed} 米，一共需要几秒？`,
                time,
                " 秒",
                `${totalDist} ÷ ${speed} = ${time} 秒！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "米",
                actors: [
                  { id: "tail", name: "车尾", posRatio: bridgeRatio, color: "teal", speedLabel: "离开桥尾", direction: "right" },
                  { id: "head", name: "车头", posRatio: 1, color: "coral", speedLabel: `共走${totalDist}米`, direction: "right" },
                ],
                markers: [
                  { id: "m0", posRatio: 0, label: "桥头" },
                  { id: "m1", posRatio: bridgeRatio, label: "桥尾" },
                  { id: "m2", posRatio: 1, label: `用时 ${time} 秒` },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: `验算 ${time} × ${speed} = ${totalDist} 米，记牢火车过桥口诀！`,
              narration: `火车以 ${speed} 米/秒开 ${time} 秒走了 ${totalDist} 米，正好等于大桥 ${bridgeLen} 米加上车身 ${trainLen} 米！`,
              tipTitle: "火车过桥口诀",
              tipBody: "火车过桥不算短，车头进桥车尾完；总路程等于桥加车，除以速度时间现！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "过桥总路程", value: `${totalDist} 米`, tone: "teal" },
                { label: "过桥时间", value: `${time} 秒`, tone: "coral" },
                { label: "路程验算", value: `${speed}×${time}=${totalDist}m`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "米",
                actors: [
                  { id: "tail", name: "车尾", posRatio: bridgeRatio, color: "teal", speedLabel: "离开桥尾", direction: "right" },
                  { id: "head", name: "车头", posRatio: 1, color: "coral", speedLabel: "完全过桥", direction: "right" },
                ],
                markers: [
                  { id: "m0", posRatio: 0, label: "桥头" },
                  { id: "m1", posRatio: bridgeRatio, label: "桥尾" },
                  { id: "m2", posRatio: 1, label: `${totalDist}米` },
                ],
              },
            },
          ]),
        };
      },
    },
  ],
};
