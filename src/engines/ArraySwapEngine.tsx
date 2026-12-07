import { Button } from "@ui-sdk/react/button";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type {
  ArraySwapMysteryStage,
  ArraySwapSceneState,
  ArraySwapUnit,
} from "../types/lesson";
import { StageFrame } from "./StageFrame";

function renderUnitGlyph(type: ArraySwapUnit["baseType"], converted: boolean) {
  const effectiveType = converted
    ? type === "chicken"
      ? "rabbit"
      : type === "bike"
        ? "tricycle"
        : type === "small-boat"
          ? "big-boat"
          : type
    : type;

  switch (effectiveType) {
    case "chicken":
      return (
        <g transform="translate(0, -4)">
          <circle cx="0" cy="0" r="14" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
          <path d="M 8 -4 L 16 -1 L 8 3 Z" fill="var(--accent-amber)" stroke="var(--ink-primary)" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="4" cy="-4" r="2" fill="var(--ink-primary)" />
          <path d="M -4 -14 Q 0 -21 5 -14" fill="var(--accent-coral)" stroke="var(--ink-primary)" strokeWidth="1.5" />
        </g>
      );
    case "rabbit":
      return (
        <g transform="translate(0, -2)">
          <ellipse cx="-6" cy="-19" rx="4" ry="10" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
          <ellipse cx="5" cy="-19" rx="4" ry="10" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
          <ellipse cx="-6" cy="-19" rx="1.8" ry="6" fill="var(--accent-coral)" fillOpacity="0.45" />
          <ellipse cx="5" cy="-19" rx="1.8" ry="6" fill="var(--accent-coral)" fillOpacity="0.45" />
          <circle cx="0" cy="0" r="14" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" />
          <circle cx="-5" cy="-3" r="1.8" fill="var(--ink-primary)" />
          <circle cx="5" cy="-3" r="1.8" fill="var(--ink-primary)" />
          <circle cx="0" cy="2" r="2.2" fill="var(--accent-coral)" />
        </g>
      );
    case "bike":
      return (
        <g transform="translate(0, -2)">
          <path d="M -14 4 L -2 -10 L 12 4 M -2 -10 L 8 -13" fill="none" stroke="var(--ink-primary)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-13" cy="5" r="5" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
          <circle cx="13" cy="5" r="5" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
        </g>
      );
    case "tricycle":
      return (
        <g transform="translate(0, -2)">
          <path d="M -16 4 L -4 -10 L 10 4 M -4 -10 L 8 -14" fill="none" stroke="var(--accent-coral)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-15" cy="5" r="5" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
          <circle cx="0" cy="5" r="5" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
          <circle cx="15" cy="5" r="5" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
        </g>
      );
    case "small-boat":
      return (
        <g transform="translate(0, -2)">
          <path d="M -18 0 L 18 0 L 12 10 L -12 10 Z" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 0 0 L 0 -14 L 10 -4 Z" fill="var(--accent-teal)" fillOpacity="0.6" stroke="var(--ink-primary)" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );
    case "big-boat":
      return (
        <g transform="translate(0, -2)">
          <path d="M -22 0 L 22 0 L 15 11 L -15 11 Z" fill="var(--accent-coral)" fillOpacity="0.2" stroke="var(--accent-coral)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M -2 0 L -2 -16 L 12 -5 Z" fill="var(--accent-coral)" fillOpacity="0.7" stroke="var(--ink-primary)" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );
  }
}

function MysteryStageView({
  unitTitle,
  summaryBanner,
  mystery,
}: {
  unitTitle: string;
  summaryBanner?: string;
  mystery: ArraySwapMysteryStage;
}) {
  const [focusMode, setFocusMode] = useState<"idle" | "heads" | "parts">("idle");
  const [counted, setCounted] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();
    setFocusMode("idle");
    setCounted(0);
    return clearTimers;
  }, [mystery.kind, mystery.totalCount, mystery.totalParts]);

  const triggerCount = (mode: "heads" | "parts") => {
    clearTimers();
    setFocusMode(mode);
    const target = mode === "heads" ? mystery.totalCount : mystery.totalParts;
    setCounted(1);
    const stepMs = mode === "heads" ? 110 : Math.max(40, Math.min(75, Math.floor(1100 / target)));
    for (let i = 2; i <= target; i++) {
      const id = window.setTimeout(() => {
        setCounted(i);
      }, (i - 1) * stepMs);
      timersRef.current.push(id);
    }
  };

  const copy =
    mystery.kind === "cage"
      ? {
          headBtn: "数一数上面的头",
          partBtn: "数一数露出的脚",
          topCallout: `一共 ${mystery.totalCount} 只，鸡和兔各有多少？`,
          curtainTitle: "神秘鸡兔笼 · 身子被布帘挡住啦",
          bottomCallout: `从下面数：一共露出 ${mystery.totalParts} 只脚`,
          idleCaption: `仔细看图：笼子上面露出 ${mystery.totalCount} 个「?」头，底下露出 ${mystery.totalParts} 只脚。鸡和兔混在一起，先想一想怎么把它们分开？`,
          headsCaption: `从上面数：1、2、…、${mystery.totalCount}，一共露出 ${mystery.totalCount} 个神秘「?」头，还不知道谁是鸡、谁是兔！`,
          partsCaption: `从下面数：1、2、…、${mystery.totalParts}，笼子底下齐刷刷一共露出 ${mystery.totalParts} 只脚！`,
        }
      : mystery.kind === "shed"
        ? {
            headBtn: "数一数上面的车",
            partBtn: "数一数露出的轮子",
            topCallout: `从上面数：共 ${mystery.totalCount} 辆「?」车（不知道哪辆是三轮车）`,
            curtainTitle: "神秘车棚 · 车身被防雨布盖住啦",
            bottomCallout: `从下面数：一共露出 ${mystery.totalParts} 个轮子`,
            idleCaption: `仔细看图：防雨布上面露出 ${mystery.totalCount} 辆「?」车，下面露出 ${mystery.totalParts} 个轮子。先猜猜把它们全当成自行车会怎样？`,
            headsCaption: `从上面数：一共停着 ${mystery.totalCount} 辆神秘「?」车，分不清自行车和三轮车各有几辆！`,
            partsCaption: `从下面数：防雨布底下一共露出 ${mystery.totalParts} 个轮子！`,
          }
        : {
            headBtn: "数一数水面上的船",
            partBtn: "数一数岸上的同学",
            topCallout: `湖面上共停着 ${mystery.totalCount} 条「?」船（分不清大船和小船）`,
            curtainTitle: "租船规则 · 每条船刚好坐满",
            bottomCallout: `岸上一共有 ${mystery.totalParts} 名同学等待登船`,
            idleCaption: `仔细看图：湖面有 ${mystery.totalCount} 条神秘「?」船，岸上有 ${mystery.totalParts} 名同学。先猜猜如果全租小船，同学能全坐下吗？`,
            headsCaption: `湖面上一共租了 ${mystery.totalCount} 条「?」船，每条还不知道是大船还是小船！`,
            partsCaption: `岸上一共排着 ${mystery.totalParts} 名同学，马上要刚好坐满这 ${mystery.totalCount} 条船！`,
          };

  const statusCaption =
    focusMode === "heads"
      ? copy.headsCaption
      : focusMode === "parts"
        ? copy.partsCaption
        : copy.idleCaption;

  // Layout geometry for top unknown `?` items (4..10)
  const headCount = mystery.totalCount;
  const headR = headCount >= 9 ? 17 : 20;
  const headSpan =
    headCount <= 1 ? 0 : Math.min(520, (headCount - 1) * (headCount >= 9 ? 58 : 68));
  const headStartX = 380 - headSpan / 2;
  const headStep = headCount <= 1 ? 0 : headSpan / (headCount - 1);

  // Layout geometry for exposed bottom parts (1-to-1)
  const partCount = mystery.totalParts;
  const isTwoRowParts = mystery.kind === "dock";
  const row1Count = isTwoRowParts ? Math.ceil(partCount / 2) : partCount;
  const row2Count = isTwoRowParts ? partCount - row1Count : 0;

  const singleRowSpan =
    partCount <= 1 ? 0 : Math.min(548, Math.max(220, (partCount - 1) * 25));
  const singleRowStartX = 380 - singleRowSpan / 2;
  const singleRowStep = partCount <= 1 ? 0 : singleRowSpan / (partCount - 1);

  const controls = (
    <>
      <Button
        type="button"
        onClick={() => triggerCount("heads")}
        aria-label={copy.headBtn}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          focusMode === "heads"
            ? "border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-blue)]"
        }`}
      >
        <span>{copy.headBtn}</span>
      </Button>
      <Button
        type="button"
        onClick={() => triggerCount("parts")}
        aria-label={copy.partBtn}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          focusMode === "parts"
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>{copy.partBtn}</span>
      </Button>
    </>
  );

  return (
    <StageFrame
      ariaLabel={unitTitle}
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => {
        clearTimers();
        setFocusMode("idle");
        setCounted(0);
      }}
    >
      {/* Top summary banner */}
      {summaryBanner && mystery.kind !== "cage" && (
        <g transform="translate(100, 14)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <rect
              width="560"
              height="32"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text
              x="280"
              y="21"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {summaryBanner}
            </text>
          </motion.g>
        </g>
      )}

      {/* Top callout pill + bracket for unknown ? items */}
      <g>
        <rect
          x="160"
          y="54"
          width="440"
          height="24"
          rx="12"
          fill={focusMode === "heads" ? "var(--accent-blue-soft)" : "var(--bg-surface)"}
          stroke={focusMode === "heads" ? "var(--accent-blue)" : "var(--border-subtle)"}
          strokeWidth="1.2"
        />
        <text
          x="380"
          y="70"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill={focusMode === "heads" ? "var(--accent-blue)" : "var(--ink-secondary)"}
        >
          {copy.topCallout}
        </text>
        {headCount > 1 && (
          <path
            d={`M ${headStartX} 86 L ${headStartX} 82 L ${headStartX + headSpan} 82 L ${headStartX + headSpan} 86`}
            fill="none"
            stroke={focusMode === "heads" ? "var(--accent-blue)" : "var(--border-strong)"}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Top row of exact 1-to-1 mystery `?` heads / vehicles / boats */}
      {Array.from({ length: headCount }).map((_, idx) => {
        const hx = headStartX + idx * headStep;
        const isActive = focusMode === "heads" && idx < counted;
        const isCurrent = focusMode === "heads" && idx === counted - 1;
        return (
          <g key={`mystery-head-${idx}`} transform={`translate(${hx}, 129)`} data-mystery-head={idx + 1}>
            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: isCurrent ? -5 : 0 }}
              transition={{ duration: 0.22 }}
            >
              {/* Index tag */}
              {(mystery.kind !== "cage" || focusMode === "heads") && <text
                x="0"
                y={-headR - 7}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={isActive ? "var(--accent-blue)" : "var(--ink-muted)"}
              >
                #{idx + 1}
              </text>}

              {mystery.kind === "dock" ? (
                <>
                  {/* Mystery boat hull silhouette with ? sail */}
                  <path
                    d={`M ${-headR - 2} 10 L ${headR + 2} 10 L ${headR - 5} 21 L ${-headR + 5} 21 Z`}
                    fill={isActive ? "var(--accent-blue-soft)" : "var(--bg-surface)"}
                    stroke={isActive ? "var(--accent-blue)" : "var(--ink-primary)"}
                    strokeWidth={isActive ? 2.2 : 1.7}
                    strokeDasharray="4 2.5"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="0"
                    cy="-4"
                    r={headR - 4}
                    fill={isActive ? "var(--accent-blue-soft)" : "var(--bg-surface)"}
                    stroke={isActive ? "var(--accent-blue)" : "var(--accent-teal)"}
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="0"
                    y="2"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="800"
                    fill={isActive ? "var(--accent-blue)" : "var(--accent-teal)"}
                  >
                    ?
                  </text>
                </>
              ) : (
                <>
                  {/* Neck / handlebar post disappearing behind the cage or shed curtain */}
                  <rect
                    x="-5"
                    y={headR - 3}
                    width="10"
                    height="18"
                    rx="3"
                    fill={isActive ? "var(--accent-blue-soft)" : "var(--bg-surface-muted)"}
                    stroke={isActive ? "var(--accent-blue)" : "var(--border-strong)"}
                    strokeWidth="1.4"
                  />
                  {/* Cute neutral mystery silhouette head with bold ? */}
                  <circle
                    cx="0"
                    cy="0"
                    r={headR}
                    fill={isActive ? "var(--accent-blue-soft)" : "var(--bg-surface)"}
                    stroke={isActive ? "var(--accent-blue)" : "var(--accent-amber)"}
                    strokeWidth={isActive ? 2.4 : 2}
                    strokeDasharray="5 3"
                  />
                  <text
                    x="0"
                    y="7"
                    textAnchor="middle"
                    fontSize={headCount >= 9 ? "18" : "21"}
                    fontWeight="800"
                    fill={isActive ? "var(--accent-blue)" : "var(--accent-coral)"}
                  >
                    ?
                  </text>
                </>
              )}
            </motion.g>
          </g>
        );
      })}

      {/* Center storybook cover: bamboo cage / shed tarp / rule divider */}
      <g filter="url(#fig-soft-shadow)">
        {mystery.kind === "cage" && (
          <>
            {/* Wooden bamboo cage frame */}
            <rect
              x="76"
              y="156"
              width="608"
              height="112"
              rx="16"
              fill="var(--bg-surface-muted)"
              stroke="var(--accent-amber)"
              strokeWidth="2.4"
            />
            {/* Top & bottom bamboo rails */}
            <rect x="70" y="153" width="620" height="11" rx="5.5" fill="var(--accent-amber)" fillOpacity="0.82" />
            <rect x="70" y="259" width="620" height="11" rx="5.5" fill="var(--accent-amber)" fillOpacity="0.82" />
            {/* Cozy curtain hiding the bodies */}
            <rect
              x="114"
              y="165"
              width="532"
              height="93"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
          </>
        )}

        {mystery.kind === "shed" && (
          <>
            {/* Shed canvas tarp */}
            <rect
              x="76"
              y="156"
              width="608"
              height="112"
              rx="16"
              fill="var(--bg-surface)"
              stroke="var(--accent-teal)"
              strokeWidth="2.2"
              strokeDasharray="8 4"
            />
            <rect
              x="76"
              y="156"
              width="608"
              height="16"
              rx="8"
              fill="var(--accent-teal)"
              fillOpacity="0.18"
            />
          </>
        )}

        {mystery.kind === "dock" && (
          <>
            {/* Gentle river wave + wooden pier divider */}
            <path
              d="M 76 164 Q 114 156 152 164 T 228 164 T 304 164 T 380 164 T 456 164 T 532 164 T 608 164 T 684 164"
              fill="none"
              stroke="var(--accent-teal)"
              strokeOpacity="0.55"
              strokeWidth="2.2"
            />
            <rect
              x="114"
              y="174"
              width="532"
              height="82"
              rx="14"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
          </>
        )}

        {/* Center curtain title */}
        <text
          x="380"
          y={mystery.kind === "dock" ? "197" : "191"}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          {mystery.kind === "cage" ? "鸡和兔藏在笼子里" : copy.curtainTitle}
        </text>

        {/* Two known-rule legend chips so the child clearly sees both types */}
        <g transform={`translate(148, ${mystery.kind === "dock" ? 208 : 206})`}>
          <rect
            width="216"
            height="40"
            rx="10"
            fill="var(--bg-stage)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <g transform="translate(30, 24) scale(0.65)">
            {renderUnitGlyph(mystery.smallType, false)}
          </g>
          <text
            x="56"
            y="25"
            fontSize="12.5"
            fontWeight="700"
            fill="var(--ink-primary)"
          >
            {mystery.smallLegend}
          </text>
        </g>

        <g transform={`translate(396, ${mystery.kind === "dock" ? 208 : 206})`}>
          <rect
            width="216"
            height="40"
            rx="10"
            fill="var(--accent-coral-soft)"
            stroke="var(--accent-coral-border)"
            strokeWidth="1.2"
          />
          <g transform="translate(30, 24) scale(0.65)">
            {renderUnitGlyph(mystery.largeType, false)}
          </g>
          <text
            x="56"
            y="25"
            fontSize="12.5"
            fontWeight="700"
            fill="var(--ink-primary)"
          >
            {mystery.largeLegend}
          </text>
        </g>
      </g>

      {/* Bottom exact 1-to-1 exposed parts: legs / wheels / students */}
      {mystery.kind === "cage" &&
        Array.from({ length: partCount }).map((_, idx) => {
          const lx = singleRowStartX + idx * singleRowStep;
          const isActive = focusMode === "parts" && idx < counted;
          const isCurrent = focusMode === "parts" && idx === counted - 1;
          const legStroke = isActive ? "var(--accent-coral)" : "var(--ink-primary)";
          const footFill = isActive ? "var(--accent-coral)" : "var(--accent-amber)";
          return (
            <g key={`mystery-leg-${idx}`} transform={`translate(${lx}, 270)`} data-mystery-part={idx + 1}>
              <motion.g
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: isCurrent ? 4 : 0 }}
                transition={{ duration: 0.18 }}
              >
                {/* Neutral little leg sticking out below the cage */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="27"
                  stroke={legStroke}
                  strokeWidth={isActive ? 3.2 : 2.6}
                  strokeLinecap="round"
                />
                {/* Cute neutral little foot/paw (does not spoil chicken vs rabbit) */}
                <ellipse
                  cx="2"
                  cy="30"
                  rx="5.5"
                  ry="3.6"
                  fill={footFill}
                  stroke={legStroke}
                  strokeWidth="1.4"
                />
                {/* 1-to-1 count number */}
                {focusMode === "parts" && <text
                  x="0"
                  y="48"
                  textAnchor="middle"
                  fontSize={partCount > 22 ? "9.5" : "10.5"}
                  fontWeight="700"
                  fill={isActive ? "var(--accent-coral)" : "var(--ink-muted)"}
                >
                  {idx + 1}
                </text>}
              </motion.g>
            </g>
          );
        })}

      {mystery.kind === "shed" &&
        Array.from({ length: partCount }).map((_, idx) => {
          const wx = singleRowStartX + idx * singleRowStep;
          const isActive = focusMode === "parts" && idx < counted;
          const isCurrent = focusMode === "parts" && idx === counted - 1;
          return (
            <g key={`mystery-wheel-${idx}`} transform={`translate(${wx}, 270)`} data-mystery-part={idx + 1}>
              <motion.g
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: isCurrent ? 4 : 0 }}
                transition={{ duration: 0.18 }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="14"
                  stroke={isActive ? "var(--accent-coral)" : "var(--ink-secondary)"}
                  strokeWidth="2.2"
                />
                <circle
                  cx="0"
                  cy="22"
                  r={partCount > 20 ? 7.5 : 8.5}
                  fill={isActive ? "var(--accent-coral-soft)" : "var(--bg-surface)"}
                  stroke={isActive ? "var(--accent-coral)" : "var(--ink-primary)"}
                  strokeWidth="2.2"
                />
                <circle
                  cx="0"
                  cy="22"
                  r="2.2"
                  fill={isActive ? "var(--accent-coral)" : "var(--ink-primary)"}
                />
                <text
                  x="0"
                  y="46"
                  textAnchor="middle"
                  fontSize={partCount > 20 ? "9.5" : "10.5"}
                  fontWeight="700"
                  fill={isActive ? "var(--accent-coral)" : "var(--ink-muted)"}
                >
                  {idx + 1}
                </text>
              </motion.g>
            </g>
          );
        })}

      {mystery.kind === "dock" &&
        Array.from({ length: partCount }).map((_, idx) => {
          const isSecondRow = idx >= row1Count;
          const rowIdx = isSecondRow ? idx - row1Count : idx;
          const rowTotal = isSecondRow ? row2Count : row1Count;
          const rowSpan =
            rowTotal <= 1 ? 0 : Math.min(540, Math.max(200, (rowTotal - 1) * 28));
          const kx = 380 - rowSpan / 2 + (rowTotal <= 1 ? 0 : (rowIdx * rowSpan) / (rowTotal - 1));
          const ky = isSecondRow ? 314 : 282;
          const isActive = focusMode === "parts" && idx < counted;
          const isCurrent = focusMode === "parts" && idx === counted - 1;
          return (
            <g key={`mystery-kid-${idx}`} transform={`translate(${kx}, ${ky})`} data-mystery-part={idx + 1}>
              <motion.g
                initial={{ opacity: 0, y: -3 }}
                animate={{ opacity: 1, y: isCurrent ? -4 : 0 }}
                transition={{ duration: 0.16 }}
              >
                {/* Minimalist kid silhouette (head + arched shoulders) */}
                <circle
                  cx="0"
                  cy="-5"
                  r="4.2"
                  fill={isActive ? "var(--accent-coral)" : "var(--accent-teal)"}
                />
                <path
                  d="M -6 8 C -6 1 6 1 6 8 Z"
                  fill={isActive ? "var(--accent-coral)" : "var(--accent-teal)"}
                  fillOpacity={isActive ? 0.95 : 0.78}
                />
              </motion.g>
            </g>
          );
        })}

      {/* Bottom bracket + total parts pill (kept clear of bottom-right replay button) */}
      <g>
        {!isTwoRowParts && partCount > 1 && (
          <path
            d={`M ${singleRowStartX} 326 L ${singleRowStartX} 333 L ${singleRowStartX + singleRowSpan} 333 L ${singleRowStartX + singleRowSpan} 326`}
            fill="none"
            stroke={focusMode === "parts" ? "var(--accent-coral)" : "var(--border-strong)"}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
        <rect
          x="206"
          y="344"
          width="348"
          height="34"
          rx="17"
          fill={focusMode === "parts" ? "var(--accent-coral)" : "var(--accent-coral-soft)"}
          stroke="var(--accent-coral)"
          strokeWidth="1.6"
        />
        <text
          x="380"
          y="366"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill={focusMode === "parts" ? "#ffffff" : "var(--accent-coral)"}
        >
          {copy.bottomCallout}
        </text>
      </g>
    </StageFrame>
  );
}

export function ArraySwapEngine({ scene }: { scene: ArraySwapSceneState }) {
  if (scene.mysteryStage) {
    return (
      <MysteryStageView
        unitTitle={scene.unitTitle}
        summaryBanner={scene.summaryBanner}
        mystery={scene.mysteryStage}
      />
    );
  }

  const count = scene.units.length;
  const cols = count <= 5 ? count : count <= 8 ? 4 : 5;
  const rows = Math.ceil(count / cols);
  const cardW = cols >= 5 ? 124 : 144;
  const cardH = rows >= 3 ? 104 : 132;
  const gapX = 16;
  const gapY = 18;
  const gridW = cols * cardW + (cols - 1) * gapX;
  const startX = (760 - gridW) / 2;
  const startY = scene.summaryBanner ? 74 : 56;

  return (
    <StageFrame ariaLabel={scene.unitTitle}>
      {/* Top status banner */}
      {scene.summaryBanner && (
        <motion.g
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <rect
            x="110"
            y="18"
            width="540"
            height="36"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <text
            x="380"
            y="41"
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="var(--ink-primary)"
          >
            {scene.summaryBanner}
          </text>
        </motion.g>
      )}

      {/* Unit Cards */}
      {scene.units.map((unit, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = startX + col * (cardW + gapX);
        const y = startY + row * (cardH + gapY);
        const isConverted = unit.state === "converted";
        const isHighlighted = unit.state === "highlighted";
        const isLifted = unit.state === "lifted";
        // Wheels and boat seats use concrete counters below each card. Extra
        // dashed “future part” circles make Step 2 look like unrelated empty
        // wheels, so keep this visual cue only for the original chicken/rabbit
        // legs model.
        const showLiftedPartGhosts =
          unit.baseType === "chicken" || unit.baseType === "rabbit";

        const borderColor = isConverted
          ? "var(--accent-coral)"
          : isHighlighted
            ? "var(--accent-teal)"
            : "var(--border-strong)";

        const fillColor = isConverted
          ? "var(--accent-coral-soft)"
          : isHighlighted
            ? "var(--accent-teal-soft)"
            : "var(--bg-surface)";

        return (
          <motion.g
            key={unit.id}
            initial={false}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            filter="url(#fig-soft-shadow)"
          >
            <rect
              width={cardW}
              height={cardH}
              rx="14"
              fill={fillColor}
              stroke={borderColor}
              strokeWidth={isConverted || isHighlighted ? 2.2 : 1.5}
            />

            {/* Index tag */}
            <text
              x="12"
              y="20"
              fontSize="11"
              fontWeight="600"
              fill="var(--ink-muted)"
            >
              #{idx + 1}
            </text>

            {/* State pill */}
            <text
              x={cardW - 10}
              y="20"
              textAnchor="end"
              fontSize="11"
              fontWeight="600"
              fill={isConverted ? "var(--accent-coral)" : "var(--ink-secondary)"}
            >
              {unit.label}
            </text>

            {/* Glyph */}
            <g transform={`translate(${cardW / 2}, ${cardH * 0.46})`}>
              {renderUnitGlyph(unit.baseType, isConverted)}
            </g>

            {/* Part dots (legs / wheels / seats) */}
            <g transform={`translate(${cardW / 2}, ${cardH - 22})`}>
              {Array.from({ length: unit.currentLegs }).map((_, pIdx) => {
                const totalP = unit.currentLegs;
                const spacing = totalP > 4 ? 14 : 18;
                const px = (pIdx - (totalP - 1) / 2) * spacing;
                const isAdded = pIdx >= unit.currentLegs - unit.addedLegs;
                return (
                  <motion.circle
                    key={`${unit.id}-leg-${pIdx}`}
                    cx={px}
                    cy={0}
                    r={5}
                    initial={false}
                    animate={{
                      scale: isAdded ? [0.6, 1.25, 1] : 1,
                      fill: isAdded ? "var(--accent-coral)" : "var(--ink-primary)",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })}

              {/* Lifted / ghosted legs shown beneath with dashed coral circle */}
              {isLifted &&
                showLiftedPartGhosts &&
                unit.liftedLegs > 0 &&
                Array.from({ length: unit.liftedLegs }).map((_, gIdx) => {
                  const gx = (gIdx - (unit.liftedLegs - 1) / 2) * 18;
                  return (
                    <motion.g
                      key={`${unit.id}-lifted-${gIdx}`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 0.8, y: 12 }}
                      transition={{ duration: 0.35 }}
                    >
                      <circle
                        cx={gx}
                        cy={0}
                        r={4.5}
                        fill="none"
                        stroke="var(--accent-coral)"
                        strokeWidth="1.5"
                        strokeDasharray="2.5 2"
                      />
                    </motion.g>
                  );
                })}
            </g>
          </motion.g>
        );
      })}

      {/* Diff pool bar at bottom when replacing */}
      {scene.diffPool && (
        <g transform="translate(110, 386)">
          <motion.g
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
          <rect
            width="540"
            height="36"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--accent-coral-border)"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="23"
            fontSize="13"
            fontWeight="600"
            fill="var(--ink-primary)"
          >
            待补差额池：还剩 {scene.diffPool.remaining} {scene.partLabel}
          </text>
          <g transform="translate(270, 18)">
            {Array.from({ length: Math.min(scene.diffPool.totalNeeded, 16) }).map((_, i) => {
              const active = i < scene.diffPool!.remaining;
              return (
                <circle
                  key={`pool-${i}`}
                  cx={i * 15}
                  cy={0}
                  r={4.5}
                  fill={active ? "var(--accent-coral)" : "var(--border-subtle)"}
                />
              );
            })}
          </g>
          </motion.g>
        </g>
      )}
    </StageFrame>
  );
}
