import { Button } from "@ui-sdk/react/button";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { WellClimbSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function WellClimbEngine({ scene }: { scene: WellClimbSceneState }) {
  const [simHeight, setSimHeight] = useState(scene.currentHeight);
  const [simPhase, setSimPhase] = useState<"idle" | "day" | "night" | "escaped">("idle");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const hasRace = Boolean(scene.raceSecond);
  const [simHeight2, setSimHeight2] = useState(
    scene.raceSecond?.currentHeight ?? 0,
  );

  useEffect(() => {
    clearTimers();
    setSimHeight(scene.currentHeight);
    setSimHeight2(scene.raceSecond?.currentHeight ?? 0);
    setSimPhase("idle");

    // Non-race lessons replay the latest day automatically: first climb up,
    // then slide down. This keeps every step visually faithful to the problem.
    const latest = hasRace ? undefined : scene.trails.at(-1);
    if (latest) {
      setSimHeight(latest.peakH);
      setSimPhase("day");
      const id = window.setTimeout(() => {
        setSimHeight(latest.endH);
        setSimPhase(latest.escaped ? "escaped" : "night");
      }, 650);
      timersRef.current.push(id);
    }

    return clearTimers;
  }, [
    scene.currentHeight,
    scene.raceSecond?.currentHeight,
    scene.wellDepth,
    scene.dayClimb,
    scene.nightSlide,
    scene.trails.length,
  ]);

  const wellLeft = 225;
  const wellWidth = hasRace ? 156 : 130;
  const wellTop = 86;
  const wellBottom = 382;
  const wellHeightPx = wellBottom - wellTop;

  const yForHeight = (h: number) =>
    wellBottom - (Math.min(scene.wellDepth, Math.max(0, h)) / scene.wellDepth) * wellHeightPx;

  const snailY = yForHeight(simHeight);
  const snail2Y = yForHeight(simHeight2);
  const reserveTopY = yForHeight(scene.wellDepth - scene.dayClimb);

  const activeTrail = hasRace ? undefined : scene.trails.at(-1);

  const showDayClimb = () => {
    clearTimers();
    if (activeTrail) {
      setSimHeight(activeTrail.peakH);
      setSimPhase("day");
      return;
    }
    playOneCycle();
  };

  const showNightSlide = () => {
    clearTimers();
    if (activeTrail) {
      setSimHeight(activeTrail.endH);
      setSimPhase(activeTrail.escaped ? "escaped" : "night");
      return;
    }
    const peak = Math.min(scene.wellDepth, scene.currentHeight + scene.dayClimb);
    setSimHeight(Math.max(0, peak - scene.nightSlide));
    setSimPhase("night");
  };

  const playOneCycle = () => {
    clearTimers();
    const baseH = scene.currentHeight >= scene.wellDepth
      ? Math.max(0, scene.wellDepth - scene.dayClimb)
      : scene.currentHeight;
    const peak = Math.min(scene.wellDepth, baseH + scene.dayClimb);
    setSimHeight(peak);

    let peak2 = simHeight2;
    if (scene.raceSecond) {
      const r2 = scene.raceSecond;
      const baseH2 =
        r2.currentHeight >= scene.wellDepth
          ? Math.max(0, scene.wellDepth - r2.dayClimb)
          : r2.currentHeight;
      peak2 = Math.min(scene.wellDepth, baseH2 + r2.dayClimb);
      setSimHeight2(peak2);
    }

    if (peak >= scene.wellDepth) {
      setSimPhase("escaped");
      return;
    }
    setSimPhase("day");
    const id = window.setTimeout(() => {
      setSimHeight(Math.max(0, peak - scene.nightSlide));
      if (scene.raceSecond && peak2 < scene.wellDepth) {
        setSimHeight2(Math.max(0, peak2 - scene.raceSecond.nightSlide));
      }
      setSimPhase("night");
    }, 650);
    timersRef.current.push(id);
  };

  const playCurrentCycle = () => {
    clearTimers();
    if (!activeTrail) {
      playOneCycle();
      return;
    }
    setSimHeight(activeTrail.peakH);
    setSimPhase("day");
    const id = window.setTimeout(() => {
      setSimHeight(activeTrail.endH);
      setSimPhase(activeTrail.escaped ? "escaped" : "night");
    }, 650);
    timersRef.current.push(id);
  };

  const playFullProcess = () => {
    clearTimers();
    if (!scene.trails.length || hasRace) {
      playOneCycle();
      return;
    }

    scene.trails.forEach((trail, idx) => {
      const base = idx * 720;
      const dayId = window.setTimeout(() => {
        setSimHeight(trail.peakH);
        setSimPhase("day");
      }, base);
      const nightId = window.setTimeout(() => {
        setSimHeight(trail.endH);
        setSimPhase(trail.escaped ? "escaped" : "night");
      }, base + 400);
      timersRef.current.push(dayId, nightId);
    });
  };

  const controls = activeTrail ? (
    <>
      <Button
        type="button"
        onClick={showDayClimb}
        aria-label="演示白天上爬动作"
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-stage)] px-2.5 py-1 text-xs font-bold text-[var(--ink-primary)] transition hover:border-[var(--accent-coral)]"
      >
        ☀️ 演白天上爬
      </Button>
      <Button
        type="button"
        onClick={showNightSlide}
        aria-label="演示晚上下滑动作"
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-stage)] px-2.5 py-1 text-xs font-bold text-[var(--ink-primary)] transition hover:border-[var(--accent-blue)]"
      >
        🌙 演晚上下滑
      </Button>
      <Button
        type="button"
        onClick={playCurrentCycle}
        aria-label="连续演示一昼夜上爬和下滑"
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-teal)] transition hover:brightness-95"
      >
        ▶ 连演一昼夜动作
      </Button>
      <Button
        type="button"
        onClick={playFullProcess}
        aria-label="重播爬井完整过程"
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-teal)] transition hover:brightness-95"
      >
        ▶ 重播完整过程
      </Button>
    </>
  ) : (
    <Button
      type="button"
      onClick={playOneCycle}
      aria-label="演一天：白天向上爬、晚上向下滑"
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
    >
      <span>
        {scene.dayClimbLabel ??
          `演一天：白天爬 +${scene.dayClimb}m / 晚上滑 −${scene.nightSlide}m`}
      </span>
    </Button>
  );

  const statusCaption =
    simPhase === "escaped"
      ? `☀️ 白天一口气爬到 ${scene.wellDepth} 米井口！爬出井外啦，晚上再也不会滑下去！`
      : simPhase === "day"
        ? `☀️ 白天向上爬到达 ${simHeight} 米（还没到井口，天黑要下滑了…）`
        : simPhase === "night"
          ? `🌙 晚上向下滑落，最终停在 ${simHeight} 米高度！`
          : hasRace && scene.raceSecond
            ? `红壳蜗牛在 ${scene.currentHeight} 米，${scene.raceSecond.name}在 ${scene.raceSecond.currentHeight} 米。点按钮看它们同井比一比！`
            : `当前小蜗牛在 ${scene.currentHeight} 米处。点击上方按钮，亲眼看一次「白天爬、晚上滑」的过程！`;

  return (
    <StageFrame
      ariaLabel="蜗牛爬井动态舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => {
        if (scene.trails.length && !hasRace) {
          playFullProcess();
          return;
        }
        clearTimers();
        setSimHeight(scene.currentHeight);
        setSimHeight2(scene.raceSecond?.currentHeight ?? 0);
        setSimPhase("idle");
      }}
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

      {/* Well Walls */}
      <rect
        x={wellLeft}
        y={wellTop}
        width={wellWidth}
        height={wellHeightPx}
        fill="var(--bg-surface)"
        stroke="var(--ink-primary)"
        strokeWidth="2.5"
      />
      {/* Open top rim */}
      <line
        x1={wellLeft - 24}
        y1={wellTop}
        x2={wellLeft + wellWidth + 24}
        y2={wellTop}
        stroke="var(--accent-teal)"
        strokeWidth="3"
        strokeDasharray="6 4"
      />
      <text
        x={wellLeft - 32}
        y={wellTop + 5}
        textAnchor="end"
        fontSize="13"
        fontWeight="700"
        fill="var(--accent-teal)"
      >
        井口 ({scene.wellDepth}米)
      </text>
      <text
        x={wellLeft - 32}
        y={wellBottom + 4}
        textAnchor="end"
        fontSize="13"
        fontWeight="700"
        fill="var(--ink-muted)"
      >
        井底 (0米)
      </text>

      {/* Meter Tick Marks */}
      {Array.from({ length: scene.wellDepth + 1 }).map((_, m) => {
        const y = yForHeight(m);
        return (
          <g key={`tick-${m}`}>
            <line
              x1={wellLeft}
              y1={y}
              x2={wellLeft + 10}
              y2={y}
              stroke="var(--ink-muted)"
              strokeWidth="1.2"
            />
            {m > 0 && m < scene.wellDepth && (
              <text
                x={wellLeft - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="10.5"
                fill="var(--ink-muted)"
              >
                {m}m
              </text>
            )}
          </g>
        );
      })}

      {/* Last-Day Sprint Zone Highlight */}
      {scene.reserveTopBand && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect
            x={wellLeft + 2}
            y={wellTop + 2}
            width={wellWidth - 4}
            height={Math.max(8, reserveTopY - wellTop - 2)}
            fill="url(#fig-hatch-coral)"
          />
          <line
            x1={wellLeft - 18}
            y1={reserveTopY}
            x2={wellLeft + wellWidth + 14}
            y2={reserveTopY}
            stroke="var(--accent-coral)"
            strokeWidth="1.8"
            strokeDasharray="5 3"
          />
          <text
            x={wellLeft - 24}
            y={(wellTop + reserveTopY) / 2 + 4}
            textAnchor="end"
            fontSize="11.5"
            fontWeight="700"
            fill="var(--accent-coral)"
          >
            最后1天冲刺区（{scene.dayClimb}米，不滑）
          </text>
        </motion.g>
      )}

      {/* Day / Night Trails */}
      {scene.trails.map((t, idx) => {
        const tx = wellLeft + wellWidth + 24 + idx * 46;
        const yFrom = yForHeight(t.fromH);
        const yPeak = yForHeight(t.peakH);
        const yEnd = yForHeight(t.endH);
        if (tx > 710) return null;

        return (
          <motion.g
            key={`trail-${t.day}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            {/* Day Climb Up */}
            <line
              x1={tx}
              y1={yFrom}
              x2={tx}
              y2={yPeak}
              stroke="var(--accent-coral)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx={tx} cy={yPeak} r="4" fill="var(--accent-coral)" />

            {/* Night Slide Down (if not escaped) */}
            {!t.escaped && (
              <>
                <line
                  x1={tx + 10}
                  y1={yPeak}
                  x2={tx + 10}
                  y2={yEnd}
                  stroke="var(--accent-blue)"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
                <circle cx={tx + 10} cy={yEnd} r="3.5" fill="var(--accent-blue)" />
              </>
            )}

            <text
              x={tx + 4}
              y={wellBottom + 20}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={t.escaped ? "var(--accent-teal)" : "var(--ink-secondary)"}
            >
              第{t.day}天
            </text>
            {t.climbLabel && (
              <text
                x={tx + 4}
                y={wellBottom + 34}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="var(--ink-muted)"
              >
                {t.climbLabel}
              </text>
            )}
          </motion.g>
        );
      })}

      {/* Cute Snail Actor 1 */}
      <motion.g
        initial={false}
        animate={{
          x: wellLeft + (hasRace ? wellWidth * 0.3 : wellWidth / 2),
          y: snailY,
        }}
        transition={{ type: "spring", stiffness: 170, damping: 20 }}
        filter="url(#fig-soft-shadow)"
      >
        {/* Shell */}
        <circle
          cx="-5"
          cy="-12"
          r="13"
          fill="var(--accent-coral)"
          stroke="var(--ink-primary)"
          strokeWidth="2"
        />
        <circle cx="-5" cy="-12" r="6" fill="none" stroke="#fffdf9" strokeWidth="1.8" />
        {/* Body */}
        <path
          d="M -18 -2 Q 4 -4 18 -2 Q 20 4 12 4 L -16 4 Z"
          fill="#e7c675"
          stroke="var(--ink-primary)"
          strokeWidth="1.8"
        />
        {/* Antennae */}
        <line x1="12" y1="-3" x2="15" y2="-11" stroke="var(--ink-primary)" strokeWidth="1.5" />
        <line x1="16" y1="-2" x2="21" y2="-10" stroke="var(--ink-primary)" strokeWidth="1.5" />
        <circle cx="15" cy="-11" r="2" fill="var(--ink-primary)" />
        <circle cx="21" cy="-10" r="2" fill="var(--ink-primary)" />
        {hasRace && (
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="var(--accent-coral)"
          >
            小红
          </text>
        )}
      </motion.g>

      {/* Optional Second Snail Actor for Race Variant */}
      {hasRace && scene.raceSecond && (
        <motion.g
          initial={false}
          animate={{ x: wellLeft + wellWidth * 0.72, y: snail2Y }}
          transition={{ type: "spring", stiffness: 170, damping: 20 }}
          filter="url(#fig-soft-shadow)"
        >
          <circle
            cx="-5"
            cy="-12"
            r="13"
            fill="var(--accent-teal)"
            stroke="var(--ink-primary)"
            strokeWidth="2"
          />
          <circle cx="-5" cy="-12" r="6" fill="none" stroke="#fffdf9" strokeWidth="1.8" />
          <path
            d="M -18 -2 Q 4 -4 18 -2 Q 20 4 12 4 L -16 4 Z"
            fill="#d9efe6"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
          />
          <line x1="12" y1="-3" x2="15" y2="-11" stroke="var(--ink-primary)" strokeWidth="1.5" />
          <line x1="16" y1="-2" x2="21" y2="-10" stroke="var(--ink-primary)" strokeWidth="1.5" />
          <circle cx="15" cy="-11" r="2" fill="var(--ink-primary)" />
          <circle cx="21" cy="-10" r="2" fill="var(--ink-primary)" />
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="var(--accent-teal)"
          >
            {scene.raceSecond.name}
          </text>
        </motion.g>
      )}
    </StageFrame>
  );
}
