import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { AreaModelSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

function AnnotationBanner({ text }: { text?: string }) {
  if (!text) return null;
  return (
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
          {text}
        </text>
      </motion.g>
    </g>
  );
}

export function AreaModelEngine({ scene }: { scene: AreaModelSceneState }) {
  const [shifted, setShifted] = useState(Boolean(scene.shifted));
  const [showAux, setShowAux] = useState(Boolean(scene.showAuxLine));
  const [vertexOffset, setVertexOffset] = useState(0);

  useEffect(() => {
    setShifted(Boolean(scene.shifted));
    setShowAux(Boolean(scene.showAuxLine));
    setVertexOffset(0);
  }, [
    scene.mode,
    scene.shifted,
    scene.showAuxLine,
    scene.highlightPart,
    scene.revealAreas,
    scene.width,
    scene.height,
    scene.cutSize,
  ]);

  const unit = scene.unit ?? "厘米";
  const labels = scene.labels ?? {};

  // 1. Cross-road lawn translation (草坪十字小路平移)
  if (scene.mode === "cross-road") {
    const W = scene.width ?? 20;
    const H = scene.height ?? 12;
    const road = scene.cutSize ?? 2;
    const ox = 170;
    const oy = 90;
    const boxW = 420;
    const boxH = Math.round((boxW * H) / W);
    const clampedH = Math.min(250, Math.max(170, boxH));
    const roadW = Math.max(22, Math.round((boxW * road) / W));
    const roadH = Math.max(20, Math.round((clampedH * road) / H));
    const leftW = Math.round((boxW - roadW) * 0.45);
    const rightW = boxW - roadW - leftW;
    const topH = Math.round((clampedH - roadH) * 0.42);
    const botH = clampedH - roadH - topH;

    const controls = (
      <Button
        type="button"
        onClick={() => setShifted((v) => !v)}
        aria-label={shifted ? "恢复十字小路原样" : "演示把四块草坪平移拼拢"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          shifted
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>{shifted ? "恢复十字小路原样" : "演示把四块草坪平移拼拢"}</span>
      </Button>
    );

    const statusCaption = shifted
      ? scene.revealAreas
        ? `把小路挤到右下边后，四块草坪无缝拼成一个完整长方形：长 ${W}−${road}=${W - road}${unit}，宽 ${H}−${road}=${H - road}${unit}！`
        : "看！把小路往边上挤一挤，四块分散的草坪无缝合成了一块大长方形！算出它的新长和新宽吧。"
      : `原来草坪中间有横竖两条宽 ${road}${unit} 的小路。点上方按钮试试把草坪向左上角平移拼拢！`;

    return (
      <StageFrame
        ariaLabel="草坪十字小路平移求面积舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setShifted(Boolean(scene.shifted))}
      >
        <AnnotationBanner text={scene.annotation} />

        {/* Outer yard frame */}
        <rect
          x={ox}
          y={oy}
          width={boxW}
          height={clampedH}
          rx="4"
          fill="var(--bg-surface-muted)"
          stroke="var(--ink-primary)"
          strokeWidth="2.5"
        />

        {/* Road strip hints when shifted */}
        {shifted && (
          <g>
            <rect
              x={ox + leftW + rightW}
              y={oy}
              width={roadW}
              height={clampedH}
              fill="url(#fig-hatch-coral)"
            />
            <rect
              x={ox}
              y={oy + topH + botH}
              width={boxW}
              height={roadH}
              fill="url(#fig-hatch-coral)"
            />
          </g>
        )}

        {/* 4 Grass patches using outer static <g> + inner <motion.g> relative shift */}
        <g transform={`translate(${ox}, ${oy})`}>
          <rect
            width={leftW}
            height={topH}
            fill="var(--accent-teal-soft)"
            stroke="var(--accent-teal)"
            strokeWidth="2"
          />
        </g>

        <g transform={`translate(${ox + leftW + roadW}, ${oy})`}>
          <motion.g
            initial={false}
            animate={{ x: shifted ? -roadW : 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
          >
            <rect
              width={rightW}
              height={topH}
              fill="var(--accent-teal-soft)"
              stroke="var(--accent-teal)"
              strokeWidth="2"
            />
          </motion.g>
        </g>

        <g transform={`translate(${ox}, ${oy + topH + roadH})`}>
          <motion.g
            initial={false}
            animate={{ y: shifted ? -roadH : 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
          >
            <rect
              width={leftW}
              height={botH}
              fill="var(--accent-teal-soft)"
              stroke="var(--accent-teal)"
              strokeWidth="2"
            />
          </motion.g>
        </g>

        <g transform={`translate(${ox + leftW + roadW}, ${oy + topH + roadH})`}>
          <motion.g
            initial={false}
            animate={{ x: shifted ? -roadW : 0, y: shifted ? -roadH : 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
          >
            <rect
              width={rightW}
              height={botH}
              fill="var(--accent-teal-soft)"
              stroke="var(--accent-teal)"
              strokeWidth="2"
            />
          </motion.g>
        </g>

        {/* Dimension labels */}
        <text
          x={ox + boxW / 2}
          y={oy + clampedH + 28}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          总长 {W} {unit}
          {shifted && scene.revealAreas ? `（草坪新长 = ${W - road} ${unit}）` : ""}
        </text>
        <text
          x={ox - 16}
          y={oy + clampedH / 2 + 5}
          textAnchor="end"
          fontSize="14.5"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          总宽 {H} {unit}
        </text>
        <text
          x={ox + boxW + 14}
          y={oy + topH + roadH / 2 + 5}
          textAnchor="start"
          fontSize="13"
          fontWeight="700"
          fill="var(--accent-coral)"
        >
          路宽 {road}{unit}
        </text>
      </StageFrame>
    );
  }

  // 2. Corner-cut square (四角剪去小正方形：面积减、周长不变)
  if (scene.mode === "corner-cut") {
    const side = scene.width ?? 12;
    const cut = scene.cutSize ?? 2;
    const sPx = 240;
    const cPx = Math.round((sPx * cut) / side);
    const ox = 260;
    const oy = 96;

    const polyPoints = [
      `${ox + cPx},${oy}`,
      `${ox + sPx - cPx},${oy}`,
      `${ox + sPx - cPx},${oy + cPx}`,
      `${ox + sPx},${oy + cPx}`,
      `${ox + sPx},${oy + sPx - cPx}`,
      `${ox + sPx - cPx},${oy + sPx - cPx}`,
      `${ox + sPx - cPx},${oy + sPx}`,
      `${ox + cPx},${oy + sPx}`,
      `${ox + cPx},${oy + sPx - cPx}`,
      `${ox},${oy + sPx - cPx}`,
      `${ox},${oy + cPx}`,
      `${ox + cPx},${oy + cPx}`,
    ].join(" ");

    const controls = (
      <Button
        type="button"
        onClick={() => setShifted((v) => !v)}
        aria-label={shifted ? "收起周长角边平移演示" : "演示剪角边向外平移看周长"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          shifted
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>{shifted ? "收起周长角边平移演示" : "演示剪角边向外平移看周长"}</span>
      </Button>
    );

    const statusCaption = shifted
      ? "把四个缺口的内边向外平移，刚好补回原来完整的正方形边框！面积变小了，但周长一点没变！"
      : `大正方形边长 ${side}${unit}，四个角各剪去边长 ${cut}${unit} 的小正方形。点击按钮看看周长会怎么变化！`;

    return (
      <StageFrame
        ariaLabel="四角剪正方形对比面积与周长舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setShifted(Boolean(scene.shifted))}
      >
        <AnnotationBanner text={scene.annotation} />

        {/* Original outer square dashed */}
        <rect
          x={ox}
          y={oy}
          width={sPx}
          height={sPx}
          fill="none"
          stroke={shifted ? "var(--accent-coral)" : "var(--ink-muted)"}
          strokeWidth={shifted ? 3 : 2}
          strokeDasharray="6 4"
        />

        {/* Cut corner highlights */}
        {scene.highlightPart !== "none" &&
          [
            [ox, oy],
            [ox + sPx - cPx, oy],
            [ox, oy + sPx - cPx],
            [ox + sPx - cPx, oy + sPx - cPx],
          ].map(([cx, cy], idx) => (
            <rect
              key={`cut-${idx}`}
              x={cx}
              y={cy}
              width={cPx}
              height={cPx}
              fill="url(#fig-hatch-coral)"
              stroke="var(--accent-coral)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          ))}

        {/* Remaining cross polygon */}
        <polygon
          points={polyPoints}
          fill="var(--accent-blue-soft)"
          stroke="var(--ink-primary)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Labels */}
        <text
          x={ox + sPx / 2}
          y={oy + sPx + 28}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          原边长 = {side} {unit}
        </text>
        <text
          x={ox - 16}
          y={oy + cPx / 2 + 5}
          textAnchor="end"
          fontSize="13"
          fontWeight="700"
          fill="var(--accent-coral)"
        >
          剪角 {cut}×{cut}
        </text>
        <text
          x={ox + sPx / 2}
          y={oy + sPx / 2 + 6}
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          {scene.revealAreas
            ? `剩 ${side * side - 4 * cut * cut} 平方${unit}`
            : "剩下图形面积 = ?"}
        </text>
      </StageFrame>
    );
  }

  // 3. Pinwheel / 4 identical rectangles around inner square (弦图雏形)
  if (scene.mode === "pinwheel") {
    const outer = scene.width ?? 10;
    const inner = scene.innerSize ?? 4;
    const sPx = 240;
    const inPx = Math.round((sPx * inner) / outer);
    const thick = (sPx - inPx) / 2;
    const longPx = sPx - thick;
    const ox = 260;
    const oy = 94;

    const rects = [
      { x: ox, y: oy, w: longPx, h: thick, fill: "var(--accent-teal-soft)", stroke: "var(--accent-teal)" },
      { x: ox + longPx, y: oy, w: thick, h: longPx, fill: "var(--accent-blue-soft)", stroke: "var(--accent-blue)" },
      { x: ox + thick, y: oy + longPx, w: longPx, h: thick, fill: "var(--accent-teal-soft)", stroke: "var(--accent-teal)" },
      { x: ox, y: oy + thick, w: thick, h: longPx, fill: "var(--accent-blue-soft)", stroke: "var(--accent-blue)" },
    ];

    return (
      <StageFrame ariaLabel="四块相同长方形拼大正方形弦图舞台">
        <AnnotationBanner text={scene.annotation} />
        {rects.map((r, idx) => (
          <rect
            key={`pw-${idx}`}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            fill={r.fill}
            stroke={r.stroke}
            strokeWidth="2.2"
          />
        ))}
        <rect
          x={ox + thick}
          y={oy + thick}
          width={inPx}
          height={inPx}
          fill={scene.highlightPart === "part1" || scene.highlightPart === "all" ? "var(--accent-coral-soft)" : "var(--bg-surface)"}
          stroke="var(--accent-coral)"
          strokeWidth="2.4"
        />
        <text
          x={ox + sPx / 2}
          y={oy + sPx / 2 + 5}
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fill="var(--accent-coral)"
        >
          {labels.inner ?? `小正方形 ${inner}×${inner}`}
        </text>
        <text
          x={ox + sPx / 2}
          y={oy + sPx + 28}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill="var(--ink-primary)"
        >
          大正方形边长 = {outer} {unit}
        </text>
        {scene.revealAreas && (
          <text
            x={ox + sPx + 24}
            y={oy + sPx / 2 + 5}
            textAnchor="start"
            fontSize="14"
            fontWeight="800"
            fill="var(--accent-teal)"
          >
            {labels.single ?? `每块 = ${(outer * outer - inner * inner) / 4}`}
          </text>
        )}
      </StageFrame>
    );
  }

  // 4. Overlap area (面积容斥)
  if (scene.mode === "overlap-area") {
    const aSide = scene.width ?? 10;
    const bSide = scene.height ?? 8;
    const ov = scene.cutSize ?? 4;
    const scale = 20;
    const ax = 180;
    const ay = 100;
    const aPx = aSide * scale;
    const bPx = bSide * scale;
    const ovPx = ov * scale;
    const bx = ax + aPx - ovPx;
    const by = ay + aPx - ovPx;

    return (
      <StageFrame ariaLabel="两块正方形重叠求覆盖面积舞台">
        <AnnotationBanner text={scene.annotation} />
        <rect
          x={ax}
          y={ay}
          width={aPx}
          height={aPx}
          fill="var(--accent-teal-soft)"
          fillOpacity="0.72"
          stroke="var(--accent-teal)"
          strokeWidth="2.5"
        />
        <rect
          x={bx}
          y={by}
          width={bPx}
          height={bPx}
          fill="var(--accent-blue-soft)"
          fillOpacity="0.72"
          stroke="var(--accent-blue)"
          strokeWidth="2.5"
        />
        {scene.highlightPart !== "none" && (
          <rect
            x={bx}
            y={by}
            width={ovPx}
            height={ovPx}
            fill="url(#fig-hatch-coral)"
            stroke="var(--accent-coral)"
            strokeWidth="2.8"
          />
        )}
        <text x={ax + aPx * 0.4} y={ay + aPx * 0.4} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-teal)">
          甲 {aSide}×{aSide}
        </text>
        <text x={bx + bPx * 0.65} y={by + bPx * 0.7} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-blue)">
          乙 {bSide}×{bSide}
        </text>
        <text x={bx + ovPx / 2} y={by + ovPx / 2 + 5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent-coral)">
          重叠 {ov}×{ov}
        </text>
      </StageFrame>
    );
  }

  // 5. Equal-height triangle (等高模型：面积比 = 底边比 + 顶点平移等积变形)
  if (scene.mode === "equal-height") {
    const [r1, r2] = scene.ratioA ?? [2, 3];
    const total = r1 + r2;
    const xL = 150;
    const xR = 610;
    const baseY = 330;
    const topY = 104;
    const baseLen = xR - xL;
    const xD = xL + (baseLen * r1) / total;
    const topX = 360 + vertexOffset;

    const controls = (
      <Button
        type="button"
        onClick={() => setVertexOffset((v) => (v === 0 ? 90 : v === 90 ? -80 : 0))}
        aria-label="左右拖动顶点观察等底等高面积不变"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)] transition hover:brightness-95"
      >
        <span>拖动顶点 A（高不变，面积也不变！）</span>
      </Button>
    );

    const statusCaption =
      vertexOffset !== 0
        ? "顶点沿平行线左右移动时，两个三角形的高完全没变，面积比永远等于底边比！"
        : "两个三角形共用顶点 A、底边在同一直线上，它们的高完全一样！点击按钮拖动顶点 A 试试。";

    return (
      <StageFrame
        ariaLabel="等高三角形面积比舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setVertexOffset(0)}
      >
        <AnnotationBanner text={scene.annotation} />

        {/* Parallel height rail when vertex shifted or aux line shown */}
        {(showAux || vertexOffset !== 0) && (
          <g>
            <line
              x1="120"
              y1={topY}
              x2="640"
              y2={topY}
              stroke="var(--ink-muted)"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <line
              x1={topX}
              y1={topY}
              x2={topX}
              y2={baseY}
              stroke="var(--accent-coral)"
              strokeWidth="2.2"
              strokeDasharray="5 4"
            />
            <text x={topX + 10} y={(topY + baseY) / 2} fontSize="13" fontWeight="800" fill="var(--accent-coral)">
              共同的高 h
            </text>
          </g>
        )}

        {/* Left & Right sub-triangles */}
        <polygon
          points={`${topX},${topY} ${xL},${baseY} ${xD},${baseY}`}
          fill={scene.highlightPart === "part1" || scene.highlightPart === "all" ? "var(--accent-coral-soft)" : "var(--accent-blue-soft)"}
          stroke="var(--ink-primary)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points={`${topX},${topY} ${xD},${baseY} ${xR},${baseY}`}
          fill={scene.highlightPart === "part2" || scene.highlightPart === "all" ? "var(--accent-teal-soft)" : "var(--bg-surface)"}
          stroke="var(--ink-primary)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Equal division ticks on base */}
        {Array.from({ length: total - 1 }).map((_, idx) => {
          const tx = xL + ((idx + 1) * baseLen) / total;
          return (
            <line
              key={`tick-${idx}`}
              x1={tx}
              y1={baseY - 6}
              x2={tx}
              y2={baseY + 6}
              stroke="var(--ink-primary)"
              strokeWidth="2.4"
            />
          );
        })}

        {/* Vertex dots & labels */}
        <circle cx={topX} cy={topY} r="5.5" fill="var(--accent-coral)" />
        <text x={topX} y={topY - 12} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--ink-primary)">A</text>
        <text x={xL - 14} y={baseY + 14} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--ink-primary)">B</text>
        <text x={xD} y={baseY + 24} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-coral)">D</text>
        <text x={xR + 14} y={baseY + 14} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--ink-primary)">C</text>

        {/* Base ratio labels */}
        {scene.showRatios && (
          <>
            <text x={(xL + xD) / 2} y={baseY + 26} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
              {r1} 段
            </text>
            <text x={(xD + xR) / 2} y={baseY + 26} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
              {r2} 段
            </text>
          </>
        )}

        {/* Area labels */}
        <text x={(topX + xL + xD) / 3} y={(topY + baseY * 2) / 3} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-coral)">
          {scene.revealAreas ? (labels.left ?? "?") : "?"}
        </text>
        <text x={(topX + xD + xR) / 3} y={(topY + baseY * 2) / 3} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-teal)">
          {scene.revealAreas ? (labels.right ?? "?") : "?"}
        </text>
      </StageFrame>
    );
  }

  // 6. Half model (长方形/平行四边形内的一半模型)
  if (scene.mode === "half-model") {
    const ox = 170;
    const oy = 110;
    const w = 420;
    const h = 210;
    const px = ox + 150 + vertexOffset;

    const controls = (
      <>
        <Button
          type="button"
          onClick={() => setShowAux((v) => !v)}
          aria-label={showAux ? "隐藏竖直切分辅助线" : "画出过顶点 P 的竖直切分线"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            showAux
              ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
          }`}
        >
          <span>{showAux ? "隐藏竖直切分辅助线" : "过点 P 画竖线切开看看"}</span>
        </Button>
        <Button
          type="button"
          onClick={() => setVertexOffset((v) => (v === 0 ? 110 : v === 110 ? -80 : 0))}
          aria-label="左右滑动顶边上的点 P"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-teal)]"
        >
          <span>左右滑动点 P</span>
        </Button>
      </>
    );

    const statusCaption = showAux
      ? "竖线把大长方形切成左右两块，阴影在左边占一半、在右边也占一半，合起来正好占总面积的一半！"
      : "点 P 落在长方形顶边上，无论怎么滑动，阴影三角形的面积始终不变吗？点按钮切开看看！";

    return (
      <StageFrame
        ariaLabel="一半模型等积变形舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => {
          setShowAux(Boolean(scene.showAuxLine));
          setVertexOffset(0);
        }}
      >
        <AnnotationBanner text={scene.annotation} />
        <rect
          x={ox}
          y={oy}
          width={w}
          height={h}
          fill="var(--bg-surface)"
          stroke="var(--ink-primary)"
          strokeWidth="2.6"
        />
        <polygon
          points={`${px},${oy} ${ox},${oy + h} ${ox + w},${oy + h}`}
          fill="var(--accent-teal-soft)"
          stroke="var(--accent-teal)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {showAux && (
          <line
            x1={px}
            y1={oy}
            x2={px}
            y2={oy + h}
            stroke="var(--accent-coral)"
            strokeWidth="2.8"
            strokeDasharray="6 4"
          />
        )}
        <circle cx={px} cy={oy} r="5.5" fill="var(--accent-coral)" />
        <text x={px} y={oy - 12} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-coral)">P</text>
        <text x={ox - 14} y={oy + 6} textAnchor="end" fontSize="14" fontWeight="800" fill="var(--ink-primary)">A</text>
        <text x={ox + w + 14} y={oy + 6} textAnchor="start" fontSize="14" fontWeight="800" fill="var(--ink-primary)">D</text>
        <text x={ox - 14} y={oy + h + 8} textAnchor="end" fontSize="14" fontWeight="800" fill="var(--ink-primary)">B</text>
        <text x={ox + w + 14} y={oy + h + 8} textAnchor="start" fontSize="14" fontWeight="800" fill="var(--ink-primary)">C</text>
        <text x={ox + w / 2} y={oy + h * 0.72} textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--accent-teal)">
          {scene.revealAreas ? (labels.shaded ?? `阴影 = ${(scene.totalArea ?? 80) / 2}`) : "阴影面积 = ?"}
        </text>
      </StageFrame>
    );
  }

  // 7. Bird-head model (鸟头模型 / 共角三角形)
  if (scene.mode === "bird-head") {
    const [a1, a2] = scene.ratioA ?? [1, 2]; // AD : DB
    const [b1, b2] = scene.ratioB ?? [1, 3]; // AE : EC
    const A = { x: 380, y: 92 };
    const B = { x: 160, y: 342 };
    const C = { x: 600, y: 342 };
    const tA = a1 / (a1 + a2);
    const tB = b1 / (b1 + b2);
    const D = { x: A.x + (B.x - A.x) * tA, y: A.y + (B.y - A.y) * tA };
    const E = { x: A.x + (C.x - A.x) * tB, y: A.y + (C.y - A.y) * tB };

    const controls = (
      <Button
        type="button"
        onClick={() => setShowAux((v) => !v)}
        aria-label={showAux ? "隐藏搭桥辅助线 BE" : "连一条辅助线 BE 搭桥"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          showAux
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>{showAux ? "隐藏搭桥辅助线 BE" : "连辅助线 BE（分成两步等高）"}</span>
      </Button>
    );

    const statusCaption = showAux
      ? "连上 BE 后，先看 △ABE 和大 △ABC（共高），再看 △ADE 和 △ABE（共高），两步连乘就是鸟头模型！"
      : "△ADE 和 △ABC 共用顶角 A！怎么一步步从大三角形推到小鸟头？点按钮连出搭桥线 BE！";

    return (
      <StageFrame
        ariaLabel="鸟头模型真实比例舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setShowAux(Boolean(scene.showAuxLine))}
      >
        <AnnotationBanner text={scene.annotation} />

        {/* Big triangle ABC */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill="var(--bg-surface)"
          stroke="var(--ink-primary)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Bridge triangle ABE highlight */}
        {(showAux || scene.highlightPart === "part1") && (
          <polygon
            points={`${A.x},${A.y} ${B.x},${B.y} ${E.x},${E.y}`}
            fill="var(--accent-teal-soft)"
            fillOpacity="0.55"
          />
        )}

        {/* Target small bird-head ADE */}
        <polygon
          points={`${A.x},${A.y} ${D.x},${D.y} ${E.x},${E.y}`}
          fill={scene.highlightPart === "part2" || scene.highlightPart === "all" ? "var(--accent-coral-soft)" : "var(--accent-blue-soft)"}
          stroke="var(--accent-coral)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Auxiliary line BE */}
        {showAux && (
          <line
            x1={B.x}
            y1={B.y}
            x2={E.x}
            y2={E.y}
            stroke="var(--accent-teal)"
            strokeWidth="2.6"
            strokeDasharray="6 4"
          />
        )}

        {/* Vertices */}
        {[
          { p: A, name: "A", dx: 0, dy: -12 },
          { p: B, name: "B", dx: -16, dy: 12 },
          { p: C, name: "C", dx: 16, dy: 12 },
          { p: D, name: "D", dx: -18, dy: 4 },
          { p: E, name: "E", dx: 18, dy: 4 },
        ].map(({ p, name, dx, dy }) => (
          <g key={name}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="var(--ink-primary)" />
            <text x={p.x + dx} y={p.y + dy} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-primary)">
              {name}
            </text>
          </g>
        ))}

        {/* Ratio badges */}
        {scene.showRatios && (
          <>
            <text x={(A.x + D.x) / 2 - 22} y={(A.y + D.y) / 2} fontSize="13" fontWeight="800" fill="var(--accent-coral)">
              {a1} 份
            </text>
            <text x={(D.x + B.x) / 2 - 24} y={(D.y + B.y) / 2} fontSize="13" fontWeight="700" fill="var(--ink-secondary)">
              {a2} 份
            </text>
            <text x={(A.x + E.x) / 2 + 12} y={(A.y + E.y) / 2} fontSize="13" fontWeight="800" fill="var(--accent-teal)">
              {b1} 份
            </text>
            <text x={(E.x + C.x) / 2 + 14} y={(E.y + C.y) / 2} fontSize="13" fontWeight="700" fill="var(--ink-secondary)">
              {b2} 份
            </text>
          </>
        )}

        <text
          x={(A.x + D.x + E.x) / 3}
          y={(A.y + D.y + E.y) / 3 + 6}
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fill="var(--accent-coral)"
        >
          {scene.revealAreas ? (labels.target ?? "?") : "?"}
        </text>
      </StageFrame>
    );
  }

  // 8. Butterfly model (梯形蝴蝶模型)
  if (scene.mode === "butterfly") {
    const [topR, botR] = scene.ratioA ?? [1, 2];
    const topW = 140;
    const botW = topW * (botR / topR);
    const clampedBotW = Math.min(440, botW);
    const clampedTopW = (clampedBotW * topR) / botR;
    const cx = 380;
    const yTop = 104;
    const yBot = 336;
    const A = { x: cx - clampedTopW / 2, y: yTop };
    const B = { x: cx + clampedTopW / 2, y: yTop };
    const C = { x: cx + clampedBotW / 2, y: yBot };
    const D = { x: cx - clampedBotW / 2, y: yBot };
    // Intersection O of AC and BD
    const t = topR / (topR + botR);
    const O = { x: A.x + (C.x - A.x) * t, y: A.y + (C.y - A.y) * t };

    const controls = (
      <Button
        type="button"
        onClick={() => setShowAux((v) => !v)}
        aria-label={showAux ? "取消点亮蝴蝶左右翅膀" : "点亮左右翅膀观察等积相等"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          showAux
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>{showAux ? "取消点亮左右翅膀" : "点亮左右翅膀（等积对比）"}</span>
      </Button>
    );

    const statusCaption = showAux
      ? "因为 AB ∥ CD，△ABD 和 △ABC 同底等高面积相等！同时减去顶上 △AOB，左右两只翅膀面积一定相等！"
      : `梯形上底 AB ∶ 下底 CD = ${topR} ∶ ${botR}，两条对角线把梯形分成 4 块。点按钮看看左右翅膀的秘密！`;

    return (
      <StageFrame
        ariaLabel="梯形蝴蝶模型舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setShowAux(Boolean(scene.showAuxLine))}
      >
        <AnnotationBanner text={scene.annotation} />

        {/* Top triangle AOB */}
        <polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${O.x},${O.y}`}
          fill="var(--accent-coral-soft)"
          stroke="var(--ink-primary)"
          strokeWidth="2.2"
        />
        {/* Left & Right wings */}
        <polygon
          points={`${A.x},${A.y} ${O.x},${O.y} ${D.x},${D.y}`}
          fill={showAux || scene.highlightPart === "wings" || scene.highlightPart === "all" ? "var(--accent-teal-soft)" : "var(--bg-surface)"}
          stroke="var(--ink-primary)"
          strokeWidth="2.2"
        />
        <polygon
          points={`${B.x},${B.y} ${C.x},${C.y} ${O.x},${O.y}`}
          fill={showAux || scene.highlightPart === "wings" || scene.highlightPart === "all" ? "var(--accent-teal-soft)" : "var(--bg-surface)"}
          stroke="var(--ink-primary)"
          strokeWidth="2.2"
        />
        {/* Bottom triangle DOC */}
        <polygon
          points={`${D.x},${D.y} ${O.x},${O.y} ${C.x},${C.y}`}
          fill={scene.highlightPart === "part2" || scene.highlightPart === "all" ? "var(--accent-blue-soft)" : "var(--bg-surface-muted)"}
          stroke="var(--ink-primary)"
          strokeWidth="2.2"
        />

        {[
          { p: A, name: "A", dx: -14, dy: -6 },
          { p: B, name: "B", dx: 14, dy: -6 },
          { p: C, name: "C", dx: 16, dy: 12 },
          { p: D, name: "D", dx: -16, dy: 12 },
          { p: O, name: "O", dx: 0, dy: -12 },
        ].map(({ p, name, dx, dy }) => (
          <text key={name} x={p.x + dx} y={p.y + dy} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-primary)">
            {name}
          </text>
        ))}

        {/* Region area labels */}
        <text x={O.x} y={(yTop + O.y) / 2 + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
          {labels.top ?? "?"}
        </text>
        <text x={(A.x + D.x + O.x) / 3} y={(A.y + D.y + O.y) / 3 + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
          {scene.revealAreas || scene.highlightPart === "wings" ? (labels.left ?? "?") : "?"}
        </text>
        <text x={(B.x + C.x + O.x) / 3} y={(B.y + C.y + O.y) / 3 + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-teal)">
          {scene.revealAreas || scene.highlightPart === "wings" ? (labels.right ?? "?") : "?"}
        </text>
        <text x={O.x} y={(O.y + yBot) / 2 + 12} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="var(--accent-blue)">
          {scene.revealAreas ? (labels.bottom ?? "?") : "?"}
        </text>

        {scene.showRatios && (
          <>
            <text x={cx} y={yTop - 10} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-coral)">
              上底 {topR} 份
            </text>
            <text x={cx} y={yBot + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-blue)">
              下底 {botR} 份
            </text>
          </>
        )}
      </StageFrame>
    );
  }

  // 9. Swallowtail model (燕尾模型)
  const [r1, r2] = scene.ratioA ?? [2, 3]; // BD : DC
  const A = { x: 370, y: 90 };
  const B = { x: 160, y: 340 };
  const C = { x: 600, y: 340 };
  const D = { x: B.x + ((C.x - B.x) * r1) / (r1 + r2), y: B.y };
  // Place P on AD about 58% down from A
  const P = { x: A.x + (D.x - A.x) * 0.58, y: A.y + (D.y - A.y) * 0.58 };

  return (
    <StageFrame ariaLabel="燕尾模型面积比舞台">
      <AnnotationBanner text={scene.annotation} />

      {/* Left wing ABP */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${P.x},${P.y}`}
        fill={scene.highlightPart === "part2" || scene.highlightPart === "all" ? "var(--accent-coral-soft)" : "var(--bg-surface)"}
        stroke="var(--ink-primary)"
        strokeWidth="2.4"
      />
      {/* Right wing ACP */}
      <polygon
        points={`${A.x},${A.y} ${P.x},${P.y} ${C.x},${C.y}`}
        fill={scene.highlightPart === "part2" || scene.highlightPart === "all" ? "var(--accent-blue-soft)" : "var(--bg-surface)"}
        stroke="var(--ink-primary)"
        strokeWidth="2.4"
      />
      {/* Lower left BPD */}
      <polygon
        points={`${B.x},${B.y} ${P.x},${P.y} ${D.x},${D.y}`}
        fill={scene.highlightPart === "part1" || scene.highlightPart === "all" ? "var(--accent-teal-soft)" : "var(--bg-surface-muted)"}
        stroke="var(--ink-primary)"
        strokeWidth="2.2"
      />
      {/* Lower right CPD */}
      <polygon
        points={`${P.x},${P.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={scene.highlightPart === "part1" || scene.highlightPart === "all" ? "rgba(199,125,25,0.16)" : "var(--bg-surface-muted)"}
        stroke="var(--ink-primary)"
        strokeWidth="2.2"
      />

      {[
        { p: A, name: "A", dx: 0, dy: -12 },
        { p: B, name: "B", dx: -16, dy: 12 },
        { p: C, name: "C", dx: 16, dy: 12 },
        { p: D, name: "D", dx: 0, dy: 22 },
        { p: P, name: "P", dx: 14, dy: -6 },
      ].map(({ p, name, dx, dy }) => (
        <g key={name}>
          <circle cx={p.x} cy={p.y} r="4.5" fill="var(--ink-primary)" />
          <text x={p.x + dx} y={p.y + dy} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink-primary)">
            {name}
          </text>
        </g>
      ))}

      <text x={(A.x + B.x + P.x) / 3} y={(A.y + B.y + P.y) / 3} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-coral)">
        {labels.abp ?? "12"}
      </text>
      <text x={(A.x + C.x + P.x) / 3} y={(A.y + C.y + P.y) / 3} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent-blue)">
        {scene.revealAreas ? (labels.acp ?? "?") : "?"}
      </text>
      <text x={(B.x + P.x + D.x) / 3} y={(B.y + P.y + D.y) / 3 + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-teal)">
        {scene.highlightPart === "part1" || scene.revealAreas ? (labels.bpd ?? "?") : "?"}
      </text>
      <text x={(C.x + P.x + D.x) / 3} y={(C.y + P.y + D.y) / 3 + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-amber)">
        {scene.highlightPart === "part1" || scene.revealAreas ? (labels.cpd ?? "?") : "?"}
      </text>

      {scene.showRatios && (
        <>
          <text x={(B.x + D.x) / 2} y={B.y + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-teal)">
            BD = {r1} 份
          </text>
          <text x={(D.x + C.x) / 2} y={B.y + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-amber)">
            DC = {r2} 份
          </text>
        </>
      )}
    </StageFrame>
  );
}
