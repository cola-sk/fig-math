import type {
  DifficultyTier,
  EditionFilter,
  EditionId,
  GradeFilter,
  GradeNumber,
  MathLesson,
  TierFilter,
} from "../../types/lesson";
import { ageProblemLesson } from "./ageProblem";
import { areaCutShiftLesson } from "./areaCutShift";
import { averageProblemLesson } from "./averageProblem";
import { boatCurrentLesson } from "./boatCurrent";
import { chickenRabbitLesson } from "./chickenRabbit";
import { concentrationMixLesson } from "./concentrationMix";
import { countFiguresLesson } from "./countFigures";
import { countingPrincipleLesson } from "./countingPrinciple";
import { cowGrassLesson } from "./cowGrass";
import { cyclePatternLesson } from "./cyclePattern";
import { equalShareLesson } from "./equalShare";
import { fractionUnitLesson } from "./fractionUnit";
import { gaussSeriesLesson } from "./gaussSeries";
import { gcdLcmLesson } from "./gcdLcm";
import { geometryModelsLesson } from "./geometryModels";
import { gridPathLesson } from "./gridPath";
import { motionMeetLesson } from "./motionMeet";
import { oddEvenLesson } from "./oddEven";
import { perimeterShiftLesson } from "./perimeterShift";
import { pigeonholeLesson } from "./pigeonhole";
import { profitDiscountLesson } from "./profitDiscount";
import { profitLossLesson } from "./profitLoss";
import { queueOverlapLesson } from "./queueOverlap";
import { remainderCrtLesson } from "./remainderCrt";
import { restoreHalfLesson } from "./restoreHalf";
import { sequencePatternLesson } from "./sequencePattern";
import { smartCalcLesson } from "./smartCalc";
import { solidMirrorLesson } from "./solidMirror";
import { substitutionLesson } from "./substitution";
import { sumDiffLesson } from "./sumDiff";
import { sumMultipleLesson } from "./sumMultiple";
import { treePlantingLesson } from "./treePlanting";
import { unitRateLesson } from "./unitRate";
import { vennOverlapLesson } from "./vennOverlap";
import { verticalPuzzleLesson } from "./verticalPuzzle";
import { wellClimbLesson } from "./wellClimb";
import { workCoopLesson } from "./workCoop";

export const LESSONS: MathLesson[] = [
  equalShareLesson,
  oddEvenLesson,
  countFiguresLesson,
  queueOverlapLesson,
  wellClimbLesson,
  treePlantingLesson,
  vennOverlapLesson,
  sumDiffLesson,
  restoreHalfLesson,
  substitutionLesson,
  cyclePatternLesson,
  verticalPuzzleLesson,
  sequencePatternLesson,
  solidMirrorLesson,
  smartCalcLesson,
  sumMultipleLesson,
  gaussSeriesLesson,
  chickenRabbitLesson,
  ageProblemLesson,
  averageProblemLesson,
  unitRateLesson,
  countingPrincipleLesson,
  profitLossLesson,
  motionMeetLesson,
  perimeterShiftLesson,
  gcdLcmLesson,
  areaCutShiftLesson,
  gridPathLesson,
  boatCurrentLesson,
  workCoopLesson,
  cowGrassLesson,
  fractionUnitLesson,
  remainderCrtLesson,
  geometryModelsLesson,
  concentrationMixLesson,
  pigeonholeLesson,
  profitDiscountLesson,
];

export const VISIBLE_LESSONS: MathLesson[] = LESSONS;

export interface EditionMeta {
  id: EditionId;
  name: string;
  shortName: string;
  publisher: string;
  ready: boolean;
  description: string;
}

export const EDITION_CATALOG: EditionMeta[] = [
  {
    id: "doubanjiang",
    name: "《数学思维训练》（斗半匠）",
    shortName: "斗半匠思维训练",
    publisher: "二十一世纪出版社 · 思维母题编排",
    ready: true,
    description: "按整体、对应、集合、转化、代换、逆向与模型思维编排",
  },
  {
    id: "xueersi",
    name: "《学而思秘籍》",
    shortName: "学而思秘籍",
    publisher: "1–12 级螺旋培优体系",
    ready: true,
    description: "1–12 级模块化培优体系，螺旋上升拆解经典母题",
  },
  {
    id: "gaosi",
    name: "《高斯数学》（课本 + 导引）",
    shortName: "高斯数学",
    publisher: "高思 1–6 年级课本与导引七大模块",
    ready: true,
    description: "1–2 年级高思课本启蒙 + 3–6 年级高思导引兴趣/拓展/超越体系",
  },
  {
    id: "juyifansan",
    name: "《小学奥数举一反三》",
    shortName: "举一反三",
    publisher: "陕人教 · 经典专题周练",
    ready: true,
    description: "一例三练专题式编排，夯实举一反三迁移能力",
  },
  {
    id: "keben",
    name: "《从课本到奥数》",
    shortName: "从课本到奥数",
    publisher: "华师大 · 同步浅奥拔高",
    ready: true,
    description: "贴合校内课本进度的典型浅奥专题映射",
  },
];

