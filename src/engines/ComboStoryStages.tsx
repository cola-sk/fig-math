import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { ComboVisualSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

const TONE_MAP = {
  coral: {
    fill: "var(--accent-coral)",
    soft: "var(--accent-coral-soft)",
  },
  amber: {
    fill: "var(--accent-amber)",
    soft: "rgba(199, 125, 25, 0.16)",
  },
  blue: {
    fill: "var(--accent-blue)",
    soft: "var(--accent-blue-soft)",
  },
  teal: {
    fill: "var(--accent-teal)",
    soft: "var(--accent-teal-soft)",
  },
} as const;

export function CycleStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.cycleSpec!;
  const [grouped, setGrouped] = useState(Boolean(spec.showGrouping));
  const [focusRem, setFocusRem] = useState(Boolean(spec.highlightRemainder));
  const [scanTick, setScanTick] = useState(0);

  const period = Math.max(2, spec.pattern.length);
  const fullGroups = Math.floor(spec.totalCount / period);
  const remainder = spec.totalCount % period;
  const displayCount = Math.min(spec.totalCount, period * 4 + (remainder || period));
  const isTruncated = spec.totalCount > displayCount;

  useEffect(() => {
    setGrouped(Boolean(spec.showGrouping));
    setFocusRem(Boolean(spec.highlightRemainder));
    setScanTick(spec.dualCycle?.revealMatch ? spec.dualCycle.maxTick : 0);
  }, [
    spec.totalCount,
    spec.showGrouping,
    spec.highlightRemainder,
    period,
    spec.dualCycle?.revealMatch,
    spec.dualCycle?.maxTick,
  ]);

  // Optional Dual-Cycle Alignment Mode (for "two cycles meeting at the same time")
  if (spec.dualCycle) {
    const dc = spec.dualCycle;
    const ticks = Array.from({ length: dc.maxTick }, (_, i) => i + 1);
    const cellW = Math.min(44, Math.floor(580 / dc.maxTick));
    const startX = 128;
    const row1Y = 148;
    const row2Y = 236;
    const showMatch = dc.revealMatch || scanTick >= dc.maxTick;

    const dualControls = (
      <Button
        type="button"
        onClick={() =>
          setScanTick((prev) =>
            prev >= dc.maxTick ? 0 : Math.min(dc.maxTick, prev + dc.period1),
          )
        }
        aria-label="拨动时间轴对比两个周期"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
      >
        <span>
          {scanTick >= dc.maxTick
            ? "回到起点重新对比"
            : `再往后看 ${dc.period1} ${dc.unit}`}
        </span>
      </Button>
    );

    const dualCaption = showMatch
      ? `找到了！上下两排在同时是 ${dc.period1} 的倍数、又是 ${dc.period2} 的倍数时对齐重逢！`
      : `上面每 ${dc.period1} ${dc.unit}亮一次，下面每 ${dc.period2} ${dc.unit}亮一次，点上方按钮往后推进看看哪一格上下同时亮！`;

    return (
      <StageFrame
        ariaLabel="双周期同步对齐舞台"
        controls={dualControls}
        statusCaption={dualCaption}
        onReplay={() => setScanTick(dc.revealMatch ? dc.maxTick : 0)}
      >
        {scene.annotation && (
          <g transform="translate(80, 18)">
            <rect
              width="600"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="300"
              y="23"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </g>
        )}

        {/* Tick header numbers */}
        {ticks.map((t, idx) => {
          const x = startX + idx * cellW + cellW / 2;
          const hit1 = t % dc.period1 === 0;
          const hit2 = t % dc.period2 === 0;
          const both = hit1 && hit2;
          const isVisibleMatch = both && showMatch;
          return (
            <g key={`tick-${t}`}>
              {isVisibleMatch && (
                <rect
                  x={x - cellW / 2 + 2}
                  y={row1Y - 46}
                  width={cellW - 4}
                  height={166}
                  rx="10"
                  fill="var(--accent-coral-soft)"
                  stroke="var(--accent-coral)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}
              <text
                x={x}
                y={row1Y - 26}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight={isVisibleMatch ? "900" : "700"}
                fill={isVisibleMatch ? "var(--accent-coral)" : "var(--ink-secondary)"}
              >
                {t}
              </text>

              {/* Row 1 cell */}
              <circle
                cx={x}
                cy={row1Y}
                r="14"
                fill={
                  hit1
                    ? "var(--accent-coral)"
                    : "var(--bg-surface)"
                }
                stroke={hit1 ? "var(--accent-coral)" : "var(--border-strong)"}
                strokeWidth="2"
                opacity={scanTick > 0 && t > scanTick && !dc.revealMatch ? 0.32 : 1}
              />
              {hit1 && (
                <text x={x} y={row1Y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  亮
                </text>
              )}

              {/* Row 2 cell */}
              <circle
                cx={x}
                cy={row2Y}
                r="14"
                fill={hit2 ? "var(--accent-teal)" : "var(--bg-surface)"}
                stroke={hit2 ? "var(--accent-teal)" : "var(--border-strong)"}
                strokeWidth="2"
                opacity={scanTick > 0 && t > scanTick && !dc.revealMatch ? 0.32 : 1}
              />
              {hit2 && (
                <text x={x} y={row2Y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  亮
                </text>
              )}

              {isVisibleMatch && (
                <text
                  x={x}
                  y={row2Y + 38}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="var(--accent-coral)"
                >
                  同亮!
                </text>
              )}
            </g>
          );
        })}

        {/* Row Labels */}
        <text x="114" y={row1Y + 5} textAnchor="end" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
          {dc.row1Label}
        </text>
        <text x="114" y={row2Y + 5} textAnchor="end" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
          {dc.row2Label}
        </text>

        <text
          x="380"
          y="340"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="var(--ink-secondary)"
        >
          横轴刻度：第 1 ～ {dc.maxTick} {dc.unit}（每格代表 1 {dc.unit}）
        </text>
      </StageFrame>
    );
  }

  const itemUnit = spec.itemUnit ?? "个";
  const cols = period;
  const visibleGroups = isTruncated ? 2 : fullGroups;
  const rowCount = visibleGroups + (remainder > 0 ? 1 : 0);
  const cellW = Math.min(92, Math.floor(540 / cols));
  const rowW = cols * cellW;
  const startX = (760 - rowW) / 2;
  const startY = 82;
  const rowGap = rowCount >= 5 ? 54 : 62;

  const controls = (
    <>
      <Button
        type="button"
        onClick={() => setGrouped((v) => !v)}
        aria-label={grouped ? "取消周期分组框" : "演示按周期打包分组"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          grouped
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>{grouped ? "取消周期分组框" : `每 ${period} ${itemUnit}打包成一组`}</span>
      </Button>
      <Button
        type="button"
        onClick={() => {
          setGrouped(true);
          setFocusRem((v) => !v);
        }}
        aria-label="点亮最后余下的几个"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          focusRem
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>数一数最后余下几个</span>
      </Button>
    </>
  );

  const statusCaption = focusRem
    ? spec.hideResult
      ? `按每组 ${period} ${itemUnit}循环排列，先算算 ${spec.totalCount} ÷ ${period} 商几余几？余几就看周期里的第几个！`
      : remainder === 0
        ? `正好分成 ${fullGroups} 整组，没有余数（余 0），说明第 ${spec.totalCount} ${itemUnit}就是每组的最后一个（${spec.pattern[period - 1].label}）！`
        : `分完 ${fullGroups} 整组后还余下 ${remainder} ${itemUnit}，所以第 ${spec.totalCount} ${itemUnit}就是新一组里的第 ${remainder} 个（${spec.pattern[remainder - 1].label}）！`
    : grouped
      ? `每 ${period} ${itemUnit}完全重复一次（${spec.pattern.map((p) => p.label).join(" → ")}），这就是 1 个周期！`
      : `观察排列顺序：共有 ${spec.totalCount} ${itemUnit}，点击上方按钮把重复的一组框起来看看！`;

  return (
    <StageFrame
      ariaLabel="周期规律分组舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => {
        setGrouped(Boolean(spec.showGrouping));
        setFocusRem(Boolean(spec.highlightRemainder));
      }}
    >
      {scene.annotation && (
        <g transform="translate(90, 18)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <rect
              width="580"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="290"
              y="23"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        </g>
      )}

      {/* Full cycle rows (first 2 if truncated, or all if <= 4) */}
      {Array.from({ length: visibleGroups }).map((_, gIdx) => {
        const y = startY + gIdx * rowGap;
        return (
          <g key={`group-${gIdx}`} transform={`translate(${startX}, ${y})`}>
            {grouped && (
              <rect
                x="-10"
                y="-8"
                width={rowW + 20}
                height="48"
                rx="14"
                fill="var(--accent-teal-soft)"
                stroke="var(--accent-teal)"
                strokeWidth="1.6"
                strokeDasharray="5 3"
              />
            )}
            <text
              x="-20"
              y="20"
              textAnchor="end"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--ink-muted)"
            >
              第{gIdx + 1}组
            </text>
            {spec.pattern.map((item, idx) => {
              const globalNum = gIdx * period + idx + 1;
              const tone = TONE_MAP[item.color];
              return (
                <g key={`c-${gIdx}-${idx}`} transform={`translate(${idx * cellW + cellW / 2}, 16)`}>
                  <rect
                    x={-(cellW - 14) / 2}
                    y="-16"
                    width={cellW - 14}
                    height="32"
                    rx="10"
                    fill={tone.soft}
                    stroke={tone.fill}
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="800"
                    fill={tone.fill}
                  >
                    {item.label}
                  </text>
                  <text
                    x="0"
                    y="29"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="var(--ink-muted)"
                  >
                    #{globalNum}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Ellipsis separator when there are many full groups */}
      {isTruncated && (
        <g transform={`translate(380, ${startY + visibleGroups * rowGap + 6})`}>
          <rect
            x="-170"
            y="-14"
            width="340"
            height="28"
            rx="14"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeDasharray="4 3"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="var(--ink-secondary)"
          >
            …… 中间省略同样规律的完整周期（共 {spec.hideResult ? "?" : fullGroups} 整组） ……
          </text>
        </g>
      )}

      {/* Remainder row */}
      {remainder > 0 && (
        <g
          transform={`translate(${startX}, ${
            startY + (visibleGroups + (isTruncated ? 0.75 : 0)) * rowGap + 12
          })`}
        >
          {focusRem && (
            <rect
              x="-10"
              y="-10"
              width={remainder * cellW + 20}
              height="52"
              rx="14"
              fill="var(--accent-coral-soft)"
              stroke="var(--accent-coral)"
              strokeWidth="2.2"
            />
          )}
          <text
            x="-20"
            y="20"
            textAnchor="end"
            fontSize="11.5"
            fontWeight="800"
            fill="var(--accent-coral)"
          >
            余下区
          </text>
          {Array.from({ length: remainder }).map((_, idx) => {
            const item = spec.pattern[idx];
            const globalNum = fullGroups * period + idx + 1;
            const isTarget = idx === remainder - 1;
            const tone = TONE_MAP[item.color];
            const showMystery = Boolean(spec.hideResult && isTarget);
            return (
              <g key={`rem-${idx}`} transform={`translate(${idx * cellW + cellW / 2}, 16)`}>
                <motion.g
                  initial={false}
                  animate={{ y: focusRem && isTarget ? -4 : 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  <rect
                    x={-(cellW - 14) / 2}
                    y="-16"
                    width={cellW - 14}
                    height="32"
                    rx="10"
                    fill={showMystery ? "var(--bg-surface)" : isTarget ? tone.fill : tone.soft}
                    stroke={showMystery ? "var(--accent-coral)" : tone.fill}
                    strokeWidth={isTarget ? 2.5 : 2}
                    strokeDasharray={showMystery ? "4 3" : undefined}
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={showMystery ? "var(--accent-coral)" : isTarget ? "#ffffff" : tone.fill}
                  >
                    {showMystery ? "?" : item.label}
                  </text>
                  <text
                    x="0"
                    y="30"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={isTarget ? "var(--accent-coral)" : "var(--ink-muted)"}
                  >
                    #{globalNum}
                  </text>
                </motion.g>
              </g>
            );
          })}
        </g>
      )}
    </StageFrame>
  );
}

export function GaussStairsStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.gaussSpec!;
  const terms = spec.terms;
  const n = terms.length;
  const first = terms[0] ?? 1;
  const last = terms[n - 1] ?? n;
  const pairSum = first + last;
  const totalSum = terms.reduce((a, b) => a + b, 0);
  const midIdx = Math.floor(n / 2);

  const [showMirror, setShowMirror] = useState(Boolean(spec.showMirror));

  useEffect(() => {
    setShowMirror(Boolean(spec.showMirror));
  }, [spec.showMirror, terms.join(",")]);

  const chartX = 96;
  const chartW = 568;
  const baseY = 342;
  const maxBarH = 224;
  const colW = Math.min(54, Math.floor(chartW / Math.max(1, n)));
  const totalChartW = colW * n;
  const startX = chartX + (chartW - totalChartW) / 2;

  const controls = (
    <Button
      type="button"
      onClick={() => setShowMirror((v) => !v)}
      aria-label={showMirror ? "移开倒扣的镜像阶梯" : "倒扣一座一模一样的阶梯配对"}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
    >
      <span>{showMirror ? "移开倒扣的镜像阶梯" : "倒扣一座一模一样的阶梯配对"}</span>
    </Button>
  );

  const statusCaption = showMirror
    ? spec.hideResult
      ? `两座一样的阶梯倒扣拼成一个大长方形！每一竖排都是 ${first} + ${last} = ${pairSum}，一共有 ${n} 排，先算算半个长方形是多少？`
      : `每一排都是 ${pairSum}，共 ${n} 排合起来是 ${pairSum * n}，除以 2 得到原阶梯总和 = ${totalSum}！`
    : spec.highlightMiddle
      ? `共有奇数个（${n} 个）数：把两头多的移给两头少的，每一根都刚好变成正中间那个数 ${terms[midIdx]}！`
      : `原阶梯从 ${first} 依次涨到 ${last}，点击上方按钮倒扣一座一模一样的阶梯，看看拼成了什么图形！`;

  return (
    <StageFrame
      ariaLabel="高斯求和阶梯配对舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setShowMirror(Boolean(spec.showMirror))}
    >
      {scene.annotation && (
        <g transform="translate(90, 18)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <rect
              width="580"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="290"
              y="23"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        </g>
      )}

      {/* Rectangle outline when mirror is on */}
      {showMirror && (
        <rect
          x={startX - 4}
          y={baseY - maxBarH - 4}
          width={totalChartW + 8}
          height={maxBarH + 8}
          rx="10"
          fill="none"
          stroke="var(--accent-teal)"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
      )}

      {/* Columns: original stair + optional upside-down mirror stair */}
      {terms.map((val, idx) => {
        const revVal = terms[n - 1 - idx];
        const origH = Math.max(18, (val / pairSum) * maxBarH);
        const mirH = Math.max(18, (revVal / pairSum) * maxBarH);
        const x = startX + idx * colW;
        const barW = colW - 8;
        const isMid = Boolean(spec.highlightMiddle && idx === midIdx);

        return (
          <g key={`stair-${idx}`} transform={`translate(${x + 4}, 0)`}>
            {/* Original bar (bottom) */}
            <rect
              x="0"
              y={baseY - origH}
              width={barW}
              height={origH}
              rx="6"
              fill={isMid ? "var(--accent-coral)" : "var(--accent-blue)"}
              fillOpacity={isMid ? 0.88 : 0.78}
              stroke="var(--bg-surface)"
              strokeWidth="1.5"
            />
            <text
              x={barW / 2}
              y={baseY - origH / 2 + 4}
              textAnchor="middle"
              fontSize={n > 8 ? "10.5" : "12"}
              fontWeight="800"
              fill="#ffffff"
            >
              {val}
            </text>

            {/* Upside-down mirror bar (top) */}
            {showMirror && (
              <motion.g
                initial={{ opacity: 0, y: -18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.03 }}
              >
                <rect
                  x="0"
                  y={baseY - maxBarH}
                  width={barW}
                  height={mirH - 2}
                  rx="6"
                  fill="var(--accent-coral-soft)"
                  stroke="var(--accent-coral)"
                  strokeWidth="1.8"
                  strokeDasharray="4 2.5"
                />
                <text
                  x={barW / 2}
                  y={baseY - maxBarH + mirH / 2 + 4}
                  textAnchor="middle"
                  fontSize={n > 8 ? "10.5" : "12"}
                  fontWeight="800"
                  fill="var(--accent-coral)"
                >
                  {revVal}
                </text>
              </motion.g>
            )}

            {/* Pair sum badge on top */}
            {(showMirror || spec.showPairSum) && (idx === 0 || idx === n - 1 || n <= 8) && (
              <text
                x={barW / 2}
                y={baseY - maxBarH - 12}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="var(--accent-teal)"
              >
                {pairSum}
              </text>
            )}

            {/* Index beneath */}
            <text
              x={barW / 2}
              y={baseY + 18}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill={isMid ? "var(--accent-coral)" : "var(--ink-muted)"}
            >
              {isMid ? "中" : `#${idx + 1}`}
            </text>
          </g>
        );
      })}

      {/* Bottom Summary Strip */}
      <g transform="translate(170, 368)">
        <rect
          width="420"
          height="28"
          rx="14"
          fill="var(--bg-surface)"
          stroke="var(--border-subtle)"
        />
        <text
          x="210"
          y="19"
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          {showMirror
            ? `每排齐平 = ${first} + ${last} = ${pairSum}，共 ${n} 排（2 座阶梯）`
            : `首项 ${first}，末项 ${last}，共 ${n} 项${spec.unit ? `（${spec.unit}）` : ""}`}
        </text>
      </g>
    </StageFrame>
  );
}

export function CowPastureStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.pastureSpec!;
  const actorLabel = spec.actorLabel ?? "头牛";
  const resourceLabel = spec.resourceLabel ?? "份草";
  const timeUnit = spec.timeUnit ?? "天";
  const isWither = spec.dailyGrowth < 0;
  const absGrowth = Math.abs(spec.dailyGrowth);
  const cowsForGrowth = spec.cowsForGrowth ?? absGrowth;
  const cowsForOld = isWither
    ? spec.cowsTotal + absGrowth
    : Math.max(0, spec.cowsTotal - cowsForGrowth);

  const [splitActive, setSplitActive] = useState(
    spec.phase === "split" || spec.phase === "solve",
  );

  useEffect(() => {
    setSplitActive(spec.phase === "split" || spec.phase === "solve");
  }, [spec.phase, spec.cowsTotal, spec.dailyGrowth, spec.oldGrass]);

  const controls = (
    <Button
      type="button"
      onClick={() => setSplitActive((v) => !v)}
      aria-label={
        splitActive
          ? "合回一整群查看"
          : isWither
            ? "把枯萎也算成隐形帮手一起吃草"
            : "把队伍拆成两支小队分工"
      }
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)] transition hover:brightness-95"
    >
      <span>
        {splitActive
          ? "合回一整群查看"
          : isWither
            ? "把每天枯萎也看成“隐形牛”"
            : "给队伍分工：吃新草组 + 吃老草组"}
      </span>
    </Button>
  );

  const statusCaption = splitActive
    ? isWither
      ? spec.hideAnswer
        ? `草每天自己枯萎 ${absGrowth} ${resourceLabel}，等于多了 ${absGrowth} 个隐形帮手！合起来每天消耗 ${spec.cowsTotal} + ${absGrowth} = ${cowsForOld} ${resourceLabel}老草！`
        : `牛吃加上自然枯萎，每天一共消耗 ${cowsForOld} ${resourceLabel}老草，共需 ${spec.days ?? "?"} ${timeUnit}！`
      : spec.hideAnswer
        ? `派出 ${cowsForGrowth} ${actorLabel}专门抵消每${timeUnit}新长的 ${spec.dailyGrowth} ${resourceLabel}，剩下 ${cowsForOld} ${actorLabel}专心去吃原来的老草！`
        : `新草被 ${cowsForGrowth} ${actorLabel}实时清空，剩下 ${cowsForOld} ${actorLabel}吃掉 ${spec.oldGrass} ${resourceLabel}老草，共需 ${spec.days ?? "?"} ${timeUnit}！`
    : isWither
      ? `草地一边被吃、一边每${timeUnit}匀速枯萎减少！点上方按钮把枯萎也算成“帮着消耗的隐形牛”！`
      : `草地一边被吃、一边每${timeUnit}匀速新长！点上方按钮把 ${spec.cowsTotal} ${actorLabel}分成两支小队，瞬间化难为易！`;

  return (
    <StageFrame
      ariaLabel="牛吃草牧场消长分工舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setSplitActive(spec.phase === "split" || spec.phase === "solve")}
    >
      {scene.annotation && (
        <g transform="translate(80, 18)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <rect
              width="600"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="300"
              y="23"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        </g>
      )}

      {/* Left card: Pasture (Old grass + Daily new grass) */}
      <g transform="translate(76, 84)" filter="url(#fig-soft-shadow)">
        <rect
          width="284"
          height="274"
          rx="18"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.6"
        />
        <text x="142" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-primary)">
          牧场草量结构
        </text>

        {/* Top band: Daily New Growth */}
        <rect
          x="24"
          y="48"
          width="236"
          height="86"
          rx="14"
          fill="var(--accent-teal-soft)"
          stroke="var(--accent-teal)"
          strokeWidth="2"
          strokeDasharray="6 3"
        />
        <text x="142" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={isWither ? "var(--accent-coral)" : "var(--accent-teal)"}>
          {isWither ? `🍂 每${timeUnit}自然枯萎` : `🌱 每${timeUnit}新增长量`}
        </text>
        <text x="142" y="108" textAnchor="middle" fontSize="20" fontWeight="900" fill={isWither ? "var(--accent-coral)" : "var(--accent-teal)"}>
          {spec.phase === "observe"
            ? `? ${resourceLabel}/${timeUnit}`
            : isWither
              ? `-${absGrowth} ${resourceLabel}/${timeUnit}`
              : `+${spec.dailyGrowth} ${resourceLabel}/${timeUnit}`}
        </text>

        {/* Bottom band: Original Old Grass */}
        <rect
          x="24"
          y="150"
          width="236"
          height="104"
          rx="14"
          fill="rgba(199, 125, 25, 0.14)"
          stroke="var(--accent-amber)"
          strokeWidth="2"
        />
        <text x="142" y="182" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent-amber)">
          🌾 原有老草存量
        </text>
        <text x="142" y="218" textAnchor="middle" fontSize="22" fontWeight="900" fill="var(--ink-primary)">
          {spec.phase === "observe" || spec.phase === "growth"
            ? `? ${resourceLabel}`
            : `${spec.oldGrass} ${resourceLabel}`}
        </text>
      </g>

      {/* Right card: Cow Herd -> Splits into 2 specialized teams */}
      <g transform="translate(400, 84)" filter="url(#fig-soft-shadow)">
        <rect
          width="284"
          height="274"
          rx="18"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.6"
        />
        <text x="142" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-primary)">
          共 {spec.cowsTotal} {actorLabel}
        </text>

        {!splitActive ? (
          <g transform="translate(24, 58)">
            <rect
              width="236"
              height="190"
              rx="14"
              fill="var(--accent-blue-soft)"
              stroke="var(--accent-blue)"
              strokeWidth="2"
            />
            <text x="118" y="76" textAnchor="middle" fontSize="34">
              🐄
            </text>
            <text x="118" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--ink-primary)">
              {spec.cowsTotal} {actorLabel}一起吃
            </text>
            <text x="118" y="146" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink-secondary)">
              边吃边长不好算 → 试试分两支小队！
            </text>
          </g>
        ) : (
          <>
            {/* Team 1: Eats daily new growth */}
            <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <rect
                x="24"
                y="48"
                width="236"
                height="86"
                rx="14"
                fill="var(--accent-teal-soft)"
                stroke="var(--accent-teal)"
                strokeWidth="2.2"
              />
              <text x="142" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-teal)">
                ① 专吃新草小队（刚好抵消新长）
              </text>
              <text x="142" y="108" textAnchor="middle" fontSize="20" fontWeight="900" fill="var(--accent-teal)">
                {cowsForGrowth} {actorLabel}
              </text>
            </motion.g>

            {/* Team 2: Eats original old grass */}
            <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
              <rect
                x="24"
                y="150"
                width="236"
                height="104"
                rx="14"
                fill="var(--accent-coral-soft)"
                stroke="var(--accent-coral)"
                strokeWidth="2.2"
              />
              <text x="142" y="180" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-coral)">
                ② 专吃老草小队（{spec.cowsTotal} − {cowsForGrowth}）
              </text>
              <text x="142" y="216" textAnchor="middle" fontSize="22" fontWeight="900" fill="var(--accent-coral)">
                {cowsForOld} {actorLabel}
              </text>
            </motion.g>
          </>
        )}
      </g>

      {/* Connector arrows when split is active */}
      {splitActive && (
        <g>
          <line
            x1="362"
            y1="175"
            x2="398"
            y2="175"
            stroke="var(--accent-teal)"
            strokeWidth="3"
            strokeDasharray="5 3"
          />
          <line
            x1="362"
            y1="286"
            x2="398"
            y2="286"
            stroke="var(--accent-coral)"
            strokeWidth="3"
            strokeDasharray="5 3"
          />
        </g>
      )}
    </StageFrame>
  );
}

export function BeakerMixStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.beakerSpec!;
  const isTwoBeaker = Boolean(spec.secondTotal && spec.secondTotal > 0);
  const initialSolvent = Math.max(0, spec.initialTotal - spec.initialSolute);
  const finalTotal = isTwoBeaker
    ? spec.initialTotal + (spec.secondTotal ?? 0)
    : spec.initialTotal + (spec.addedWater ?? 0) + (spec.addedSolute ?? 0);
  const finalSolute = isTwoBeaker
    ? spec.initialSolute + (spec.secondSolute ?? 0)
    : spec.initialSolute + (spec.addedSolute ?? 0);
  const finalSolvent = Math.max(0, finalTotal - finalSolute);
  const initPct = Math.round((spec.initialSolute / Math.max(1, spec.initialTotal)) * 100);
  const finalPct = Math.round((finalSolute / Math.max(1, finalTotal)) * 100);
  const invariantIsSolute = !isTwoBeaker && (spec.addedWater ?? 0) > 0;
  const invariantIsSolvent = !isTwoBeaker && (spec.addedSolute ?? 0) > 0;

  const [highlightInvariant, setHighlightInvariant] = useState(
    spec.phase === "invariant" || spec.phase === "change" || spec.phase === "solve",
  );

  useEffect(() => {
    setHighlightInvariant(
      spec.phase === "invariant" || spec.phase === "change" || spec.phase === "solve",
    );
  }, [spec.phase, spec.initialTotal, spec.initialSolute, spec.addedWater, spec.addedSolute]);

  const controls = (
    <Button
      type="button"
      onClick={() => setHighlightInvariant((v) => !v)}
      aria-label={highlightInvariant ? "恢复普通视图" : "标出变化前后没变的量"}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
    >
      <span>{highlightInvariant ? "恢复普通视图" : "放大镜：对比前后谁没变？"}</span>
    </Button>
  );

  const statusCaption = isTwoBeaker
    ? highlightInvariant
      ? `两杯倒在一起：总${spec.soluteName} = 两杯${spec.soluteName}相加，总液体 = 两杯总重相加！`
      : `把两杯不同浓度的溶液倒进大烧杯混合，先算出各自含多少克${spec.soluteName}！`
    : invariantIsSolute
      ? highlightInvariant
        ? `只加${spec.solventName}不加${spec.soluteName} → 底部${spec.soluteName}一直保持 ${spec.initialSolute} 克完全没变！这就是解题抓手！`
        : `往烧杯里加${spec.solventName}稀释，点上方按钮找一找：哪一种物质的质量一点没变？`
      : invariantIsSolvent
        ? highlightInvariant
          ? `只加${spec.soluteName}不加${spec.solventName} → 蓝色${spec.solventName}一直保持 ${initialSolvent} 克完全没变！`
          : `往烧杯里加${spec.soluteName}变浓，点上方按钮找一找：哪一种物质的质量一点没变？`
        : `观察烧杯中${spec.soluteName}与${spec.solventName}的质量占比！`;

  const renderBeaker = (
    x: number,
    title: string,
    totalG: number,
    soluteG: number,
    solventG: number,
    pctLabel: string,
    hideTotal: boolean,
  ) => {
    const bw = 152;
    const bh = 188;
    const soluteH = Math.max(26, Math.min(bh - 42, (soluteG / Math.max(1, totalG)) * (bh - 16)));
    const solventH = Math.max(28, bh - 16 - soluteH);

    return (
      <g transform={`translate(${x}, 102)`}>
        <text x={bw / 2} y="-12" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
          {title}
        </text>
        {/* Beaker glass outline */}
        <rect
          x="0"
          y="0"
          width={bw}
          height={bh}
          rx="14"
          fill="var(--bg-surface)"
          stroke="var(--ink-primary)"
          strokeWidth="2.4"
        />
        {/* Solvent (water) layer */}
        <rect
          x="6"
          y={bh - 6 - soluteH - solventH}
          width={bw - 12}
          height={solventH}
          rx="8"
          fill="var(--accent-blue-soft)"
          stroke={highlightInvariant && invariantIsSolvent ? "var(--accent-blue)" : "transparent"}
          strokeWidth="2.5"
        />
        <text
          x={bw / 2}
          y={bh - 6 - soluteH - solventH / 2 + 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="var(--accent-blue)"
        >
          {spec.solventName} {hideTotal && !invariantIsSolvent ? "?" : `${solventG}g`}
        </text>

        {/* Solute (salt/sugar) layer */}
        <rect
          x="6"
          y={bh - 6 - soluteH}
          width={bw - 12}
          height={soluteH}
          rx="8"
          fill="var(--accent-coral-soft)"
          stroke={highlightInvariant && invariantIsSolute ? "var(--accent-coral)" : "var(--accent-coral-border)"}
          strokeWidth={highlightInvariant && invariantIsSolute ? 2.6 : 1.4}
        />
        <text
          x={bw / 2}
          y={bh - 6 - soluteH / 2 + 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="var(--accent-coral)"
        >
          {spec.soluteName} {hideTotal && !invariantIsSolute ? "?" : `${soluteG}g`}
        </text>

        {/* Bottom total + percentage */}
        <text x={bw / 2} y={bh + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink-primary)">
          共 {hideTotal ? "?" : totalG} 克 · 浓度 {pctLabel}
        </text>
      </g>
    );
  };

  return (
    <StageFrame
      ariaLabel="浓度配比烧杯可视化舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setHighlightInvariant(spec.phase !== "observe")}
    >
      {scene.annotation && (
        <g transform="translate(80, 18)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <rect
              width="600"
              height="36"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="300"
              y="23"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        </g>
      )}

      {renderBeaker(
        118,
        isTwoBeaker ? "第一杯溶液" : "原来的溶液",
        spec.initialTotal,
        spec.initialSolute,
        initialSolvent,
        `${initPct}%`,
        false,
      )}

      {/* Middle action arrow / badge */}
      <g transform="translate(380, 196)">
        <rect
          x="-64"
          y="-24"
          width="128"
          height="48"
          rx="14"
          fill="var(--bg-surface)"
          stroke="var(--accent-teal)"
          strokeWidth="2"
        />
        <text x="0" y="-4" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--accent-teal)">
          {isTwoBeaker
            ? `+ 第二杯 ${spec.secondTotal}g`
            : (spec.addedWater ?? 0) > 0
              ? `💧 加${spec.solventName} ${spec.hideAnswer ? "?" : spec.addedWater}g`
              : `🧂 加${spec.soluteName} ${spec.hideAnswer ? "?" : spec.addedSolute}g`}
        </text>
        <text x="0" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
          {isTwoBeaker
            ? `含${spec.soluteName} ${spec.secondSolute}g`
            : invariantIsSolute
              ? `${spec.soluteName}质量不变 →`
              : `${spec.solventName}质量不变 →`}
        </text>
      </g>

      {renderBeaker(
        490,
        isTwoBeaker ? "混合后的溶液" : "变化后的溶液",
        finalTotal,
        finalSolute,
        finalSolvent,
        spec.targetPercent !== undefined
          ? `${spec.targetPercent}%`
          : spec.hideAnswer
            ? "?%"
            : `${finalPct}%`,
        Boolean(spec.hideAnswer && !isTwoBeaker),
      )}
    </StageFrame>
  );
}

export function OddEvenStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.oddEvenSpec!;
  const [pullDemo, setPullDemo] = useState(0);
  const [pairGrouped, setPairGrouped] = useState(Boolean(spec.showPairs));
  const [cupsUp, setCupsUp] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    setPullDemo(0);
    setPairGrouped(Boolean(spec.showPairs));
    setCupsUp(Array.from({ length: Math.min(5, Math.max(3, spec.count)) }, () => false));
  }, [spec.scenario, spec.count, spec.initialOn, spec.showPairs]);

  if (spec.scenario === "lamp") {
    const startOn = spec.initialOn ?? false;
    const isNowOn = pullDemo % 2 === 0 ? startOn : !startOn;
    const targetOn = spec.count % 2 === 0 ? startOn : !startOn;

    const controls = (
      <>
        <Button
          type="button"
          onClick={() => setPullDemo((c) => Math.min(6, c + 1))}
          aria-label="拉一下台灯开关试一试"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
        >
          <span>拉一下开关试一试（已拉 {pullDemo} 下）</span>
        </Button>
        {pullDemo > 0 && (
          <Button
            type="button"
            onClick={() => setPullDemo(0)}
            aria-label="重置拉灯次数"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-bold text-[var(--ink-secondary)]"
          >
            <span>重新试</span>
          </Button>
        )}
      </>
    );

    const statusCaption =
      pullDemo > 0
        ? `已经拉了 ${pullDemo} 下（${pullDemo % 2 === 1 ? "单数" : "双数"}）：台灯现在是「${isNowOn ? "亮着 💡" : "关着 🌙"}」！看规律：每拉 2 下就会变回原样！`
        : spec.hideResult
          ? `台灯一开始是「${startOn ? "亮着" : "关着"}」的。点上方按钮拉 1 下、2 下、3 下、4 下找规律，再猜拉 ${spec.count} 下会怎样！`
          : `规律发现：拉单数下状态改变，拉双数下恢复原样！拉 ${spec.count} 下（${spec.count % 2 === 1 ? "单数" : "双数"}），台灯是「${targetOn ? "亮着 💡" : "关着 🌙"}」！`;

    return (
      <StageFrame
        ariaLabel="单双数拉灯开关舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setPullDemo(0)}
      >
        {scene.annotation && (
          <g transform="translate(90, 18)">
            <rect width="580" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="290" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
              {scene.annotation}
            </text>
          </g>
        )}

        {/* Cute 2D Storybook Hanging Lamp */}
        <g transform="translate(210, 72)">
          <line x1="0" y1="0" x2="0" y2="54" stroke="var(--ink-primary)" strokeWidth="3" />
          {/* Glow halo when on */}
          {(pullDemo > 0 ? isNowOn : !spec.hideResult && targetOn) && (
            <circle cx="0" cy="118" r="72" fill="var(--accent-amber)" fillOpacity="0.22" />
          )}
          {/* Lampshade */}
          <path
            d="M -52 104 L -26 54 L 26 54 L 52 104 Z"
            fill={(pullDemo > 0 ? isNowOn : !spec.hideResult && targetOn) ? "var(--accent-amber)" : "var(--bg-surface-muted)"}
            stroke="var(--ink-primary)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Bulb */}
          <circle
            cx="0"
            cy="112"
            r="16"
            fill={(pullDemo > 0 ? isNowOn : !spec.hideResult && targetOn) ? "#ffe57f" : "var(--bg-surface)"}
            stroke="var(--ink-primary)"
            strokeWidth="2"
          />
          {/* Pull cord */}
          <line x1="34" y1="104" x2="34" y2="164" stroke="var(--accent-coral)" strokeWidth="2.4" strokeDasharray="4 2" />
          <circle cx="34" cy="170" r="8" fill="var(--accent-coral)" />
          <text x="0" y="216" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--ink-primary)">
            {pullDemo > 0
              ? `第 ${pullDemo} 下：${isNowOn ? "亮 💡" : "灭 🌙"}`
              : spec.hideResult
                ? `初始状态：${startOn ? "亮着 💡" : "关着 🌙"}`
                : `第 ${spec.count} 下：${targetOn ? "亮着 💡" : "关着 🌙"}`}
          </text>
        </g>

        {/* Right: Pull History Pattern Table (1..6) */}
        <g transform="translate(360, 96)">
          <rect width="310" height="236" rx="16" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="155" y="28" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
            拉开关规律记录表
          </text>
          {[1, 2, 3, 4, 5, 6].map((stepNum, idx) => {
            const on = stepNum % 2 === 0 ? startOn : !startOn;
            const revealed = stepNum <= pullDemo || spec.showPairs;
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const bx = 20 + col * 142;
            const by = 48 + row * 56;
            return (
              <g key={stepNum} transform={`translate(${bx}, ${by})`}>
                <rect
                  width="128"
                  height="44"
                  rx="10"
                  fill={revealed ? (on ? "rgba(199, 125, 25, 0.16)" : "var(--accent-blue-soft)") : "var(--bg-stage)"}
                  stroke={revealed ? (on ? "var(--accent-amber)" : "var(--accent-blue)") : "var(--border-subtle)"}
                  strokeWidth="1.6"
                />
                <text x="64" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
                  拉 {stepNum} 下（{stepNum % 2 === 1 ? "单" : "双"}）
                </text>
                <text x="64" y="36" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--ink-primary)">
                  {revealed ? (on ? "💡 亮" : "🌙 灭") : "?"}
                </text>
              </g>
            );
          })}
        </g>
      </StageFrame>
    );
  }

  if (spec.scenario === "cups") {
    const upCount = cupsUp.filter(Boolean).length;
    const flipPair = (a: number, b: number) => {
      setCupsUp((prev) => prev.map((v, i) => (i === a || i === b ? !v : v)));
    };

    const controls = (
      <>
        <Button
          type="button"
          onClick={() => flipPair(0, 1)}
          aria-label="同时翻动第 1 和第 2 个杯子"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)]"
        >
          <span>翻 #1 和 #2</span>
        </Button>
        <Button
          type="button"
          onClick={() => flipPair(1, 2)}
          aria-label="同时翻动第 2 和第 3 个杯子"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)]"
        >
          <span>翻 #2 和 #3</span>
        </Button>
        <Button
          type="button"
          onClick={() => flipPair(0, 2)}
          aria-label="同时翻动第 1 和第 3 个杯子"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue)] bg-[var(--accent-blue-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-blue)]"
        >
          <span>翻 #1 和 #3</span>
        </Button>
      </>
    );

    const statusCaption = `当前朝上的杯子有 ${upCount} 个（${upCount % 2 === 0 ? "双数" : "单数"}）！每次翻 2 个杯子，朝上杯子的个数永远保持是双数（0 或 2），怎么翻也变不成单数 3 个！`;

    return (
      <StageFrame
        ariaLabel="翻杯子奇偶不变量舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setCupsUp(cupsUp.map(() => false))}
      >
        {scene.annotation && (
          <g transform="translate(90, 18)">
            <rect width="580" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="290" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
              {scene.annotation}
            </text>
          </g>
        )}

        {cupsUp.map((isUp, idx) => {
          const cx = 210 + idx * 170;
          return (
            <g key={`cup-${idx}`} transform={`translate(${cx}, 210)`}>
              <motion.g
                initial={false}
                animate={{ rotate: isUp ? 0 : 180 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <path
                  d="M -42 -44 L 42 -44 L 30 44 L -30 44 Z"
                  fill={isUp ? "var(--accent-teal-soft)" : "var(--accent-coral-soft)"}
                  stroke={isUp ? "var(--accent-teal)" : "var(--accent-coral)"}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <line x1="-44" y1="-44" x2="44" y2="-44" stroke="var(--ink-primary)" strokeWidth="4" strokeLinecap="round" />
              </motion.g>
              <text x="0" y="84" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={isUp ? "var(--accent-teal)" : "var(--accent-coral)"}>
                #{idx + 1} {isUp ? "杯口朝上 ↑" : "杯口朝下 ↓"}
              </text>
            </g>
          );
        })}

        <g transform="translate(210, 344)">
          <rect width="340" height="34" rx="17" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="170" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
            当前朝上：{upCount} 个（双数） · 目标：3 个（单数）
          </text>
        </g>
      </StageFrame>
    );
  }

  // Candies pairing scenario
  const total = spec.count;
  const pairs = Math.floor(total / 2);
  const leftover = total % 2;

  const controls = (
    <Button
      type="button"
      onClick={() => setPairGrouped((v) => !v)}
      aria-label={pairGrouped ? "散开糖果重新看" : "两颗两颗拉手配对"}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)]"
    >
      <span>{pairGrouped ? "散开糖果重新看" : "两颗两颗拉手配对"}</span>
    </Button>
  );

  const statusCaption = pairGrouped
    ? leftover === 1
      ? `${total} 颗糖两两配成 ${pairs} 对，还多出 1 颗落单！所以 ${total} 是「单数」，不能平分成一样多的两份！`
      : `${total} 颗糖两两配成 ${pairs} 对，一颗也不剩！所以 ${total} 是「双数」，刚好可以平分成两份！`
    : `一共 ${total} 颗糖果，点上方按钮把它们两颗两颗配成一对，看看最后有没有落单的！`;

  return (
    <StageFrame
      ariaLabel="单双数两两配对舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setPairGrouped(Boolean(spec.showPairs))}
    >
      {scene.annotation && (
        <g transform="translate(90, 18)">
          <rect width="580" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="290" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
            {scene.annotation}
          </text>
        </g>
      )}

      {Array.from({ length: total }).map((_, idx) => {
        const pairIdx = Math.floor(idx / 2);
        const inPairPos = idx % 2;
        const isLonely = leftover === 1 && idx === total - 1;
        const cols = Math.ceil(total / 2);
        const gapX = Math.min(82, 560 / Math.max(1, cols));
        const startX = 380 - ((cols - 1) * gapX) / 2;
        const cx = startX + pairIdx * gapX;
        const cy = isLonely ? 210 : inPairPos === 0 ? 168 : 252;

        return (
          <g key={`candy-${idx}`} transform={`translate(${cx}, ${cy})`}>
            {pairGrouped && !isLonely && inPairPos === 0 && (
              <rect
                x="-28"
                y="-26"
                width="56"
                height="136"
                rx="18"
                fill="var(--accent-teal-soft)"
                stroke="var(--accent-teal)"
                strokeWidth="1.8"
                strokeDasharray="5 3"
              />
            )}
            <circle
              cx="0"
              cy="0"
              r="18"
              fill={isLonely && pairGrouped ? "var(--accent-coral)" : "var(--accent-blue)"}
              stroke="var(--bg-surface)"
              strokeWidth="2.5"
            />
            <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
              {idx + 1}
            </text>
            {isLonely && pairGrouped && (
              <text x="0" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--accent-coral)">
                落单!
              </text>
            )}
          </g>
        );
      })}
    </StageFrame>
  );
}

