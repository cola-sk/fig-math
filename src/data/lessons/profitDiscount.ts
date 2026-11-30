import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const profitDiscountLesson: MathLesson = {
  id: "profit-discount",
  chapterId: "15-profit-discount",
  chapterTitle: "百分数应用 · 经济利润与折扣",
  grade: 6,
  gradeLabel: "六年级",
  weekLabel: "思维第 7 讲",
  title: "经济利润与打折问题（成本、定价与折扣）",
  summary:
    "厘清「成本 → 加价定价 → 打折售价 → 真实盈亏」四步链条，彻底识破「先涨 10% 再降 10%」的单位 1 陷阱。",
  engine: "segment-bar",
  keywords: ["经济利润", "打折", "成本", "定价", "利润率", "先涨后降", "六年级"],
  editionMappings: EDITION_MAPPINGS["profit-discount"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 定价再打折算盈亏",
      bookPart: "A版",
      tier: "base",
      title: "按 20% 利润定价，再打九折卖，赚了多少元？",
      subtitle: "看清每一步的基准：定价看「成本」，打折看「定价」，利润看「售价 − 成本」",
      defaultParams: { cost: 100 },
      paramDefs: [
        { key: "cost", label: "商品进价（成本）", min: 100, max: 300, step: 100, unit: "元" },
      ],
      build: (params) => {
        const cost = Math.max(100, params.cost ?? 100);
        const listPrice = cost * 1.2;
        const sellPrice = listPrice * 0.9;
        const profit = sellPrice - cost;

        return {
          problemStatement: `一件书包进价（成本）是 ${cost} 元，商店先按期望获得 20% 利润来定价，后来搞活动按定价打九折出售。卖出一件书包，商店实际赚了多少元？`,
          formulas: [
            {
              id: "pd-1",
              latex: `\\text{定价} = ${cost} \\times (1 + 20\\%) = ${listPrice}\\text{ (元)}`,
              comment: "以成本为基准，加价 20% 得到标牌定价",
            },
            {
              id: "pd-2",
              latex: `\\text{售价} = ${listPrice} \\times 90\\% = ${sellPrice}\\text{ (元)}`,
              comment: "打九折是在「定价」基础上乘 90%（不是成本！）",
            },
            {
              id: "pd-3",
              latex: `\\text{实际利润} = ${sellPrice} - ${cost} = ${profit}\\text{ (元)}`,
              comment: "售价减去进价，得到最终净赚利润",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题拆链条",
              title: "加价 20% 又打九折（减 10%），是不是刚好赚 10%？",
              narration: `好多同学顺嘴一算“20% − 10% = 10%”，错啦！加价 20% 是按「成本」算的，可打九折是按更贵的「定价」算的！让我们顺着「成本 → 定价 → 售价」一步步画图算清！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "成本（进价）", value: `${cost} 元`, tone: "teal" },
                { label: "期望利润率", value: "+20%" },
                { label: "活动折扣", value: "九折 (90%)", tone: "blue" },
                { label: "实际赚了", value: "? 元", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `商品价格三步变化：成本 ${cost} 元 → 定价 ? → 九折售价 ?`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "list",
                    label: "标牌定价",
                    color: "coral",
                    parts: 1,
                    partLabel: `${cost}元`,
                    extraValue: cost * 0.2,
                    extraLabel: "+20%",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "第一步算定价",
              title: `成本 ${cost} 元按 20% 利润定价，标牌定价是多少元？`,
              narration: `定价 = 成本 × (1 + 20%)。先算一算标牌上写着的价格是多少元？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "成本", value: `${cost} 元` },
                { label: "加价比例", value: "+20%" },
                { label: "标牌定价", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `按 20% 利润定价，标牌价格是多少元？`,
                listPrice,
                " 元",
                `${cost} × (1 + 20%) = ${listPrice} 元！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `先求定价：${cost} × 120% = ? 元`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "list",
                    label: "标牌定价",
                    color: "coral",
                    parts: 1,
                    partLabel: `${cost}元`,
                    extraValue: cost * 0.2,
                    extraLabel: `+${cost * 0.2}元`,
                    extraState: "highlighted",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "第二步算折后价",
              title: `定价 ${listPrice} 元打九折（× 90%），实际卖多少元？`,
              narration: `注意啦！九折指的是定价的 90%，所以用刚刚算出的定价 ${listPrice} 元乘 0.9！算一算实际卖了多少钱？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "标牌定价", value: `${listPrice} 元`, tone: "coral" },
                { label: "九折", value: "× 90%" },
                { label: "折后售价", value: "? 元", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `定价 ${listPrice} 元打九折出售，实际售价是多少元？`,
                sellPrice,
                " 元",
                `${listPrice} × 90% = ${sellPrice} 元！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `打九折：在定价 ${listPrice} 元上砍掉 10%（砍掉 ${listPrice - sellPrice} 元）`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "list",
                    label: "原定价",
                    color: "coral",
                    parts: 1,
                    partLabel: `${listPrice}元`,
                    visualTotalRatio: 1,
                  },
                  {
                    id: "sell",
                    label: "九折售价",
                    color: "blue",
                    parts: 1,
                    partLabel: `? 元`,
                    visualTotalRatio: sellPrice / listPrice,
                  },
                ],
              },
            },
            {
              tag: "第三步算净利润",
              title: `卖了 ${sellPrice} 元，扣掉成本 ${cost} 元，实际净赚几元？`,
              narration: `比较售价和成本：实际售价 ${sellPrice} 元减去进价 ${cost} 元，就是商店真正赚到口袋的利润！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "实际售价", value: `${sellPrice} 元`, tone: "blue" },
                { label: "成本", value: `${cost} 元`, tone: "teal" },
                { label: "实际利润", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `卖出一件书包实际赚了多少元？`,
                profit,
                " 元",
                `${sellPrice} − ${cost} = ${profit} 元（利润率是 8%，不是 10% 哦）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `利润 = 折后售价 ${sellPrice} 元 − 成本 ${cost} 元`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "sell",
                    label: "折后售价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${cost}元`,
                    extraValue: profit,
                    extraLabel: `赚 ? 元`,
                    extraState: "highlighted",
                    visualTotalRatio: sellPrice / listPrice,
                  },
                ],
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：实际赚了 ${profit} 元（利润率 8%）！`,
              narration: `记住为什么不是 10%：因为打折是连着那 20% 的加价一起打九折，折扣是在更大的定价上扣的，所以实际利润率 = 1.2 × 0.9 − 1 = 8%！`,
              tipTitle: "经济利润三步口诀",
              tipBody: "定价乘成本，打折乘定价；最后减进价，赚亏分毫清！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "定价", value: `${listPrice} 元` },
                { label: "售价", value: `${sellPrice} 元` },
                { label: "实际利润", value: `${profit} 元`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案：实际净赚 ${profit} 元（8% 利润）✓`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "sell",
                    label: "九折售价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${cost}元`,
                    extraValue: profit,
                    extraLabel: `+赚 ${profit}元`,
                    visualTotalRatio: sellPrice / listPrice,
                  },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 先涨 10% 再降 10%",
      bookPart: "A版",
      tier: "standard",
      title: "先涨价 10% 再降价 10%，回到原价了吗？",
      subtitle: "六年级必考单位「1」大坑：两次 10% 的基准不同，结果一定比原价低！",
      defaultParams: { orig: 100 },
      paramDefs: [
        { key: "orig", label: "商品原价", min: 100, max: 300, step: 100, unit: "元" },
      ],
      build: (params) => {
        const orig = Math.max(100, params.orig ?? 100);
        const afterUp = orig * 1.1;
        const drop = afterUp * 0.1;
        const finalPrice = afterUp - drop;
        const diff = orig - finalPrice;

        return {
          problemStatement: `一双运动鞋原价 ${orig} 元，先涨价 10%，后来又降价 10%。问：现在的价格是多少元？比原价贵了还是便宜了？`,
          formulas: [
            {
              id: "pd-v1-1",
              latex: `\\text{涨价后} = ${orig} \\times (1 + 10\\%) = ${afterUp}\\text{ (元)}`,
              comment: "第一次涨价 10%：基准是原价",
            },
            {
              id: "pd-v1-2",
              latex: `\\text{降价后} = ${afterUp} \\times (1 - 10\\%) = ${finalPrice}\\text{ (元)}`,
              comment: "第二次降价 10%：基准变大了（涨价后的价格）！",
            },
            {
              id: "pd-v1-3",
              latex: `${orig} - ${finalPrice} = ${diff}\\text{ (元)}`,
              comment: "最终比原价便宜了 1%！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "直觉大坑",
              title: "先涨 10%、再降 10%，是不是刚好抵消回到原价？",
              narration: `几乎每个同学第一次都会猜“回到原价 ${orig} 元”！停下来想一想：涨的 10% 是原价的 10%，降的 10% 是涨高之后那个大价格的 10%——哪一次变的钱更多？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "商品原价", value: `${orig} 元` },
                { label: "变化过程", value: "先 +10%，再 −10%", tone: "blue" },
                { label: "最终价格", value: "? 元", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `先涨 10% 再降 10%：两次的「单位 1」一样大吗？`,
                rows: [
                  {
                    id: "orig",
                    label: "原价",
                    color: "teal",
                    parts: 1,
                    partLabel: `${orig}元`,
                    visualTotalRatio: 100 / 110,
                  },
                  {
                    id: "up",
                    label: "涨价后",
                    color: "coral",
                    parts: 1,
                    partLabel: `${orig}元`,
                    extraValue: orig * 0.1,
                    extraLabel: "+10%",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "算涨价后",
              title: `原价 ${orig} 元先涨价 10%，涨到了多少元？`,
              narration: `第一次涨价以原价 ${orig} 元为单位“1”，涨了 ${orig * 0.1} 元，变成多少元？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原价", value: `${orig} 元` },
                { label: "涨了", value: `+${orig * 0.1} 元` },
                { label: "涨价后价格", value: "? 元", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `原价 ${orig} 元涨价 10% 后是多少元？`,
                afterUp,
                " 元",
                `${orig} × 1.1 = ${afterUp} 元！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `涨价后 = ${orig} × (1 + 10%) = ${afterUp} 元`,
                rows: [
                  {
                    id: "orig",
                    label: "原价",
                    color: "teal",
                    parts: 1,
                    partLabel: `${orig}元`,
                    visualTotalRatio: 100 / 110,
                  },
                  {
                    id: "up",
                    label: "涨价后",
                    color: "coral",
                    parts: 1,
                    partLabel: `${afterUp}元`,
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "看清降了多少",
              title: `关键一步：在 ${afterUp} 元基础上降价 10%，降掉了多少元？`,
              narration: `涨价时只涨了 ${orig * 0.1} 元；可现在降价是在 ${afterUp} 元上降 10%，降掉了 ${afterUp} × 10% = ${drop} 元！降的比涨的更多！现价是多少元？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "涨上去的钱", value: `+${orig * 0.1} 元`, tone: "coral" },
                { label: "降下来的钱", value: `−${drop} 元`, tone: "blue" },
                { label: "最终现价", value: "? 元", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `从 ${afterUp} 元再降价 10%，现在的价格是多少元？`,
                finalPrice,
                " 元",
                `${afterUp} − ${drop} = ${finalPrice} 元，比原价便宜了 ${diff} 元！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `涨 +${orig * 0.1} 元，降 −${drop} 元 → 降得更多！`,
                rows: [
                  {
                    id: "orig",
                    label: "原价",
                    color: "teal",
                    parts: 1,
                    partLabel: `${orig}元`,
                    visualTotalRatio: 100 / 110,
                  },
                  {
                    id: "final",
                    label: "最终现价",
                    color: "blue",
                    parts: 1,
                    partLabel: `? 元`,
                    visualTotalRatio: finalPrice / afterUp,
                  },
                ],
              },
            },
            {
              tag: "比较原现价",
              title: `现价 ${finalPrice} 元 vs 原价 ${orig} 元，便宜了 ${diff} 元（1%）`,
              narration: `无论「先涨 10% 再降 10%」还是「先降 10% 再涨 10%」，乘起来都是 1.1 × 0.9 = 0.99，永远比原价便宜 1%！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "原价", value: `${orig} 元` },
                { label: "现价", value: `${finalPrice} 元`, tone: "blue" },
                { label: "便宜了", value: `${diff} 元 (1%)`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `1.1 × 0.9 = 0.99 → 永远比原价便宜 1%！`,
                rows: [
                  {
                    id: "orig",
                    label: "原价",
                    color: "teal",
                    parts: 1,
                    partLabel: `${orig}元`,
                    visualTotalRatio: 100 / 110,
                  },
                  {
                    id: "final",
                    label: "最终现价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${finalPrice}元（少了${diff}元）`,
                    visualTotalRatio: finalPrice / afterUp,
                  },
                ],
              },
            },
            {
              tag: "口诀收官",
              title: `答案：现价 ${finalPrice} 元，比原价便宜了 ${diff} 元！`,
              narration: `以后看到同样百分比的一涨一降，别再上当啦！因为单位“1”变了，结果一定比原价更便宜！`,
              tipTitle: "涨降陷阱口诀",
              tipBody: "同率一涨又一降，单位「1」儿不一样；乘数永远小于 1，结果肯定比原低！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "现价", value: `${finalPrice} 元`, tone: "teal" },
                { label: "比原价", value: `便宜 ${diff} 元`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案：现价 ${finalPrice} 元，比原价便宜 ${diff} 元 ✓`,
                rows: [
                  {
                    id: "orig",
                    label: "原价",
                    color: "teal",
                    parts: 1,
                    partLabel: `${orig}元`,
                    visualTotalRatio: 100 / 110,
                  },
                  {
                    id: "final",
                    label: "现价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${finalPrice}元`,
                    visualTotalRatio: finalPrice / afterUp,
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
      modeLabel: "拓展拔高 · 设成本100反推原进价",
      bookPart: "B版",
      tier: "challenge",
      title: "按 20% 利润定价再打八折，反而亏了 4 元，成本是多少？",
      subtitle: "小升初高频压轴技巧：没给成本就设「单位 1（100%）」，找「亏损钱数 ÷ 亏损百分率」！",
      defaultParams: { loss: 4 },
      paramDefs: [
        { key: "loss", label: "实际亏损金额", min: 4, max: 12, step: 4, unit: "元" },
      ],
      build: (params) => {
        const loss = Math.max(4, params.loss ?? 4);
        const cost = loss * 25; // loss / 4%

        return {
          problemStatement: `某商品先按 20% 的利润定价，后来为了清仓按定价打八折出售，结果反而亏了 ${loss} 元。问：这件商品的进价（成本）是多少元？`,
          formulas: [
            {
              id: "pd-v2-1",
              latex: `\\text{折后售价占比} = (1 + 20\\%) \\times 80\\% = 96\\%`,
              comment: "把成本看作单位「1」，打八折后售价只有成本的 96%",
            },
            {
              id: "pd-v2-2",
              latex: `1 - 96\\% = 4\\%`,
              comment: "实际比成本少卖了 4%，正好对应亏掉的钱数",
            },
            {
              id: "pd-v2-3",
              latex: `${loss} \\div 4\\% = ${cost}\\text{ (元)}`,
              comment: "量率对应：亏损金额 ÷ 亏损百分率 = 成本",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题设单位1",
              title: "连成本是多少元都没给，怎么算出打八折亏了百分之几？",
              narration: `没有具体成本时，把「成本」看作单位“1”（也就是 100%）！先加价 20% 变成 120%，再把 120% 打八折（× 80%），看看售价占成本的百分之几？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "设成本为", value: "单位「1」(100%)", tone: "teal" },
                { label: "定价占比", value: "120%" },
                { label: "实际亏损", value: `${loss} 元`, tone: "coral" },
                { label: "商品成本", value: "? 元" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `把成本看作 100%，看看加价 20% 再打八折剩百分之几！`,
                rows: [
                  {
                    id: "cost",
                    label: "成本 (100%)",
                    color: "teal",
                    parts: 1,
                    partLabel: "100%",
                    visualTotalRatio: 100 / 120,
                  },
                  {
                    id: "list",
                    label: "定价 (120%)",
                    color: "coral",
                    parts: 1,
                    partLabel: "100%",
                    extraValue: 20,
                    extraLabel: "+20%",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "算售价占比",
              title: "定价是成本的 120%，打八折（× 80%）后是成本的百分之几？",
              narration: `计算 120% × 80%（也就是 1.2 × 0.8），看看折后售价是成本的百分之几？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "定价", value: "120%" },
                { label: "折扣", value: "× 80%" },
                { label: "售价占比", value: "?%", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `定价 120% 打八折后，售价占成本的百分之几？（填百分号前的数字）`,
                96,
                "%",
                `120% × 80% = 96%，不到 100%，难怪亏本啦！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `120% × 80% = 96%，售价竟然比成本 100% 还低！`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: "100%",
                    visualTotalRatio: 1,
                  },
                  {
                    id: "sell",
                    label: "八折售价",
                    color: "blue",
                    parts: 1,
                    partLabel: "96%",
                    extraValue: 4,
                    extraLabel: `亏 4% = ${loss}元`,
                    extraState: "highlighted",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "找量率对应",
              title: `售价只有成本的 96%，亏掉的 4% 刚好对应 ${loss} 元，成本是多少？`,
              narration: `100% − 96% = 4%，这 4% 就是亏掉的 ${loss} 元！用「量 ÷ 对应率」：${loss} ÷ 4% = 成本！快算一算成本是多少元？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "亏损百分率", value: "4%", tone: "coral" },
                { label: "亏损金额", value: `${loss} 元`, tone: "coral" },
                { label: "商品成本", value: "? 元", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `亏了 4% 正好是 ${loss} 元，这件商品的成本是多少元？`,
                cost,
                " 元",
                `${loss} ÷ 4% = ${loss} ÷ 0.04 = ${cost} 元！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `量率对应：成本 = ${loss} ÷ 4% = ? 元`,
                rows: [
                  {
                    id: "cost",
                    label: "成本 (100%)",
                    color: "teal",
                    parts: 1,
                    partLabel: "? 元",
                    visualTotalRatio: 1,
                  },
                  {
                    id: "sell",
                    label: "售价 (96%)",
                    color: "blue",
                    parts: 1,
                    partLabel: "96%",
                    extraValue: 4,
                    extraLabel: `4% = ${loss}元`,
                    extraState: "highlighted",
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "代入验算",
              title: `用成本 ${cost} 元顺着算一遍验证！`,
              narration: `成本 ${cost} 元 → 加价 20% 定价 ${cost * 1.2} 元 → 打八折卖 ${cost * 1.2 * 0.8} 元 → 比成本 ${cost} 元刚好少了 ${loss} 元 ✓！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "成本", value: `${cost} 元`, tone: "teal" },
                { label: "定价 / 售价", value: `${cost * 1.2} / ${cost * 0.96} 元` },
                { label: "亏损验算", value: `${loss} 元 ✓`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算：${cost} × 1.2 × 0.8 = ${cost * 0.96} 元，刚好亏 ${loss} 元 ✓`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 1,
                  },
                  {
                    id: "sell",
                    label: "八折售价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${cost * 0.96}元`,
                    extraValue: loss,
                    extraLabel: `亏 ${loss}元`,
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：商品成本是 ${cost} 元！`,
              narration: `碰到不给具体价格的利润题，大胆设成本为单位「1」，找到赚或亏的金额对应的百分率，一除就出答案！`,
              tipTitle: "量率对应求成本口诀",
              tipBody: "不知成本设为 1，定价打折连着乘；算出盈亏百分率，金额除以对应率！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "亏损率", value: "4%" },
                { label: "商品成本", value: `${cost} 元`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案：商品成本 = ${cost} 元 ✓`,
                rows: [
                  {
                    id: "cost",
                    label: "成本",
                    color: "teal",
                    parts: 1,
                    partLabel: `${cost}元`,
                    visualTotalRatio: 1,
                  },
                  {
                    id: "sell",
                    label: "八折售价",
                    color: "blue",
                    parts: 1,
                    partLabel: `${cost * 0.96}元`,
                    extraValue: loss,
                    extraLabel: `亏 ${loss}元`,
                    visualTotalRatio: 1,
                  },
                ],
              },
            },
          ]),
        };
      },
    },
  ],
};
