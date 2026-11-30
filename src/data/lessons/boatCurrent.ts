import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

export const boatCurrentLesson: MathLesson = {
  id: "boat-current",
  chapterId: "08-boat-current",
  chapterTitle: "行程进阶 · 流水行船",
  grade: 5,
  gradeLabel: "五年级",
  weekLabel: "思维第 2 讲",
  title: "流水行船问题（顺水与逆水）",
  summary:
    "看懂水流如何给小船「推一把」或「拉后腿」，打通顺水速度、逆水速度与和差思维的联系。",
  engine: "number-line",
  keywords: ["流水行船", "顺水速度", "逆水速度", "船速", "水速", "往返平均速度"],
  editionMappings: EDITION_MAPPINGS["boat-current"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 顺水与逆水航行",
      bookPart: "A版",
      tier: "base",
      title: "顺水推着跑、逆水顶着走",
      subtitle: "理解顺水速度 = 船速 + 水速、逆水速度 = 船速 − 水速",
      defaultParams: { boatSpeed: 18, waterSpeed: 2 },
      paramDefs: [
        { key: "boatSpeed", label: "静水船速", min: 14, max: 22, step: 4, unit: "千米/时" },
        { key: "waterSpeed", label: "水流速度", min: 2, max: 2, step: 1, unit: "千米/时" },
      ],
      build: (params) => {
        const boatSpeed = Math.max(14, params.boatSpeed ?? 18);
        const waterSpeed = Math.max(2, params.waterSpeed ?? 2);
        const vDown = boatSpeed + waterSpeed;
        const vUp = boatSpeed - waterSpeed;
        const dist = lcm(vDown, vUp);
        const downHours = dist / vDown;
        const upHours = dist / vUp;

        return {
          problemStatement: `一艘游船在静水中的速度是每小时 ${boatSpeed} 千米，河水流速是每小时 ${waterSpeed} 千米。甲、乙两港相距 ${dist} 千米，游船从甲港顺水开到乙港、再逆水返回甲港，去和回分别需要几小时？`,
          formulas: [
            {
              id: "bc-1",
              latex: `v_{\\text{顺}} = ${boatSpeed} + ${waterSpeed} = ${vDown}\\text{ (千米/时)}`,
              comment: "顺水时水流在背后推一把：船速 + 水速",
            },
            {
              id: "bc-2",
              latex: `t_{\\text{顺}} = ${dist} \\div ${vDown} = ${downHours}\\text{ (小时)}`,
              comment: "顺水航行时间",
            },
            {
              id: "bc-3",
              latex: `v_{\\text{逆}} = ${boatSpeed} - ${waterSpeed} = ${vUp}\\text{ (千米/时)}`,
              comment: "逆水时水流迎面顶着：船速 − 水速",
            },
            {
              id: "bc-4",
              latex: `t_{\\text{逆}} = ${dist} \\div ${vUp} = ${upHours}\\text{ (小时)}`,
              comment: "逆水返回时间",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题体验",
              title: "在流淌的河里开船，顺着水流和顶着水流速度一样吗？",
              narration: `想象你在机场的自动传送带上走：顺着传送带走会被推着变快，逆着走会被往回拉！游船静水速度 ${boatSpeed} 千米/时，水速 ${waterSpeed} 千米/时，去时顺水、回时逆水，哪一趟花的时间更短？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "静水船速", value: `${boatSpeed} km/h`, tone: "teal" },
                { label: "水流速度", value: `${waterSpeed} km/h`, tone: "blue" },
                { label: "两港距离", value: `${dist} km` },
                { label: "顺水 / 逆水时间", value: "? / ?" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `水速 ${waterSpeed} km/h`,
                  modeLabel: "顺水出发阶段",
                },
                actors: [
                  {
                    id: "boat",
                    name: "游船",
                    posRatio: 0.12,
                    color: "coral",
                    speedLabel: `船速 ${boatSpeed}`,
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "顺水加速",
              title: `水流向右推着船走，游船的顺水速度是多少？`,
              narration: `顺水航行时，游船自己每小时开 ${boatSpeed} 千米，河水又帮它多送 ${waterSpeed} 千米！算一算顺水每小时能行多少千米？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "静水船速", value: `${boatSpeed} km/h` },
                { label: "水流助力", value: `+${waterSpeed} km/h`, tone: "blue" },
                { label: "顺水速度", value: "? km/h", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `顺水时游船每小时能行多少千米？`,
                vDown,
                " 千米/时",
                `顺水速度 = 船速 + 水速 = ${boatSpeed} + ${waterSpeed} = ${vDown} 千米/时！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `水速 +${waterSpeed} km/h`,
                  modeLabel: "顺水加速（船速 + 水速）",
                },
                actors: [
                  {
                    id: "boat",
                    name: "游船",
                    posRatio: 0.55,
                    color: "coral",
                    speedLabel: `${boatSpeed}+${waterSpeed}=?`,
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "算顺水时间",
              title: `顺水速度 ${vDown} 千米/时，走完 ${dist} 千米需要几小时？`,
              narration: `路程是 ${dist} 千米，顺水每小时走 ${vDown} 千米，用路程除以顺水速度，先算出顺水去乙港的时间！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "顺水速度", value: `${vDown} km/h`, tone: "coral" },
                { label: "两港距离", value: `${dist} km` },
                { label: "顺水时间", value: "? 小时", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `顺水从甲港开到乙港需要几小时？`,
                downHours,
                " 小时",
                `${dist} ÷ ${vDown} = ${downHours} 小时！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `水速 +${waterSpeed} km/h`,
                  modeLabel: `顺水速度 ${vDown} km/h`,
                },
                actors: [
                  {
                    id: "boat",
                    name: "游船",
                    posRatio: 0.94,
                    color: "coral",
                    speedLabel: `顺速 ${vDown}`,
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "逆水返航",
              title: `调头逆水回家！逆水速度是多少，要开几小时？`,
              narration: `现在游船从乙港向左往回开，但河水依然向右流！游船每小时被河水往回拉 ${waterSpeed} 千米，所以逆水速度是 ${boatSpeed} − ${waterSpeed} = ${vUp} 千米/时。算一算逆水返回需要几小时？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "顺水时间", value: `${downHours} 小时`, tone: "teal" },
                { label: "逆水速度", value: `${vUp} km/h`, tone: "blue" },
                { label: "逆水时间", value: "? 小时", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `逆水速度 ${vUp} 千米/时，返回 ${dist} 千米需要几小时？`,
                upHours,
                " 小时",
                `${dist} ÷ ${vUp} = ${upHours} 小时，果然比顺水更慢！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `水速 ${waterSpeed} km/h（迎面阻力）`,
                  modeLabel: `逆水返航：速度 ${vUp} km/h`,
                },
                actors: [
                  {
                    id: "boat",
                    name: "游船",
                    posRatio: 0.45,
                    color: "teal",
                    speedLabel: `逆速 ${vUp}`,
                    direction: "left",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "总结口诀",
              title: `去时 ${downHours} 小时，回时 ${upHours} 小时！`,
              narration: `流水行船的底层逻辑特别直观：河水一直按同一方向流，顺水就加上水速，逆水就减去水速！`,
              tipTitle: "流水行船基本公式",
              tipBody: "顺水速度 = 船速 + 水速；逆水速度 = 船速 − 水速；时间 = 路程 ÷ 对应速度！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "顺水", value: `${vDown} km/h · ${downHours}h`, tone: "coral" },
                { label: "逆水", value: `${vUp} km/h · ${upHours}h`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `水速 ${waterSpeed} km/h`,
                  modeLabel: `顺水 ${downHours} 小时，逆水 ${upHours} 小时 ✓`,
                },
                actors: [
                  {
                    id: "boat",
                    name: "游船",
                    posRatio: 0.08,
                    color: "teal",
                    speedLabel: "顺利返港",
                    direction: "left",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 已知顺逆求船速水速",
      bookPart: "A版",
      tier: "standard",
      title: "只知道顺水和逆水速度，怎么求船速与水速？",
      subtitle: "把流水行船变成学过的「和差问题」：顺速与逆速相差 2 个水速！",
      defaultParams: { vDown: 26, vUp: 18 },
      paramDefs: [
        { key: "vDown", label: "顺水速度", min: 22, max: 30, step: 2, unit: "千米/时" },
        { key: "vUp", label: "逆水速度", min: 12, max: 18, step: 2, unit: "千米/时" },
      ],
      build: (params) => {
        const vUp = Math.max(12, params.vUp ?? 18);
        const vDown = Math.max(vUp + 4, params.vDown ?? 26);
        const diff = vDown - vUp;
        const water = diff / 2;
        const boat = (vDown + vUp) / 2;

        return {
          problemStatement: `一艘快艇顺水速度是每小时 ${vDown} 千米，逆水速度是每小时 ${vUp} 千米。求这艘快艇在静水中的速度和水流速度各是多少？`,
          formulas: [
            {
              id: "bc-v1-1",
              latex: `v_{\\text{顺}} - v_{\\text{逆}} = ${vDown} - ${vUp} = ${diff}\\text{ (2 个水速)}`,
              comment: "顺水比船速多 1 个水速，逆水少 1 个水速，一加一减差 2 个水速",
            },
            {
              id: "bc-v1-2",
              latex: `v_{\\text{水}} = ${diff} \\div 2 = ${water}\\text{ (千米/时)}`,
              comment: "水流速度 = (顺水速度 − 逆水速度) ÷ 2",
            },
            {
              id: "bc-v1-3",
              latex: `v_{\\text{船}} = (${vDown} + ${vUp}) \\div 2 = ${boat}\\text{ (千米/时)}`,
              comment: "静水船速 = (顺水速度 + 逆水速度) ÷ 2",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画图",
              title: `顺水 ${vDown}、逆水 ${vUp}，顺水比逆水多出几个水速？`,
              narration: `很多同学以为「顺水速度 − 逆水速度 = 水速」，小心上当！把顺水（船速 + 水速）和逆水（船速 − 水速）画成两条线段比一比，它们之间相差几个水速？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "顺水速度", value: `${vDown} km/h`, tone: "coral" },
                { label: "逆水速度", value: `${vUp} km/h`, tone: "teal" },
                { label: "静水船速", value: "? km/h" },
                { label: "水流速度", value: "? km/h" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `顺水 = 船速 + 水速，逆水 = 船速 − 水速`,
                rows: [
                  {
                    id: "down",
                    label: "顺水速度",
                    color: "coral",
                    parts: 1,
                    partLabel: "船速",
                    extraValue: water,
                    extraLabel: "+水速",
                    visualTotalRatio: 1,
                  },
                  {
                    id: "up",
                    label: "逆水速度",
                    color: "teal",
                    parts: 1,
                    partLabel: "船速 − 水速",
                    visualTotalRatio: vUp / vDown,
                  },
                ],
              },
            },
            {
              tag: "识破双倍水速",
              title: "顺水比船速多 1 个水速，逆水比船速少 1 个水速，合起来差几个水速？",
              narration: `静水船速正好夹在顺水和逆水的正中间！向上加 1 个水速是顺水，向下减 1 个水速是逆水，所以顺水和逆水之间相差几个水速？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "顺速 − 逆速", value: `${diff} km/h`, tone: "coral" },
                { label: "相差几个水速", value: "?" },
              ],
              checkpoint: {
                question: "顺水速度比逆水速度多出几个水速？",
                options: ["多出 1 个水速", "多出 2 个水速", "多出 3 个水速"],
                correctIndex: 1,
                feedbackCorrect: `太准了！顺水加 1 个、逆水减 1 个，一加一减正好差 2 个水速！`,
                feedbackWrong: `船速在正中间，顺水在它上面 1 个水速，逆水在它下面 1 个水速，合起来是 2 个水速！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `一加一减：顺水速度 − 逆水速度 = 2 个水速！`,
                rows: [
                  {
                    id: "down",
                    label: "顺水速度",
                    color: "coral",
                    parts: 1,
                    partLabel: "逆水速度",
                    extraValue: diff,
                    extraLabel: `+2个水速(${diff})`,
                    extraState: "highlighted",
                    visualTotalRatio: 1,
                  },
                  {
                    id: "up",
                    label: "逆水速度",
                    color: "teal",
                    parts: 1,
                    partLabel: `${vUp} km/h`,
                    visualTotalRatio: vUp / vDown,
                  },
                ],
              },
            },
            {
              tag: "先求水速",
              title: `2 个水速是 ${diff} 千米/时，水流速度是多少？`,
              narration: `既然顺水与逆水相差的 ${diff} 千米/时刚好等于 2 个水速，除以 2 就能算出水速啦！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "2 个水速", value: `${diff} km/h` },
                { label: "水流速度", value: "? km/h", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `水流速度是每小时多少千米？`,
                water,
                " 千米/时",
                `${diff} ÷ 2 = ${water} 千米/时！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `水速 = (${vDown} − ${vUp}) ÷ 2 = ?`,
                rows: [
                  {
                    id: "down",
                    label: "顺水速度",
                    color: "coral",
                    parts: 1,
                    partLabel: `${vUp}`,
                    extraValue: diff,
                    extraLabel: `${diff} ÷ 2`,
                    extraState: "highlighted",
                    visualTotalRatio: 1,
                  },
                  {
                    id: "up",
                    label: "逆水速度",
                    color: "teal",
                    parts: 1,
                    partLabel: `${vUp}`,
                    visualTotalRatio: vUp / vDown,
                  },
                ],
              },
            },
            {
              tag: "再求船速",
              title: `算出水速 ${water} 千米/时，静水船速是多少？`,
              narration: `用顺水速度减去水速（${vDown} − ${water}），或者逆水速度加上水速（${vUp} + ${water}），也可以直接把顺速和逆速相加除以 2！算一算船速是多少？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "水流速度", value: `${water} km/h`, tone: "blue" },
                { label: "静水船速", value: "? km/h", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `快艇在静水中的速度是多少？`,
                boat,
                " 千米/时",
                `${vDown} − ${water} = ${boat} 千米/时（验算：${vUp} + ${water} = ${boat}）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `静水船速夹在正中间：(${vDown} + ${vUp}) ÷ 2 = ?`,
                rows: [
                  {
                    id: "down",
                    label: "顺水速度",
                    color: "coral",
                    parts: 1,
                    partLabel: `船速 ?`,
                    extraValue: water,
                    extraLabel: `+${water}`,
                    visualTotalRatio: 1,
                  },
                  {
                    id: "up",
                    label: "逆水速度",
                    color: "teal",
                    parts: 1,
                    partLabel: `${vUp}`,
                    visualTotalRatio: vUp / vDown,
                  },
                ],
              },
            },
            {
              tag: "打通和差",
              title: `揭晓答案：船速 ${boat} 千米/时，水速 ${water} 千米/时！`,
              narration: `看！这就是经典的「和差问题」穿了流水行船的马甲：顺速 + 逆速 = 2 个船速，顺速 − 逆速 = 2 个水速！`,
              tipTitle: "顺逆反推口诀",
              tipBody: "船速 = (顺速 + 逆速) ÷ 2；水速 = (顺速 − 逆速) ÷ 2，别忘除以 2！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "静水船速", value: `${boat} km/h`, tone: "teal" },
                { label: "水流速度", value: `${water} km/h`, tone: "blue" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算：${boat}+${water}=${vDown}（顺），${boat}−${water}=${vUp}（逆）✓`,
                rows: [
                  {
                    id: "down",
                    label: "顺水速度",
                    color: "coral",
                    parts: 1,
                    partLabel: `船速 ${boat}`,
                    extraValue: water,
                    extraLabel: `+水速 ${water}`,
                    visualTotalRatio: 1,
                  },
                  {
                    id: "up",
                    label: "逆水速度",
                    color: "teal",
                    parts: 1,
                    partLabel: `逆速 ${vUp}（船速 ${boat} − ${water}）`,
                    visualTotalRatio: vUp / vDown,
                  },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 往返平均速度陷阱",
      bookPart: "B版",
      tier: "challenge",
      title: "顺水 30、逆水 20，往返平均速度是 25 吗？",
      subtitle: "破除最高频错觉：往返时间不同，平均速度 = 总路程 ÷ 总时间！",
      defaultParams: { dist: 60 },
      paramDefs: [
        { key: "dist", label: "单程距离", min: 60, max: 180, step: 60, unit: "千米" },
      ],
      build: (params) => {
        const dist = Math.max(60, params.dist ?? 60);
        const vDown = 30;
        const vUp = 20;
        const tDown = dist / vDown;
        const tUp = dist / vUp;
        const totalDist = dist * 2;
        const totalTime = tDown + tUp;
        const avgSpeed = totalDist / totalTime; // Always 24

        return {
          problemStatement: `轮船从甲港顺水开往 ${dist} 千米外的乙港，顺水速度 30 千米/时；立即逆水返回甲港，逆水速度 20 千米/时。问：往返全程的平均速度是多少千米/时？`,
          formulas: [
            {
              id: "bc-v2-1",
              latex: `t_{\\text{顺}} = ${dist} \\div 30 = ${tDown}\\text{ (时)}，t_{\\text{逆}} = ${dist} \\div 20 = ${tUp}\\text{ (时)}`,
              comment: "分别算出顺水和逆水花的时间",
            },
            {
              id: "bc-v2-2",
              latex: `S_{\\text{总}} = ${dist} \\times 2 = ${totalDist}\\text{ (千米)}，T_{\\text{总}} = ${tDown} + ${tUp} = ${totalTime}\\text{ (时)}`,
              comment: "求往返总路程与总时间",
            },
            {
              id: "bc-v2-3",
              latex: `v_{\\text{均}} = ${totalDist} \\div ${totalTime} = ${avgSpeed}\\text{ (千米/时)}`,
              comment: "平均速度 = 总路程 ÷ 总时间（不是 25！）",
            },
          ],
          steps: teachingSteps([
            {
              tag: "直觉大坑",
              title: "顺水 30、逆水 20，平均速度是不是 (30+20)÷2 = 25？",
              narration: `几乎 80% 的同学第一次都会答 25！想一想：船在顺水跑得快，花的时间短；逆水跑得慢，花的时间长。慢速跑的时间更长，平均速度会被拉低还是拉高？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "单程距离", value: `${dist} km` },
                { label: "顺水 / 逆水速度", value: "30 / 20 km/h" },
                { label: "往返平均速度", value: "? km/h", tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: "顺速 30 vs 逆速 20",
                  modeLabel: "往返全程平均速度大揭秘",
                },
                actors: [
                  {
                    id: "b1",
                    name: "顺水",
                    posRatio: 0.15,
                    color: "coral",
                    speedLabel: "30 km/h",
                    direction: "right",
                  },
                  {
                    id: "b2",
                    name: "逆水",
                    posRatio: 0.85,
                    color: "teal",
                    speedLabel: "20 km/h",
                    direction: "left",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "各算各时间",
              title: `顺水 ${tDown} 小时，逆水 ${tUp} 小时，往返一共用了几小时？`,
              narration: `顺水用了 ${dist} ÷ 30 = ${tDown} 小时，逆水用了 ${dist} ÷ 20 = ${tUp} 小时。注意看：逆水慢速航行的时间比顺水更长！一共花了多少小时？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "顺水时间", value: `${tDown} 小时`, tone: "coral" },
                { label: "逆水时间", value: `${tUp} 小时`, tone: "teal" },
                { label: "总时间", value: "? 小时", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `往返一趟一共花了多少小时？`,
                totalTime,
                " 小时",
                `${tDown} + ${tUp} = ${totalTime} 小时！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: dist,
                unitLabel: "千米",
                riverFlow: {
                  direction: "right",
                  speedLabel: `顺 ${tDown}h + 逆 ${tUp}h`,
                  modeLabel: "分别算出往返时间",
                },
                actors: [
                  {
                    id: "b1",
                    name: "顺水",
                    posRatio: 0.9,
                    color: "coral",
                    speedLabel: `${tDown}小时`,
                    direction: "right",
                  },
                  {
                    id: "b2",
                    name: "逆水",
                    posRatio: 0.1,
                    color: "teal",
                    speedLabel: `${tUp}小时`,
                    direction: "left",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "甲港" },
                  { id: "m-b", posRatio: 1, label: "乙港" },
                ],
              },
            },
            {
              tag: "牢记往返总程",
              title: `去 ${dist} 千米、回 ${dist} 千米，总路程是多少？`,
              narration: `求平均速度的唯一金科玉律是「总路程 ÷ 总时间」。一去一回，总路程是 ${dist} × 2 = ${totalDist} 千米！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "往返总路程", value: `${totalDist} km`, tone: "coral" },
                { label: "往返总时间", value: `${totalTime} 小时`, tone: "teal" },
                { label: "平均速度", value: "? km/h" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "千米（往返）",
                riverFlow: {
                  direction: "right",
                  speedLabel: `总程 ${totalDist} km ÷ 总时 ${totalTime} h`,
                  modeLabel: "平均速度 = 总路程 ÷ 总时间",
                },
                actors: [
                  {
                    id: "b1",
                    name: "全程",
                    posRatio: 0.5,
                    color: "coral",
                    speedLabel: "均速 ?",
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "出发" },
                  { id: "m-b", posRatio: 1, label: "回到甲港" },
                ],
              },
            },
            {
              tag: "算出平均速度",
              title: `用总路程 ${totalDist} ÷ 总时间 ${totalTime}，平均速度是多少？`,
              narration: `动手除一除，看看它是不是比 25 小一点点！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总路程", value: `${totalDist} km` },
                { label: "总时间", value: `${totalTime} 小时` },
                { label: "平均速度", value: "? km/h", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `往返全程的平均速度是每小时多少千米？`,
                avgSpeed,
                " 千米/时",
                `${totalDist} ÷ ${totalTime} = ${avgSpeed} 千米/时，比 25 略小！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "千米（往返）",
                riverFlow: {
                  direction: "right",
                  speedLabel: `${totalDist} ÷ ${totalTime} = ?`,
                  modeLabel: "计算平均速度",
                },
                actors: [
                  {
                    id: "b1",
                    name: "全程",
                    posRatio: 0.78,
                    color: "coral",
                    speedLabel: "?",
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "出发" },
                  { id: "m-b", posRatio: 1, label: "回到甲港" },
                ],
              },
            },
            {
              tag: "揭晓与口诀",
              title: `答案：${avgSpeed} 千米/时（而且与单程多远无关！）`,
              narration: `你可以拉动上方“单程距离”滑块把 60 改成 120 或 180 试一试，往返平均速度永远都是 24 千米/时！记住永远别把两个速度直接相加除以 2！`,
              tipTitle: "平均速度防坑口诀",
              tipBody: "平均速度别乱加，总程除以总时间；慢速花的时间长，均速一定偏低点！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "错误直觉", value: "25 km/h ✗" },
                { label: "正确均速", value: `${avgSpeed} km/h ✓`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "track",
                totalLength: totalDist,
                unitLabel: "千米（往返）",
                riverFlow: {
                  direction: "right",
                  speedLabel: `平均速度 = ${avgSpeed} km/h ✓`,
                  modeLabel: "总路程 ÷ 总时间",
                },
                actors: [
                  {
                    id: "b1",
                    name: "全程",
                    posRatio: 0.96,
                    color: "teal",
                    speedLabel: `${avgSpeed} km/h`,
                    direction: "right",
                  },
                ],
                markers: [
                  { id: "m-a", posRatio: 0, label: "出发" },
                  { id: "m-b", posRatio: 1, label: "回到甲港" },
                ],
              },
            },
          ]),
        };
      },
    },
  ],
};