export function PigeonholeStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.pigeonholeSpec!;
  const numBoxes = spec.boxes.length;
  const worstCaseMax = numBoxes * (spec.targetSame - 1);
  const guaranteeCount = worstCaseMax + 1;

  const [demoCount, setDemoCount] = useState(spec.placedCount);

  useEffect(() => {
    setDemoCount(spec.placedCount);
  }, [spec.placedCount, spec.phase, numBoxes, spec.targetSame]);

  // Round-robin worst-case placement: fills each box up to (targetSame - 1) before any box hits targetSame!
  const boxCounts = spec.boxes.map((_, bIdx) => {
    const base = Math.floor(demoCount / numBoxes);
    const extra = bIdx < demoCount % numBoxes ? 1 : 0;
    return base + extra;
  });
  const hasWinner = boxCounts.some((c) => c >= spec.targetSame);

  const controls = (
    <>
      <Button
        type="button"
        disabled={demoCount >= guaranteeCount}
        onClick={() => setDemoCount((c) => Math.min(guaranteeCount, c + 1))}
        aria-label={`按最倒霉方式再放 1 ${spec.itemName}`}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] disabled:opacity-45"
      >
        <span>最倒霉摸 1 次（已摸 {demoCount} 个）</span>
      </Button>
      <Button
        type="button"
        onClick={() => setDemoCount(0)}
        aria-label="清空抽屉重新摸"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-bold text-[var(--ink-secondary)]"
      >
        <span>清空重摸</span>
      </Button>
    </>
  );

  const statusCaption = hasWinner
    ? `放进第 ${demoCount} 个${spec.itemName}时，无论怎么躲，必有 1 个抽屉凑满 ${spec.targetSame} 个！这就是「最不利原则 + 1」！`
    : demoCount === worstCaseMax
      ? `最倒霉的情况到了！${numBoxes} 个抽屉每个都刚好放了 ${spec.targetSame - 1} 个（共 ${worstCaseMax} 个），还没凑齐——只要再来 1 个就 100% 成功！`
      : `按「最倒霉（最不利）」的方式雨露均沾往每个抽屉里放，点上方按钮看看最多能躲几次！`;

  const boxW = Math.min(148, Math.floor(560 / numBoxes) - 16);
  const gap = 18;
  const totalW = numBoxes * boxW + (numBoxes - 1) * gap;
  const startX = (760 - totalW) / 2;

  return (
    <StageFrame
      ariaLabel="抽屉原理最不利原则舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setDemoCount(spec.placedCount)}
    >
      {scene.annotation && (
        <g transform="translate(80, 18)">
          <rect width="600" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="300" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
            {scene.annotation}
          </text>
        </g>
      )}

      {spec.boxes.map((box, bIdx) => {
        const bx = startX + bIdx * (boxW + gap);
        const tone = TONE_MAP[box.color];
        const count = boxCounts[bIdx];
        const reached = count >= spec.targetSame;

        return (
          <g key={`box-${bIdx}`} transform={`translate(${bx}, 102)`}>
            <rect
              width={boxW}
              height="214"
              rx="16"
              fill={reached ? tone.soft : "var(--bg-surface)"}
              stroke={reached ? tone.fill : "var(--border-strong)"}
              strokeWidth={reached ? 2.8 : 1.8}
            />
            <text x={boxW / 2} y="28" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={tone.fill}>
              {box.label}
            </text>
            <text x={boxW / 2} y="48" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink-muted)">
              已有 {count} 个
            </text>

            {/* Items inside drawer */}
            {Array.from({ length: count }).map((_, itemIdx) => {
              const isTrigger = reached && itemIdx === spec.targetSame - 1;
              const col = itemIdx % 2;
              const row = Math.floor(itemIdx / 2);
              const ix = boxW / 2 + (count === 1 ? 0 : (col === 0 ? -22 : 22));
              const iy = 86 + row * 44;
              return (
                <g key={`it-${bIdx}-${itemIdx}`} transform={`translate(${ix}, ${iy})`}>
                  <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
                    <circle
                      cx="0"
                      cy="0"
                      r="16"
                      fill={tone.fill}
                      stroke={isTrigger ? "#1e1e1e" : "var(--bg-surface)"}
                      strokeWidth={isTrigger ? 3 : 2}
                    />
                    <text x="0" y="5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                      {isTrigger ? "满!" : itemIdx + 1}
                    </text>
                  </motion.g>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Bottom counter pill */}
      <g transform="translate(180, 344)">
        <rect width="400" height="34" rx="17" fill={hasWinner ? "var(--accent-coral)" : "var(--bg-surface)"} stroke="var(--accent-coral)" strokeWidth="1.6" />
        <text x="200" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={hasWinner ? "#ffffff" : "var(--ink-primary)"}>
          {hasWinner
            ? `已放 ${demoCount} 个：必有抽屉达到 ${spec.targetSame} 个 ✓`
            : `已放 ${demoCount} 个 · 最不利上限 = ${spec.hideAnswer ? "?" : worstCaseMax} 个`}
        </text>
      </g>
    </StageFrame>
  );
}

export function RemainderSieveStage({ scene }: { scene: ComboVisualSceneState }) {
  const spec = scene.remainderSpec!;
  const conditions = spec.conditions;
  const rowGap = Math.min(84, Math.floor(250 / Math.max(1, conditions.length)));
  const startY = 86;

  return (
    <StageFrame ariaLabel="余数条件并排数轴筛选舞台">
      {scene.annotation && (
        <g transform="translate(80, 18)">
          <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
            <rect width="600" height="36" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="300" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-primary)">
              {scene.annotation}
            </text>
          </motion.g>
        </g>
      )}

      {conditions.map((cond, idx) => {
        const y = startY + idx * rowGap;
        const isActive = cond.active !== false;
        const maxItems = Math.min(9, cond.candidates.length);
        const list = cond.candidates.slice(0, maxItems);
        const pillW = 46;
        const pillGap = 8;
        const pillsStartX = 216;

        return (
          <g key={`rem-row-${idx}`} transform={`translate(56, ${y})`}>
            <rect
              width="648"
              height={rowGap - 12}
              rx="14"
              fill={isActive ? "var(--bg-surface)" : "var(--bg-surface-muted)"}
              stroke={isActive ? "var(--border-strong)" : "var(--border-subtle)"}
              strokeWidth="1.6"
              opacity={isActive ? 1 : 0.6}
            />
            <text x="16" y={(rowGap - 12) / 2 + 5} fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
              {cond.label}
            </text>

            {list.map((num, nIdx) => {
              const isMatch =
                !spec.hideAnswer &&
                spec.matchedValue !== undefined &&
                num === spec.matchedValue;
              const px = pillsStartX + nIdx * (pillW + pillGap);
              const py = (rowGap - 12 - 30) / 2;
              return (
                <g key={`num-${idx}-${num}`} transform={`translate(${px}, ${py})`}>
                  <rect
                    width={pillW}
                    height="30"
                    rx="15"
                    fill={
                      isMatch
                        ? "var(--accent-coral)"
                        : isActive
                          ? "var(--accent-teal-soft)"
                          : "var(--bg-stage)"
                    }
                    stroke={
                      isMatch
                        ? "var(--accent-coral)"
                        : isActive
                          ? "var(--accent-teal)"
                          : "var(--border-subtle)"
                    }
                    strokeWidth={isMatch ? 2.4 : 1.5}
                  />
                  <text
                    x={pillW / 2}
                    y="20"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={isMatch ? "#ffffff" : "var(--ink-primary)"}
                  >
                    {num}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Bottom status pill */}
      <g transform="translate(160, 348)">
        <rect
          width="440"
          height="34"
          rx="17"
          fill={!spec.hideAnswer && spec.matchedValue !== undefined ? "var(--accent-coral)" : "var(--bg-surface)"}
          stroke="var(--accent-coral)"
          strokeWidth="1.6"
        />
        <text
          x="220"
          y="22"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fill={!spec.hideAnswer && spec.matchedValue !== undefined ? "#ffffff" : "var(--ink-primary)"}
        >
          {!spec.hideAnswer && spec.matchedValue !== undefined
            ? `同时亮灯的最小公共答案 = ${spec.matchedValue} ✓`
            : "逐条列出候选数，找同时满足全部条件的公共数 = ?"}
        </text>
      </g>
    </StageFrame>
  );
}