export interface EditionFilterMeta {
  value: EditionFilter;
  name: string;
  shortName: string;
  publisher: string;
  ready: boolean;
  description: string;
}

export const EDITION_FILTER_CATALOG: EditionFilterMeta[] = [
  {
    value: "all",
    name: "全部教材（五大体系汇总）",
    shortName: "全部教材",
    publisher: "默认展示该年级在五大主流教材中的全部典型母题",
    ready: true,
    description: "汇聚斗半匠、学而思、高斯、举一反三、从课本到奥数五大体系",
  },
  ...EDITION_CATALOG.map((ed) => ({
    value: ed.id as EditionFilter,
    name: ed.name,
    shortName: ed.shortName,
    publisher: ed.publisher,
    ready: ed.ready,
    description: ed.description,
  })),
];

export const TIER_CATALOG: Array<{
  value: TierFilter;
  label: string;
  stars: string;
}> = [
  { value: "all", label: "全部层级", stars: "" },
  { value: "base", label: "基础母题", stars: "★" },
  { value: "standard", label: "经典变式", stars: "★★" },
  { value: "challenge", label: "拓展拔高", stars: "★★★" },
];

export const TIER_BADGE_MAP: Record<
  DifficultyTier,
  { label: string; stars: string; tone: "teal" | "blue" | "coral" }
> = {
  base: { label: "基础母题", stars: "★", tone: "teal" },
  standard: { label: "经典变式", stars: "★★", tone: "blue" },
  challenge: { label: "拓展拔高", stars: "★★★", tone: "coral" },
};

export interface GradeMeta {
  value: GradeFilter;
  label: string;
  shortLabel: string;
  tagline: string;
  plannedTopics: string[];
}

export const GRADE_CATALOG: GradeMeta[] = [
  {
    value: "all",
    label: "全部年级",
    shortLabel: "全部",
    tagline: "先选年级，再按需筛选教材版本（默认展示全部五大主流教材）",
    plannedTopics: [],
  },
  {
    value: "1",
    label: "一年级",
    shortLabel: "一年级",
    tagline: "低龄启蒙核心母题：亲手移糖果打通「移多补少（同样多）」双向思维",
    plannedTopics: [
      "移多补少（给几个同样多 / 反求原来多几个）",
      "几和第几与前后排队（衔接二年级排队专题）",
      "图文算式启蒙（衔接二年级等量代换专题）",
    ],
  },
  {
    value: "2",
    label: "二年级",
    shortLabel: "二年级",
    tagline: "低年级全面思维建构：排队方阵、爬井、植树、容斥、和差还原、竖式谜、找规律、立体对称与巧算",
    plannedTopics: [
      "应用题母题：排队方阵、蜗牛爬井、植树、容斥、和差、还原、代换与周期",
      "计算推理：加减法竖式谜（含黄金三角与汉字谜）、多步巧算（凑整/搬家/去括号/分组）",
      "规律与空间：非周期数列与图形旋转、立体方块计数补齐与镜面对称时钟",
    ],
  },
  {
    value: "3",
    label: "三年级",
    shortLabel: "三年级",
    tagline: "小学奥数核心分水岭：和差倍、平均数、归一归总、分类计数、鸡兔同笼、盈亏与年龄",
    plannedTopics: [
      "和差、和倍与差倍（含内部转移变倍与三量倍数链）",
      "平均数与移多补少、归一归总、加法与乘法原理",
      "鸡兔同笼（含得分扣分陷阱）、周期与巧求周长",
    ],
  },
  {
    value: "4",
    label: "四年级",
    shortLabel: "四年级",
    tagline: "模型思维建构：公因数公倍数、巧求面积、标数法与递推、行程相遇追及与盈亏",
    plannedTopics: [
      "公因数与公倍数（铺砖裁切、带余分组与周期重逢）",
      "巧求面积（十字小路平移、剪角辨析、等高入门与弦图）",
      "标数法与爬台阶递推、环形与往返多次相遇",
    ],
  },
  {
    value: "5",
    label: "五年级",
    shortLabel: "五年级",
    tagline: "高年级综合建模：几何五大模型、分数单位“1”、余数与中国剩余定理、工程与牛吃草",
    plannedTopics: [
      "几何面积模型（一半、鸟头、蝴蝶与燕尾）",
      "分数应用题（单位“1”变化与抓不变量）、余数与中国剩余定理",
      "工程问题（含轮流做工）、流水行船（含漂流物）与牛吃草",
    ],
  },
  {
    value: "6",
    label: "六年级",
    shortLabel: "六年级",
    tagline: "小升初核心压轴专题：浓度配比（抓不变量）、牛吃草消长与分数工程综合",
    plannedTopics: [
      "浓度与配比问题（加水盐不变 / 加糖水不变 / 混合）",
      "牛吃草消长模型综合迁移",
      "工程问题（合作、分段与中途请假假设法）",
    ],
  },
];

