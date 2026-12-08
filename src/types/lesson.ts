export type GradeNumber = 1 | 2 | 3 | 4 | 5 | 6;
export type GradeFilter = "all" | `${GradeNumber}`;
export type EditionId =
  | "doubanjiang"
  | "xueersi"
  | "gaosi"
  | "juyifansan"
  | "keben";
export type EditionFilter = "all" | EditionId;
export type DifficultyTier = "base" | "standard" | "challenge";
export type TierFilter = "all" | DifficultyTier;
export type BookSectionKind = "example" | "warmup" | "practice" | "challenge";

export interface LessonSectionGroup {
  id: string;
  title: string;
  subtitle?: string;
  pageRange?: string;
}

export interface EditionMapping {
  edition: EditionId;
  grade: GradeNumber;
  gradeLabel: string;
  chapterTitle: string;
  weekLabel: string;
  order?: number;
}

export type EngineKind =
  | "early-book"
  | "array-swap"
  | "segment-bar"
  | "number-line"
  | "geometry-grid"
  | "area-model"
  | "grid-path"
  | "well-climb"
  | "venn-set"
  | "count-diagram"
  | "mirror-clock"
  | "combo-visual"
  | "balance-puzzle";

export interface ArraySwapUnit {
  id: string;
  baseType:
    "chicken" | "rabbit" | "bike" | "tricycle" | "small-boat" | "big-boat";
  label: string;
  baseLegs: number;
  currentLegs: number;
  liftedLegs: number;
  addedLegs: number;
  state: "normal" | "lifted" | "highlighted" | "converted";
}

export interface ArraySwapMysteryStage {
  kind: "cage" | "shed" | "dock";
  /** Total unknown items (e.g. 8 heads / 9 vehicles / 7 boats) */
  totalCount: number;
  /** Total exposed/known parts (e.g. 22 legs / 22 wheels / 34 students) */
  totalParts: number;
  /** Legend for the smaller type (e.g. "鸡：1 头 2 脚") */
  smallLegend: string;
  /** Legend for the larger type (e.g. "兔：1 头 4 脚") */
  largeLegend: string;
  /** Small icon type for legend */
  smallType: ArraySwapUnit["baseType"];
  /** Large icon type for legend */
  largeType: ArraySwapUnit["baseType"];
}

export interface ArraySwapSceneState {
  kind: "array-swap";
  unitTitle: string;
  partLabel: string; // e.g. "只脚" | "个轮" | "位乘客"
  units: ArraySwapUnit[];
  summaryBanner?: string;
  /** Optional Step-1 mystery observation stage showing unknown `?` items and exact exposed total parts */
  mysteryStage?: ArraySwapMysteryStage;
  diffPool?: {
    totalNeeded: number;
    remaining: number;
    unitStep: number;
  };
}

export interface SegmentBarRow {
  id: string;
  label: string;
  color: "coral" | "teal" | "blue" | "amber";
  /** Equal parts (e.g. 1份 each) */
  parts: number;
  /** Value of each equal part once solved (or '?' before solved) */
  partLabel?: string;
  /** Extra constant tail (e.g. "+10" or "+5") */
  extraValue?: number;
  extraLabel?: string;
  extraState?: "normal" | "faded" | "detached" | "highlighted";
  /** Relative scale factor for visual width */
  visualTotalRatio: number;
  baseValue?: number;
  /** Transfer preview (e.g. giving 4 candies to sibling) */
  transferNote?: string;
}

export interface SegmentBarSceneState {
  kind: "segment-bar";
  /** "dots" renders countable concrete tokens; "bus" renders flat 2D storybook bus scene */
  visualMode?: "bars" | "dots" | "bus";
  dotVisual?: {
    unitName: string; // e.g. "朵小红花" | "颗糖"
    row1Label: string;
    row2Label: string;
    row1Count: number;
    row2Count: number;
    /** Number of tokens flying from row1 to row2 in this step */
    movedCount: number;
    showSplitGuide?: boolean;
    /** Show the alignment guide that separates the equal part from the surplus; false for pure Step-1 scenes */
    showAlignmentGuide?: boolean;
    /** Allow learners to trial-move tokens before the lesson reveals the transformation */
    interactive?: boolean;
    /** Highlight the surplus tokens in a special color; false for pure Step-1 scenes */
    showSurplusColor?: boolean;
  };
  busVisual?: {
    initial: number;
    getOff: number;
    getOn: number;
    phase: "observe" | "offset" | "total";
    hideNetChange?: boolean;
  };
  rows: SegmentBarRow[];
  totalBrace?: {
    label: string;
    state: "normal" | "adjusted" | "solved";
  };
  diffGuide?: {
    label: string;
    fromRow: number;
    toRow: number;
    highlight?: boolean;
  };
  diffGuides?: Array<{
    label: string;
    fromRow: number;
    toRow: number;
    highlight?: boolean;
  }>;
  annotation?: string;
}

