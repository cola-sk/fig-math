import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { VennSetSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function VennSetEngine({ scene }: { scene: VennSetSceneState }) {
  const [inspect, setInspect] = useState<
    "none" | "left" | "right" | "third" | "overlap" | "triple"
  >("none");

  useEffect(() => {
    setInspect("none");
  }, [
    scene.highlightZone,
    scene.leftTotal,
    scene.rightTotal,
    scene.overlapCount,
    scene.thirdSet?.total,
  ]);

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
