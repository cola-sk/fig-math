import { useEffect, useRef, useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { motion } from "motion/react";
import type { EarlyBookSceneState } from "../../types/lesson";
import { StageFrame } from "../StageFrame";
import { QueueGridStage } from "./QueueGridStage";
import { SquareMatrixStage } from "./SquareMatrixStage";

export function PersonAvatar({
  x,
  y,
  scale = 1,
  variant,
  counted,
  active = false,
  hiddenCount,
}: {
  x: number;
  y: number;
  scale?: number;
  variant: "normal" | "p1" | "p2";
  counted: boolean;
  active?: boolean;
  hiddenCount?: boolean;
}) {
  const fill =
    variant === "p1"
      ? "var(--accent-coral)"
      : variant === "p2"
        ? "var(--accent-blue)"
        : counted
          ? "var(--accent-teal-soft)"
          : "var(--bg-surface)";
  const stroke =
    variant === "p1"
      ? "var(--accent-coral)"
      : variant === "p2"
        ? "var(--accent-blue)"
        : counted
          ? "var(--accent-teal)"
          : "var(--border-strong)";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <motion.g
        initial={false}
        animate={{ y: active ? -4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <circle
          cx="0"
          cy="-9"
          r="5.5"
          fill={hiddenCount ? "var(--bg-surface)" : fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeDasharray={hiddenCount ? "3 2" : undefined}
        />
        <path
          d="M -7.5 13 C -7.5 3.5, -5 -1, 0 -1 C 5 -1, 7.5 3.5, 7.5 13 Z"
          fill={hiddenCount ? "var(--bg-surface)" : fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeDasharray={hiddenCount ? "3 2" : undefined}
        />
        {hiddenCount && (
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="var(--ink-muted)"
          >
            ?
          </text>
        )}
      </motion.g>
    </g>
  );
}

export function QueueActionStage({ scene }: { scene: EarlyBookSceneState }) {
  if (scene.squareMatrix) {
    return <SquareMatrixStage scene={scene} matrix={scene.squareMatrix} />;
  }
  if (scene.queueGrid) {
    return <QueueGridStage scene={scene} grid={scene.queueGrid} />;
  }

  const seg = scene.queueSegments ?? {
    before: 4,
    target: "主角",
    after: 4,
  };

  if (typeof seg.between === "number" && Boolean(seg.secondTarget)) {
    return <BetweenQueueStage scene={scene} seg={seg} />;
  }

  return <BidirectionalQueueStage scene={scene} seg={seg} />;
}

function BidirectionalQueueStage({
  scene,
  seg,
}: {
  scene: EarlyBookSceneState;
  seg: NonNullable<EarlyBookSceneState["queueSegments"]>;
}) {
  const before = Math.max(0, seg.before);
  const after = Math.max(0, seg.after);
  const total = before + 1 + after;
  const p1Idx = before;
  const fromFront = before + 1;
  const fromBack = after + 1;

  const [frontWave, setFrontWave] = useState<number>(-1);
  const [backWave, setBackWave] = useState<number>(total);
  const [ghostState, setGhostState] = useState<"hidden" | "shown" | "removed">("hidden");
  const [verifyCursor, setVerifyCursor] = useState<number>(-1);
  const [captionOverride, setCaptionOverride] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const runFrontWave = (thenBack = false) => {
    clearTimers();
    setCaptionOverride(
      thenBack
        ? `先从前数到${seg.target}（第 ${fromFront} 个），再从后数到${seg.target}（第 ${fromBack} 个），盯紧红衣服的${seg.target}！`
        : `从前往后逐个报数：1、2……一直数到${seg.target}是第 ${fromFront} 个（包含${seg.target}自己）！`,
    );
    setFrontWave(-1);
    setBackWave(total);
    const stepMs = Math.max(55, Math.min(90, Math.floor(520 / Math.max(1, fromFront))));
    for (let i = 0; i <= p1Idx; i++) {
      const id = window.setTimeout(() => setFrontWave(i), i * stepMs);
      timersRef.current.push(id);
    }
    if (thenBack) {
      const pause = fromFront * stepMs + 220;
      const backMs = Math.max(50, Math.min(85, Math.floor(520 / Math.max(1, fromBack))));
      for (let step = 0; step < fromBack; step++) {
        const idx = total - 1 - step;
        const id = window.setTimeout(() => setBackWave(idx), pause + step * backMs);
        timersRef.current.push(id);
      }
    }
  };

  const runBackWaveOnly = () => {
    clearTimers();
    setCaptionOverride(
      `从后往前逐个报数：1、2……一直数到${seg.target}是第 ${fromBack} 个（同样包含${seg.target}自己）！`,
    );
    setFrontWave(-1);
    setBackWave(total);
    const backMs = Math.max(50, Math.min(85, Math.floor(520 / Math.max(1, fromBack))));
    for (let step = 0; step < fromBack; step++) {
      const idx = total - 1 - step;
      const id = window.setTimeout(() => setBackWave(idx), step * backMs);
      timersRef.current.push(id);
    }
  };

  const runGhostRemoval = () => {
    clearTimers();
    setFrontWave(p1Idx);
    setBackWave(p1Idx);
    setGhostState("shown");
    setCaptionOverride(`把多算出来的 1 个「影子${seg.target}」请走，剩下的才是真正的人数！`);
    const id = window.setTimeout(() => setGhostState("removed"), 360);
    timersRef.current.push(id);
  };

  const runVerifySweep = () => {
    clearTimers();
    setGhostState("hidden");
    setVerifyCursor(-1);
    setCaptionOverride(`验算：${seg.target}前面 ${before} 人 + ${seg.target} 1 人 + 后面 ${after} 人 = ${total} 人！`);
    const stepMs = Math.max(40, Math.min(75, Math.floor(620 / Math.max(1, total))));
    for (let i = 0; i < total; i++) {
      const id = window.setTimeout(() => setVerifyCursor(i), i * stepMs);
      timersRef.current.push(id);
    }
  };

  useEffect(() => {
    clearTimers();
    setCaptionOverride(null);
    setVerifyCursor(-1);
    if (scene.phase === 0) {
      setFrontWave(-1);
      setBackWave(total);
      setGhostState("hidden");
    } else if (scene.phase === 1) {
      setGhostState("hidden");
      runFrontWave(true);
    } else if (scene.phase === 2) {
      setFrontWave(p1Idx);
      setBackWave(p1Idx);
      setGhostState("shown");
    } else if (scene.phase === 3) {
      runGhostRemoval();
    } else {
      setFrontWave(-1);
      setBackWave(total);
      runVerifySweep();
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, before, after, total]);

  const usableLeft = 46;
  const usableWidth = 370;
  const slotStep = Math.min(28, usableWidth / Math.max(1, total));
  const avatarScale = Math.min(0.95, Math.max(0.56, slotStep / 28));
  const startX = usableLeft + (usableWidth - (total - 1) * slotStep) / 2;
  const slotX = (i: number) => startX + i * slotStep;
  const p1X = slotX(p1Idx);
  const rowY = 200;

  const frontDone = frontWave >= p1Idx;
  const backDone = backWave <= p1Idx;
  const bothHitTarget = frontDone && backDone;

  const defaultCaption = (() => {
    if (scene.phase === 0) {
      return `先看清题干：从前往后数${seg.target}排第 ${fromFront}，从后往前数${seg.target}排第 ${fromBack}。`;
    }
    if (scene.phase === 1) {
      return `盯紧红衣服的${seg.target}：从前数到他、从后也数到他，点击上方按钮可以分段重播！`;
    }
    if (scene.phase === 2) {
      return `直接把两段报数加起来时，${seg.target}头顶多出了 1 个「重复影子」，算一算一共数出多少人次？`;
    }
    if (scene.phase === 3) {
      return `把多算的 1 个「影子${seg.target}」请走（−1），算一算这一排真正有多少人？`;
    }
    return `🎉 无重叠验算：前 ${before} 人 + ${seg.target} 1 人 + 后 ${after} 人 = ${total} 人！`;
  })();

  const pillText = (() => {
    if (scene.phase === 0) return `从前第 ${fromFront} · 从后第 ${fromBack}`;
    if (scene.phase === 1) return `双向报数 · 盯紧${seg.target}被数几次`;
    if (scene.phase === 2) return `两段直接相加 · 多出 1 个影子${seg.target}`;
    if (scene.phase === 3) return `请走重复影子 −1 · 真实人数 = ?`;
    return `🎉 验算：${before} + 1 + ${after} = ${total} 人`;
  })();

  const controls = (
    <>
      {scene.phase === 1 && (
        <>
          <Button
            type="button"
            aria-label="演示从前数到主角"
            onClick={() => runFrontWave(false)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)] transition"
          >
            <span>从前数到{seg.target}</span>
          </Button>
          <Button
            type="button"
            aria-label="演示从后数到主角"
            onClick={runBackWaveOnly}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-blue)] transition"
          >
            <span>从后数到{seg.target}</span>
          </Button>
          <Button
            type="button"
            aria-label="演示排队逐段点数"
            onClick={() => runFrontWave(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral)] px-3 py-1 text-xs font-bold text-white transition"
          >
            <span>连演双向报数</span>
          </Button>
        </>
      )}
      {scene.phase === 2 && (
        <Button
          type="button"
          aria-label="演示双向报数重叠"
          onClick={() => runFrontWave(true)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>重看两段相加重叠</span>
        </Button>
      )}
      {scene.phase === 3 && (
        <Button
          type="button"
          aria-label="演示去掉多算的主角"
          onClick={runGhostRemoval}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>再演一次「去掉重复 −1」</span>
        </Button>
      )}
      {scene.phase >= 4 && (
        <Button
          type="button"
          aria-label="演示排队过程动画"
          onClick={runVerifySweep}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>从头到尾数一遍验算</span>
        </Button>
      )}
    </>
  );

  const ghostTagX = p1X > 280 ? p1X - 104 : p1X + 18;

  return (
    <StageFrame
      ariaLabel="排队双向报数 2D 过程动画"
      controls={scene.phase > 0 ? controls : undefined}
      statusCaption={captionOverride ?? defaultCaption}
      onReplay={() => {
        if (scene.phase === 1 || scene.phase === 2) runFrontWave(true);
        else if (scene.phase === 3) runGhostRemoval();
        else if (scene.phase >= 4) runVerifySweep();
      }}
    >
      {/* Left 2D Queue Stage Container */}
      <rect x="24" y="56" width="414" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="34" y="66" width="394" height="264" rx="14" fill="var(--bg-stage)" />

      {/* Direction signs */}
      <text x="48" y="86" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
        排头（前面）→
      </text>
      <text x="414" y="86" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
        ← 排尾（后面）
      </text>

      {/* Duplicated Ghost Twin above target in phase 2 & 3 */}
      {ghostState !== "hidden" && (
        <g transform={`translate(${p1X}, 116)`} data-queue-ghost={ghostState}>
          <motion.g
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: ghostState === "removed" ? 0.22 : 0.95,
              y: ghostState === "removed" ? -16 : 0,
            }}
            transition={{ duration: 0.35 }}
          >
            <circle cx="0" cy="-9" r="5.5" fill="var(--accent-coral-soft)" stroke="var(--accent-coral)" strokeWidth="1.8" strokeDasharray="3 2" />
            <path
              d="M -7.5 13 C -7.5 3.5, -5 -1, 0 -1 C 5 -1, 7.5 3.5, 7.5 13 Z"
              fill="var(--accent-coral-soft)"
              stroke="var(--accent-coral)"
              strokeWidth="1.8"
              strokeDasharray="3 2"
            />
          </motion.g>
        </g>
      )}
      {ghostState !== "hidden" && (
        <g transform={`translate(${ghostTagX}, 106)`}>
          <rect
            width="86"
            height="20"
            rx="10"
            fill={ghostState === "removed" ? "var(--accent-coral)" : "var(--accent-coral-soft)"}
            stroke="var(--accent-coral)"
          />
          <text
            x="43"
            y="14"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill={ghostState === "removed" ? "#ffffff" : "var(--accent-coral)"}
          >
            {ghostState === "removed" ? "−1 去掉重复" : "多算的影子"}
          </text>
        </g>
      )}

      {/* Protagonist Tag */}
      <line x1={p1X} y1={rowY - 20} x2={p1X} y2={rowY - 36} stroke="var(--accent-coral)" strokeWidth="2" />
      <rect x={Math.max(40, Math.min(350, p1X - 30))} y={rowY - 56} width="60" height="20" rx="10" fill="var(--accent-coral)" />
      <text x={Math.max(70, Math.min(380, p1X))} y={rowY - 42} textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
        {seg.target}
      </text>

      {/* Overlap pulse badge when both waves land on target in phase 1 */}
      {scene.phase === 1 && bothHitTarget && (
        <g transform={`translate(${Math.max(92, Math.min(368, p1X))}, 118)`} data-queue-overlap="hit">
          <motion.g initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <rect x="-46" y="-10" width="92" height="20" rx="10" fill="var(--accent-coral-soft)" stroke="var(--accent-coral)" strokeWidth="1.6" />
            <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--accent-coral)">
              两头都数到啦!
            </text>
          </motion.g>
        </g>
      )}

      {/* 1-to-1 People Row */}
      {Array.from({ length: total }, (_, i) => {
        const x = slotX(i);
        const isTarget = i === p1Idx;
        const inFront = scene.phase >= 1 && scene.phase <= 3 && i <= frontWave && i <= p1Idx;
        const inBack = scene.phase >= 1 && scene.phase <= 3 && i >= backWave && i >= p1Idx;
        const inVerify = scene.phase >= 4 && i <= verifyCursor;
        const isHopping =
          (scene.phase === 1 && ((i === frontWave && !frontDone) || (i === backWave && !backDone))) ||
          (scene.phase >= 4 && i === verifyCursor && verifyCursor < total - 1);
        const variant: "normal" | "p1" | "p2" = isTarget
          ? "p1"
          : inBack && !inFront
            ? "p2"
            : "normal";

        return (
          <g key={i} data-queue-kid={isTarget ? "target" : inFront ? "front" : inBack ? "back" : "idle"}>
            <PersonAvatar
              x={x}
              y={rowY}
              scale={avatarScale}
              variant={variant}
              counted={inFront || inVerify}
              active={isHopping || (scene.phase === 1 && isTarget && bothHitTarget)}
            />
            {inFront && (
              <text
                x={x}
                y={rowY + 25}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill={isTarget ? "var(--accent-coral)" : "var(--accent-teal)"}
              >
                {i + 1}
              </text>
            )}
            {inBack && (
              <text
                x={x}
                y={isTarget ? rowY + 37 : rowY + 25}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--accent-blue)"
              >
                {total - i}
              </text>
            )}
            {inVerify && total <= 22 && (
              <text
                x={x}
                y={rowY + 25}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={isTarget ? "var(--accent-coral)" : "var(--ink-secondary)"}
              >
                {i + 1}
              </text>
            )}
          </g>
        );
      })}

      {/* Two staggered overlapping brackets (front 1..fromFront & back 1..fromBack) in phase 1..3 */}
      {scene.phase >= 1 && scene.phase <= 3 && frontWave >= 0 && (
        <g>
          <path
            d={`M ${slotX(0)} 256 L ${slotX(0)} 262 L ${slotX(Math.min(p1Idx, frontWave))} 262 L ${slotX(Math.min(p1Idx, frontWave))} 256`}
            fill="none"
            stroke="var(--accent-teal)"
            strokeWidth="2.2"
            className="fig-flow-dash"
          />
          <text
            x={(slotX(0) + slotX(Math.min(p1Idx, frontWave))) / 2}
            y="276"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="var(--accent-teal)"
          >
            从前数 {Math.min(fromFront, frontWave + 1)} 人（含{seg.target}）
          </text>
        </g>
      )}

      {scene.phase >= 1 && scene.phase <= 3 && backWave < total && (
        <g>
          <path
            d={`M ${slotX(Math.max(p1Idx, backWave))} 290 L ${slotX(Math.max(p1Idx, backWave))} 296 L ${slotX(total - 1)} 296 L ${slotX(total - 1)} 290`}
            fill="none"
            stroke="var(--accent-blue)"
            strokeWidth="2.2"
            className="fig-flow-dash-reverse"
          />
          <text
            x={(slotX(Math.max(p1Idx, backWave)) + slotX(total - 1)) / 2}
            y="310"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="var(--accent-blue)"
          >
            从后数 {total - Math.max(p1Idx, backWave)} 人（含{seg.target}）
          </text>
        </g>
      )}

      {/* Phase 4 clean non-overlapping verification brackets */}
      {scene.phase >= 4 && (
        <g>
          {before > 0 && (
            <>
              <path
                d={`M ${slotX(0)} 258 L ${slotX(0)} 266 L ${slotX(p1Idx - 1)} 266 L ${slotX(p1Idx - 1)} 258`}
                fill="none"
                stroke="var(--accent-teal)"
                strokeWidth="2.2"
              />
              <text x={(slotX(0) + slotX(p1Idx - 1)) / 2} y="282" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-teal)">
                前 {before} 人
              </text>
            </>
          )}
          <text x={p1X} y="282" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-coral)">
            +1
          </text>
          {after > 0 && (
            <>
              <path
                d={`M ${slotX(p1Idx + 1)} 258 L ${slotX(p1Idx + 1)} 266 L ${slotX(total - 1)} 266 L ${slotX(total - 1)} 258`}
                fill="none"
                stroke="var(--accent-blue)"
                strokeWidth="2.2"
              />
              <text x={(slotX(p1Idx + 1) + slotX(total - 1)) / 2} y="282" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-blue)">
                后 {after} 人
              </text>
            </>
          )}
        </g>
      )}

      {/* Dark Contextual Pill */}
      <rect x="76" y="340" width="310" height="24" rx="12" fill="#1e1e1e" />
      <text x="231" y="356" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
        {pillText}
      </text>

      {/* Right 2D Synchronized Model Panel */}
      <rect x="456" y="56" width="280" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <text x="596" y="82" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
        {scene.phase >= 4 ? "无重叠验算模型" : "双向报数拆解"}
      </text>

      {scene.phase >= 4 ? (
        <g>
          <rect x="476" y="102" width="72" height="46" rx="10" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" />
          <text x="512" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">前段</text>
          <text x="512" y="138" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-teal)">{before}</text>

          <text x="556" y="130" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-muted)">+</text>

          <rect x="564" y="102" width="64" height="46" rx="10" fill="var(--accent-coral-soft)" stroke="var(--accent-coral)" />
          <text x="596" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">{seg.target}</text>
          <text x="596" y="138" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-coral)">1</text>

          <text x="636" y="130" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-muted)">+</text>

          <rect x="644" y="102" width="72" height="46" rx="10" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" />
          <text x="680" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">后段</text>
          <text x="680" y="138" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-blue)">{after}</text>
        </g>
      ) : (
        <g>
          <rect x="476" y="102" width="240" height="36" rx="10" fill={scene.phase >= 1 ? "var(--accent-teal-soft)" : "var(--bg-stage)"} stroke={scene.phase >= 1 ? "var(--accent-teal)" : "var(--border-subtle)"} />
          <text x="596" y="125" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--ink-primary)">
            从前往后数：{seg.target}排第 {fromFront} 个
          </text>

          <rect x="476" y="148" width="240" height="36" rx="10" fill={scene.phase >= 1 ? "var(--accent-blue-soft)" : "var(--bg-stage)"} stroke={scene.phase >= 1 ? "var(--accent-blue)" : "var(--border-subtle)"} />
          <text x="596" y="171" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--ink-primary)">
            从后往前数：{seg.target}排第 {fromBack} 个
          </text>
        </g>
      )}

      {/* Overlap status badge in right panel */}
      <rect
        x="476"
        y="198"
        width="240"
        height="42"
        rx="10"
        fill={scene.phase >= 2 ? "var(--accent-coral-soft)" : "var(--bg-stage)"}
        stroke={scene.phase >= 2 ? "var(--accent-coral)" : "var(--border-subtle)"}
      />
      <text x="596" y="216" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">
        {seg.target}被数情况
      </text>
      <text x="596" y="233" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent-coral)">
        {scene.phase < 2
          ? "被数了 ? 次"
          : scene.phase === 2
            ? "被数 2 次（多算了 1 次）"
            : "减去多算的 1 次（−1）"}
      </text>

      {/* Strictly Non-Spoiling Readouts */}
      <rect x="476" y="254" width="240" height="44" rx="10" fill={scene.phase >= 3 ? "var(--accent-teal-soft)" : "var(--bg-stage)"} stroke={scene.phase >= 3 ? "var(--accent-teal)" : "var(--border-strong)"} />
      <text x="596" y="272" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        {scene.middleLabel}
      </text>
      <text x="596" y="291" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-teal)">
        {scene.phase >= 3 ? scene.middleValue : "?"}
      </text>

      <text x="596" y="340" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="var(--accent-coral)">
        结果：{scene.phase >= 4 ? scene.finalValue : "? 人"}
      </text>
    </StageFrame>
  );
}