export interface NumberLineSceneState {
  kind: "number-line";
  layout: "line" | "circle" | "track";
  totalLength: number;
  hideLengthLabel?: boolean;
  hideCountSummary?: boolean;
  annotation?: string;
  measurement?: {
    marks: number[];
    from: number;
    to: number;
    label: string;
    pencil?: { start: number; end: number };
  };
  unitLabel: string;
  /** For tree planting */
  intervals?: number;
  intervalSize?: number;
  trees?: Array<{
    id: string;
    posRatio: number; // 0..1 along line or 0..1 angle for circle
    status: "active" | "ghost" | "highlight";
    label?: string;
  }>;
  showIntervalArcs?: boolean;
  /** For meeting / chasing */
  actors?: Array<{
    id: string;
    name: string;
    posRatio: number; // 0..1
    color: "coral" | "teal";
    speedLabel: string;
    direction: "right" | "left";
  }>;
  markers?: Array<{
    id: string;
    posRatio: number;
    label: string;
    tone?: "coral" | "teal" | "neutral";
  }>;
  highlightGap?: {
    fromRatio: number;
    toRatio: number;
    label: string;
  };
  /** For queue / cut-wood / stairs nodes */
  queueNodes?: Array<{
    id: string;
    posRatio: number;
    label: string;
    role: "normal" | "target" | "overlap" | "excluded" | "cut";
  }>;
  /** Renders a warm wooden log that visually splits into pieces when cut */
  woodLog?: {
    pieces: number;
    isSplit: boolean;
  };
  /** Optional 2D river current indicator for boat-in-stream problems */
  riverFlow?: {
    direction: "right" | "left";
    speedLabel: string;
    modeLabel: string;
  };
}

export interface GeometryGridSceneState {
  kind: "geometry-grid";
  variant: "staircase" | "concave" | "concat" | "tile-cut";
  widthVal: number;
  heightVal: number;
  concaveDepth?: number;
  /** Number of equal squares glued together in "concat" variant */
  concatCount?: number;
  /** Tile-cut mode spec for GCD/LCM tiling problems */
  tileSpec?: {
    mode: "gcd-cut" | "lcm-pack";
    tileW: number;
    tileH: number;
    cols: number;
    rows: number;
    showGrid?: boolean;
    hideResult?: boolean;
  };
  unit: string;
  /** Normalized 0..1 step progression for edge translation */
  shiftedHorizontal: boolean;
  shiftedVertical: boolean;
  highlightInnerEdges: boolean;
  showOuterRect: boolean;
  annotation?: string;
}

export interface AreaModelSceneState {
  kind: "area-model";
  mode:
    | "cross-road"
    | "corner-cut"
    | "pinwheel"
    | "overlap-area"
    | "equal-height"
    | "half-model"
    | "bird-head"
    | "butterfly"
    | "swallowtail";
  annotation?: string;
  /** Dimensions or ratios */
  width?: number;
  height?: number;
  cutSize?: number;
  innerSize?: number;
  unit?: string;
  /** True-to-scale ratio segments */
  ratioA?: [number, number];
  ratioB?: [number, number];
  /** Total or known area labels */
  totalArea?: number;
  labels?: Record<string, string | undefined>;
  /** Progressive reveal flags (all false on Step 1!) */
  shifted?: boolean;
  showAuxLine?: boolean;
  showRatios?: boolean;
  highlightPart?: "none" | "part1" | "part2" | "wings" | "overlap" | "all";
  revealAreas?: boolean;
}

export interface GridPathSceneState {
  kind: "grid-path";
  mode: "grid" | "stairs";
  annotation?: string;
  /** For grid mode */
  cols?: number;
  rows?: number;
  blocked?: Array<[number, number]>;
  mustPass?: [number, number];
  revealedNodes?: Record<string, number | "?" | undefined>;
  focusNode?: [number, number];
  /** For stairs mode */
  totalSteps?: number;
  brokenSteps?: number[];
  revealedSteps?: Array<number | "?" | null>;
  focusStep?: number;
}

