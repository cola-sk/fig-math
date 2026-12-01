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
    {
      id: "circular-track-meet-chase",
      modeLabel: "经典变式 · 多过程 · 环形跑道相遇与追及",
      bookPart: "A版",
      tier: "standard",
      title: "400 米环形跑道同地出发：背向相遇 vs 同向追及",
      subtitle: "把直跑道首尾弯成一圈！背向跑合走 1 圈相遇，同向跑快者多跑 1 圈套圈追上！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "环形跑道一圈长 400 米，甲每秒跑 6 米，乙每秒跑 4 米，两人同时从同一起点出发。（1）如果背向而跑，多少秒后第一次相遇？（2）如果同向而跑，多少秒后甲第一次追上乙？",
        formulas: [
          { id: "f1", latex: "\\text{背向相遇时间} = 400 \\div (6 + 4) = 40\\text{（秒）}", comment: "背向跑合走 1 圈：周长 ÷ 速度和" },
          { id: "f2", latex: "\\text{同向追及时间} = 400 \\div (6 - 4) = 200\\text{（秒）}", comment: "同向套圈多跑 1 圈：周长 ÷ 速度差" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "两人站在同一起点！在环形跑道上怎么还会“相遇”和“追上”？",
            narration:
              "和直线跑道不同，环形跑道首尾相连！两人同时站在同一起点：背向跑时一左一右绕圈迎面撞上，合起来正好跑满 1 圈（400 米）；同向跑时甲比乙快，要整整多跑 1 圈才能从背后套圈追上乙！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "跑道一圈", value: "400 米" },
              { label: "相遇 / 追及", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "circle",
              totalLength: 400,
              unitLabel: "米",
              annotation: "原始条件：400 米环形跑道，甲 6 米/秒、乙 4 米/秒同地出发",
              actors: [
                { id: "a", name: "甲(6m/s)", posRatio: 0, color: "coral", speedLabel: "6m/s", direction: "right" },
                { id: "b", name: "乙(4m/s)", posRatio: 0, color: "teal", speedLabel: "4m/s", direction: "left" },
              ],
            },
          },
          {
            step: 2,
            tag: "第一问：背向相遇",
            title: "背向而跑合走 1 圈（400 米），速度和是 10 米/秒，几秒相遇？",
            narration:
              "把环形跑道从起点剪开拉直，背向跑就秒变直线相向相遇！两人每秒合跑 6 + 4 = 10 米，合跑完 400 米需要几秒？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "速度和", value: "6 + 4 = 10 米/秒", tone: "teal" },
              { label: "首次相遇时间", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "背向而跑，多少秒后两人第一次相遇？",
              options: ["30 秒", "40 秒", "50 秒"],
              correctIndex: 1,
              feedbackCorrect: "答对了！400 ÷ (6 + 4) = 40 秒！相遇时甲跑了 240 米，乙跑了 160 米！",
              feedbackWrong: "合走 1 圈 400 米，每秒合走 10 米，400 ÷ 10 是多少秒？",
            },
            sceneState: {
              kind: "number-line",
              layout: "circle",
              totalLength: 400,
              unitLabel: "米",
              annotation: "背向跑：合走 1 圈 400 米，用时 = 400 ÷ (6 + 4) = ?",
              actors: [
                { id: "a", name: "甲", posRatio: 0.6, color: "coral", speedLabel: "240m", direction: "right" },
                { id: "b", name: "乙", posRatio: 0.6, color: "teal", speedLabel: "160m", direction: "left" },
              ],
            },
          },
          {
            step: 3,
            tag: "第二问：同向套圈追及",
            title: "改成同向跑！甲必须比乙多跑整整 1 圈（400 米）才能追上！",
            narration:
              "同向出发时，甲每秒比乙多跑 6 − 4 = 2 米。要想从背后重新追上乙（俗称“套圈”），甲必须把领先距离拉大到整整 1 圈 400 米！需要多少秒？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "速度差", value: "6 − 4 = 2 米/秒", tone: "teal" },
              { label: "首次追及时间", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "同向而跑，甲第一次追上乙需要多少秒？",
              options: ["100 秒", "200 秒", "400 秒"],
              correctIndex: 1,
              feedbackCorrect: "全对！400 ÷ (6 − 4) = 200 秒！",
              feedbackWrong: "甲每秒只比乙多跑 2 米，要多跑出 400 米，算一算 400 ÷ 2！",
            },
            sceneState: {
              kind: "number-line",
              layout: "circle",
              totalLength: 400,
              unitLabel: "米",
              annotation: "同向套圈：甲比乙多跑 1 圈 400 米 → 400 ÷ (6 − 4) = ?",
              actors: [
                { id: "a", name: "甲(快)", posRatio: 0.25, color: "coral", speedLabel: "多跑1圈", direction: "right" },
                { id: "b", name: "乙(慢)", posRatio: 0.25, color: "teal", speedLabel: "被套圈", direction: "right" },
              ],
            },
          },
          {
            step: 4,
            tag: "路程验算",
            title: "验算同向追及：200 秒时甲跑了 3 圈、乙跑了 2 圈！",
            narration:
              "200 秒内，甲跑了 6 × 200 = 1200 米（正好 3 圈），乙跑了 4 × 200 = 800 米（正好 2 圈），甲比乙不多不少正好快了 1 圈，两人又回到起点撞了个满怀！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "背向相遇", value: "40 秒", tone: "teal" },
              { label: "同向追及", value: "200 秒", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "circle",
              totalLength: 400,
              unitLabel: "米",
              annotation: "验算：200 秒甲跑 3 圈(1200m)、乙跑 2 圈(800m)，正好差 1 圈 ✓",
              actors: [
                { id: "a", name: "甲(3圈)", posRatio: 0, color: "coral", speedLabel: "1200m", direction: "right" },
                { id: "b", name: "乙(2圈)", posRatio: 0, color: "teal", speedLabel: "800m", direction: "right" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：背向 40 秒相遇，同向 200 秒追上！",
            narration:
              "环形跑道上每相遇一次合走 1 圈，每追上一次多走 1 圈，第 n 次直接乘 n 就行！",
            tipTitle: "环形跑道双口诀",
            tipBody: "背向相遇合走 1 圈（周长 ÷ 速度和）；同向追及多走 1 圈（周长 ÷ 速度差）！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "背向首次相遇", value: "40 秒", tone: "teal" },
              { label: "同向首次追及", value: "200 秒", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "circle",
              totalLength: 400,
              unitLabel: "米",
              annotation: "环形跑道：背向 40 秒相遇，同向 200 秒追上 ✓",
              actors: [
                { id: "a", name: "甲", posRatio: 0.6, color: "coral", speedLabel: "6m/s", direction: "right" },
                { id: "b", name: "乙", posRatio: 0.6, color: "teal", speedLabel: "4m/s", direction: "left" },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "multi-meet-roundtrip",
      modeLabel: "拓展拔高 · 多过程 · 两地往返多次相遇（1、3、5 倍全程）",
      bookPart: "B版",
      tier: "challenge",
      title: "A、B 两地相距 300 米往返跑：第 2 次相遇一共合走几个全程？",
      subtitle: "千万别以为第 2 次相遇只走了 2 个全程！画出折返轨迹，亲眼看懂“1、3、5 奇数倍全程”定律！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "甲、乙两人同时从相距 300 米的 A、B 两地相向出发，到达对方起点后立即原路折返。已知甲每分钟走 18 米，乙每分钟走 12 米。两人从出发到第 2 次迎面相遇，一共经过了多少分钟？",
        formulas: [
          { id: "f1", latex: "\\text{第 1 次相遇合走 1 个全程} \\implies 300 \\div (18 + 12) = 10\\text{（分钟）}", comment: "第一次迎面相遇共走 1 个 AB 全程" },
          { id: "f2", latex: "\\text{第 2 次相遇共合走 } 1 + 2 = 3\\text{ 个全程} = 900\\text{（米）}", comment: "擦肩而过后各自到终点再折返迎面相遇，多走了 2 个全程！" },
          { id: "f3", latex: "\\text{第 2 次相遇时间} = 900 \\div 30 = 30\\text{（分钟）}", comment: "或直接用 10 × 3 = 30 分钟" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "到达终点立即折返！第 2 次迎面相遇时，两人合走几个全程？",
            narration:
              "这次两人遇上后不停步，继续往前跑到对方起点再折返！第 1 次相遇时两人合走了 1 个全程（300 米）。凭直觉猜一猜：到第 2 次迎面相遇时，两人一共合走了 2 个全程还是 3 个全程？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "两地距离", value: "300 米" },
              { label: "第 2 次相遇时间", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 300,
              unitLabel: "米",
              annotation: "原始条件：AB 相距 300 米，甲 18 米/分、乙 12 米/分往返走",
              actors: [
                { id: "a", name: "甲(18m/分)", posRatio: 0, color: "coral", speedLabel: "18m/分", direction: "right" },
                { id: "b", name: "乙(12m/分)", posRatio: 1, color: "teal", speedLabel: "12m/分", direction: "left" },
              ],
            },
          },
          {
            step: 2,
            tag: "拆解 1→2 过程",
            title: "看第 1 次相遇之后：两段折返轨迹拼起来正好几个全程？",
            narration:
              "第 1 次相遇时合走 1 个全程（用时 300 ÷ 30 = 10 分钟）。擦肩而过后：① 两人先各自把剩下半截走完到达 B 和 A（合走第 2 个全程！）；② 再各自从 B 和 A 折返迎面相向走直到第 2 次相遇（合走第 3 个全程！）。所以到第 2 次相遇一共合走了几个全程？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第 1 次相遇", value: "1 个全程 (10分)", tone: "teal" },
              { label: "第 2 次总全程数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从出发到第 2 次迎面相遇，甲乙两人一共合走了几个全程？",
              options: ["2 个全程", "3 个全程", "4 个全程"],
              correctIndex: 1,
              feedbackCorrect: "完全避开大坑！第 1 次 1 个全程，以后每次折返再相遇都要多合走 2 个全程：1、3、5、7……！",
              feedbackWrong: "合走 2 个全程时，甲刚到 B、乙刚到 A，两人背靠背站在两端还没折返碰面呢！折返碰面还要再合走 1 个全程！",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 300,
              unitLabel: "米",
              annotation: "第 1 次相遇(1全程) → 抵端点(2全程) → 折返再遇(3全程)！",
              actors: [
                { id: "a", name: "甲(折返中)", posRatio: 0.6, color: "coral", speedLabel: "18m/分", direction: "left" },
                { id: "b", name: "乙(折返中)", posRatio: 0.4, color: "teal", speedLabel: "12m/分", direction: "right" },
              ],
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "一共合走 3 个全程（900 米），速度和 30 米/分，共需几分钟？",
            narration:
              "合走 1 个全程用 10 分钟，合走 3 个全程（900 米）需要多少分钟？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "合走总路程", value: "3 × 300 = 900 米", tone: "teal" },
              { label: "第 2 次相遇用时", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从出发到第 2 次迎面相遇，一共经过了多少分钟？",
              options: ["20 分钟", "30 分钟", "50 分钟"],
              correctIndex: 1,
              feedbackCorrect: "全对！900 ÷ 30 = 30 分钟（或者直接 10 × 3 = 30 分钟）！",
              feedbackWrong: "3 个全程一共 900 米，速度和 18 + 12 = 30 米/分，900 ÷ 30 是多少？",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 300,
              unitLabel: "米",
              annotation: "总路程 900 米 ÷ 速度和 30 米/分 = ?",
              actors: [
                { id: "a", name: "甲", posRatio: 0.2, color: "coral", speedLabel: "540m", direction: "left" },
                { id: "b", name: "乙", posRatio: 0.2, color: "teal", speedLabel: "360m", direction: "right" },
              ],
            },
          },
          {
            step: 4,
            tag: "落点坐标验算",
            title: "精准验算第 30 分钟时两人的位置：刚好都落在距 A 地 60 米处！",
            narration:
              "30 分钟时：甲走了 18 × 30 = 540 米（到 B 是 300 米，折返 240 米，距 A 剩 60 米）；乙走了 12 × 30 = 360 米（到 A 是 300 米，折返 60 米，也距 A 60 米）！一米不差正好相遇！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "第 2 次相遇用时", value: "30 分钟", tone: "coral" },
              { label: "相遇位置验算", value: "距 A 地 60 米 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 300,
              unitLabel: "米",
              annotation: "第 30 分钟：甲走 540m、乙走 360m，同在距 A 地 60 米处相遇 ✓",
              actors: [
                { id: "a", name: "甲(540m)", posRatio: 0.2, color: "coral", speedLabel: "距A 60m", direction: "left" },
                { id: "b", name: "乙(360m)", posRatio: 0.2, color: "teal", speedLabel: "距A 60m", direction: "right" },
              ],
              markers: [
                { id: "m0", posRatio: 0, label: "A地" },
                { id: "m1", posRatio: 0.2, label: "第2次相遇(60m)", tone: "coral" },
                { id: "m2", posRatio: 1, label: "B地(300m)" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：第 2 次迎面相遇共经过 30 分钟！",
            narration:
              "两地相向往返相遇，记住奇数倍定律：第 1、2、3……n 次迎面相遇，合走全程数分别是 1、3、5……(2n − 1) 个全程！",
            tipTitle: "往返多次相遇口诀",
            tipBody: "两岸相向往返跑，第 n 次相遇合走 (2n − 1) 个全程：1、3、5、7 奇数跑！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "全程倍数规律", value: "1, 3, 5, 2n−1", tone: "teal" },
              { label: "第 2 次用时", value: "30 分钟", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 300,
              unitLabel: "米",
              annotation: "3 × 300 ÷ (18 + 12) = 30 分钟 ✓",
              actors: [
                { id: "a", name: "甲", posRatio: 0.2, color: "coral", speedLabel: "18m/分", direction: "left" },
                { id: "b", name: "乙", posRatio: 0.2, color: "teal", speedLabel: "12m/分", direction: "right" },
              ],
            },
          },
        ],
      }),
    },
  ],
};
