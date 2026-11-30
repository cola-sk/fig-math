import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { VennSetSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function VennSetEngine({ scene }: { scene: VennSetSceneState }) {
  const [inspect, setInspect] = useState<
    | "none"
    | "left"
    | "right"
    | "third"
    | "overlap"
    | "triple"
    | "empty"
    | "double"
  >("none");

  useEffect(() => {
    setInspect("none");
  }, [
    scene.highlightZone,
    scene.leftTotal,
    scene.rightTotal,
    scene.overlapCount,
    scene.thirdSet?.total,
    scene.stickerRow?.stageMode,
    scene.stickerRow?.leftPlaced,
    scene.stickerRow?.rightPlaced,
    scene.stickerRow?.rightFrom,
  ]);

  if (scene.stickerRow) {
    return (
      <StickerRowStage
        scene={scene}
        sticker={scene.stickerRow}
        inspect={
          inspect === "empty" ||
          inspect === "double" ||
          inspect === "left" ||
          inspect === "right"
            ? inspect
            : "none"
        }
        onInspect={setInspect}
      />
    );
  }

  // 3-Set Venn Diagram mode (7 distinct regions)
  if (scene.thirdSet) {
    const t = scene.thirdSet;
    const onlyA = Math.max(0, scene.leftTotal - t.abOnly - t.acOnly - t.abc);
    const onlyB = Math.max(0, scene.rightTotal - t.abOnly - t.bcOnly - t.abc);
    const onlyC = Math.max(0, t.total - t.acOnly - t.bcOnly - t.abc);
    const union3 = onlyA + onlyB + onlyC + t.abOnly + t.acOnly + t.bcOnly + t.abc;
    const showSingle = Boolean(t.visibleSingles);
    const showPair = Boolean(t.visiblePairwise);
    const showTriple = Boolean(t.visibleTriple);
    const visible = (
      key: NonNullable<VennSetSceneState["visibleValues"]>[number],
    ) => !scene.visibleValues || scene.visibleValues.includes(key);

    const cxA = 322;
    const cyA = 204;
    const cxB = 438;
    const cyB = 204;
    const cxC = 380;
    const cyC = 292;
    const r3 = 82;

    const controls3 = (
      <>
        <Button
          type="button"
          onClick={() => setInspect("left")}
          aria-label={`点亮${scene.leftLabel}圈`}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            inspect === "left"
              ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
          }`}
        >
          <span>点亮{scene.leftLabel}圈</span>
        </Button>
        <Button
          type="button"
          onClick={() => setInspect("right")}
          aria-label={`点亮${scene.rightLabel}圈`}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            inspect === "right"
              ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          }`}
        >
          <span>点亮{scene.rightLabel}圈</span>
        </Button>
        <Button
          type="button"
          onClick={() => setInspect("third")}
          aria-label={`点亮${t.label}圈`}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            inspect === "third"
              ? "border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-blue)]"
          }`}
        >
          <span>点亮{t.label}圈</span>
        </Button>
        <Button
          type="button"
          onClick={() => setInspect("triple")}
          aria-label="观察最中间三圈交集"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            inspect === "triple"
              ? "border-[var(--accent-amber)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-amber)]"
          }`}
        >
          <span>看最中心三圈交集</span>
        </Button>
      </>
    );

    const caption3 =
      inspect === "triple"
        ? "最中心的小三角同时被 3 个圈覆盖：三圈直接相加它被算了 3 次，减掉 3 块两两重叠时又被减了 3 次，最后要再加回 1 次！"
        : inspect === "left"
          ? `${scene.leftLabel}圈共 ${scene.leftTotal} 人，包含了只选它、选两项和三项都选的同学。`
          : inspect === "right"
            ? `${scene.rightLabel}圈共 ${scene.rightTotal} 人，同样与另外两个圈有重叠！`
            : inspect === "third"
              ? `${t.label}圈共 ${t.total} 人，与上面两个圈各有一块两两重叠，最中间是三项都会！`
              : "点击上方按钮分别点亮三个圈和最中心交集，看清三集合容斥的 7 块区域！";

    return (
      <StageFrame
        ariaLabel="三集合容斥韦恩图舞台"
        controls={controls3}
        statusCaption={caption3}
        onReplay={() => setInspect("none")}
      >
        {scene.annotation && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect
              x="76"
              y="18"
              width="608"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="380"
              y="41"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        )}

        <rect
          x="76"
          y="72"
          width="608"
          height="334"
          rx="20"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="2"
        />
        <text x="98" y="98" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
          {scene.hideTotalCount
            ? scene.totalLabel
            : `${scene.totalLabel}：${scene.totalCount} 人`}
        </text>

        {/* Circle A (Coral) */}
        <circle
          cx={cxA}
          cy={cyA}
          r={r3}
          fill="var(--accent-coral)"
          fillOpacity={inspect === "left" ? 0.3 : inspect === "none" ? 0.16 : 0.08}
          stroke="var(--accent-coral)"
          strokeWidth={inspect === "left" ? 3.2 : 2}
        />
        {/* Circle B (Teal) */}
        <circle
          cx={cxB}
          cy={cyB}
          r={r3}
          fill="var(--accent-teal)"
          fillOpacity={inspect === "right" ? 0.3 : inspect === "none" ? 0.16 : 0.08}
          stroke="var(--accent-teal)"
          strokeWidth={inspect === "right" ? 3.2 : 2}
        />
        {/* Circle C (Blue) */}
        <circle
          cx={cxC}
          cy={cyC}
          r={r3}
          fill="var(--accent-blue)"
          fillOpacity={inspect === "third" ? 0.3 : inspect === "none" ? 0.16 : 0.08}
          stroke="var(--accent-blue)"
          strokeWidth={inspect === "third" ? 3.2 : 2}
        />

        {/* Circle Titles */}
        <text x={cxA - 68} y={cyA - 74} textAnchor="end" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
          {scene.leftLabel} ({scene.leftTotal}人)
        </text>
        <text x={cxB + 68} y={cyB - 74} textAnchor="start" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
          {scene.rightLabel} ({scene.rightTotal}人)
        </text>
        <text x={cxC + 102} y={cyC + 54} textAnchor="start" fontSize="13.5" fontWeight="800" fill="var(--accent-blue)">
          {t.label} ({t.total}人)
        </text>

        {/* 3 Single-only regions */}
        <text x={cxA - 36} y={cyA - 6} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-coral)">
          {showSingle ? `${onlyA}` : "?"}
        </text>
        <text x={cxB + 36} y={cyB - 6} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-teal)">
          {showSingle ? `${onlyB}` : "?"}
        </text>
        <text x={cxC} y={cyC + 44} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-blue)">
          {showSingle ? `${onlyC}` : "?"}
        </text>

        {/* 3 Pairwise-only regions */}
        <text x={380} y={178} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--ink-primary)">
          {showPair ? `${t.abOnly}` : "?"}
        </text>
        <text x={338} y={266} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--ink-primary)">
          {showPair ? `${t.acOnly}` : "?"}
        </text>
        <text x={422} y={266} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--ink-primary)">
          {showPair ? `${t.bcOnly}` : "?"}
        </text>

        {/* Triple Center Pill */}
        <g transform="translate(380, 232)">
          <motion.g
            initial={false}
            animate={{
              scale:
                inspect === "triple" || scene.highlightZone === "overlap"
                  ? 1.12
                  : 1,
            }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
          >
            <circle
              cx="0"
              cy="0"
              r="20"
              fill="var(--bg-surface)"
              stroke="var(--accent-coral)"
              strokeWidth={inspect === "triple" || scene.highlightZone === "overlap" ? 3 : 2}
              filter="url(#fig-soft-shadow)"
            />
            <text x="0" y="-4" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink-secondary)">
              三项都会
            </text>
            <text x="0" y="11" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="var(--accent-coral)">
              {showTriple ? `${t.abc}人` : "?人"}
            </text>
          </motion.g>
        </g>

        {/* Footer */}
        <g transform="translate(98, 390)">
          <text fontSize="13" fontWeight="700" fill="var(--ink-primary)">
            至少会一项：{visible("union") ? union3 : "?"} 人
          </text>
        </g>
        {scene.neitherCount > 0 && (
          <g transform="translate(662, 390)">
            <text textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-secondary)">
              都不会：{visible("neither") ? scene.neitherCount : "?"} 人
            </text>
          </g>
        )}
      </StageFrame>
    );
  }

  const cxLeft = 308;
  const cxRight = 452;
  const cy = 248;
  const r = 104;

  const onlyLeft = Math.max(0, scene.leftTotal - scene.overlapCount);
  const onlyRight = Math.max(0, scene.rightTotal - scene.overlapCount);
  const visible = (
    key: NonNullable<VennSetSceneState["visibleValues"]>[number],
  ) => !scene.visibleValues || scene.visibleValues.includes(key);
  const unionCount = onlyLeft + scene.overlapCount + onlyRight;

  const controls = (
    <>
      <Button
        type="button"
        onClick={() => setInspect("left")}
        aria-label={`点亮${scene.leftLabel}圈`}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          inspect === "left"
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>点亮{scene.leftLabel}圈</span>
      </Button>
      <Button
        type="button"
        onClick={() => setInspect("right")}
        aria-label={`点亮${scene.rightLabel}圈`}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          inspect === "right"
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>点亮{scene.rightLabel}圈</span>
      </Button>
      <Button
        type="button"
        onClick={() => setInspect("overlap")}
        aria-label="观察中间重叠部分"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          inspect === "overlap"
            ? "border-[var(--accent-amber)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-amber)]"
        }`}
      >
        <span>观察中间重叠部分</span>
      </Button>
    </>
  );

  const statusCaption =
    inspect === "left"
      ? `${scene.leftLabel}圈一共 ${scene.leftTotal} 人，包含了左边独有和中间重叠区域。`
      : inspect === "right"
        ? `${scene.rightLabel}圈一共 ${scene.rightTotal} 人，同样包含了中间重叠区域！`
        : inspect === "overlap"
          ? visible("overlap")
            ? `中间「都喜欢」的 ${scene.overlapCount} 人在左圈和右圈里各被数了 1 次，直接相加会被重复算两次！`
            : "仔细看中间相交区：既在左圈里、又在右圈里，直接把两圈相加时它会被数几次？"
          : "点击上方按钮分别点亮两个圈，观察中间重叠区发生了什么变化！";

  return (
    <StageFrame
      ariaLabel="集合重叠韦恩图舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setInspect("none")}
    >
      {scene.annotation && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect
            x="90"
            y="18"
            width="580"
            height="36"
            rx="12"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="380"
            y="41"
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="var(--ink-primary)"
          >
            {scene.annotation}
          </text>
        </motion.g>
      )}

      {/* Outer Universe Box */}
      <rect
        x="80"
        y="74"
        width="600"
        height="332"
        rx="20"
        fill={
          scene.highlightZone === "neither"
            ? "var(--accent-blue-soft)"
            : "var(--bg-surface)"
        }
        stroke={
          scene.highlightZone === "neither"
            ? "var(--accent-blue)"
            : "var(--border-strong)"
        }
        strokeWidth="2"
      />
        <text
          x="102"
          y="102"
          fontSize="14"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          {scene.hideTotalCount
            ? scene.totalLabel
            : `${scene.totalLabel}：${scene.totalCount} 人`}
        </text>

      {/* Left Circle */}
      <motion.circle
        cx={cxLeft}
        cy={cy}
        r={r}
        fill="var(--accent-coral)"
        fillOpacity={
          inspect === "left"
            ? 0.32
            : inspect === "right"
              ? 0.08
              : scene.highlightZone === "neither"
                ? 0.1
                : 0.18
        }
        stroke="var(--accent-coral)"
        strokeWidth={
          inspect === "left" || scene.highlightZone === "disjoint" ? 3.5 : 2.2
        }
      />

      {/* Right Circle */}
      <motion.circle
        cx={cxRight}
        cy={cy}
        r={r}
        fill="var(--accent-teal)"
        fillOpacity={
          inspect === "right"
            ? 0.32
            : inspect === "left"
              ? 0.08
              : scene.highlightZone === "neither"
                ? 0.1
                : 0.18
        }
        stroke="var(--accent-teal)"
        strokeWidth={
          inspect === "right" || scene.highlightZone === "disjoint" ? 3.5 : 2.2
        }
      />

      {/* Left & Right Circle Titles */}
      <text
        x={cxLeft - 44}
        y={cy - r - 12}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="var(--accent-coral)"
      >
        {scene.leftLabel} ({scene.leftTotal}人)
      </text>
      <text
        x={cxRight + 44}
        y={cy - r - 12}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="var(--accent-teal)"
      >
        {scene.rightLabel} ({scene.rightTotal}人)
      </text>

      {/* Region Numbers */}
      <g>
        <text
          x={cxLeft - 46}
          y={cy - 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="var(--ink-secondary)"
        >
          只喜欢左边
        </text>
        <text
          x={cxLeft - 46}
          y={cy + 20}
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="var(--accent-coral)"
        >
          {visible("disjoint") ? onlyLeft : "?"}人
        </text>
      </g>

      <g>
        <text
          x={cxRight + 46}
          y={cy - 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="var(--ink-secondary)"
        >
          只喜欢右边
        </text>
        <text
          x={cxRight + 46}
          y={cy + 20}
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill="var(--accent-teal)"
        >
          {visible("disjoint") ? onlyRight : "?"}人
        </text>
      </g>

      {/* Overlap Intersection Pill */}
      <motion.g
        initial={false}
        animate={{
          scale:
            inspect === "overlap" || scene.highlightZone === "overlap"
              ? 1.08
              : 1,
        }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <rect
          x="342"
          y={cy - 28}
          width="76"
          height="56"
          rx="14"
          fill="var(--bg-surface)"
          stroke={
            inspect === "overlap" || scene.highlightZone === "overlap"
              ? "var(--accent-coral)"
              : "var(--border-strong)"
          }
          strokeWidth={
            inspect === "overlap" || scene.highlightZone === "overlap"
              ? 2.8
              : 1.5
          }
          filter="url(#fig-soft-shadow)"
        />
        <text
          x="380"
          y={cy - 5}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="700"
          fill="var(--ink-secondary)"
        >
          都喜欢
        </text>
        <text
          x="380"
          y={cy + 18}
          textAnchor="middle"
          fontSize="18"
          fontWeight="800"
          fill="var(--accent-coral)"
        >
          {visible("overlap") ? scene.overlapCount : "?"}人
        </text>
      </motion.g>

      {/* Union / Neither Summary Footer */}
      <g transform="translate(102, 386)">
        <text fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
          至少喜欢一项：{visible("union") ? unionCount : "?"} 人
        </text>
      </g>
      <g transform="translate(658, 386)">
        <text
          textAnchor="end"
          fontSize="13.5"
          fontWeight="700"
          fill={
            scene.highlightZone === "neither"
              ? "var(--accent-blue)"
              : "var(--ink-secondary)"
          }
        >
          两样都不喜欢：{visible("neither") ? scene.neitherCount : "?"} 人
        </text>
      </g>
    </StageFrame>
  );
}

type StickerSpec = NonNullable<VennSetSceneState["stickerRow"]>;

function StickerRowStage({
  scene,
  sticker,
  inspect,
  onInspect,
}: {
  scene: VennSetSceneState;
  sticker: StickerSpec;
  inspect: "none" | "empty" | "double" | "left" | "right";
  onInspect: (next: "none" | "empty" | "double" | "left" | "right") => void;
}) {
  const isRaw = sticker.stageMode === "raw";
  const n = Math.max(1, scene.totalCount);
  const blue = isRaw ? 0 : Math.min(n, Math.max(0, sticker.leftPlaced));
  const green = isRaw ? 0 : Math.min(n, Math.max(0, sticker.rightPlaced));
  const greenStart = sticker.rightFrom === "right" ? n - green : 0;
  const hasBlue = (i: number) => i < blue;
  const hasGreen = (i: number) => i >= greenStart && i < greenStart + green;
  const kids = Array.from({ length: n }, (_, i) => ({
    i,
    b: hasBlue(i),
    g: hasGreen(i),
  }));
  const doubleCount = kids.filter((k) => k.b && k.g).length;
  const emptyCount = kids.filter((k) => !k.b && !k.g).length;
  const onlyBlue = blue - doubleCount;
  const onlyGreen = green - doubleCount;
  const blueRemain = scene.leftTotal - blue;
  const greenRemain = scene.rightTotal - green;
  const active =
    inspect === "empty" || inspect === "double"
      ? inspect
      : (sticker.focus ?? "none");

  const left = 70;
  const width = 620;
  const cellW = width / n;
  const cx = (i: number) => left + cellW * (i + 0.5);
  const headR = Math.min(7, cellW * 0.3);
  const bodyHalf = Math.min(8, cellW * 0.36);
  const stickerSize = Math.min(11, cellW * 0.58);

  const rangeOf = (pred: (k: { b: boolean; g: boolean }) => boolean) => {
    const hit = kids.filter(pred);
    if (hit.length === 0) return null;
    return { from: hit[0].i, to: hit[hit.length - 1].i };
  };
  const focusRange =
    active === "double"
      ? rangeOf((k) => k.b && k.g)
      : active === "empty"
        ? rangeOf((k) => !k.b && !k.g)
        : null;

  const chipBase =
    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition";
  const idleChip =
    "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]";
  const emptyChip = `${chipBase} ${
    inspect === "empty"
      ? "border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
      : `${idleChip} hover:border-[var(--accent-blue)]`
  }`;
  const doubleChip = `${chipBase} ${
    inspect === "double"
      ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
      : `${idleChip} hover:border-[var(--accent-coral)]`
  }`;
  const rawLeftChip = `${chipBase} ${
    inspect === "left"
      ? "border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
      : `${idleChip} hover:border-[var(--accent-blue)]`
  }`;
  const rawRightChip = `${chipBase} ${
    inspect === "right"
      ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
      : `${idleChip} hover:border-[var(--accent-teal)]`
  }`;

  const bracket = (from: number, to: number, y: number, up: boolean, label: string, color: string) => {
    const x1 = cx(from) - cellW * 0.42;
    const x2 = cx(to) + cellW * 0.42;
    const tick = up ? 6 : -6;
    return (
      <g>
        <path
          d={`M ${x1} ${y + tick} L ${x1} ${y} L ${x2} ${y} L ${x2} ${y + tick}`}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
        <text
          x={(x1 + x2) / 2}
          y={up ? y - 7 : y + 17}
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="800"
          fill={color}
        >
          {label}
        </text>
      </g>
    );
  };

  if (isRaw) {
    const rawCaption =
      inspect === "left"
        ? `题干告诉我们：全班 ${n} 人里，会${scene.leftLabel}的有 ${scene.leftTotal} 人，但没说具体是哪几位同学。`
        : inspect === "right"
          ? `题干告诉我们：全班 ${n} 人里，会${scene.rightLabel}的有 ${scene.rightTotal} 人，也没说和会${scene.leftLabel}的是否重叠。`
          : `先读清题干条件：全班 ${n} 人，只知道会${scene.leftLabel}和会${scene.rightLabel}各自的人数，还没标出谁会哪一项。`;

    const rawControls = (
      <>
        <Button
          type="button"
          onClick={() => onInspect("left")}
          aria-label={`看会${scene.leftLabel}的人数条件`}
          className={rawLeftChip}
        >
          <span>看「会{scene.leftLabel}」条件</span>
        </Button>
        <Button
          type="button"
          onClick={() => onInspect("right")}
          aria-label={`看会${scene.rightLabel}的人数条件`}
          className={rawRightChip}
        >
          <span>看「会{scene.rightLabel}」条件</span>
        </Button>
      </>
    );

    const conditionCard = (
      x: number,
      label: string,
      count: number,
      accent: string,
      softBg: string,
      activeCard: boolean,
    ) => (
      <g transform={`translate(${x}, 68)`}>
        <rect
          width="250"
          height="54"
          rx="12"
          fill={activeCard ? softBg : "var(--bg-surface)"}
          stroke={activeCard ? accent : "var(--border-strong)"}
          strokeWidth={activeCard ? 2.2 : 1.2}
        />
        <circle cx="28" cy="27" r="10" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
        <text x="50" y="24" fontSize="12.5" fontWeight="700" fill="var(--ink-secondary)">
          已知条件：会{label}
        </text>
        <text x="50" y="44" fontSize="16" fontWeight="800" fill={accent}>
          共 {count} 人（具体是谁：未知）
        </text>
      </g>
    );

    return (
      <StageFrame
        ariaLabel="全班人数与题干原始条件舞台"
        controls={rawControls}
        statusCaption={rawCaption}
        onReplay={() => onInspect("none")}
      >
        {scene.annotation && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect x="76" y="14" width="608" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="380" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
              {scene.annotation}
            </text>
          </motion.g>
        )}

        {conditionCard(
          80,
          scene.leftLabel,
          scene.leftTotal,
          "var(--accent-blue)",
          "var(--accent-blue-soft)",
          inspect === "left",
        )}
        {conditionCard(
          430,
          scene.rightLabel,
          scene.rightTotal,
          "var(--accent-teal)",
          "var(--accent-teal-soft)",
          inspect === "right",
        )}

        {bracket(0, n - 1, 166, true, `${scene.totalLabel}共 ${n} 人`, "var(--ink-primary)")}

        {kids.map((k) => {
          const x = cx(k.i);
          return (
            <g key={k.i} data-sticker-kid="empty">
              <circle cx={x} cy="204" r={headR} fill="var(--border-strong)" />
              <path
                d={`M ${x - bodyHalf} 240 L ${x - bodyHalf} 222 Q ${x} 208 ${x + bodyHalf} 222 L ${x + bodyHalf} 240 Z`}
                fill="var(--border-strong)"
              />
              <text
                x={x}
                y="260"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--ink-secondary)"
              >
                ?
              </text>
              {(k.i === 0 || (k.i + 1) % 5 === 0 || k.i === n - 1) && (
                <text x={x} y="280" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-secondary)">
                  {k.i + 1}
                </text>
              )}
            </g>
          );
        })}

        <g transform="translate(150, 326)">
          <rect width="460" height="40" rx="20" fill="var(--bg-surface)" stroke="var(--accent-coral)" strokeWidth="1.8" />
          <text x="230" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-coral)">
            请问：「{sticker.extremumLabel ?? "至少"}」有多少名同学两项运动都会？ ？人
          </text>
        </g>
      </StageFrame>
    );
  }

  const caption =
    inspect === "empty"
      ? blue === 0 && green === 0
        ? `贴纸还没发，全班 ${n} 人手里都还空着。`
        : emptyCount === 0
          ? "现在每个同学手里都至少有 1 张贴纸，没有空着的人了。"
          : sticker.hideEmptyCount
            ? "浅蓝底色里的同学手里还空着，一张贴纸都没有。数一数有几人？"
            : `还空着的同学有 ${emptyCount} 人。`
      : inspect === "double"
        ? doubleCount === 0
          ? "现在还没有同学同时拿到两张贴纸。"
          : sticker.revealDouble
            ? `有 ${doubleCount} 人同时拿到蓝、绿两张贴纸，他们两项都会！`
            : "珊瑚色底色里的同学同时拿到了两张贴纸，数一数有几人？先自己数！"
        : "点击上方按钮，看看谁手里还空着、谁拿到了两张贴纸。";

  const controls = (
    <>
      <Button
        type="button"
        onClick={() => onInspect("empty")}
        aria-label="点亮手里空着的同学"
        className={emptyChip}
      >
        <span>点亮手里空着的同学</span>
      </Button>
      <Button
        type="button"
        onClick={() => onInspect("double")}
        aria-label="点亮两张贴纸都有的同学"
        className={doubleChip}
      >
        <span>点亮两张贴纸都有的同学</span>
      </Button>
    </>
  );

  const pile = (
    x: number,
    title: string,
    color: string,
    remain: number,
    total: number,
    hide: boolean,
  ) => (
    <g transform={`translate(${x}, 68)`}>
      <rect width="250" height="52" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
      {remain > 0 ? (
        Array.from({ length: Math.min(6, remain) }, (_, k) => (
          <rect
            key={k}
            x={14 + k * 4}
            y={14 - k * 1.5}
            width="22"
            height="22"
            rx="5"
            fill={color}
            stroke="var(--bg-surface)"
            strokeWidth="1.5"
          />
        ))
      ) : (
        <rect
          x="18"
          y="15"
          width="24"
          height="22"
          rx="5"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      )}
      <text x="70" y="22" fontSize="12.5" fontWeight="700" fill="var(--ink-secondary)">
        {title}（共 {total} 张）
      </text>
      <text x="70" y="42" fontSize="15" fontWeight="800" fill={color}>
        手里还剩 {hide ? "?" : remain} 张
      </text>
    </g>
  );

  const counter = (x: number, label: string, value: string, color: string) => (
    <g transform={`translate(${x}, 334)`}>
      <rect width="142" height="34" rx="17" fill="var(--bg-surface)" stroke="var(--border-strong)" />
      <text x="71" y="22" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={color}>
        {label}：{value}
      </text>
    </g>
  );

  return (
    <StageFrame
      ariaLabel="排成一排发贴纸的重叠最值舞台"
      controls={controls}
      statusCaption={caption}
      onReplay={() => onInspect("none")}
    >
      {scene.annotation && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect x="76" y="14" width="608" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="380" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
            {scene.annotation}
          </text>
        </motion.g>
      )}

      {pile(80, `${scene.leftLabel}贴纸`, "var(--accent-blue)", blueRemain, scene.leftTotal, false)}
      {pile(430, `${scene.rightLabel}贴纸`, "var(--accent-teal)", greenRemain, scene.rightTotal, Boolean(sticker.hideRightRemain))}

      {focusRange && (
        <rect
          data-sticker-focus={active}
          x={cx(focusRange.from) - cellW * 0.5}
          y="180"
          width={cellW * (focusRange.to - focusRange.from + 1)}
          height="96"
          rx="10"
          fill={active === "double" ? "var(--accent-coral-soft)" : "var(--accent-blue-soft)"}
        />
      )}

      {blue > 0 && bracket(0, blue - 1, 166, true, `${scene.leftLabel} ${blue} 张`, "var(--accent-blue)")}
      {green > 0 &&
        bracket(greenStart, greenStart + green - 1, 298, false, `${scene.rightLabel} ${green} 张`, "var(--accent-teal)")}

      {kids.map((k) => {
        const x = cx(k.i);
        const both = k.b && k.g;
        const bodyFill = both
          ? "var(--accent-coral)"
          : k.b || k.g
            ? "var(--ink-secondary)"
            : "var(--border-strong)";
        return (
          <g key={k.i} data-sticker-kid={both ? "double" : k.b ? "blue" : k.g ? "green" : "empty"}>
            <circle cx={x} cy="198" r={headR} fill={bodyFill} />
            <path
              d={`M ${x - bodyHalf} 234 L ${x - bodyHalf} 216 Q ${x} 202 ${x + bodyHalf} 216 L ${x + bodyHalf} 234 Z`}
              fill={bodyFill}
            />
            {k.b && (
              <motion.rect
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: k.i * 0.02 }}
                x={x - stickerSize / 2}
                y="242"
                width={stickerSize}
                height={stickerSize}
                rx="2.5"
                fill="var(--accent-blue)"
              />
            )}
            {k.g && (
              <motion.rect
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + (k.i - greenStart) * 0.02 }}
                x={x - stickerSize / 2}
                y="258"
                width={stickerSize}
                height={stickerSize}
                rx="2.5"
                fill="var(--accent-teal)"
              />
            )}
            {(k.i === 0 || (k.i + 1) % 5 === 0 || k.i === n - 1) && (
              <text x={x} y="286" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-secondary)">
                {k.i + 1}
              </text>
            )}
          </g>
        );
      })}

      {counter(80, `只有${scene.leftLabel}`, blue === 0 ? "0 人" : sticker.revealBreakdown ? `${onlyBlue} 人` : "? 人", "var(--accent-blue)")}
      {counter(236, "两张都有", sticker.revealDouble ? `${doubleCount} 人` : "? 人", "var(--accent-coral)")}
      {counter(392, `只有${scene.rightLabel}`, green === 0 ? "0 人" : sticker.revealBreakdown ? `${onlyGreen} 人` : "? 人", "var(--accent-teal)")}
      {counter(548, "手里空着", sticker.hideEmptyCount ? "? 人" : `${emptyCount} 人`, "var(--ink-secondary)")}
    </StageFrame>
  );
}