export interface WellClimbSceneState {
  kind: "well-climb";
  wellDepth: number;
  dayClimb: number;
  nightSlide: number;
  /** Current height (meters) of the snail/frog */
  currentHeight: number;
  /** Day trail steps to render */
  trails: Array<{
    day: number;
    fromH: number;
    peakH: number;
    endH: number;
    escaped?: boolean;
    climbLabel?: string;
  }>;
  /** Optional second racer for two-snail race variant */
  raceSecond?: {
    name: string;
    dayClimb: number;
    nightSlide: number;
    currentHeight: number;
    escaped?: boolean;
  };
  /** Custom button caption for variable-climb days */
  dayClimbLabel?: string;
  reserveTopBand?: boolean;
  annotation?: string;
}

export interface VennSetSceneState {
  kind: "venn-set";
  totalLabel: string;
  totalCount: number;
  hideTotalCount?: boolean;
  leftLabel: string;
  leftTotal: number;
  rightLabel: string;
  rightTotal: number;
  overlapCount: number;
  neitherCount: number;
  visibleValues?: Array<"overlap" | "neither" | "union" | "disjoint">;
  highlightZone: "all" | "overlap" | "disjoint" | "neither";
  /** Optional third circle for 3-set inclusion-exclusion */
  thirdSet?: {
    label: string;
    total: number;
    abOnly: number;
    acOnly: number;
    bcOnly: number;
    abc: number;
    visibleTriple?: boolean;
    visiblePairwise?: boolean;
    visibleSingles?: boolean;
  };
  /**
   * Concrete 1:1 sticker-row mode for extremum overlap (最值容斥):
   * every classmate stands in one row, left-set stickers are handed out from the left end,
   * right-set stickers either fill from the right end (fewest doubles) or follow from the left (most doubles).
   */
  stickerRow?: {
    /** "raw" shows only the classmates and original problem conditions before introducing stickers */
    stageMode?: "raw" | "stickers";
    extremumLabel?: "至少" | "最多";
    leftPlaced: number;
    rightPlaced: number;
    rightFrom: "right" | "left";
    focus?: "none" | "empty" | "double";
    /** Hide the "still empty" counter until the step that reveals it */
    hideEmptyCount?: boolean;
    /** Hide how many right-set stickers remain in the pile until revealed */
    hideRightRemain?: boolean;
    /** Show the number of classmates holding both stickers */
    revealDouble?: boolean;
    /** Show the full only-left / only-right breakdown for final verification */
    revealBreakdown?: boolean;
  };
  annotation?: string;
}

export interface CountDiagramSceneState {
  kind: "count-diagram";
  mode: "segments" | "angles" | "triangles" | "blocks" | "grid-rect" | "grid-square";
  /** For segments/angles/triangles: number of base units */
  baseCount: number;
  triangleLayers?: number;
  /** For grid-rect / grid-square: columns and rows */
  gridCols?: number;
  gridRows?: number;
  showCountSummary?: boolean;
  /** Which group size is currently highlighted: 1 = single, 2 = 2-unit, etc., 0 = none */
  highlightSpan: number;
  /** For blocks mode: column heights */
  blockHeights?: number[];
  targetBlockHeight?: number;
  showHiddenNote?: boolean;
  annotation?: string;
}

export interface MirrorClockSceneState {
  kind: "mirror-clock";
  mode: "shape" | "clock";
  /** Mirror clock real time & mirrored time */
  hour?: number;
  minute?: number;
  showMirrored?: boolean;
  focus?: "axis" | "hands" | "row";
  /** Mirror shape grid cells (4x4 boolean) */
  leftCells?: number[][];
  annotation?: string;
}

