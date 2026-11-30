import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { GeometryGridSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function GeometryGridEngine({ scene }: { scene: GeometryGridSceneState }) {
  const ox = 200;
  const oy = 96;
  const rectW = 340;
  const rectH = 230;

  const [previewH, setPreviewH] = useState(scene.shiftedHorizontal);
  const [previewV, setPreviewV] = useState(scene.shiftedVertical);
  const [previewInner, setPreviewInner] = useState(scene.highlightInnerEdges);
  const [concatMerged, setConcatMerged] = useState(scene.shiftedHorizontal);

  useEffect(() => {
    setPreviewH(scene.shiftedHorizontal);
    setPreviewV(scene.shiftedVertical);
    setPreviewInner(scene.highlightInnerEdges);
    setConcatMerged(scene.shiftedHorizontal);
  }, [
    scene.variant,
    scene.shiftedHorizontal,
    scene.shiftedVertical,
    scene.highlightInnerEdges,
    scene.widthVal,
    scene.heightVal,
    scene.concatCount,
  ]);

  if (scene.variant === "concat") {
    const count = Math.max(2, Math.min(4, scene.concatCount ?? 2));
    const sidePx = count >= 4 ? 110 : count === 3 ? 136 : 168;
    const gapPx = concatMerged ? 0 : 34;
    const totalW = count * sidePx + (count - 1) * gapPx;
    const startX = (760 - totalW) / 2;
    const startY = 122;
    const hiddenSeams = count - 1;
    const hiddenEdges = hiddenSeams * 2;

    const controls = (
      <>
        <Button
          type="button"
          onClick={() => setConcatMerged((v) => !v)}
          aria-label={concatMerged ? "分开看原来的小正方形" : "演示把正方形拼在一起"}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-coral)] transition hover:brightness-95"
        >
          <span>{concatMerged ? "分开看原来的小正方形" : "演示把正方形拼在一起"}</span>
        </Button>
      </>
    );

    const statusCaption = concatMerged
      ? scene.highlightInnerEdges
        ? `拼在一起后，中间的 ${hiddenSeams} 条接缝让 ${hiddenEdges} 条边藏进图形内部，不再算进外圈周长！`
        : "看一看：拼成一个大长方形后，哪些边藏到里面看不见了？"
      : `分开摆放时，${count} 个小正方形各有 4 条外边，每条边长 ${scene.widthVal}${scene.unit}。点击上方按钮拼起来看看！`;

    return (
      <StageFrame
        ariaLabel="正方形拼接周长变化舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => {
          setConcatMerged(scene.shiftedHorizontal);
        }}
      >
        {scene.annotation && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect
              x="100"
              y="20"
              width="560"
              height="34"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="380"
              y="42"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="600"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        )}

        {Array.from({ length: count }).map((_, idx) => {
          const sx = startX + idx * (sidePx + gapPx);
          return (
            <motion.g
              key={`sq-${idx}`}
              initial={false}
              animate={{ x: sx, y: startY }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
            >
              <rect
                width={sidePx}
                height={sidePx}
                fill="var(--accent-blue-soft)"
                stroke="var(--ink-primary)"
                strokeWidth="2.5"
              />
              <text
                x={sidePx / 2}
                y={sidePx / 2 + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="var(--ink-secondary)"
              >
                正方形 {idx + 1}
              </text>
              <text
                x={sidePx / 2}
                y={sidePx + 24}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="var(--ink-primary)"
              >
                {scene.widthVal} {scene.unit}
              </text>
            </motion.g>
          );
        })}

        {/* Highlight disappearing shared seams when merged */}
        {concatMerged &&
          Array.from({ length: hiddenSeams }).map((_, idx) => {
            const seamX = startX + (idx + 1) * sidePx;
            return (
              <g key={`seam-${idx}`}>
                <line
                  x1={seamX}
                  y1={startY + 2}
                  x2={seamX}
                  y2={startY + sidePx - 2}
                  stroke="var(--accent-coral)"
                  strokeWidth={scene.highlightInnerEdges ? 6 : 4}
                  strokeDasharray="6 4"
                />
                {scene.highlightInnerEdges && (
                  <g transform={`translate(${seamX}, ${startY - 16})`}>
                    <rect
                      x="-44"
                      y="-14"
                      width="88"
                      height="22"
                      rx="11"
                      fill="var(--accent-coral)"
                    />
                    <text
                      x="0"
                      y="1"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      藏起 2 条边
                    </text>
                  </g>
                )}
              </g>
            );
          })}

        {/* Left height label */}
        <text
          x={startX - 18}
          y={startY + sidePx / 2 + 5}
          textAnchor="end"
          fontSize="14"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          {scene.heightVal} {scene.unit}
        </text>
      </StageFrame>
    );
  }

  if (scene.variant === "staircase") {
    const w1 = rectW * 0.36;
    const w2 = rectW * 0.32;
    const h1 = rectH * 0.34;
    const h2 = rectH * 0.34;

    const polyPoints = [
      `${ox},${oy}`,
      `${ox + w1},${oy}`,
      `${ox + w1},${oy + h1}`,
      `${ox + w1 + w2},${oy + h1}`,
      `${ox + w1 + w2},${oy + h1 + h2}`,
      `${ox + rectW},${oy + h1 + h2}`,
      `${ox + rectW},${oy + rectH}`,
      `${ox},${oy + rectH}`,
    ].join(" ");

    const controls = (
      <>
        <Button
          type="button"
          onClick={() => setPreviewH((v) => !v)}
          aria-label={previewH ? "复位横向台阶边" : "演示横向边向上平移"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            previewH
              ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
          }`}
        >
          <span>{previewH ? "复位横向台阶边" : "演示横向边向上平移"}</span>
        </Button>
        <Button
          type="button"
          onClick={() => setPreviewV((v) => !v)}
          aria-label={previewV ? "复位竖向台阶边" : "演示竖向边向右平移"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            previewV
              ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
          }`}
        >
          <span>{previewV ? "复位竖向台阶边" : "演示竖向边向右平移"}</span>
        </Button>
      </>
    );

    const statusCaption =
      previewH && previewV
        ? "横边全移到最顶上、竖边全移到最右边，正好拼成一个完整的大长方形外框！"
        : previewH
          ? "横向台阶边向上平移后，刚好凑齐上面那条完整的长边（长度没变）。"
          : previewV
            ? "竖向台阶边向右平移后，刚好凑齐右边那条完整的宽边（长度没变）。"
            : "点击按钮把凹凸台阶的横边、竖边分别向外平移，看看会变成什么图形！";

    return (
      <StageFrame
        ariaLabel="巧求周长台阶平移舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => {
          setPreviewH(scene.shiftedHorizontal);
          setPreviewV(scene.shiftedVertical);
        }}
      >
        {scene.annotation && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect
              x="110"
              y="20"
              width="540"
              height="34"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
            />
            <text
              x="380"
              y="42"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="600"
              fill="var(--ink-primary)"
            >
              {scene.annotation}
            </text>
          </motion.g>
        )}

        {/* Target Outer Rectangle Ghost */}
        {(scene.showOuterRect || previewH || previewV) && (
          <motion.rect
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            x={ox}
            y={oy}
            width={rectW}
            height={rectH}
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        )}

        {/* Base Polygon */}
        <polygon
          points={polyPoints}
          fill="var(--accent-blue-soft)"
          stroke="var(--ink-primary)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Horizontal step edges that shift UP to y = oy */}
        <motion.line
          x1={ox + w1}
          x2={ox + w1 + w2}
          initial={false}
          animate={{
            y1: previewH ? oy : oy + h1,
            y2: previewH ? oy : oy + h1,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          stroke="var(--accent-coral)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <motion.line
          x1={ox + w1 + w2}
          x2={ox + rectW}
          initial={false}
          animate={{
            y1: previewH ? oy : oy + h1 + h2,
            y2: previewH ? oy : oy + h1 + h2,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.08 }}
          stroke="var(--accent-coral)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Vertical step edges that shift RIGHT to x = ox + rectW */}
        <motion.line
          y1={oy}
          y2={oy + h1}
          initial={false}
          animate={{
            x1: previewV ? ox + rectW : ox + w1,
            x2: previewV ? ox + rectW : ox + w1,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          stroke="var(--accent-teal)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <motion.line
          y1={oy + h1}
          y2={oy + h1 + h2}
          initial={false}
          animate={{
            x1: previewV ? ox + rectW : ox + w1 + w2,
            x2: previewV ? ox + rectW : ox + w1 + w2,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.08 }}
          stroke="var(--accent-teal)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Outer Dimension Labels */}
        <text
          x={ox + rectW / 2}
          y={oy + rectH + 34}
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          底边长 = {scene.widthVal} {scene.unit}
        </text>
        <text
          x={ox - 24}
          y={oy + rectH / 2 + 5}
          textAnchor="end"
          fontSize="15"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          高 = {scene.heightVal} {scene.unit}
        </text>
      </StageFrame>
    );
  }

  // Concave U-shape variant
  const leftW = rectW * 0.3;
  const midW = rectW * 0.4;
  const depthH = rectH * 0.44;

  const uPoints = [
    `${ox},${oy}`,
    `${ox + leftW},${oy}`,
    `${ox + leftW},${oy + depthH}`,
    `${ox + leftW + midW},${oy + depthH}`,
    `${ox + leftW + midW},${oy}`,
    `${ox + rectW},${oy}`,
    `${ox + rectW},${oy + rectH}`,
    `${ox},${oy + rectH}`,
  ].join(" ");

  const concaveControls = (
    <>
      <Button
        type="button"
        onClick={() => setPreviewH((v) => !v)}
        aria-label={previewH ? "复位凹槽底边" : "演示凹槽底边向上平移"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          previewH
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>{previewH ? "复位凹槽底边" : "演示凹槽底边向上平移"}</span>
      </Button>
      <Button
        type="button"
        onClick={() => setPreviewInner((v) => !v)}
        aria-label={previewInner ? "取消点亮凹槽两边" : "点亮凹槽左右两条竖边"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          previewInner
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>{previewInner ? "取消点亮凹槽两边" : "点亮凹槽左右两条竖边"}</span>
      </Button>
    </>
  );

  const concaveCaption =
    previewH && previewInner
      ? "凹槽底边上移补齐了顶边，但左右两条红色竖边移不出去——它们就是多出来的部分！"
      : previewH
        ? "看，凹槽的底边向上平移后，刚好把顶部缺口补平！还要检查有没有剩下来的边哦。"
        : "先试着把凹槽的底边向上平移，再看看凹槽左右两条竖边去哪儿了！";

  return (
    <StageFrame
      ariaLabel="凹字形平移求周长舞台"
      controls={concaveControls}
      statusCaption={concaveCaption}
      onReplay={() => {
        setPreviewH(scene.shiftedHorizontal);
        setPreviewInner(scene.highlightInnerEdges);
      }}
    >
      {scene.annotation && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect
            x="110"
            y="20"
            width="540"
            height="34"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="380"
            y="42"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="600"
            fill="var(--ink-primary)"
          >
            {scene.annotation}
          </text>
        </motion.g>
      )}

      {(scene.showOuterRect || previewH) && (
        <rect
          x={ox}
          y={oy}
          width={rectW}
          height={rectH}
          fill="none"
          stroke="var(--ink-muted)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      )}

      <polygon
        points={uPoints}
        fill="var(--accent-blue-soft)"
        stroke="var(--ink-primary)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Bottom of the U-trough shifts UP to close top edge */}
      <motion.line
        x1={ox + leftW}
        x2={ox + leftW + midW}
        initial={false}
        animate={{
          y1: previewH ? oy : oy + depthH,
          y2: previewH ? oy : oy + depthH,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        stroke="var(--accent-teal)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Two inner vertical walls that CANNOT cancel out -> highlighted in coral */}
      <motion.g
        initial={false}
        animate={{ opacity: previewInner ? 1 : 0.35 }}
      >
        <line
          x1={ox + leftW}
          y1={oy}
          x2={ox + leftW}
          y2={oy + depthH}
          stroke="var(--accent-coral)"
          strokeWidth={previewInner ? 5.5 : 3}
          strokeLinecap="round"
        />
        <line
          x1={ox + leftW + midW}
          y1={oy}
          x2={ox + leftW + midW}
          y2={oy + depthH}
          stroke="var(--accent-coral)"
          strokeWidth={previewInner ? 5.5 : 3}
          strokeLinecap="round"
        />
        {previewInner && (
          <text
            x={ox + leftW + midW / 2}
            y={oy + depthH / 2 + 5}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="var(--accent-coral)"
          >
            多出 2 条 {scene.concaveDepth ?? 4}
            {scene.unit}
          </text>
        )}
      </motion.g>

      <text
        x={ox + rectW / 2}
        y={oy + rectH + 34}
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="var(--ink-primary)"
      >
        外宽 = {scene.widthVal} {scene.unit}
      </text>
      <text
        x={ox - 24}
        y={oy + rectH / 2 + 5}
        textAnchor="end"
        fontSize="15"
        fontWeight="700"
        fill="var(--ink-primary)"
      >
        外高 = {scene.heightVal} {scene.unit}
      </text>
    </StageFrame>
  );
}