function BetweenQueueStage({
  scene,
  seg,
}: {
  scene: EarlyBookSceneState;
  seg: NonNullable<EarlyBookSceneState["queueSegments"]>;
}) {
  const before = Math.max(0, seg.before);
  const pos1 = before + 1;
  const between = Math.max(0, seg.between ?? 0);
  const pos2 = pos1 + between + 1;
  const diff = pos2 - pos1;
  const revealBetween = !seg.hideBetween || scene.phase >= 4;

  const [stepOutFront, setStepOutFront] = useState(false);
  const [stepOutSecond, setStepOutSecond] = useState(false);
  const [betweenCursor, setBetweenCursor] = useState(-1);
  const [captionOverride, setCaptionOverride] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const runFrontOut = () => {
    clearTimers();
    setStepOutFront(false);
    setStepOutSecond(false);
    setCaptionOverride(`把第 1 号到第 ${pos1} 号（连同${seg.target}）一起请走！看看最右边还站着谁？`);
    const id = window.setTimeout(() => setStepOutFront(true), 220);
    timersRef.current.push(id);
  };

  const runSecondOut = () => {
    clearTimers();
    setStepOutFront(true);
    setStepOutSecond(false);
    setCaptionOverride(`再请走右端的${seg.secondTarget}（−1），现在只剩夹在两人中间的小伙伴啦！`);
    const id = window.setTimeout(() => setStepOutSecond(true), 240);
    timersRef.current.push(id);
  };

  const runOpenCurtain = () => {
    clearTimers();
    setStepOutFront(true);
    setStepOutSecond(true);
    setBetweenCursor(-1);
    setCaptionOverride(`拉开帘子逐个点名：第 ${pos1 + 1} 号到第 ${pos2 - 1} 号，一共正好 ${between} 人！`);
    const stepMs = Math.max(65, Math.min(115, Math.floor(640 / Math.max(1, between))));
    for (let i = 0; i < between; i++) {
      const id = window.setTimeout(() => setBetweenCursor(i), 120 + i * stepMs);
      timersRef.current.push(id);
    }
  };

  useEffect(() => {
    clearTimers();
    setCaptionOverride(null);
    setBetweenCursor(-1);
    if (scene.phase <= 1) {
      setStepOutFront(false);
      setStepOutSecond(false);
    } else if (scene.phase === 2) {
      runFrontOut();
    } else if (scene.phase === 3) {
      runSecondOut();
    } else {
      runOpenCurtain();
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, pos1, pos2, between]);

  const rowY = 196;
  const usableLeft = 48;
  const usableWidth = 366;

  // Layout coordinates: either mystery curtain (phase 0..3) or 1:1 full kids (phase 4)
  const frontCount = pos1;
  const totalSlotsReveal = pos2;
  const revealStep = Math.min(27, usableWidth / Math.max(1, totalSlotsReveal));
  const revealScale = Math.min(0.9, Math.max(0.54, revealStep / 28));
  const revealStartX = usableLeft + (usableWidth - (totalSlotsReveal - 1) * revealStep) / 2;

  const frontStep = Math.min(28, 168 / Math.max(1, frontCount));
  const frontScale = Math.min(0.92, Math.max(0.64, frontStep / 28));
  const frontStartX = 56;
  const frontX = (i: number) => (revealBetween ? revealStartX + i * revealStep : frontStartX + i * frontStep);
  const p1X = frontX(pos1 - 1);
  const p2X = revealBetween ? revealStartX + (pos2 - 1) * revealStep : 386;
  const curtainLeft = p1X + 20;
  const curtainRight = p2X - 20;
  const curtainW = Math.max(84, curtainRight - curtainLeft);

  const defaultCaption = (() => {
    if (scene.phase === 0) {
      return `先理解题意：${seg.target}排第 ${pos1}，${seg.secondTarget}排第 ${pos2}，「之间」只算夹在中间的小伙伴！`;
    }
    if (scene.phase === 1) {
      return `准备从第 ${pos2} 个里减掉到${seg.target}为止的前 ${pos1} 人，先算算 ${pos2} − ${pos1} = ?`;
    }
    if (scene.phase === 2) {
      return `第 1～${pos1} 号已经请走！仔细看亮着的区域：里面除了中间的人，还站着${seg.secondTarget}呢！`;
    }
    if (scene.phase === 3) {
      return `再把右端的${seg.secondTarget}请走（−1）！现在亮着的区域就只剩两人之间的小伙伴啦！`;
    }
    return `🎉 拉开帘子数一数：第 ${pos1 + 1} 号到第 ${pos2 - 1} 号，正好 ${between} 人！`;
  })();

  const pillText = (() => {
    if (scene.phase === 0) return `${seg.target}第 ${pos1} · ${seg.secondTarget}第 ${pos2} · 之间 = ?`;
    if (scene.phase === 1) return `准备切走第 1～${pos1} 号 · ${pos2} − ${pos1} = ?`;
    if (scene.phase === 2) return `请走前 ${pos1} 人 · 还剩 ${diff} 人（含${seg.secondTarget}）`;
    if (scene.phase === 3) return `再请走${seg.secondTarget} −1 · 之间 = ?`;
    return `🎉 之间正好有 ${between} 人`;
  })();

  const controls = (
    <>
      {scene.phase === 2 && (
        <Button
          type="button"
          aria-label="演示请走前面和主角"
          onClick={runFrontOut}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>再演一次「请走前 {pos1} 人」</span>
        </Button>
      )}
      {scene.phase === 3 && (
        <Button
          type="button"
          aria-label="演示再请走第二位主角"
          onClick={runSecondOut}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>再演一次「请走{seg.secondTarget} −1」</span>
        </Button>
      )}
      {scene.phase >= 4 && (
        <Button
          type="button"
          aria-label="演示拉开帘子逐个点数"
          onClick={runOpenCurtain}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral)] px-3 py-1 text-xs font-bold text-white transition"
        >
          <span>重新逐个点名验算</span>
        </Button>
      )}
    </>
  );

  return (
    <StageFrame
      ariaLabel="排队求两人之间人数 2D 过程动画"
      controls={scene.phase >= 2 ? controls : undefined}
      statusCaption={captionOverride ?? defaultCaption}
      onReplay={() => {
        if (scene.phase === 2) runFrontOut();
        else if (scene.phase === 3) runSecondOut();
        else if (scene.phase >= 4) runOpenCurtain();
      }}
    >
      {/* Left 2D Queue Stage Container */}
      <rect x="24" y="56" width="414" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="34" y="66" width="394" height="264" rx="14" fill="var(--bg-stage)" />

      <text x="48" y="86" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
        排头（第 1 个）→
      </text>

      {/* Top full bracket 1..pos2 in phase 1 */}
      {scene.phase === 1 && (
        <g>
          <path
            d={`M ${frontX(0)} 114 L ${frontX(0)} 106 L ${p2X} 106 L ${p2X} 114`}
            fill="none"
            stroke="var(--accent-blue)"
            strokeWidth="2"
            className="fig-flow-dash"
          />
          <text x={(frontX(0) + p2X) / 2} y="100" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-blue)">
            从第 1 个到{seg.secondTarget}共 {pos2} 人
          </text>
          <line x1={p1X + 12} y1="126" x2={p1X + 12} y2="254" stroke="var(--accent-coral)" strokeWidth="2" strokeDasharray="5 4" />
        </g>
      )}

      {/* Front kids 1..pos1 (step out & fade when stepOutFront is true) */}
      <g data-queue-front-group={stepOutFront ? "out" : "in"}>
        <motion.g
          initial={false}
          animate={{ y: stepOutFront ? 26 : 0, opacity: stepOutFront ? 0.24 : 1 }}
          transition={{ duration: 0.35 }}
        >
          {Array.from({ length: frontCount }, (_, i) => {
            const x = frontX(i);
            const isP1 = i === pos1 - 1;
            return (
              <g key={`f-${i}`}>
                <PersonAvatar
                  x={x}
                  y={rowY}
                  scale={revealBetween ? revealScale : frontScale}
                  variant={isP1 ? "p1" : "normal"}
                  counted={scene.phase === 1}
                />
                <text
                  x={x}
                  y={rowY + 25}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={isP1 ? "var(--accent-coral)" : "var(--ink-secondary)"}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
          <line x1={p1X} y1={rowY - 20} x2={p1X} y2={rowY - 36} stroke="var(--accent-coral)" strokeWidth="2" />
          <rect x={Math.max(40, p1X - 28)} y={rowY - 56} width="56" height="20" rx="10" fill="var(--accent-coral)" />
          <text x={Math.max(68, p1X)} y={rowY - 42} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            {seg.target}
          </text>
        </motion.g>
      </g>

      {stepOutFront && (
        <g transform={`translate(${(frontX(0) + p1X) / 2}, 288)`}>
          <rect x="-44" y="-10" width="88" height="20" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
            已请走前 {pos1} 人
          </text>
        </g>
      )}

      {/* Middle Zone: Mystery Curtain (phase 0..3) OR 1:1 Kids (phase 4) */}
      {!revealBetween ? (
        <g data-queue-curtain="closed">
          <rect
            x={curtainLeft}
            y="162"
            width={curtainW}
            height="62"
            rx="12"
            fill={scene.phase === 3 ? "var(--accent-coral-soft)" : scene.phase === 2 ? "var(--accent-teal-soft)" : "var(--bg-surface)"}
            stroke={scene.phase === 3 ? "var(--accent-coral)" : scene.phase === 2 ? "var(--accent-teal)" : "var(--border-strong)"}
            strokeWidth={scene.phase >= 2 ? 2.2 : 1.6}
            strokeDasharray="5 4"
          />
          <text
            x={curtainLeft + curtainW / 2}
            y="189"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill={scene.phase === 3 ? "var(--accent-coral)" : "var(--ink-primary)"}
          >
            两人之间
          </text>
          <text
            x={curtainLeft + curtainW / 2}
            y="210"
            textAnchor="middle"
            fontSize="14"
            fontWeight="900"
            fill={scene.phase === 3 ? "var(--accent-coral)" : "var(--accent-teal)"}
          >
            ? 人
          </text>
        </g>
      ) : (
        <g data-queue-curtain="open">
          {Array.from({ length: between }, (_, i) => {
            const x = revealStartX + (pos1 + i) * revealStep;
            const isCounted = i <= betweenCursor;
            const isHopping = i === betweenCursor && betweenCursor < between - 1;
            return (
              <motion.g
                key={`b-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
              >
                <PersonAvatar
                  x={x}
                  y={rowY}
                  scale={revealScale}
                  variant="normal"
                  counted={isCounted}
                  active={isHopping}
                />
                {isCounted && (
                  <text x={x} y={rowY + 25} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--accent-coral)">
                    {i + 1}
                  </text>
                )}
              </motion.g>
            );
          })}
          <path
            d={`M ${revealStartX + pos1 * revealStep} 254 L ${revealStartX + pos1 * revealStep} 262 L ${revealStartX + (pos1 + between - 1) * revealStep} 262 L ${revealStartX + (pos1 + between - 1) * revealStep} 254`}
            fill="none"
            stroke="var(--accent-coral)"
            strokeWidth="2.2"
          />
          <text
            x={(revealStartX + pos1 * revealStep + revealStartX + (pos1 + between - 1) * revealStep) / 2}
            y="278"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="var(--accent-coral)"
          >
            夹在中间正好 {between} 人
          </text>
        </g>
      )}

      {/* Second target (小红, steps out & fades in phase 3..4) */}
      <g data-queue-second={stepOutSecond ? "out" : "in"}>
        <motion.g
          initial={false}
          animate={{ y: stepOutSecond ? 26 : 0, opacity: stepOutSecond ? 0.24 : 1 }}
          transition={{ duration: 0.35 }}
        >
          <PersonAvatar
            x={p2X}
            y={rowY}
            scale={revealBetween ? revealScale : frontScale}
            variant="p2"
            counted
            active={scene.phase === 2}
          />
          <text x={p2X} y={rowY + 25} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--accent-blue)">
            {pos2}
          </text>
          <line x1={p2X} y1={rowY - 20} x2={p2X} y2={rowY - 36} stroke="var(--accent-blue)" strokeWidth="2" />
          <rect x={Math.min(366, p2X - 28)} y={rowY - 56} width="56" height="20" rx="10" fill="var(--accent-blue)" />
          <text x={Math.min(394, p2X)} y={rowY - 42} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            {seg.secondTarget}
          </text>
        </motion.g>
      </g>

      {/* Remaining group bracket in phase 2: shows [middle + 小红] = diff */}
      {scene.phase === 2 && (
        <g>
          <path
            d={`M ${curtainLeft} 246 L ${curtainLeft} 254 L ${p2X + 12} 254 L ${p2X + 12} 246`}
            fill="none"
            stroke="var(--accent-teal)"
            strokeWidth="2.2"
          />
          <text x={(curtainLeft + p2X + 12) / 2} y="270" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-teal)">
            剩下 {diff} 人（里面还带着{seg.secondTarget}！）
          </text>
        </g>
      )}

      {stepOutSecond && (
        <g transform={`translate(${Math.min(372, p2X - 10)}, 288)`}>
          <rect x="-46" y="-10" width="92" height="20" rx="10" fill="var(--accent-coral)" />
          <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
            请走{seg.secondTarget} −1
          </text>
        </g>
      )}

      {/* Dark Contextual Pill */}
      <rect x="66" y="340" width="330" height="24" rx="12" fill="#1e1e1e" />
      <text x="231" y="356" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
        {pillText}
      </text>

      {/* Right 2D Synchronized Subtraction Model */}
      <rect x="456" y="56" width="280" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <text x="596" y="82" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
        两次请走拆解模型
      </text>

      <rect x="476" y="100" width="240" height="44" rx="10" fill="var(--bg-stage)" stroke="var(--border-subtle)" />
      <text x="596" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        1. 到{seg.secondTarget}为止的总位置
      </text>
      <text x="596" y="136" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-blue)">
        第 1 号 ～ 第 {pos2} 号（共 {pos2} 人）
      </text>

      <rect
        x="476"
        y="156"
        width="240"
        height="54"
        rx="10"
        fill={scene.phase >= 2 ? "var(--accent-teal-soft)" : "var(--bg-stage)"}
        stroke={scene.phase >= 2 ? "var(--accent-teal)" : "var(--border-subtle)"}
      />
      <text x="596" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        2. 请走{seg.target}和前面（−{pos1}）
      </text>
      <text x="596" y="198" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-teal)">
        {scene.phase >= 2 ? `剩 ${diff} 人（中间 + ${seg.secondTarget}）` : "剩 ? 人"}
      </text>

      <rect
        x="476"
        y="222"
        width="240"
        height="54"
        rx="10"
        fill={scene.phase >= 3 ? "var(--accent-coral-soft)" : "var(--bg-stage)"}
        stroke={scene.phase >= 3 ? "var(--accent-coral)" : "var(--border-subtle)"}
      />
      <text x="596" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
        3. 再请走右端的{seg.secondTarget}（−1）
      </text>
      <text x="596" y="264" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-coral)">
        {scene.phase >= 4 ? `两人之间 = ${between} 人` : "两人之间 = ? 人"}
      </text>

      <text x="596" y="330" textAnchor="middle" fontSize="16" fontWeight="900" fill="var(--accent-coral)">
        结果：{scene.phase >= 4 ? scene.finalValue : "? 人"}
      </text>
    </StageFrame>
  );
}