export interface ComboVisualSceneState {
  kind: "combo-visual";
  mode:
    | "pairing"
    | "permutation"
    | "handshake"
    | "money"
    | "make-ten"
    | "pattern"
    | "cycle"
    | "gauss-stairs"
    | "cow-pasture"
    | "beaker-mix"
    | "odd-even"
    | "pigeonhole"
    | "remainder-sieve";
  patternCorners?: Array<number | null>;
  patternActiveIndex?: number;
  leftItems?: string[];
  rightItems?: string[];
  /** Forbidden [leftIdx, rightIdx] pairs in pairing mode */
  forbiddenPairs?: Array<[number, number]>;
  highlightLeftIdx?: number;
  /** Number of connections/rows to reveal */
  revealedCount?: number;
  /** For permutation / money / make-ten */
  cards?: Array<{
    id: string;
    text: string;
    tone?: "coral" | "teal" | "blue" | "muted";
  }>;
  rows?: Array<{ label: string; badge: string; active?: boolean }>;
  /** For cycle / periodic remainder visual */
  cycleSpec?: {
    pattern: Array<{
      label: string;
      color: "coral" | "amber" | "blue" | "teal";
    }>;
    totalCount: number;
    showGrouping?: boolean;
    highlightRemainder?: boolean;
    hideResult?: boolean;
    itemUnit?: string;
    /** Optional dual-cycle alignment mode (e.g. red light every 3s & green light every 4s) */
    dualCycle?: {
      row1Label: string;
      row2Label: string;
      period1: number;
      period2: number;
      maxTick: number;
      unit: string;
      revealMatch?: boolean;
    };
  };
  /** For Gauss arithmetic series pairing visual */
  gaussSpec?: {
    terms: number[];
    showMirror?: boolean;
    showPairSum?: boolean;
    highlightMiddle?: boolean;
    hideResult?: boolean;
    unit?: string;
  };
  /** For cow-eating-grass pasture growth & split-team visual */
  pastureSpec?: {
    oldGrass: number;
    dailyGrowth: number;
    cowsTotal: number;
    cowsForGrowth?: number;
    days?: number;
    phase: "observe" | "growth" | "split" | "solve";
    hideAnswer?: boolean;
    actorLabel?: string;
    resourceLabel?: string;
    timeUnit?: string;
  };
  /** For Grade 6 concentration / mixing beaker visual */
  beakerSpec?: {
    initialTotal: number;
    initialSolute: number;
    addedWater?: number;
    addedSolute?: number;
    secondTotal?: number;
    secondSolute?: number;
    soluteName: string;
    solventName: string;
    targetPercent?: number;
    phase: "observe" | "invariant" | "change" | "solve";
    hideAnswer?: boolean;
  };
  /** For Grade 1-2 odd/even lamp-switch / cup-flip / candy-pair visual */
  oddEvenSpec?: {
    scenario: "lamp" | "candies" | "cups";
    /** Lamp pulls, candy count, or cup count */
    count: number;
    initialOn?: boolean;
    showPairs?: boolean;
    hideResult?: boolean;
  };
  /** For Grade 5-6 pigeonhole / worst-case principle visual */
  pigeonholeSpec?: {
    boxes: Array<{ label: string; color: "coral" | "teal" | "blue" | "amber" }>;
    /** Target guarantee count in same box (e.g. 2 for pair, 3 for triple) */
    targetSame: number;
    /** Number of items currently placed */
    placedCount: number;
    phase: "observe" | "worst-case" | "guarantee";
    itemName: string;
    hideAnswer?: boolean;
  };
  /** For Grade 4-5 remainder & Chinese Remainder Theorem sieve visual */
  remainderSpec?: {
    conditions: Array<{
      label: string;
      divisor: number;
      remainder: number;
      candidates: number[];
      active?: boolean;
    }>;
    matchedValue?: number;
    hideAnswer?: boolean;
  };
  annotation?: string;
}

export interface BalancePuzzleSceneState {
  kind: "balance-puzzle";
  mode: "seesaw" | "swap" | "arith-puzzle" | "matchstick";
  /** For seesaw: tilt angle (-12 left heavy, 0 balanced, 12 right heavy) */
  tiltDeg?: number;
  leftItems?: string[];
  rightItems?: string[];
  /** For swap: equations rows */
  swapRows?: Array<{ left: string; right: string; highlight?: boolean }>;
  /** For arith-puzzle: vertical or horizontal equation boxes */
  puzzleLines?: string[];
  /** Structured right-aligned column grid for pixel-perfect vertical arithmetic puzzles */
  verticalGrid?: {
    operator: "+" | "−" | "×";
    top: string[];
    bottom: string[];
    result: string[];
    /** 0 = ones (个位), 1 = tens (十位), 2 = hundreds (百位) */
    highlightCol?: number;
    /** Optional small carry/borrow badge shown above the highlighted or target column */
    carryMark?: { col: number; text: string };
  };
  puzzleHint?: string;
  /** For matchstick: before/after equations or shape note */
  matchBefore?: string;
  matchAfter?: string;
  matchMoveNote?: string;
  annotation?: string;
}

export interface OverlapStorySceneState {
  kind: "overlap-story";
  visual: "sets" | "boards" | "barrels" | "polygon";
  phase: number;
  labels: string[];
  sides?: number;
  perSide?: number;
  barrelSpec?: {
    fullWeight: number;
    halfWeight: number;
    unit?: string;
  };
}

export interface BookVisualSceneState {
  kind: "book-visual";
  mode: "girl" | "pig" | "animals" | "digits" | "clock" | "blocks" | "cylinder" | "solid-example" | "solid-q1" | "solid-q2" | "solid-q3" | "solid-q4";
  phase: number;
  digits?: string;
  hour?: number;
  minute?: number;
  mirrorGiven?: boolean;
  grid?: number[][];
  givenGrid?: number[][];
  viewLabel?: string;
  answerText?: string;
}