export function isGradeFilter(value: string): value is GradeFilter {
  return ["all", "1", "2", "3", "4", "5", "6"].includes(value);
}

export function isEditionId(value: string): value is EditionId {
  return [
    "doubanjiang",
    "xueersi",
    "gaosi",
    "juyifansan",
    "keben",
  ].includes(value);
}

export function isEditionFilter(value: string): value is EditionFilter {
  return value === "all" || isEditionId(value);
}

export function getEditionFilterMeta(
  edition: EditionFilter,
): EditionFilterMeta {
  return (
    EDITION_FILTER_CATALOG.find((e) => e.value === edition) ??
    EDITION_FILTER_CATALOG[0]
  );
}

export function getMatchingEditionsForLesson(
  lesson: MathLesson,
  grade: GradeFilter = "all",
): EditionMeta[] {
  const matchedIds = new Set(
    lesson.editionMappings
      .filter((m) => grade === "all" || m.grade === (Number(grade) as GradeNumber))
      .map((m) => m.edition),
  );
  return EDITION_CATALOG.filter((ed) => matchedIds.has(ed.id));
}

export function getLessonMetaForEdition(
  lesson: MathLesson,
  edition: EditionFilter,
  preferredGrade?: GradeFilter,
) {
  if (edition === "all") {
    if (preferredGrade && preferredGrade !== "all") {
      const targetGrade = Number(preferredGrade) as GradeNumber;
      const gradeMatch =
        lesson.editionMappings.find(
          (m) => m.edition === "doubanjiang" && m.grade === targetGrade,
        ) ?? lesson.editionMappings.find((m) => m.grade === targetGrade);
      if (gradeMatch) return gradeMatch;
    }
    return {
      edition: "doubanjiang" as EditionId,
      grade: lesson.grade,
      gradeLabel: lesson.gradeLabel,
      chapterTitle: lesson.chapterTitle,
      weekLabel: lesson.weekLabel,
      order: LESSONS.indexOf(lesson) + 1,
    };
  }
  const match = lesson.editionMappings.find((m) => m.edition === edition);
  return (
    match ?? {
      edition,
      grade: lesson.grade,
      gradeLabel: lesson.gradeLabel,
      chapterTitle: lesson.chapterTitle,
      weekLabel: lesson.weekLabel,
      order: 99,
    }
  );
}

export function getLessonsByGrade(
  grade: GradeFilter,
  edition: EditionFilter = "all",
  _includeHidden = false,
): MathLesson[] {
  if (edition === "all") {
    const filtered =
      grade === "all"
        ? LESSONS
        : LESSONS.filter((lesson) =>
            lesson.editionMappings.some(
              (m) => m.grade === (Number(grade) as GradeNumber),
            ),
          );
    return [...filtered].sort((a, b) => {
      if (a.grade !== b.grade) return a.grade - b.grade;
      return LESSONS.indexOf(a) - LESSONS.indexOf(b);
    });
  }

  const inEdition = LESSONS.filter((lesson) =>
    lesson.editionMappings.some((m) => m.edition === edition),
  );
  const filtered =
    grade === "all"
      ? inEdition
      : inEdition.filter((lesson) =>
          lesson.editionMappings.some(
            (m) => m.edition === edition && m.grade === (Number(grade) as GradeNumber),
          ),
        );
  return [...filtered].sort((a, b) => {
    const metaA = getLessonMetaForEdition(a, edition);
    const metaB = getLessonMetaForEdition(b, edition);
    if (metaA.grade !== metaB.grade) return metaA.grade - metaB.grade;
    return (metaA.order ?? 99) - (metaB.order ?? 99);
  });
}

export function getLessonById(id: string): MathLesson {
  return LESSONS.find((l) => l.id === id) ?? VISIBLE_LESSONS[0] ?? LESSONS[0];
}
