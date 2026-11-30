import { Button } from "@ui-sdk/react/button";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { OverlapStorySceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function OverlapStoryEngine({ scene }: { scene: OverlapStorySceneState }) {
  const [compareShifted, setCompareShifted] = useState(false);
  const [oilPouredOut, setOilPouredOut] = useState(false);

  useEffect(() => {
    setCompareShifted(false);
    setOilPouredOut(false);
  }, [scene.phase, scene.visual, scene.barrelSpec?.fullWeight, scene.barrelSpec?.halfWeight]);

  const sides = scene.sides ?? 4;
  const startAngle = sides === 4 ? (-3 * Math.PI) / 4 : -Math.PI / 2;
  const points = Array.from({ length: sides }, (_, i) => {
    const angle = startAngle + (2 * Math.PI * i) / sides;
    return { x: 380 + 125 * Math.cos(angle), y: 225 + 125 * Math.sin(angle) };
  });

  const isBarrels = scene.visual === "barrels";
  const fullWeight = scene.barrelSpec?.fullWeight ?? 40;
  const halfWeight = scene.barrelSpec?.halfWeight ?? 26;
  const unit = scene.barrelSpec?.unit ?? "千克";
  const halfOil = fullWeight - halfWeight;
  const fullOil = halfOil * 2;
  const emptyBarrel = halfWeight - halfOil;

  const barrelControls = isBarrels ? (
    <>
      {scene.phase === 2 && (
        <Button
          aria-label="把上半桶油移下来比一比"
          aria-pressed={compareShifted}
          onClick={() => setCompareShifted((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
            compareShifted
              ? "border-[var(--accent-coral)] bg-[var(--accent-coral)] text-white"
              : "border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--ink-primary)]"
          }`}
        >
          {compareShifted ? "✓ 已移下来对齐比较" : "👇 把上半桶油移下来比一比"}
        </Button>
      )}
      {scene.phase === 4 && (
        <Button
          aria-label="把下半桶油倒出来看空桶"
          aria-pressed={oilPouredOut}
          onClick={() => setOilPouredOut((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
            oilPouredOut
              ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-white"
              : "border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--ink-primary)]"
          }`}
        >
          {oilPouredOut ? "✓ 已倒出半桶油" : "🫗 把下半桶油倒出来看空桶"}
        </Button>
      )}
    </>
  ) : undefined;

  const barrelCaption = isBarrels
    ? scene.phase === 0
      ? "先看清：左右两只油桶完全一样大！左边装满油，右边只装到桶的一半高度。"
      : scene.phase === 1
        ? "把两幅图下面「一模一样」的空桶和下半桶油抵消掉，左边多出的正是上半桶油！"
        : scene.phase === 2
          ? compareShifted
            ? `比一比！上下两段高度一样、桶身一样粗，所以上半桶（${halfOil}${unit}）和下半桶一样重！`
            : `已经算出上半桶油重 ${halfOil}${unit}！点一点上方按钮，把上半桶移下来和下半桶对齐比一比。`
          : scene.phase === 3
            ? `上半桶和下半桶一样多，两半合起来就是整桶油的重量！`
            : scene.phase === 4
              ? oilPouredOut
                ? `把 ${halfOil}${unit} 的半桶油倒出去，桶里剩下的就只剩空油桶啦！`
                : `右边的「半桶油 + 空油桶」一共重 ${halfWeight}${unit}，试试把里面的油倒出来看看！`
              : `验算完成：满桶油重 ${fullOil}${unit}，空油桶重 ${emptyBarrel}${unit}。`
    : undefined;

  return <StageFrame
    ariaLabel="重叠问题图解舞台"
    controls={isBarrels && (scene.phase === 2 || scene.phase === 4) ? barrelControls : undefined}
    statusCaption={barrelCaption}
    onReplay={isBarrels ? () => {
      setCompareShifted(false);
      setOilPouredOut(false);
    } : undefined}
  >
    <text x="380" y="43" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ink-primary)">{scene.labels[0]}</text>
    {scene.visual === "sets" && <g>
      {scene.phase >= 2 && (
        <motion.rect
          x="185" y="95" width="390" height="250" rx="28"
          fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" strokeDasharray="8 5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        />
      )}
      <motion.circle cx="320" cy="220" r="105" fill="var(--accent-coral)" fillOpacity={scene.phase === 1 ? ".15" : ".22"} stroke="var(--accent-coral)" strokeWidth="3" initial={false} animate={{ opacity: scene.phase === 1 ? .7 : 1 }} />
      <motion.circle cx="440" cy="220" r="105" fill="var(--accent-teal)" fillOpacity={scene.phase === 1 ? ".15" : ".22"} stroke="var(--accent-teal)" strokeWidth="3" initial={false} animate={{ opacity: scene.phase === 1 ? .7 : 1 }} />
      {scene.phase >= 1 && (
        <motion.ellipse
          cx="380" cy="220" rx="44" ry="82"
          fill="var(--accent-coral)" fillOpacity={scene.phase === 1 ? ".24" : ".12"}
          stroke="var(--accent-coral)" strokeWidth="2" strokeDasharray="5 4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        />
      )}
      <text x="264" y="220" textAnchor="middle" fontSize="18" fill="var(--ink-primary)">{scene.labels[1]}</text>
      <text x="496" y="220" textAnchor="middle" fontSize="18" fill="var(--ink-primary)">{scene.labels[2]}</text>
      <motion.text x="380" y="225" textAnchor="middle" fontSize="17" fill="var(--accent-coral)" fontWeight="700" animate={{ scale: scene.phase === 1 ? 1.15 : 1 }}>{scene.labels[3]}</motion.text>
      {scene.labels[4] && (
        <motion.text
          x="380" y="378" textAnchor="middle" fontSize="17"
          fontWeight={scene.phase === 2 ? "700" : "500"}
          fill={scene.phase === 2 ? "var(--accent-coral)" : "var(--ink-primary)"}
          animate={{ scale: scene.phase === 2 ? 1.08 : 1 }}
        >
          {scene.labels[4]}
        </motion.text>
      )}
    </g>}
    {scene.visual === "boards" && (() => {
      const isQ5 = scene.labels[2].includes("65厘米");
      const pxPerCm = isQ5 ? 5.2 : 5.5;
      const totalCm = isQ5 ? 90 : 80;
      const firstCm = 50;
      const secondCm = isQ5 ? 65 : 48;
      const overlapCm = isQ5 ? 25 : 18;

      const totalW = totalCm * pxPerCm;
      const firstW = firstCm * pxPerCm;
      const secondW = secondCm * pxPerCm;
      const overlapW = overlapCm * pxPerCm;

      const left = (760 - totalW) / 2;
      const overlapX = left + firstW - overlapW;
      const rightEnd = left + totalW;
      const plankY = 188;
      const plankH = 54;
      const isSeparated = scene.phase === 0;

      return <g>
        {/* Top total length bracket */}
        <line x1={left} y1="108" x2={rightEnd} y2="108" stroke="var(--ink-secondary)" strokeWidth="2" />
        <line x1={left} y1="100" x2={left} y2="116" stroke="var(--ink-secondary)" strokeWidth="2" />
        <line x1={rightEnd} y1="100" x2={rightEnd} y2="116" stroke="var(--ink-secondary)" strokeWidth="2" />
        <text x="380" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink-primary)">
          全长 {totalCm} 厘米
        </text>

        {/* Overlap bracket */}
        <line x1={overlapX} y1="154" x2={overlapX + overlapW} y2="154" stroke="var(--accent-blue)" strokeWidth="2" />
        <line x1={overlapX} y1="148" x2={overlapX} y2="160" stroke="var(--accent-blue)" strokeWidth="2" />
        <line x1={overlapX + overlapW} y1="148" x2={overlapX + overlapW} y2="160" stroke="var(--accent-blue)" strokeWidth="2" />
        <text x={overlapX + overlapW / 2} y="142" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent-blue)">
          {isQ5 ? (scene.phase >= 3 ? "重叠 25 厘米" : "重叠 ? 厘米") : "重叠 18 厘米"}
        </text>

        {/* First wooden plank */}
        <motion.g initial={false} animate={{ y: isSeparated ? -20 : 0 }}>
          <rect
            x={left} y={plankY} width={firstW} height={plankH} rx="8"
            fill="var(--accent-coral)" fillOpacity=".45"
            stroke="var(--accent-coral)" strokeWidth="2.5"
          />
        </motion.g>

        {/* Second wooden plank */}
        <motion.g initial={false} animate={{ y: isSeparated ? 20 : 0 }}>
          <rect
            x={overlapX} y={plankY} width={secondW} height={plankH} rx="8"
            fill="var(--accent-teal)" fillOpacity=".45"
            stroke="var(--accent-teal)" strokeWidth="2.5"
          />
        </motion.g>

        {/* Overlap highlight & nail in center */}
        {!isSeparated && (
          <g>
            <rect
              x={overlapX} y={plankY - 4} width={overlapW} height={plankH + 8} rx="4"
              fill="var(--accent-blue)" fillOpacity=".14"
              stroke="var(--accent-blue)" strokeWidth="2" strokeDasharray="5 4"
            />
            <circle cx={overlapX + overlapW / 2} cy={plankY + plankH / 2} r="7" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2.5" />
          </g>
        )}

        {/* Exposed segment hint for Q4 at phase >= 2 */}
        {!isQ5 && scene.phase >= 2 && (
          <g>
            <line x1={overlapX + overlapW} y1="260" x2={rightEnd} y2="260" stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="4 3" />
            <text x={(overlapX + overlapW + rightEnd) / 2} y="278" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent-teal)">
              露出 30 厘米
            </text>
          </g>
        )}

        {/* Bottom brackets for each plank */}
        <line x1={left} y1="296" x2={left + firstW} y2="296" stroke="var(--accent-coral)" strokeWidth="2" />
        <line x1={left} y1="289" x2={left} y2="303" stroke="var(--accent-coral)" strokeWidth="2" />
        <line x1={left + firstW} y1="289" x2={left + firstW} y2="303" stroke="var(--accent-coral)" strokeWidth="2" />
        <text x={left + firstW / 2} y="318" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent-coral)">
          第一块 {firstCm} 厘米
        </text>

        <line x1={overlapX} y1="342" x2={rightEnd} y2="342" stroke="var(--accent-teal)" strokeWidth="2" />
        <line x1={overlapX} y1="335" x2={overlapX} y2="349" stroke="var(--accent-teal)" strokeWidth="2" />
        <line x1={rightEnd} y1="335" x2={rightEnd} y2="349" stroke="var(--accent-teal)" strokeWidth="2" />
        <text x={overlapX + secondW / 2} y="364" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent-teal)">
          {isQ5 ? "第二块 65 厘米" : scene.phase >= 3 ? "第二块 48 厘米" : "第二块 ? 厘米"}
        </text>
      </g>;
    })()}
    {scene.visual === "barrels" && <g>
      {/* Alignment guides showing both buckets have the exact same empty container */}
      <line x1="145" y1="108" x2="615" y2="108" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="145" y1="316" x2="615" y2="316" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 4" />

      {/* Half-height guide line across both buckets */}
      <line x1="145" y1="216" x2="615" y2="216" stroke="var(--accent-teal)" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity={scene.phase >= 1 ? 0.8 : 0.35} />

      {[0, 1].map((i) => {
        const bx = i === 0 ? 160 : 470;
        const isFull = i === 0;
        const oilTop = isFull ? 122 : 216;
        const oilHeight = 310 - oilTop;
        const fadeLeft = scene.phase === 4 && isFull;
        const highlightBucket = scene.phase === 4 && !isFull;
        const bucketStroke = highlightBucket ? "var(--accent-coral)" : "var(--ink-secondary)";

        return (
          <g key={i} transform={`translate(${bx}, 0)`} opacity={fadeLeft ? 0.32 : 1}>
            {/* Bucket outer body */}
            <rect
              x="0" y="108" width="130" height="208" rx="14"
              fill="var(--bg-surface)"
              stroke={bucketStroke}
              strokeWidth={highlightBucket ? "4.5" : "3.5"}
            />
            {/* Top rim ellipse & side handles */}
            <ellipse
              cx="65" cy="108" rx="65" ry="12"
              fill="var(--bg-surface-muted)"
              stroke={bucketStroke}
              strokeWidth={highlightBucket ? "4" : "3"}
            />
            <rect x="-10" y="148" width="10" height="32" rx="4" fill="var(--bg-surface-muted)" stroke={bucketStroke} strokeWidth="2.5" />
            <rect x="130" y="148" width="10" height="32" rx="4" fill="var(--bg-surface-muted)" stroke={bucketStroke} strokeWidth="2.5" />

            {/* Lower half oil inside bucket (animated pour-out on right bucket in phase 4) */}
            {isFull ? (
              <g>
                <motion.rect
                  x="7" y={oilTop} width="116" height={oilHeight} rx="10"
                  fill="var(--accent-amber)" fillOpacity=".62"
                  initial={{ opacity: 0.3 }} animate={{ opacity: 1 }}
                />
                <ellipse
                  cx="65" cy={oilTop} rx="58" ry="8"
                  fill="var(--accent-amber)" fillOpacity=".85"
                  stroke="var(--accent-coral)" strokeWidth="1.5" strokeOpacity=".45"
                />
              </g>
            ) : (
              <g>
                {scene.phase === 4 && (
                  <text x="65" y="272" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
                    {oilPouredOut ? "空油桶 = ? 千克" : "空油桶 + 油"}
                  </text>
                )}
                <motion.g
                  initial={false}
                  animate={{
                    y: scene.phase === 4 && oilPouredOut ? -126 : 0,
                    opacity: scene.phase === 4 && oilPouredOut ? 0.72 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 170, damping: 20 }}
                >
                  <rect
                    x="7" y="216" width="116" height="94" rx="10"
                    fill="var(--accent-amber)" fillOpacity=".72"
                    stroke={scene.phase === 4 ? "var(--accent-coral)" : "none"}
                    strokeWidth={scene.phase === 4 ? "2" : "0"}
                    strokeDasharray={scene.phase === 4 && oilPouredOut ? "5 3" : undefined}
                  />
                  <ellipse
                    cx="65" cy="216" rx="58" ry="8"
                    fill="var(--accent-amber)" fillOpacity=".88"
                    stroke="var(--accent-coral)" strokeWidth="1.5" strokeOpacity=".45"
                  />
                  <text x="65" y="268" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
                    {scene.phase <= 1
                      ? "下半桶油"
                      : scene.phase === 2
                        ? "下半桶油 = ?"
                        : `半桶油 ${halfOil}${unit}`}
                  </text>
                </motion.g>
              </g>
            )}

            {/* Upper half highlight on full bucket */}
            {isFull && scene.phase >= 1 && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <rect
                  x="7" y="122" width="116" height="94" rx="8"
                  fill="var(--accent-coral)" fillOpacity=".26"
                  stroke="var(--accent-coral)" strokeWidth="2.5" strokeDasharray="5 4"
                />
                <text x="65" y="166" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
                  {scene.phase === 1
                    ? "上半桶油 = ?"
                    : `上半桶 ${halfOil}${unit}`}
                </text>
                {scene.phase === 1 && (
                  <text x="65" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-coral)">
                    (多出来的部分)
                  </text>
                )}
              </motion.g>
            )}

            {/* Lower half label inside full bucket */}
            {isFull && (
              <text x="65" y="268" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
                {scene.phase === 0
                  ? "装满油（上+下）"
                  : scene.phase === 1
                    ? "下半桶油"
                    : scene.phase === 2
                      ? "下半桶油 = ?"
                      : `半桶油 ${halfOil}${unit}`}
              </text>
            )}

            {/* Identical bottom half cancellation highlight in phase 1 */}
            {scene.phase === 1 && (
              <rect
                x="-4" y="214" width="138" height="104" rx="12"
                fill="none" stroke="var(--accent-teal)" strokeWidth="2.5" strokeDasharray="6 4"
              />
            )}

            {/* Total weight tag below each bucket */}
            <text x="65" y="344" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--ink-primary)">
              {scene.labels[i + 1]}
            </text>
          </g>
        );
      })}

      {/* Center badge emphasizing same empty bucket (positioned at y=148..180 so never overlaps shifted block) */}
      <rect x="330" y="148" width="100" height="32" rx="16" fill="var(--bg-stage)" stroke={scene.phase === 4 ? "var(--accent-coral)" : "var(--border-strong)"} strokeWidth="2" />
      <text x="380" y="169" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={scene.phase === 4 ? "var(--accent-coral)" : "var(--ink-secondary)"}>
        同一个油桶
      </text>

      {/* Phase 1: Cancellation pill */}
      {scene.phase === 1 && (
        <g>
          <rect x="314" y="248" width="132" height="32" rx="12" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="2" />
          <text x="380" y="269" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent-teal)">
            下半部分抵消！
          </text>
        </g>
      )}

      {/* Phase 2: Interactive shifted clone of upper half oil for direct side-by-side comparison */}
      {scene.phase === 2 && (
        <g>
          <motion.g
            initial={false}
            animate={{
              x: compareShifted ? 148 : 0,
              y: compareShifted ? 94 : 0,
              opacity: compareShifted ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 170, damping: 20 }}
          >
            <rect
              x="167" y="122" width="116" height="94" rx="8"
              fill="var(--accent-coral)" fillOpacity=".28"
              stroke="var(--accent-coral)" strokeWidth="2.5"
            />
            <text x="225" y="166" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
              上半桶 {halfOil}{unit}
            </text>
            <text x="225" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink-primary)">
              高度一样 · 粗细一样
            </text>
          </motion.g>
        </g>
      )}

      {/* Phase 3: Full oil summation hint */}
      {scene.phase === 3 && (
        <g>
          <rect x="308" y="242" width="144" height="44" rx="12" fill="var(--accent-coral-soft)" stroke="var(--accent-coral)" strokeWidth="2" />
          <text x="380" y="261" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
            整桶油 = 两半相加
          </text>
          <text x="380" y="279" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-coral)">
            {halfOil} + {halfOil} = ? {unit}
          </text>
        </g>
      )}

      {/* Phase 5: Final reveal badges */}
      {scene.phase === 5 && (
        <g>
          <rect x="306" y="236" width="148" height="58" rx="14" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="2" />
          <text x="380" y="259" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
            满桶油 = {fullOil}{unit}
          </text>
          <text x="380" y="281" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
            空油桶 = {emptyBarrel}{unit}
          </text>
        </g>
      )}

      {/* Bottom narrative strip inside safe area */}
      <text x="380" y="388" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={scene.phase === 5 ? "var(--accent-teal)" : "var(--accent-coral)"}>
        {scene.phase === 0
          ? "左桶：空桶 + 上半桶油 + 下半桶油 ｜ 右桶：空桶 + 下半桶油"
          : scene.phase === 1
            ? `相差的 ${fullWeight} − ${halfWeight} 正好是左桶多出的上半桶油`
            : scene.phase === 2
              ? `上半桶油重 ${halfOil}${unit}，那同样高的下半桶油有多重？`
              : scene.phase === 3
                ? `上下两半油一样重，合起来装满油时油重多少${unit}？`
                : scene.phase === 4
                  ? `半桶总重 ${halfWeight}${unit} 倒掉 ${halfOil}${unit} 的油，空桶重多少？`
                  : `验算：满桶 ${emptyBarrel}+${fullOil}=${fullWeight}${unit} ｜ 半桶 ${emptyBarrel}+${halfOil}=${halfWeight}${unit}`}
      </text>
    </g>}
    {scene.visual === "polygon" && (() => {
      const cx = 380;
      const cy = 225;
      const count = scene.perSide ?? 2;
      const isReverse = count === 0 && scene.phase < 3;
      const totalDots = count > 0 ? (count - 1) * sides : 12;

      return <g>
        <polygon
          points={points.map(p => `${p.x},${p.y}`).join(" ")}
          fill="var(--accent-teal)"
          fillOpacity={scene.phase === 3 ? ".16" : ".1"}
          stroke={scene.phase === 1 ? "var(--accent-coral)" : "var(--accent-teal)"}
          strokeWidth={scene.phase === 1 ? "4.5" : "3.5"}
        />

        {/* Edge-by-edge counting brackets & badges */}
        {points.map((p, i) => {
          const next = points[(i + 1) % points.length];
          const mx = (p.x + next.x) / 2;
          const my = (p.y + next.y) / 2;
          const dx = mx - cx;
          const dy = my - cy;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dx / len;
          const ny = dy / len;

          const showEdgeBracket =
            (scene.phase === 0 && i === 0) ||
            scene.phase === 1;

          const offsetDist = sides === 4 ? 32 : 36;
          const bx1 = p.x + nx * 16;
          const by1 = p.y + ny * 16;
          const bx2 = next.x + nx * 16;
          const by2 = next.y + ny * 16;
          const lx = mx + nx * offsetDist;
          const ly = my + ny * offsetDist;

          return (
            <g key={`edge-${i}`}>
              {showEdgeBracket && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <line
                    x1={bx1} y1={by1} x2={bx2} y2={by2}
                    stroke="var(--accent-coral)" strokeWidth="2.5" strokeDasharray="5 3"
                  />
                  <rect
                    x={lx - 24} y={ly - 12} width="48" height="24" rx="12"
                    fill="var(--bg-surface)" stroke="var(--accent-coral)" strokeWidth="1.5"
                  />
                  <text
                    x={lx} y={ly + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-coral)"
                  >
                    {isReverse ? (scene.phase === 1 ? "+1角?" : "?") : `${count}`}
                  </text>
                </motion.g>
              )}

              {/* Middle dots along the edge */}
              {Array.from({ length: Math.max(0, count - 2) }, (_, j) => {
                const t = (j + 1) / (count - 1);
                return (
                  <motion.circle
                    key={j}
                    cx={p.x + (next.x - p.x) * t}
                    cy={p.y + (next.y - p.y) * t}
                    r="6.5"
                    fill="var(--accent-teal)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                );
              })}
            </g>
          );
        })}

        {/* Corner vertices with step-specific duplicate highlights */}
        {points.map((p, i) => {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dx / len;
          const ny = dy / len;
          const badgeX = p.x + nx * 28;
          const badgeY = p.y + ny * 26;

          return (
            <g key={`corner-${i}`}>
              {count > 0 && (
                <g>
                  {scene.phase === 2 && (
                    <motion.circle
                      cx={p.x} cy={p.y} r="17"
                      fill="none" stroke="var(--accent-coral)" strokeWidth="2.5" strokeDasharray="4 3"
                      initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1.15, opacity: 1 }}
                    />
                  )}
                  <motion.circle
                    cx={p.x} cy={p.y} r="10"
                    fill="var(--accent-coral)"
                    initial={false}
                    animate={{ scale: scene.phase === 2 ? 1.2 : 1 }}
                  />
                </g>
              )}

              {scene.phase === 2 && (
                <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <rect
                    x={badgeX - 18} y={badgeY - 11} width="36" height="22" rx="11"
                    fill="var(--accent-coral)"
                  />
                  <text
                    x={badgeX} y={badgeY + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff"
                  >
                    {isReverse ? "算2次" : "−1"}
                  </text>
                </motion.g>
              )}
            </g>
          );
        })}

        {/* Center summary inside the polygon */}
        <g>
          {isReverse ? (
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--accent-coral)">
              {scene.phase === 0
                ? "共 12 棵，每边一样多"
                : scene.phase === 1
                  ? "3 个角各多算 1 次 → 12 + 3"
                  : "15 棵次 ÷ 3 条边 = ?"}
            </text>
          ) : (
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize="15" fontWeight="800" fill={scene.phase === 3 ? "var(--accent-teal)" : "var(--ink-secondary)"}>
              {scene.phase === 0
                ? `${sides} 条边 · ${sides} 个角`
                : scene.phase === 1
                  ? `按边各数一遍：${count} × ${sides}`
                  : scene.phase === 2
                    ? `${sides} 个角各多算 1 次（−${sides}）`
                    : `每个角只算 1 次 · 共 ${totalDots} 个`}
            </text>
          )}
        </g>

        <text x="380" y="395" textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--ink-primary)">
          {scene.labels[1]}
        </text>
      </g>;
    })()}
  </StageFrame>;
}