export interface EarlyBookSceneState {
  kind: "early-book";
  mode: "queue" | "bus" | "stairs" | "well" | "trees";
  subject?: string;
  comparison?: boolean;
  phase: number;
  focusRound?: number;
  hideCurrentEnd?: boolean;
  facts: string[];
  middleLabel: string;
  middleValue: string;
  secondMiddleLabel?: string;
  secondMiddleValue?: string;
  finalValue: string;
  queueGrid?: {
    target: string;
    front: number;
    back: number;
    left: number;
    right: number;
    firstAxis: "horizontal" | "vertical";
    rightOrdinal?: boolean;
    axis1Label: string;
    axis2Label: string;
    unit1: string;
    unit2: string;
  };
  squareMatrix?: {
    kind: "expand-one" | "hollow";
    side: number;
    layers?: number;
    splitMode?: "raw" | "four-sides" | "corner-overlap";
    hideAdded?: boolean;
  };
  queueSegments?: {
    before: number;
    target: string;
    between?: number;
    secondTarget?: string;
    after: number;
    hideAfter?: boolean;
    hideBetween?: boolean;
    teams?: number;
    teamDiff?: number;
    reverseCount?: boolean;
    gridSquare?: boolean;
  };
  wellSpec?: {
    total: number;
    up: number;
    down: number;
    unit: string;
    vertical?: boolean;
    hideTotal?: boolean;
    secondRunner?: {
      name: string;
      total: number;
      up: number;
      down: number;
    };
  };
  busSpec?: {
    initial: string;
    step1Label: string;
    step1Dir: "out" | "in";
    step2Label: string;
    step2Dir: "out" | "in";
    initialNum?: number;
    step1Delta?: number;
    step2Delta?: number;
    unit?: string;
    reverse?: boolean;
    twoStops?: {
      s1Off: number;
      s1On: number;
      s2Off: number;
      s2On: number;
    };
  };
  stairsSpec?: {
    from: number;
    to: number;
    targetFrom: number;
    targetTo: number;
    unit: string;
  };
  treesSpec?: {
    count: number;
    intervals?: number;
    totalLength?: number;
    gapLength?: number;
    ask?: "count" | "gap" | "total";
    bothEnds: boolean;
    noEnds?: boolean;
    unit: string;
  };
}

export type SceneState =
  | EarlyBookSceneState
  | BookVisualSceneState
  | OverlapStorySceneState
  | ArraySwapSceneState
  | SegmentBarSceneState
  | NumberLineSceneState
  | GeometryGridSceneState
  | AreaModelSceneState
  | GridPathSceneState
  | WellClimbSceneState
  | VennSetSceneState
  | CountDiagramSceneState
  | MirrorClockSceneState
  | ComboVisualSceneState
  | BalancePuzzleSceneState;

export interface FormulaLine {
  id: string;
  latex: string;
  comment?: string;
}

export interface LiveStat {
  label: string;
  value: string | number;
  tone?: "default" | "coral" | "teal" | "blue";
}

export interface StepCheckpoint {
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface LessonStep {
  step: number;
  tag: string;
  title: string;
  narration: string;
  tipTitle?: string;
  tipBody?: string;
  activeFormulaIndices: number[];
  liveStats: LiveStat[];
  sceneState: SceneState;
  checkpoint?: StepCheckpoint;
}

export interface ParamDefinition {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
}

export interface BuiltLessonVariant {
  problemStatement: string;
  formulas: FormulaLine[];
  steps: LessonStep[];
}

export interface LessonVariant {
  id: string;
  modeLabel: string; // e.g. "例题精讲" | "举一反三 · 1" | "B版 · 拔高"
  bookPart: "A版" | "B版";
  tier: DifficultyTier;
  sectionId?: string;
  sectionKind?: BookSectionKind;
  questionNo?: number;
  questionPart?: number;
  isPlaceholder?: boolean;
  title: string;
  subtitle: string;
  defaultParams: Record<string, number>;
  paramDefs: ParamDefinition[];
  build: (params: Record<string, number>) => BuiltLessonVariant;
}

export interface MathLesson {
  id: string;
  chapterId: string;
  chapterTitle: string;
  grade: GradeNumber;
  gradeLabel: string;
  weekLabel: string;
  title: string;
  summary: string;
  engine: EngineKind;
  keywords: string[];
  editionMappings: EditionMapping[];
  sections?: LessonSectionGroup[];
  variants: LessonVariant[];
}
