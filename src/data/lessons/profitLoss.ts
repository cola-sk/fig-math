import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const profitLossLesson: MathLesson = {
  id: "profit-loss",
  chapterId: "02-profit-loss",
  chapterTitle: "转化思维 · 分配问题",
  grade: 4,
  gradeLabel: "四年级",
  weekLabel: "思维第 3 讲",
  title: "盈亏问题（两次分配找差额）",
  summary:
    "同样一批东西分两次发：多出来的叫「盈」，不够的叫「亏」。比较两次发出去的总差额和每人差额，除法一下就求出人数！",
  engine: "segment-bar",
  keywords: ["盈亏问题", "一盈一亏", "双盈", "双亏", "两次分配"],
  editionMappings: EDITION_MAPPINGS["profit-loss"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 一盈一亏",
      bookPart: "A版",
      tier: "base",
      title: "小朋友分苹果（一盈一亏）",
      subtitle: "一次多出、一次不够，两次一共相差「盈 + 亏」",
      defaultParams: { kids: 4, perDiff: 2, surplus: 5 },
      paramDefs: [
        { key: "kids", label: "小朋友人数", min: 4, max: 7, step: 1, unit: "人" },
        { key: "perDiff", label: "第二次每人多分", min: 2, max: 3, step: 1, unit: "个" },
        { key: "surplus", label: "第一次多出（盈）", min: 2, max: 6, step: 1, unit: "个" },
      ],
      build: (params) => {
        const kids = params.kids ?? 4;
        const surplus = params.surplus ?? 5;
        const perDiff = params.perDiff ?? 2;
        const per1 = 4;
        const per2 = per1 + perDiff;
        const realSurplus = Math.min(surplus, kids * perDiff - 1);
        const realDeficit = kids * perDiff - realSurplus;
        const totalApples = kids * per1 + realSurplus;

        return {
          problemStatement: `老师给小朋友分苹果。如果每人分 ${per1} 个，还多出 ${realSurplus} 个；如果每人分 ${per2} 个，就还差 ${realDeficit} 个。请问一共有多少名小朋友？多少个苹果？`,
          formulas: [
            {
              id: "pl-1",
              latex: `${realSurplus} + ${realDeficit} = ${kids * perDiff}\\text{ (个)}`,
              comment: "两次分配需要的苹果总差额（盈 + 亏）",
            },
            {
              id: "pl-2",
              latex: `${per2} - ${per1} = ${perDiff}\\text{ (个)}`,
              comment: "第二次每人比第一次多分几个",
            },
            {
              id: "pl-3",
              latex: `${kids * perDiff} \\div ${perDiff} = ${kids}\\text{ (人)}`,
              comment: "总差额 ÷ 每人差额 = 小朋友人数",
            },
            {
              id: "pl-4",
              latex: `${kids} \\times ${per1} + ${realSurplus} = ${totalApples}\\text{ (个)}`,
              comment: "代入第一种方案求出苹果总数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "对比方案",
              title: "两次分苹果，为什么一次多、一次不够？",
              narration: `苹果总数和人数都没变！方案一每人拿 ${per1} 个多出 ${realSurplus} 个，方案二每人拿 ${per2} 个却差 ${realDeficit} 个。想一想，从方案一变成方案二，每个小朋友手里多了几个苹果？`,
              tipTitle: "盈亏切入点",
              tipBody: "抓住「每个人的变化量」和「总数量的变化量」，两者一除就是人数！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "方案一", value: `每人 ${per1} 多 ${realSurplus}` },
                { label: "方案二", value: `每人 ${per2} 差 ${realDeficit}` },
                { label: "每人相差", value: "? 个", tone: "coral" },
                { label: "小朋友人数", value: "? 人" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: "对比两次分苹果：蓝条代表发给人的，虚线代表多出或缺少",
                rows: [
                  {
                    id: "plan1",
                    label: "方案一",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}个`,
                    extraValue: realSurplus,
                    extraLabel: `多 ${realSurplus} 个`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "plan2",
                    label: "方案二",
                    color: "coral",
                    parts: 1,
                    partLabel: `每人${per2}个`,
                    extraValue: realDeficit,
                    extraLabel: `还差 ${realDeficit} 个`,
                    extraState: "detached",
                    visualTotalRatio: 0.9,
                  },
                ],
              },
            },
            {
              tag: "算每人差",
              title: "每个小朋友多发几个，就需要多准备多少个苹果？",
              narration: `把方案一多出来的 ${realSurplus} 个苹果发下去还不够，还要再补进 ${realDeficit} 个，才能让每人从 ${per1} 个涨到 ${per2} 个！先算一算：两次分配，总共多需要了几个苹果？`,
              activeFormulaIndices: [1],
              liveStats: [
                { label: "每人多分", value: `${perDiff} 个`, tone: "teal" },
                { label: "发掉余数", value: `${realSurplus} 个` },
                { label: "还需补进", value: `${realDeficit} 个` },
                { label: "两次总差额", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把多出的 ${realSurplus} 个发掉，再补进缺少的 ${realDeficit} 个，一共多需要几个苹果？`,
                kids * perDiff,
                " 个",
                `一多一少距离合起来是相加：${realSurplus} + ${realDeficit} = ${kids * perDiff} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: "用掉多出的苹果 + 补上缺少的苹果 = 两次总差额",
                rows: [
                  {
                    id: "plan1",
                    label: "现有总量",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}个`,
                    extraValue: realSurplus,
                    extraLabel: `+${realSurplus}(盈)`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "plan2",
                    label: "方案二需",
                    color: "coral",
                    parts: 1,
                    partLabel: `每人${per2}个`,
                    extraValue: realDeficit,
                    extraLabel: `还差${realDeficit}(亏)`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.9,
                  },
                ],
                diffGuide: {
                  label: `共差 ${realSurplus}+${realDeficit}`,
                  fromRow: 0,
                  toRow: 1,
                },
              },
            },
            {
              tag: "求出人数",
              title: `一共多需要 ${kids * perDiff} 个，每人多分 ${perDiff} 个，有几个人？`,
              narration: `现在最清楚啦！总共多发出去 ${kids * perDiff} 个苹果，而且每个小朋友都整整多拿了 ${perDiff} 个。算一算一共有多少名小朋友？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "两次总差额", value: `${kids * perDiff} 个`, tone: "coral" },
                { label: "每人多分", value: `${perDiff} 个`, tone: "blue" },
                { label: "小朋友人数", value: "? 人", tone: "coral" },
                { label: "苹果总数", value: "? 个" },
              ],
              checkpoint: numberCheckpoint(
                `总差额 ${kids * perDiff} 个，每人多分 ${perDiff} 个，一共有多少名小朋友？`,
                kids,
                " 人",
                `${kids * perDiff} ÷ ${perDiff} = ${kids} 名小朋友！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `把 ${kids * perDiff} 个差额按每人 ${perDiff} 个平均分`,
                rows: [
                  {
                    id: "diff",
                    label: "总差额",
                    color: "coral",
                    parts: kids,
                    partLabel: `每人+${perDiff}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "base",
                    label: "对应人数",
                    color: "teal",
                    parts: kids,
                    partLabel: "1人",
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `共 ${kids * perDiff} 个`, state: "adjusted" },
              },
            },
            {
              tag: "再求总数",
              title: `有 ${kids} 名小朋友，一共买了多少个苹果？`,
              narration: `人数算出来是 ${kids} 人！代回方案一：每人分 ${per1} 个，最后还多出 ${realSurplus} 个。算一算，苹果一共有多少个？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小朋友人数", value: `${kids} 人`, tone: "teal" },
                { label: "方案一", value: `${kids}×${per1} + ${realSurplus}` },
                { label: "苹果总数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${kids} 人每人分 ${per1} 个还多 ${realSurplus} 个，共有几个苹果？`,
                totalApples,
                " 个",
                `${kids} × ${per1} + ${realSurplus} = ${totalApples} 个苹果！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${kids} 个人每人先拿 ${per1} 个，加上多出的 ${realSurplus} 个`,
                rows: [
                  {
                    id: "apples",
                    label: "苹果总数",
                    color: "teal",
                    parts: kids,
                    partLabel: `${per1}个`,
                    extraValue: realSurplus,
                    extraLabel: `多 ${realSurplus} 个`,
                    extraState: "highlighted",
                    baseValue: per1,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: "共 ? 个", state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "用方案二交叉验算，口诀记牢！",
              narration: `答案是 ${kids} 名小朋友、${totalApples} 个苹果！用方案二检验：如果每人分 ${per2} 个，需要 ${kids} × ${per2} = ${kids * per2} 个，现有 ${totalApples} 个，正好还差 ${kids * per2} − ${totalApples} = ${realDeficit} 个，完全一致！`,
              tipTitle: "盈亏问题口诀",
              tipBody: "一盈一亏要相加，总差除以每人差；人数求完再代回，两种方案验不差！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "小朋友人数", value: `${kids} 人`, tone: "teal" },
                { label: "苹果总数", value: `${totalApples} 个`, tone: "coral" },
                { label: "方案二验算", value: `差 ${realDeficit} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：${kids} 人，共 ${totalApples} 个苹果`,
                rows: [
                  {
                    id: "p1",
                    label: "方案一",
                    color: "teal",
                    parts: kids,
                    partLabel: `${per1}`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus}`,
                    extraState: "highlighted",
                    baseValue: per1,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "p2",
                    label: "方案二",
                    color: "coral",
                    parts: kids,
                    partLabel: `${per2}`,
                    baseValue: per2,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `${totalApples} 个苹果`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 双盈问题",
      bookPart: "A版",
      tier: "standard",
      title: "双盈问题分糖果",
      subtitle: "两次分配都多出来了！为什么这次的总差是「大盈 − 小盈」？",
      defaultParams: { kids: 5, perDiff: 2, smallSurplus: 2 },
      paramDefs: [
        { key: "kids", label: "小朋友人数", min: 4, max: 8, step: 1, unit: "人" },
        { key: "perDiff", label: "每人多分糖数", min: 2, max: 3, step: 1, unit: "颗" },
        { key: "smallSurplus", label: "第二次还多（小盈）", min: 1, max: 5, step: 1, unit: "颗" },
      ],
      build: (params) => {
        const kids = params.kids ?? 5;
        const perDiff = params.perDiff ?? 2;
        const smallSurplus = params.smallSurplus ?? 2;
        const per1 = 3;
        const per2 = per1 + perDiff;
        const totalDiff = kids * perDiff;
        const bigSurplus = smallSurplus + totalDiff;
        const totalCandies = kids * per1 + bigSurplus;

        return {
          problemStatement: `阿姨给小朋友分糖果。如果每人分 ${per1} 颗，多出 ${bigSurplus} 颗；如果每人分 ${per2} 颗，还是多出 ${smallSurplus} 颗。请问有几名小朋友？一共有多少颗糖果？`,
          formulas: [
            {
              id: "pl-v1-1",
              latex: `${bigSurplus} - ${smallSurplus} = ${totalDiff}\\text{ (颗)}`,
              comment: "大盈 − 小盈 = 两次多发出去的糖果",
            },
            {
              id: "pl-v1-2",
              latex: `${per2} - ${per1} = ${perDiff}\\text{ (颗)}`,
              comment: "每人多分的糖果数",
            },
            {
              id: "pl-v1-3",
              latex: `${totalDiff} \\div ${perDiff} = ${kids}\\text{ (人)}`,
              comment: "求出小朋友人数",
            },
            {
              id: "pl-v1-4",
              latex: `${kids} \\times ${per1} + ${bigSurplus} = ${totalCandies}\\text{ (颗)}`,
              comment: "求出糖果总数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清双盈",
              title: "两次都多出来了，这回是「盈 + 盈」还是「盈 − 盈」？",
              narration: `第一次每人 ${per1} 颗剩 ${bigSurplus} 颗，第二次每人多拿了 ${perDiff} 颗（变成 ${per2} 颗），袋子里还剩 ${smallSurplus} 颗。猜一猜：多发出去的糖，是两个盈相加还是相减？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "方案一", value: `每人${per1}剩${bigSurplus}` },
                { label: "方案二", value: `每人${per2}剩${smallSurplus}` },
                { label: "发掉的差额", value: "? 颗", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: "两次都有剩余：看看多发给小朋友的那部分去哪了？",
                rows: [
                  {
                    id: "s1",
                    label: "方案一发出",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}颗`,
                    extraValue: bigSurplus,
                    extraLabel: `剩 ${bigSurplus} 颗`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "s2",
                    label: "方案二发出",
                    color: "coral",
                    parts: 1,
                    partLabel: `每人${per2}颗`,
                    extraValue: smallSurplus,
                    extraLabel: `剩 ${smallSurplus} 颗`,
                    extraState: "normal",
                    visualTotalRatio: 0.88,
                  },
                ],
              },
            },
            {
              tag: "求总差额",
              title: `原来剩 ${bigSurplus} 颗，发完还剩 ${smallSurplus} 颗，多发了几颗？`,
              narration: `因为袋子里最后还留着 ${smallSurplus} 颗没发出去，所以从第一次剩的 ${bigSurplus} 颗里，真正拿出来补给小朋友的只有一部分！算一算发出了几颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "大盈", value: `${bigSurplus} 颗` },
                { label: "小盈", value: `${smallSurplus} 颗` },
                { label: "多发出总数", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `原来剩 ${bigSurplus} 颗，多发之后还剩 ${smallSurplus} 颗，一共多发出去几颗？`,
                totalDiff,
                " 颗",
                `同为「盈」要相减：${bigSurplus} − ${smallSurplus} = ${totalDiff} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `大盈 ${bigSurplus} 颗去掉还留着的 ${smallSurplus} 颗 = 多发出去的糖`,
                rows: [
                  {
                    id: "s1",
                    label: "方案一余糖",
                    color: "coral",
                    parts: 1,
                    partLabel: `多发 ? 颗`,
                    extraValue: smallSurplus,
                    extraLabel: `仍剩 ${smallSurplus}`,
                    extraState: "faded",
                    visualTotalRatio: 0.88,
                  },
                  {
                    id: "s2",
                    label: "方案二余糖",
                    color: "teal",
                    parts: 1,
                    partLabel: `仍剩 ${smallSurplus} 颗`,
                    visualTotalRatio: 0.35,
                  },
                ],
              },
            },
            {
              tag: "求人数",
              title: `多发 ${totalDiff} 颗，每人多分 ${perDiff} 颗，有多少人？`,
              narration: `总共多发出 ${totalDiff} 颗糖果，每位小朋友比原来多得了 ${per2} − ${per1} = ${perDiff} 颗。算一算共有几名小朋友？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "多发出总数", value: `${totalDiff} 颗`, tone: "coral" },
                { label: "每人多分", value: `${perDiff} 颗`, tone: "blue" },
                { label: "小朋友人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalDiff} 颗糖每人多分 ${perDiff} 颗，有多少名小朋友？`,
                kids,
                " 人",
                `${totalDiff} ÷ ${perDiff} = ${kids} 人！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${totalDiff} ÷ ${perDiff} = 小朋友人数`,
                rows: [
                  {
                    id: "diff",
                    label: "多发糖果",
                    color: "coral",
                    parts: kids,
                    partLabel: `+${perDiff}颗`,
                    visualTotalRatio: 0.85,
                  },
                ],
                totalBrace: { label: `共 ${totalDiff} 颗`, state: "adjusted" },
              },
            },
            {
              tag: "求糖果数",
              title: `有 ${kids} 名小朋友，一共买了多少颗糖果？`,
              narration: `算出有 ${kids} 名小朋友！按方案一算：每人 ${per1} 颗，多出 ${bigSurplus} 颗，一共有多少颗糖果？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小朋友人数", value: `${kids} 人`, tone: "teal" },
                { label: "糖果总数", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${kids} 人每人 ${per1} 颗还多 ${bigSurplus} 颗，共多少颗糖？`,
                totalCandies,
                " 颗",
                `${kids} × ${per1} + ${bigSurplus} = ${totalCandies} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `代回方案一求糖果总数`,
                rows: [
                  {
                    id: "all",
                    label: "糖果总数",
                    color: "teal",
                    parts: kids,
                    partLabel: `${per1}颗`,
                    extraValue: bigSurplus,
                    extraLabel: `盈 ${bigSurplus}`,
                    extraState: "highlighted",
                    baseValue: per1,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: "共 ? 颗", state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "双盈验算通过，记住「同向相减」规律！",
              narration: `${kids} 名小朋友，${totalCandies} 颗糖果！用方案二验算：${kids} × ${per2} = ${kids * per2} 颗，${totalCandies} − ${kids * per2} = ${smallSurplus} 颗，正好还剩 ${smallSurplus} 颗！`,
              tipTitle: "双盈双亏记法",
              tipBody: "一盈一亏相加算总差，双盈双亏相减算总差；总差除以每人差，人数立刻就出来！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "小朋友人数", value: `${kids} 人`, tone: "teal" },
                { label: "糖果总数", value: `${totalCandies} 颗`, tone: "coral" },
                { label: "方案二验算", value: `剩 ${smallSurplus} 颗`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `答案揭晓：${kids} 名小朋友，${totalCandies} 颗糖果`,
                rows: [
                  {
                    id: "all",
                    label: "糖果总数",
                    color: "teal",
                    parts: kids,
                    partLabel: `${per2}颗`,
                    extraValue: smallSurplus,
                    extraLabel: `盈 ${smallSurplus}`,
                    extraState: "highlighted",
                    baseValue: per2,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: `${totalCandies} 颗糖`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 转化条件",
      bookPart: "B版",
      tier: "challenge",
      title: "条件不统一，先转化为标准盈亏",
      subtitle: "有 2 人分得不一样多？先补齐成“每人同样多”！",
      defaultParams: { kids: 8, specialCount: 2 },
      paramDefs: [
        { key: "kids", label: "小朋友总人数", min: 6, max: 10, step: 1, unit: "人" },
        { key: "specialCount", label: "少分糖的人数", min: 2, max: 3, step: 1, unit: "人" },
      ],
      build: (params) => {
        const safeKids = Math.max(6, params.kids ?? 8);
        const specialCount = Math.min(3, Math.max(2, params.specialCount ?? 2));
        const per1 = 4;
        const per2 = 6;
        const specialGet = 3;
        const total = safeKids * per2 - specialCount * (per2 - specialGet);
        const realSurplus = total - safeKids * per1;
        const convertedDeficit = specialCount * (per2 - specialGet);
        const totalDiff = realSurplus + convertedDeficit;

        return {
          problemStatement: `小朋友分糖果：如果每人分 ${per1} 颗，会多出 ${realSurplus} 颗；如果其中 ${specialCount} 人每人分 ${specialGet} 颗，其余的人每人分 ${per2} 颗，就正好分完。请问共有多少名小朋友？多少颗糖？`,
          formulas: [
            {
              id: "pl-v2-1",
              latex: `${specialCount} \\times (${per2} - ${specialGet}) = ${convertedDeficit}\\text{ (颗)}`,
              comment: `把那 ${specialCount} 人也补成每人 ${per2} 颗，就变成“亏 ${convertedDeficit} 颗”`,
            },
            {
              id: "pl-v2-2",
              latex: `${realSurplus} + ${convertedDeficit} = ${totalDiff}\\text{ (颗)}`,
              comment: "转化为标准一盈一亏：总差 = 盈 + 亏",
            },
            {
              id: "pl-v2-3",
              latex: `${totalDiff} \\div (${per2} - ${per1}) = ${safeKids}\\text{ (人)}`,
              comment: "总差额 ÷ 每人差额 = 小朋友人数",
            },
            {
              id: "pl-v2-4",
              latex: `${safeKids} \\times ${per1} + ${realSurplus} = ${total}\\text{ (颗)}`,
              comment: "代入方案一求糖果总数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "发现难点",
              title: "方案二里大家分得不一样多，能直接套盈亏公式吗？",
              narration: `方案一每人都是 ${per1} 颗（多 ${realSurplus} 颗），但方案二里有 ${specialCount} 个人只分了 ${specialGet} 颗，其他人分了 ${per2} 颗！要想用盈亏法，必须把方案二也统一成「每人同样多」——你想让这 ${specialCount} 人都补成几颗？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "方案一", value: `每人 ${per1} 多 ${realSurplus}` },
                { label: "方案二", value: `${specialCount}人拿${specialGet}，其余${per2}` },
                { label: "转化后缺口", value: "? 颗", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: "方案二人数不齐！先补齐少数人，把它变成标准盈亏",
                rows: [
                  {
                    id: "p1",
                    label: "方案一",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}颗`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus} 颗`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "p2",
                    label: "方案二",
                    color: "coral",
                    parts: 1,
                    partLabel: `多数人${per2}，${specialCount}人仅${specialGet}`,
                    visualTotalRatio: 0.78,
                  },
                ],
              },
            },
            {
              tag: "统一标准",
              title: `把这 ${specialCount} 个人也补到每人 ${per2} 颗，糖果还够吗？`,
              narration: `原来方案二正好分完，现在要给那 ${specialCount} 个小朋友每人都补上 ${per2} − ${specialGet} = 3 颗，才会变成“所有人都是 ${per2} 颗”。算一算，这样一共会不够（亏）几颗糖？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "少分人数", value: `${specialCount} 人` },
                { label: "每人少拿", value: `${per2 - specialGet} 颗` },
                { label: "转化后变成", value: "亏 ? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `给 ${specialCount} 人每人补 ${per2 - specialGet} 颗，变成“每人 ${per2} 颗”时还差几颗糖？`,
                convertedDeficit,
                " 颗",
                `${specialCount} × ${per2 - specialGet} = ${convertedDeficit} 颗，所以变成了「每人 ${per2} 颗，亏 ${convertedDeficit} 颗」！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `把 ${specialCount} 人各补 ${per2 - specialGet} 颗 → 转化为“每人 ${per2} 颗，差 ? 颗”`,
                rows: [
                  {
                    id: "p1",
                    label: "方案一",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}颗`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus}`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "p2",
                    label: "补齐方案二",
                    color: "coral",
                    parts: 1,
                    partLabel: `全员${per2}颗`,
                    extraValue: convertedDeficit,
                    extraLabel: `亏 ? 颗`,
                    extraState: "detached",
                    visualTotalRatio: 0.9,
                  },
                ],
              },
            },
            {
              tag: "求总差额",
              title: `现在变成标准一盈（${realSurplus}）一亏（${convertedDeficit}），总差多少？`,
              narration: `太漂亮了！方案一「每人 ${per1} 颗多 ${realSurplus} 颗」，转化后的方案二「每人 ${per2} 颗差 ${convertedDeficit} 颗」。先算一算两次分配的总差额是多少颗？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "方案一盈", value: `${realSurplus} 颗` },
                { label: "方案二亏", value: `${convertedDeficit} 颗`, tone: "coral" },
                { label: "两次总差额", value: "? 颗", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `一盈 ${realSurplus} 颗、一亏 ${convertedDeficit} 颗，总差额是多少颗？`,
                totalDiff,
                " 颗",
                `一盈一亏相加：${realSurplus} + ${convertedDeficit} = ${totalDiff} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `标准一盈一亏：总差额 = ${realSurplus} + ${convertedDeficit}`,
                rows: [
                  {
                    id: "p1",
                    label: "方案一",
                    color: "teal",
                    parts: 1,
                    partLabel: `每人${per1}颗`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus}`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.72,
                  },
                  {
                    id: "p2",
                    label: "统一方案二",
                    color: "coral",
                    parts: 1,
                    partLabel: `每人${per2}颗`,
                    extraValue: convertedDeficit,
                    extraLabel: `亏 ${convertedDeficit}`,
                    extraState: "highlighted",
                    visualTotalRatio: 0.9,
                  },
                ],
              },
            },
            {
              tag: "求出人数",
              title: `总差 ${totalDiff} 颗，每人差 ${per2 - per1} 颗，有几人？`,
              narration: `统一之后，方案二每人比方案一多分 ${per2} − ${per1} = 2 颗，总差额是 ${totalDiff} 颗。算一算一共有多少名小朋友？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "两次总差", value: `${totalDiff} 颗` },
                { label: "每人差", value: "2 颗" },
                { label: "小朋友人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalDiff} 颗除以每人差 ${per2 - per1} 颗，共有几名小朋友？`,
                safeKids,
                " 人",
                `${totalDiff} ÷ ${per2 - per1} = ${safeKids} 人！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `总差 ${totalDiff} 颗 ÷ 每人差 2 颗 = 人数`,
                rows: [
                  {
                    id: "kids",
                    label: "总差额",
                    color: "coral",
                    parts: safeKids,
                    partLabel: "+2颗",
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: `共 ${totalDiff} 颗`, state: "adjusted" },
              },
            },
            {
              tag: "求糖果数",
              title: `共有 ${safeKids} 人，代回方案一求糖果总数！`,
              narration: `共有 ${safeKids} 名小朋友！每人分 ${per1} 颗还多 ${realSurplus} 颗，一共多少颗糖果？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "小朋友人数", value: `${safeKids} 人`, tone: "teal" },
                { label: "糖果总数", value: "? 颗", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${safeKids} × ${per1} + ${realSurplus} 等于多少颗糖果？`,
                total,
                " 颗",
                `${safeKids} × ${per1} + ${realSurplus} = ${total} 颗！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `代入方案一计算糖果总数`,
                rows: [
                  {
                    id: "total",
                    label: "糖果总数",
                    color: "teal",
                    parts: safeKids,
                    partLabel: `${per1}颗`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus}`,
                    extraState: "highlighted",
                    baseValue: per1,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: "共 ? 颗", state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "回代原题方案二验算，完胜转化题！",
              narration: `共有 ${safeKids} 名小朋友、${total} 颗糖果！检验原题方案二：${specialCount} 人分 ${specialGet} 颗是 ${specialCount * specialGet} 颗，其余 ${safeKids - specialCount} 人分 ${per2} 颗是 ${(safeKids - specialCount) * per2} 颗，加起来正好 ${total} 颗分完！`,
              tipTitle: "非标准盈亏转化口诀",
              tipBody: "每人分得不统一，补齐之后再对比；缺多少就记成亏，立刻变回标准题！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "小朋友人数", value: `${safeKids} 人`, tone: "teal" },
                { label: "糖果总数", value: `${total} 颗`, tone: "coral" },
                { label: "原题验算", value: `${total} 颗分完`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：${safeKids} 人，${total} 颗糖果`,
                rows: [
                  {
                    id: "total",
                    label: "糖果总数",
                    color: "teal",
                    parts: safeKids,
                    partLabel: `${per1}颗`,
                    extraValue: realSurplus,
                    extraLabel: `盈 ${realSurplus}`,
                    extraState: "highlighted",
                    baseValue: per1,
                    visualTotalRatio: 0.86,
                  },
                ],
                totalBrace: { label: `${total} 颗糖`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "double-loss",
      modeLabel: "经典变式 · 换问 · 双亏问题（大亏减小亏）",
      bookPart: "A版",
      tier: "standard",
      title: "每人分 5 个缺 4 个，每人分 7 个缺 16 个：共有几人几苹果？",
      subtitle: "补齐盈亏三大基础形态！两次都不够分时，总差是“大亏 − 小亏”！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "给小朋友分苹果：如果每人分 5 个，还缺 4 个；如果每人分 7 个，还缺 16 个。一共有多少名小朋友？多少个苹果？",
        formulas: [
          { id: "f1", latex: "\\text{总差} = 16 - 4 = 12\\text{（个）}", comment: "两次都不够（双亏）：缺口从 4 扩大到 16，多需要了 12 个" },
          { id: "f2", latex: "\\text{人数} = 12 \\div (7 - 5) = 6\\text{（名）}", comment: "每人多分 2 个，一共多需要 12 个 → 6 名小朋友" },
          { id: "f3", latex: "\\text{苹果数} = 6 \\times 5 - 4 = 26\\text{（个）}", comment: "按每人 5 个算需要 30 个，还缺 4 个所以实有 26 个" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "两次都不够分！这次是“双亏”，总差还能相加吗？",
            narration:
              "前面学过“一盈一亏”和“双盈”，这次迎来了第三种经典形态——双亏！每人分 5 个缺 4 个，改成每人分 7 个后缺口一下子扩大到了 16 个。想想看：从“缺 4 个”变成“缺 16 个”，第二次比第一次一共多需要了多少个苹果？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "两种方案", value: "每人5缺4 / 每人7缺16" },
              { label: "人数 / 苹果", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：每人5个缺4个，每人7个缺16个（两次都不够分！）",
              rows: [
                { id: "p1", label: "每人 5 个 (缺4)", color: "blue", parts: 1, partLabel: "实有 + 缺4", visualTotalRatio: 30 / 42 },
                { id: "p2", label: "每人 7 个 (缺16)", color: "coral", parts: 1, partLabel: "实有 + 缺16", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "求双亏总差",
            title: "每人多分 2 个，缺口从 4 涨到 16：一共多需要了几个苹果？",
            narration:
              "实有苹果数一动没动！第一种方案只要再借 4 个就够，第二种方案需要再借 16 个才够，说明第二种方案比第一种一共多需要了 16 − 4 = 12 个苹果！每人多分 7 − 5 = 2 个，那共有几名小朋友？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "总差 / 每人差", value: "12 个 / 2 个", tone: "teal" },
              { label: "小朋友人数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "总差是 16 − 4 = 12 个，每人多分 7 − 5 = 2 个，一共有几名小朋友？",
              options: ["6 名", "8 名", "10 名"],
              correctIndex: 0,
              feedbackCorrect: "太准了！12 ÷ 2 = 6 名小朋友！千万别算成 (16 + 4) ÷ 2 = 10 名哦！",
              feedbackWrong: "双亏总差是“大亏减小亏”：16 − 4 = 12，再除以每人差 7 − 5 = 2！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "对齐实有苹果：大亏(16) − 小亏(4) = 多需要的 12 个！",
              rows: [
                { id: "p1", label: "每人 5 个", color: "blue", parts: 1, partLabel: "实有苹果", extraValue: 4, extraLabel: "缺4", extraState: "faded", visualTotalRatio: 30 / 42 },
                { id: "p2", label: "每人 7 个", color: "coral", parts: 1, partLabel: "实有苹果", extraValue: 16, extraLabel: "缺16", extraState: "highlighted", visualTotalRatio: 1 },
              ],
              diffGuide: { label: "多需 12 个 ÷ 2 = ?", fromRow: 0, toRow: 1, highlight: true },
            },
          },
          {
            step: 3,
            tag: "反求苹果数",
            title: "有 6 名小朋友！每人分 5 个还缺 4 个，实际有多少个苹果？",
            narration:
              "注意“缺 4 个”说明手里的苹果比 6 × 5 = 30 个还少 4 个！算一算实际一共有多少个苹果？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "小朋友人数", value: "6 名", tone: "teal" },
              { label: "实际苹果数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "6 名小朋友，每人分 5 个还缺 4 个，一共有多少个苹果？",
              options: ["26 个", "30 个", "34 个"],
              correctIndex: 0,
              feedbackCorrect: "全对！6 × 5 − 4 = 26 个！",
              feedbackWrong: "每人 5 个需要 30 个，现在“还缺 4 个”，所以要比 30 少 4 个哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "6 × 5 = 30 个，还缺 4 个 → 实有 30 − 4 = ?",
              rows: [
                { id: "need", label: "每人 5 个需 30", color: "blue", parts: 6, partLabel: "5", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "用方案二验算",
            title: "代入第二种方案验算：6 × 7 = 42，42 − 26 = 16 个！",
            narration:
              "6 名小朋友每人分 7 个需要 42 个，手里有 26 个，正好还缺 42 − 26 = 16 个，双方案严丝合缝！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "小朋友人数", value: "6 名", tone: "teal" },
              { label: "苹果总数", value: "26 个 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "双方案验算：6×5−4 = 26，6×7−16 = 26 ✓",
              rows: [
                { id: "a", label: "实有 26 个", color: "teal", parts: 1, partLabel: "26 个苹果", visualTotalRatio: 26 / 42 },
                { id: "b", label: "每人 7 个需 42", color: "coral", parts: 1, partLabel: "26", extraValue: 16, extraLabel: "缺16", extraState: "faded", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：共有 6 名小朋友，26 个苹果！",
            narration:
              "盈亏三兄弟终于团圆啦：一盈一亏相加，双盈相减，双亏也是相减！",
            tipTitle: "盈亏三态总口诀",
            tipBody: "一盈一亏（盈+亏），双盈（大盈−小盈），双亏（大亏−小亏）；统统除以两次分配差！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "人数", value: "6 名", tone: "teal" },
              { label: "苹果数", value: "26 个", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "(16 − 4) ÷ (7 − 5) = 6 名，共 26 个苹果 ✓",
              rows: [
                { id: "res", label: "实有 26 个", color: "teal", parts: 1, partLabel: "6 名小朋友 · 26 个苹果", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "26 个苹果 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
