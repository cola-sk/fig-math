import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const countingPrincipleLesson: MathLesson = {
  id: "counting-principle",
  chapterId: "grade3-counting-principle",
  chapterTitle: "加法原理与乘法原理",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 9 讲",
  title: "分类计数与搭配（加法原理与乘法原理）",
  summary:
    "分清“分类相加（一步完成）”和“分步相乘（连做几步）”，用连线图攻克禁用搭配、含 0 组数、分段路线与区域涂色。",
  engine: "combo-visual",
  keywords: ["分类计数", "加法原理", "乘法原理", "搭配问题", "涂色问题"],
  editionMappings: EDITION_MAPPINGS["counting-principle"],
  variants: [
    {
      id: "basic-outfit-pairing",
      modeLabel: "基础母题 · 穿衣搭配（分类 + 分步）",
      bookPart: "A版",
      tier: "base",
      title: "3 件上衣配 2 条裤子或 1 条裙子，共有几种穿法？",
      subtitle: "先用加法原理合并下装类别，再用乘法原理一步步连线相乘。",
      defaultParams: { tops: 3, pants: 2 },
      paramDefs: [
        { key: "tops", label: "上衣件数", min: 2, max: 4, step: 1, unit: "件" },
        { key: "pants", label: "裤子条数", min: 1, max: 3, step: 1, unit: "条" },
      ],
      build: ({ tops, pants }) => {
        const bottoms = pants + 1; // + 1 skirt
        const total = tops * bottoms;
        const leftItems = ["红上衣", "蓝上衣", "黄上衣", "绿上衣"].slice(0, tops);
        const rightItems = [
          ...Array.from({ length: pants }, (_, i) => `裤子${i + 1}`),
          "裙子",
        ];
        return {
          problemStatement: `衣柜里有 ${tops} 件不同的上衣、${pants} 条不同的裤子和 1 条裙子。每次选一件上衣配一条裤子或裙子，共有多少种不同搭配？`,
          formulas: [
            { id: "f1", latex: `\\text{下装总选法} = ${pants} + 1 = ${bottoms}\\text{（种）}`, comment: "裤子或裙子都能单独当下装：分类相加" },
            { id: "f2", latex: `\\text{总搭配数} = ${tops} \\times ${bottoms} = ${total}\\text{（种）}`, comment: "先选上衣再选下装：分步相乘" },
          ],
          steps: [
            {
              step: 1,
              tag: "审题画图",
              title: "穿一身衣服要分几步？裤子和裙子能一起穿吗？",
              narration: `有 ${tops} 件上衣，下装有 ${pants} 条裤子和 1 条裙子。每次只能选一件上衣配“一条裤子或一条裙子”。先想一想：选下装时一共有几种选择？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "上衣 / 下装", value: `${tops} 件 / ? 种` },
                { label: "总搭配数", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pairing",
                annotation: `原始条件：${tops} 件上衣，${pants} 条裤子 + 1 条裙子（暂不连线）`,
                leftItems,
                rightItems,
                revealedCount: 0,
              },
            },
            {
              step: 2,
              tag: "分类相加",
              title: "选下装有两类，先算下装一共有几种选法？",
              narration: `选裤子有 ${pants} 种，选裙子有 1 种，选哪一种都能完成“选下装”这件事，所以把它们加起来！先看第一件红上衣，它可以连出几条搭配线？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "下装选法", value: "?", tone: "coral" },
                { label: "上衣件数", value: `${tops} 件`, tone: "teal" },
              ],
              checkpoint: {
                question: `1 件红上衣去配 ${pants} 条裤子或 1 条裙子，有几种搭配？`,
                options: [`${bottoms - 1} 种`, `${bottoms} 种`, `${bottoms + 1} 种`],
                correctIndex: 1,
                feedbackCorrect: `对啦！${pants} + 1 = ${bottoms} 种，这就是“分类相加”（加法原理）！`,
                feedbackWrong: `裤子有 ${pants} 条、裙子有 1 条，都能和红上衣搭配，一共几条线？`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "pairing",
                annotation: `先只看第一件红上衣，数一数能连出几条搭配线？`,
                leftItems,
                rightItems,
                revealedCount: bottoms,
              },
            },
            {
              step: 3,
              tag: "分步扩展",
              title: `每件上衣都有 ${bottoms} 种配法，${tops} 件上衣呢？`,
              narration: `红上衣能连出 ${bottoms} 条线，剩下的每一件上衣也都一模一样，各连出 ${bottoms} 条线！要算总共有多少种搭配，该用加法还是乘法？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每件上衣配法", value: `${bottoms} 种`, tone: "teal" },
                { label: "总搭配数", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `${tops} 件上衣，每件各有 ${bottoms} 种下装配法，一共有多少种搭配？`,
                options: [`${total - bottoms} 种`, `${total} 种`, `${total + bottoms} 种`],
                correctIndex: 1,
                feedbackCorrect: `答对了！${tops} × ${bottoms} = ${total} 种，分两步完成一件事用乘法原理！`,
                feedbackWrong: `每件上衣都有 ${bottoms} 种配法，${tops} 件上衣就是 ${tops} 个 ${bottoms} 相加，要用乘法！`,
              },
              sceneState: {
                kind: "combo-visual",
                mode: "pairing",
                annotation: `把每件上衣的 ${bottoms} 条线都连起来：${tops} 个 ${bottoms} 是多少？`,
                leftItems,
                rightItems,
                revealedCount: total,
              },
            },
            {
              step: 4,
              tag: "按类验算",
              title: "换一种分法验证：先配裤子 + 再配裙子！",
              narration: `也可以按“穿裤子”和“穿裙子”分两大类：配裤子有 ${tops} × ${pants} = ${tops * pants} 种，配裙子有 ${tops} × 1 = ${tops} 种，合起来 ${tops * pants} + ${tops} = ${total} 种，结果完全一致！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "配裤子 / 配裙子", value: `${tops * pants} / ${tops} 种`, tone: "teal" },
                { label: "合计搭配", value: `${total} 种`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pairing",
                annotation: `验算一致：${tops}×${pants} + ${tops}×1 = ${total} 种 ✓`,
                leftItems,
                rightItems,
                revealedCount: total,
              },
            },
            {
              step: 5,
              tag: "总结口诀",
              title: `揭晓答案：共有 ${total} 种不同搭配！`,
              narration: `记住计数世界的两大黄金法则：分类相加、分步相乘！`,
              tipTitle: "加乘原理黄金口诀",
              tipBody: "分类相加（每一类都能独立搞定），分步相乘（步步连完才算搞定）！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "下装选法", value: `${bottoms} 种`, tone: "teal" },
                { label: "总搭配数", value: `${total} 种`, tone: "coral" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "pairing",
                annotation: `${tops} × (${pants} + 1) = ${total} 种搭配 ✓`,
                leftItems,
                rightItems,
                revealedCount: total,
              },
            },
          ],
        };
      },
    },
    {
      id: "forbidden-outfit",
      modeLabel: "经典变式 · 藏条件 · 含禁用搭配（排除与分类）",
      bookPart: "A版",
      tier: "standard",
      title: "红上衣不能配裙子：还剩多少种搭配？",
      subtitle: "当出现“某两个不能配在一起”的限制时，用排除法（总−禁）和分类法双路破解！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "有 3 件上衣（红、蓝、黄）、2 条裤子和 1 条裙子，每次选一件上衣配一条裤子或裙子。其中红上衣不能配裙子，共有多少种搭配？",
        formulas: [
          { id: "f1", latex: "\\text{无限制总数} = 3 \\times (2 + 1) = 9\\text{（种）}", comment: "先算不管限制时的全部搭配" },
          { id: "f2", latex: "\\text{合法搭配} = 9 - 1 = 8\\text{（种）}", comment: "减掉禁用的“红上衣 + 裙子”这 1 种" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "加了限制条件：红上衣不能配裙子！",
            narration:
              "和上一题几乎一样，但多了一条特殊规定：红上衣不能配裙子！想一想，这会让总搭配数比无限制时的 9 种少掉几种？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "上衣 / 下装", value: "3 件 / 3 件" },
              { label: "合法搭配", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "原始条件：3件上衣配2条裤子或1条裙子，红上衣不能配裙子",
              leftItems: ["红上衣", "蓝上衣", "黄上衣"],
              rightItems: ["裤子1", "裤子2", "裙子"],
              revealedCount: 0,
            },
          },
          {
            step: 2,
            tag: "思路一：排除法",
            title: "先连出全部 9 条线，再给禁用线打个红叉！",
            narration:
              "如果先不管限制，3 件上衣配 3 件下装一共有 3 × 3 = 9 种。现在把“红上衣 → 裙子”这一条违规连线划掉，被划掉的只有几条？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "无限制总数", value: "9 种", tone: "blue" },
              { label: "违规搭配", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "“红上衣不能配裙子”一共违背了几种搭配？",
              options: ["1 种", "2 种", "3 种"],
              correctIndex: 0,
              feedbackCorrect: "没错！只有“红上衣 + 裙子”这 1 条线违规，红上衣配两条裤子都是允许的！",
              feedbackWrong: "裙子只有 1 条，红上衣只有 1 件，所以“红上衣 + 裙子”只有 1 种搭配哦！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "全部 9 条连线中，把“红上衣 → 裙子”标上红叉 ✕",
              leftItems: ["红上衣", "蓝上衣", "黄上衣"],
              rightItems: ["裤子1", "裤子2", "裙子"],
              forbiddenPairs: [[0, 2]],
              revealedCount: 9,
            },
          },
          {
            step: 3,
            tag: "思路二：分类法",
            title: "换分类法验证：按上衣分两类，结果一样吗？",
            narration:
              "把受限制的“红上衣”单独算：它只能配 2 条裤子，有 2 种；剩下 2 件上衣（蓝、黄）不受限制，各有 3 种，共 2 × 3 = 6 种！算一算合起来是多少种？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "红上衣 / 其他两件", value: "2 种 / 6 种", tone: "teal" },
              { label: "合法总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "用排除法 9 − 1，或分类法 2 + 6，合法搭配共有多少种？",
              options: ["6 种", "7 种", "8 种"],
              correctIndex: 2,
              feedbackCorrect: "漂亮！两种方法都算出 8 种，一减一加互为验算！",
              feedbackWrong: "算一算 9 − 1 或 2 + 6 等于几？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "排除法：9 − 1 = ? ；分类法：红(2) + 蓝(3) + 黄(3) = ?",
              leftItems: ["红上衣", "蓝上衣", "黄上衣"],
              rightItems: ["裤子1", "裤子2", "裙子"],
              forbiddenPairs: [[0, 2]],
              revealedCount: 9,
            },
          },
          {
            step: 4,
            tag: "方法对比",
            title: "什么时候用排除法，什么时候用分类法？",
            narration:
              "禁用条件很少（比如只禁 1–2 种）时，用“总数 − 禁用”最快；如果限制牵扯多件衣服，就把“特殊对象单独分类”最稳妥！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "排除法", value: "9 − 1 = 8 ✓", tone: "teal" },
              { label: "分类法", value: "2 + 6 = 8 ✓", tone: "blue" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "8 条实线合法搭配 + 1 条红叉禁用线 = 9 条总数 ✓",
              leftItems: ["红上衣", "蓝上衣", "黄上衣"],
              rightItems: ["裤子1", "裤子2", "裙子"],
              forbiddenPairs: [[0, 2]],
              revealedCount: 9,
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：共有 8 种合法搭配！",
            narration:
              "正难则反（排除法）和特殊优先（分类法）是高年级排列组合最常用的两把利剑！",
            tipTitle: "限制搭配双法口诀",
            tipBody: "限制少，用排除（总数减违规）；限制多，分类算（特殊对象单独算）！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "合法搭配", value: "8 种", tone: "coral" },
              { label: "排除违规", value: "1 种", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "3 × 3 − 1 = 8 种搭配 ✓",
              leftItems: ["红上衣", "蓝上衣", "黄上衣"],
              rightItems: ["裤子1", "裤子2", "裙子"],
              forbiddenPairs: [[0, 2]],
              revealedCount: 9,
            },
          },
        ],
      }),
    },
    {
      id: "zero-digit-3num",
      modeLabel: "经典变式 · 藏条件 · 含 0 组无重复三位数",
      bookPart: "A版",
      tier: "standard",
      title: "用 0、2、5、8 组成无重复的三位数，共有几个？",
      subtitle: "最高位百位不能放 0！记住“特殊位置优先安排”的铁律。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用数字卡片 0、2、5、8 组成没有重复数字的三位数，一共可以组成多少个不同的三位数？",
        formulas: [
          { id: "f1", latex: "\\text{百位选法} = 3\\text{（种，不能为 0）}", comment: "先安排最挑剔的百位：只能选 2、5、8" },
          { id: "f2", latex: "\\text{十位选法} = 3\\text{（种）}，\\quad \\text{个位选法} = 2\\text{（种）}", comment: "0 回到候选池，剩下 3 张选十位、2 张选个位" },
          { id: "f3", latex: "\\text{总数} = 3 \\times 3 \\times 2 = 18\\text{（个）}", comment: "分三步填完三个数位：分步相乘" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "4 张数字卡片里有 0！哪个位置最“挑剔”？",
            narration:
              "这次变成了数字卡片组数：用 0、2、5、8 摆三位数且数字不重复。注意卡片里藏着捣蛋鬼“0”——0 不能放在哪一位上？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "可用卡片", value: "0、2、5、8" },
              { label: "可组三位数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始条件：用 0、2、5、8 摆无重复三位数，百位不能为 0",
              cards: [
                { id: "c0", text: "0（不能放百位）", tone: "coral" },
                { id: "c2", text: "2", tone: "teal" },
                { id: "c5", text: "5", tone: "teal" },
                { id: "c8", text: "8", tone: "teal" },
              ],
              rows: [
                { label: "百位 → 十位 → 个位", badge: "? × ? × ?" },
              ],
            },
          },
          {
            step: 2,
            tag: "特殊位置优先",
            title: "先定百位（3 种），那么十位还剩几种选法？",
            narration:
              "百位不能放 0，只能从 2、5、8 里选 1 张（3 种）。选走 1 张后，千万别忘“0”现在可以上场啦！十位一共有几张卡片可以选？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "百位选法", value: "3 种", tone: "teal" },
              { label: "十位选法", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "百位用掉 1 张非零卡片后，十位还有几种选法？",
              options: ["2 种", "3 种", "4 种"],
              correctIndex: 1,
              feedbackCorrect: "太敏锐了！原本 4 张用掉 1 张，还剩 3 张（包含 0），所以十位有 3 种！",
              feedbackWrong: "别把 0 给丢掉哦！十位是可以放 0 的，4 张用掉 1 张还剩几张？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "百位 3 种选法确定后，0 重新加入十位候选池！",
              cards: [
                { id: "b", text: "百位：3 种", tone: "teal" },
                { id: "s", text: "十位：? 种", tone: "coral" },
                { id: "g", text: "个位：? 种", tone: "muted" },
              ],
              rows: [
                { label: "假设百位选了 2，剩下 0、5、8 三张", badge: "十位有 ? 种", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "填完三步",
            title: "百位 3 种、十位 3 种、个位 2 种，一共有几个？",
            narration:
              "百位和十位一共用掉 2 张卡片，个位自然还剩 2 张（2 种）。分三步依次放好卡片才组成一个三位数，用乘法原理算一算总数吧！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "三位选法", value: "3 × 3 × 2" },
              { label: "三位数总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "一共可以组成多少个没有重复数字的三位数？",
              options: ["12 个", "18 个", "24 个"],
              correctIndex: 1,
              feedbackCorrect: "全对！3 × 3 × 2 = 18 个，比不限 0 的 4 × 3 × 2 = 24 个少了 0 开头的 6 个！",
              feedbackWrong: "算一算 3 × 3 = 9，9 × 2 是多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "分步相乘：百位 3 × 十位 3 × 个位 2 = ?",
              cards: [
                { id: "b", text: "百位：3 种", tone: "teal" },
                { id: "s", text: "十位：3 种", tone: "blue" },
                { id: "g", text: "个位：2 种", tone: "coral" },
              ],
              rows: [
                { label: "2 开头：205, 208, 250, 258, 280, 285", badge: "6 个", active: true },
                { label: "5 开头 / 8 开头 各有同样多", badge: "各 6 个" },
              ],
            },
          },
          {
            step: 4,
            tag: "树形验证",
            title: "按百位分类验算：2、5、8 开头各有 6 个！",
            narration:
              "2 开头正好能列出 6 个（205、208、250、258、280、285），5 开头和 8 开头也各有 6 个，6 + 6 + 6 = 18 个，一个不多一个不少！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "每类开头", value: "6 个", tone: "teal" },
              { label: "总计", value: "18 个", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "2开头(6个) + 5开头(6个) + 8开头(6个) = 18个 ✓",
              rows: [
                { label: "2 开头：205, 208, 250, 258, 280, 285", badge: "6 个", active: true },
                { label: "5 开头：502, 508, 520, 528, 580, 582", badge: "6 个", active: true },
                { label: "8 开头：802, 805, 820, 825, 850, 852", badge: "6 个", active: true },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：一共可以组成 18 个三位数！",
            narration:
              "见到含 0 组数，牢记先安顿百位，再让 0 归队选十位！",
            tipTitle: "含 0 组数口诀",
            tipBody: "最高位最挑剔，0 不能站最前面；特殊位置先安排，剩下卡片再连乘！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "百×十×个", value: "3 × 3 × 2", tone: "teal" },
              { label: "总个数", value: "18 个", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "3 × 3 × 2 = 18 个无重复三位数 ✓",
              cards: [
                { id: "b", text: "百位 3", tone: "teal" },
                { id: "s", text: "十位 3", tone: "blue" },
                { id: "g", text: "个位 2", tone: "coral" },
                { id: "t", text: "共 18 个", tone: "coral" },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "multi-stage-routes",
      modeLabel: "拓展拔高 · 多过程 · 分段路线加乘混合",
      bookPart: "B版",
      tier: "challenge",
      title: "从 A 地到 C 地：走中转站 B 或直达，共有几条路？",
      subtitle: "先按路线大类切分，类内分步用乘法，类间合并用加法。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "从学校 A 到公园 C 有两类走法：第一类先到书店 B 再去公园 C（A 到 B 有 3 条路，B 到 C 有 4 条路）；第二类不经过书店，从 A 直接到 C 有 2 条直达小路。从 A 到 C 一共有多少种不同走法？",
        formulas: [
          { id: "f1", latex: "\\text{经过 B（分步）} = 3 \\times 4 = 12\\text{（种）}", comment: "先 A→B 再 B→C，两步连走用乘法" },
          { id: "f2", latex: "\\text{总走法（分类）} = 12 + 2 = 14\\text{（种）}", comment: "经 B 或直达两类互不重复，用加法" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "有中转路线又有直达路线，先加还是先乘？",
            narration:
              "这次把加法原理和乘法原理混在了一起！从 A 去 C 可以走 A→B→C，也可以走 A→C 直达。想一想：这两大类走法之间该用加法还是乘法？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "A→B→C", value: "3 条 + 4 条" },
              { label: "A→C 直达", value: "2 条", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "两类方案：方案一经过 B（3条再4条），方案二直达 C（2条）",
              rows: [
                { label: "第一类：A → B（3 条）→ C（4 条）", badge: "? 种" },
                { label: "第二类：A → C（直达）", badge: "2 种" },
              ],
            },
          },
          {
            step: 2,
            tag: "先算第一类",
            title: "经过 B 的路线分两步：3 条配 4 条有几种？",
            narration:
              "走第一类路线必须先完成 A→B（3 种），再完成 B→C（4 种），两步都走完才到达公园 C，所以类内用乘法！算算第一类有几种走法？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "第一类走法", value: "?", tone: "coral" },
              { label: "第二类走法", value: "2 种", tone: "teal" },
            ],
            checkpoint: {
              question: "从 A 经过 B 到 C 一共有多少种不同走法？",
              options: ["7 种", "12 种", "14 种"],
              correctIndex: 1,
              feedbackCorrect: "答对了！分两步走要用乘法：3 × 4 = 12 种（千万别算成 3 + 4 = 7 哦！）",
              feedbackWrong: "选定 A→B 的 1 条路后，B→C 都有 4 条可选，3 条就是 3 × 4！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "pairing",
              annotation: "第一类 A→B→C：3 条前段路 × 4 条后段路 = ?",
              leftItems: ["A→B 路1", "A→B 路2", "A→B 路3"],
              rightItems: ["B→C 路1", "B→C 路2", "B→C 路3", "B→C 路4"],
              revealedCount: 12,
            },
          },
          {
            step: 3,
            tag: "再合并两类",
            title: "经 B 有 12 种，直达有 2 种，合起来一共几种？",
            narration:
              "经过 B 的 12 种和直接走小路的 2 种，各自都能直接到达公园 C，不会同时走两条路。把两大类合起来，该用加法还是乘法？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "经 B 走法", value: "12 种", tone: "teal" },
              { label: "总走法", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从 A 到 C 一共有多少种不同走法？",
              options: ["14 种", "24 种", "9 种"],
              correctIndex: 0,
              feedbackCorrect: "太棒了！两类各自独立完成任务，所以是 12 + 2 = 14 种，不是 12 × 2！",
              feedbackWrong: "直达和经 B 是“二选一”的分类关系，要用加法 12 + 2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "两类各自独立到达 C：12 种 + 2 种 = ?",
              rows: [
                { label: "第一类：A → B → C", badge: "3 × 4 = 12 种", active: true },
                { label: "第二类：A → C 直达", badge: "2 种", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "防错辨析",
            title: "为什么不是 3 × 4 × 2 = 24？",
            narration:
              "如果乘了 2，就变成“先走完 A→B→C，再顺便走一遍直达路”，那怎么可能呢！记住：一步到位用加，连环接力用乘。",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "连环接力(×)", value: "3 × 4 = 12", tone: "blue" },
              { label: "独立分类(+)", value: "12 + 2 = 14", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "先分类（加），再分步（乘）：3 × 4 + 2 = 14 种 ✓",
              cards: [
                { id: "c1", text: "经 B：12 种", tone: "teal" },
                { id: "c2", text: "直达：2 种", tone: "blue" },
                { id: "c3", text: "总计 14 种", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：从 A 到 C 共有 14 种走法！",
            narration:
              "以后遇到更复杂的地图路线，只要先按大方向分类，每类里分步相乘，最后全部相加，绝不会乱！",
            tipTitle: "加乘混合口诀",
            tipBody: "先分类再分步：类内连环用乘法，类间汇合用加法！（相关母题：四年级标数法）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "经 B / 直达", value: "12 种 / 2 种", tone: "teal" },
              { label: "全部走法", value: "14 种", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "3 × 4 + 2 = 14 种走法 ✓",
              rows: [
                { label: "第一类：A → B → C", badge: "12 种", active: true },
                { label: "第二类：A → C 直达", badge: "2 种", active: true },
                { label: "合计总走法", badge: "14 种 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "adjacent-coloring",
      modeLabel: "拓展拔高 · 跨模型 · 链式区域相邻不同色涂色",
      bookPart: "B版",
      tier: "challenge",
      title: "4 块相连彩旗用 3 种颜色涂，相邻不同色有几种涂法？",
      subtitle: "把涂色转化为从左到右逐格选色的乘法原理，为高年级地图染色打底！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "把排成一排的 4 块相连区域（①—②—③—④）涂上红、黄、蓝 3 种颜色，要求相邻两块区域的颜色不能相同（颜色可以重复使用）。一共有多少种不同的涂法？",
        formulas: [
          { id: "f1", latex: "\\text{①号区域} = 3\\text{（种颜色任选）}", comment: "第 1 块没有相邻已涂块，3 种全可选" },
          { id: "f2", latex: "\\text{②、③、④号各} = 2\\text{（种，避开左边那块）}", comment: "后面每一块只需和紧挨着的左边不同色" },
          { id: "f3", latex: "\\text{总涂法} = 3 \\times 2 \\times 2 \\times 2 = 24\\text{（种）}", comment: "四步涂完：分步相乘" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "相邻不同色，但隔开可以同色！从哪一块开始涂？",
            narration:
              "有红、黄、蓝 3 种颜料，给排成一排的 ①—②—③—④ 四块涂色，只要求挨在一起的两块不同色。如果从最左边的 ① 号开始依次往右涂，① 号有几种选法？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "可用颜色", value: "红、黄、蓝 (3种)" },
              { label: "总涂法", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始条件：4 块相连区域，3 种颜色，相邻不同色",
              cards: [
                { id: "r1", text: "①号：?", tone: "muted" },
                { id: "r2", text: "②号：?", tone: "muted" },
                { id: "r3", text: "③号：?", tone: "muted" },
                { id: "r4", text: "④号：?", tone: "muted" },
              ],
            },
          },
          {
            step: 2,
            tag: "逐块分析",
            title: "①号有 3 种选法；涂完①号后，②号和③号各有几种？",
            narration:
              "①号随便涂，有 3 种；②号不能和①号同色，所以只剩 2 种。关键问题来了：③号不能和②号同色，但可以和①号同色！那么③号有几种选法？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "①号 / ②号", value: "3 种 / 2 种", tone: "teal" },
              { label: "③号选法", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "③号只需避开左边②号的颜色，它可以选几种颜色？",
              options: ["1 种", "2 种", "3 种"],
              correctIndex: 1,
              feedbackCorrect: "太清醒了！①号的颜色可以再次使用，③号只避开②号的 1 种，所以有 3 − 1 = 2 种！",
              feedbackWrong: "③号和①号没挨着，可以用①号的颜色，只要不和②号撞色就行！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "②号避开①号(2种)，③号只需避开②号，有几种？",
              cards: [
                { id: "r1", text: "①号：3 种", tone: "teal" },
                { id: "r2", text: "②号：2 种", tone: "blue" },
                { id: "r3", text: "③号：? 种", tone: "coral" },
                { id: "r4", text: "④号：? 种", tone: "muted" },
              ],
            },
          },
          {
            step: 3,
            tag: "连乘求总",
            title: "四块分别是 3、2、2、2 种，一共多少种涂法？",
            narration:
              "④号同样只需避开③号，也有 2 种选法。把四块按顺序全部涂完才算完成一幅画，用乘法原理连乘起来！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "四块选法", value: "3 × 2 × 2 × 2" },
              { label: "总涂法", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "4 块区域一共有多少种不同的涂法？",
              options: ["12 种", "18 种", "24 种"],
              correctIndex: 2,
              feedbackCorrect: "全对！3 × 2 × 2 × 2 = 24 种！",
              feedbackWrong: "逐步连乘：3 × 2 = 6，6 × 2 = 12，12 × 2 = ?",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "四步连乘：3 × 2 × 2 × 2 = ?",
              cards: [
                { id: "r1", text: "①号：3 种", tone: "teal" },
                { id: "r2", text: "②号：2 种", tone: "blue" },
                { id: "r3", text: "③号：2 种", tone: "blue" },
                { id: "r4", text: "④号：2 种", tone: "coral" },
              ],
            },
          },
          {
            step: 4,
            tag: "思考延伸",
            title: "如果变成 5 块一排，只要再乘一个 2！",
            narration:
              "每往右多接 1 块区域，只要避开紧挨着的前 1 块，选法就乘 2。注意如果是“首尾围成一圈”的环形涂色，最后一块还要避开第 1 块，到五年级就要分类讨论啦！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "4 块涂法", value: "24 种", tone: "coral" },
              { label: "若加到 5 块", value: "48 种", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "一排涂色：首格 n 种，后面每格 (n−1) 种 ✓",
              rows: [
                { label: "示例涂法 1：红 — 黄 — 红 — 蓝", badge: "允许隔块同色", active: true },
                { label: "示例涂法 2：红 — 黄 — 蓝 — 黄", badge: "相邻不同色 ✓", active: true },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：共有 24 种不同涂法！",
            narration:
              "涂色问题看似是画画，本质依然是分步乘法原理，按顺序一块一块涂就能不重不漏！",
            tipTitle: "一排涂色口诀",
            tipBody: "从头到尾顺序涂，第一块全选，后面每块只避开紧挨着的邻居！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "连乘算式", value: "3×2×2×2", tone: "teal" },
              { label: "总涂法", value: "24 种", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "3 × 2 × 2 × 2 = 24 种涂法 ✓",
              cards: [
                { id: "r1", text: "① 3种", tone: "teal" },
                { id: "r2", text: "② 2种", tone: "blue" },
                { id: "r3", text: "③ 2种", tone: "blue" },
                { id: "r4", text: "④ 2种 → 24", tone: "coral" },
              ],
            },
          },
        ],
      }),
    },
  ],
};
