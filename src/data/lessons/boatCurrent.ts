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
    {
      id: "drifting-bottle",
      modeLabel: "经典变式 · 藏条件 · 漂流物追及（水速完全抵消）",
      bookPart: "A版",
      tier: "standard",
      title: "逆水行船水壶掉河里，10 分钟后发现掉头去追：几分钟追上？",
      subtitle: "没给船速也没给水速！其实水壶和船坐在同一条“流动传送带”上，离开几分钟，追回就正好几分钟！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一只小船在河里逆水向上游行驶，船上一只水壶不慎掉进河里，顺水向下游漂去。10 分钟后船夫才发现水壶不见了，立刻掉头顺水全速追赶。船夫需要多少分钟才能追上水壶？",
        formulas: [
          { id: "f1", latex: "\\text{前 10 分钟分离速度} = (v_{\\text{船}} - v_{\\text{水}}) + v_{\\text{水}} = v_{\\text{船}}", comment: "船逆水、水壶顺水，两者反向分离：水速正好抵消！" },
          { id: "f2", latex: "\\text{掉头后追及速度} = (v_{\\text{船}} + v_{\\text{水}}) - v_{\\text{水}} = v_{\\text{船}}", comment: "船顺水、水壶也顺水，两者同向追及：水速再次抵消！" },
          { id: "f3", latex: "\\text{追及时间} = \\frac{v_{\\text{船}} \\times 10}{v_{\\text{船}}} = 10\\text{（分钟）}", comment: "无论船速和水速是多少，时间永远等于 10 分钟！" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题惊讶",
            title: "船速没给、水速也没给，这道题是不是少条件啦？",
            narration:
              "快看题目：船速是多少？不知道！水速是多少？也不知道！只知道掉水壶后过了 10 分钟才发现掉头去追。如果把整条流动的河想象成机场里的“移动传送带”，站在河水上看，水壶在动吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "船速 / 水速", value: "均未知！" },
              { label: "追上水壶时间", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 100,
              hideLengthLabel: true,
              unitLabel: "米",
              annotation: "原始条件：船逆水、水壶顺水漂，10 分钟后掉头顺水追",
              riverFlow: { direction: "right", speedLabel: "水流速度 v水", modeLabel: "水壶随水流向右漂" },
              actors: [
                { id: "boat", name: "小船(逆水)", posRatio: 0.35, color: "coral", speedLabel: "v船−v水", direction: "left" },
                { id: "bottle", name: "水壶(漂流)", posRatio: 0.65, color: "teal", speedLabel: "v水", direction: "right" },
              ],
            },
          },
          {
            step: 2,
            tag: "前 10 分钟分离",
            title: "前 10 分钟，船逆水(v船−v水)向左，水壶顺水(v水)向右，每秒拉开多远？",
            narration:
              "算一算两者的分离速度和：(v船 − v水) + v水！一减一加，水速 v水 神奇地互相抵消了！所以前 10 分钟，船和水壶之间拉开的相对速度正好等于谁？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "船逆水 + 壶顺水", value: "(v船−v水) + v水" },
              { label: "分离速度", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "化简 (v船 − v水) + v水，船和水壶的分离速度等于什么？",
              options: ["v船", "v船 + 2×v水", "v水"],
              correctIndex: 0,
              feedbackCorrect: "太神奇了！−v水 和 +v水 直接抵消，分离速度永远就等于静水船速 v船！",
              feedbackWrong: "把括号打开：v船 − v水 + v水，减一个 v水 又加一个 v水，抵消后还剩什么？",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 100,
              hideLengthLabel: true,
              unitLabel: "米",
              annotation: "前 10 分钟拉开距离 = v船 × 10（水速彻底抵消！）",
              riverFlow: { direction: "right", speedLabel: "水速抵消", modeLabel: "相对分离速度 = v船" },
              actors: [
                { id: "boat", name: "小船", posRatio: 0.2, color: "coral", speedLabel: "离壶 v船×10", direction: "left" },
                { id: "bottle", name: "水壶", posRatio: 0.8, color: "teal", speedLabel: "随水漂", direction: "right" },
              ],
            },
          },
          {
            step: 3,
            tag: "掉头追及",
            title: "掉头后船顺水(v船+v水)追水壶(v水)，追及速度差又是谁？",
            narration:
              "船掉头后变成了顺水追赶！船速 (v船 + v水)，水壶速度 v水，两者同向追及速度差 = (v船 + v水) − v水 = v船！离开时速度是 v船、走了 10 分钟，现在以同样的速度 v船 追回去，需要几分钟？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "拉开距离 / 追及速度", value: "10×v船 / v船", tone: "teal" },
              { label: "追及时间", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "船夫掉头顺水追赶水壶，需要多少分钟才能追上？",
              options: ["5 分钟", "10 分钟", "15 分钟"],
              correctIndex: 1,
              feedbackCorrect: "绝妙！10 × v船 ÷ v船 = 10 分钟！离开多久，追回就正好多久！",
              feedbackWrong: "离开时按速度 v船 走了 10 分钟，追回来时速度差依然是 v船，时间一样长哦！",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 100,
              hideLengthLabel: true,
              unitLabel: "米",
              annotation: "追及速度 = (v船+v水) − v水 = v船 → 用时 = ?",
              riverFlow: { direction: "right", speedLabel: "水速再次抵消", modeLabel: "相对追及速度 = v船" },
              actors: [
                { id: "boat", name: "小船(掉头追)", posRatio: 0.55, color: "coral", speedLabel: "v船+v水", direction: "right" },
                { id: "bottle", name: "水壶", posRatio: 0.8, color: "teal", speedLabel: "v水", direction: "right" },
              ],
            },
          },
          {
            step: 4,
            tag: "代具体数验算",
            title: "不放心？随便设船速 12、水速 3 算一遍试试！",
            narration:
              "设船速 12 米/分、水速 3 米/分：逆水船速 9、水壶速度 3，10 分钟拉开 (9+3)×10 = 120 米；掉头顺水船速 15，追及差 15 − 3 = 12 米/分，追及时间 = 120 ÷ 12 = 10 分钟！换成任何数字都是 10 分钟！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "特值验算", value: "120 ÷ 12 = 10 分 ✓", tone: "teal" },
              { label: "追上用时", value: "10 分钟", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 120,
              unitLabel: "米",
              annotation: "船与水壶坐同一条水流传送带，相对河水看就像在静水湖里！",
              riverFlow: { direction: "right", speedLabel: "水速不影响结果", modeLabel: "10 分钟追上 ✓" },
              actors: [
                { id: "boat", name: "小船追上！", posRatio: 0.85, color: "coral", speedLabel: "10分钟", direction: "right" },
                { id: "bottle", name: "水壶", posRatio: 0.85, color: "teal", speedLabel: "捞回 ✓", direction: "right" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：船夫需要 10 分钟追上水壶！",
            narration:
              "记住“以河水为参考系”的物理直觉：水壶漂在河里不动，船像在静水湖里开出去 10 分钟再原路开回来，时间一定对称相等！",
            tipTitle: "漂流物水速抵消口诀",
            tipBody: "漂流物同坐水流传送带：去时水速抵消，回时水速也抵消，走几分钟就追几分钟！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "关键思想", value: "水速相互抵消", tone: "teal" },
              { label: "追回时间", value: "10 分钟", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 100,
              hideLengthLabel: true,
              unitLabel: "米",
              annotation: "离开 10 分钟，追回正好 10 分钟 ✓",
              riverFlow: { direction: "right", speedLabel: "水速抵消", modeLabel: "对称 10 分钟 ✓" },
              actors: [
                { id: "boat", name: "小船", posRatio: 0.85, color: "coral", speedLabel: "追上 ✓", direction: "right" },
                { id: "bottle", name: "水壶", posRatio: 0.85, color: "teal", speedLabel: "捞回 ✓", direction: "right" },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "two-boats-meet",
      modeLabel: "拓展拔高 · 加对象 · 两船相向相遇（水速抵消）",
      bookPart: "B版",
      tier: "challenge",
      title: "甲乙两船一顺一逆相向而行：水速变了，相遇时间会变吗？",
      subtitle: "扩展到两条船！顺水船加快了水速、逆水船减慢了水速，两船速度和里水速再次消失！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "甲、乙两港相距 180 千米。A 船静水速度 20 千米/时从上游甲港顺水出发，B 船静水速度 16 千米/时同时从下游乙港逆水出发，水流速度是 4 千米/时。两船几小时后相遇？",
        formulas: [
          { id: "f1", latex: "v_{A\\text{顺}} = 20 + 4 = 24，\\quad v_{B\\text{逆}} = 16 - 4 = 12", comment: "A 船顺水加速、B 船逆水减速" },
          { id: "f2", latex: "v_{A\\text{顺}} + v_{B\\text{逆}} = (20 + 4) + (16 - 4) = 20 + 16 = 36\\text{（千米/时）}", comment: "一顺一逆相加，水速正好抵消！" },
          { id: "f3", latex: "\\text{相遇时间} = 180 \\div 36 = 5\\text{（小时）}", comment: "总路程 ÷ 两船静水速度和" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "两条船同时在河里相向而行，先看水流分别帮了谁、挡了谁？",
            narration:
              "这次升级成了两条船！A 船顺水往下游冲，B 船逆水往上游顶，两港相距 180 千米。猜一猜：如果今天水流突然变急（比如变成 8 千米/时），两船相遇的时间会变早、变晚，还是完全不变？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "两港距离", value: "180 千米" },
              { label: "相遇时间", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 180,
              unitLabel: "千米",
              annotation: "原始条件：AB 相距 180 千米，A 顺水(静20)、B 逆水(静16)，水速 4",
              riverFlow: { direction: "right", speedLabel: "水速 4 km/h", modeLabel: "A 顺水、B 逆水相向" },
              actors: [
                { id: "a", name: "A船(静20)", posRatio: 0.05, color: "coral", speedLabel: "顺水", direction: "right" },
                { id: "b", name: "B船(静16)", posRatio: 0.95, color: "teal", speedLabel: "逆水", direction: "left" },
              ],
            },
          },
          {
            step: 2,
            tag: "算两船速度和",
            title: "A 顺水 24 km/h，B 逆水 12 km/h：两船速度和居然等于静水速度和！",
            narration:
              "A 船顺水每小时多走了 4 千米（20 + 4 = 24），B 船逆水每小时刚好少走了 4 千米（16 − 4 = 12）！把两船速度加在一起，速度和是多少千米/时？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "A 顺 / B 逆", value: "24 / 12 km/h", tone: "teal" },
              { label: "两船速度和", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "A 船顺水和 B 船逆水的速度和是多少千米/时？",
              options: ["32 千米/时", "36 千米/时", "40 千米/时"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！24 + 12 = 36 千米/时，正好等于静水速度和 20 + 16 = 36，水速彻底抵消！",
              feedbackWrong: "算一算 24 + 12，或者直接算 (20 + 4) + (16 − 4)！",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 180,
              unitLabel: "千米",
              annotation: "速度和 = (20+4) + (16−4) = 20 + 16 = ?（水速抵消！）",
              riverFlow: { direction: "right", speedLabel: "一加一减水速抵消", modeLabel: "速度和 = 36 km/h" },
              actors: [
                { id: "a", name: "A船(24)", posRatio: 0.3, color: "coral", speedLabel: "24 km/h", direction: "right" },
                { id: "b", name: "B船(12)", posRatio: 0.8, color: "teal", speedLabel: "12 km/h", direction: "left" },
              ],
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "总路程 180 千米，速度和 36 千米/时，几小时后相遇？",
            narration:
              "不管水流多急，只要两船一顺一逆相向而行，速度和永远等于静水速度和 36 千米/时！算一算 180 千米需要几小时相遇？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "距离 / 速度和", value: "180 / 36", tone: "teal" },
              { label: "相遇时间", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "A、B 两船几小时后在河中相遇？",
              options: ["4 小时", "5 小时", "6 小时"],
              correctIndex: 1,
              feedbackCorrect: "全对！180 ÷ 36 = 5 小时！（虽然相遇地点会随水流往下游偏，但相遇时间雷打不动是 5 小时！）",
              feedbackWrong: "算一算 180 ÷ 36，五三十五、五六三十！",
            },
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 180,
              unitLabel: "千米",
              annotation: "180 ÷ 36 = ? 小时",
              riverFlow: { direction: "right", speedLabel: "水速 4 km/h", modeLabel: "5 小时相遇" },
              actors: [
                { id: "a", name: "A船", posRatio: 2 / 3, color: "coral", speedLabel: "120km", direction: "right" },
                { id: "b", name: "B船", posRatio: 2 / 3, color: "teal", speedLabel: "60km", direction: "left" },
              ],
            },
          },
          {
            step: 4,
            tag: "路程验算",
            title: "验算：5 小时 A 船顺水走 120 km，B 船逆水走 60 km！",
            narration:
              "24 × 5 = 120 千米，12 × 5 = 60 千米，120 + 60 = 180 千米！再试想水速若变成 8 km/h：A 顺 28、B 逆 8，速度和仍是 36，相遇时间还是 5 小时（只是相遇点被冲到了距甲港 140 km 处）！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "A 走 / B 走", value: "120 km / 60 km", tone: "teal" },
              { label: "相遇时间", value: "5 小时 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 180,
              unitLabel: "千米",
              annotation: "验算：120 + 60 = 180 千米，相遇用时 5 小时 ✓",
              riverFlow: { direction: "right", speedLabel: "水速 4 km/h", modeLabel: "120km + 60km = 180km ✓" },
              actors: [
                { id: "a", name: "A船(120km)", posRatio: 2 / 3, color: "coral", speedLabel: "24×5", direction: "right" },
                { id: "b", name: "B船(60km)", posRatio: 2 / 3, color: "teal", speedLabel: "12×5", direction: "left" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：两船 5 小时后相遇！",
            narration:
              "顺水加、逆水减，两船相遇时水速恰好一加一减抵消掉；同向追及时（都顺水或都逆水）速度差里水速也照样抵消！",
            tipTitle: "两船行水不变量口诀",
            tipBody: "两船在同河里相遇或追及，水速通通自动抵消，直接用静水船速算时间！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "静水速度和", value: "20 + 16 = 36", tone: "teal" },
              { label: "相遇时间", value: "5 小时", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "track",
              totalLength: 180,
              unitLabel: "千米",
              annotation: "180 ÷ (20 + 16) = 5 小时 ✓",
              riverFlow: { direction: "right", speedLabel: "水速抵消", modeLabel: "5 小时相遇 ✓" },
              actors: [
                { id: "a", name: "A船", posRatio: 2 / 3, color: "coral", speedLabel: "相遇 ✓", direction: "right" },
                { id: "b", name: "B船", posRatio: 2 / 3, color: "teal", speedLabel: "相遇 ✓", direction: "left" },
              ],
            },
          },
        ],
      }),
    },
  ],
};
