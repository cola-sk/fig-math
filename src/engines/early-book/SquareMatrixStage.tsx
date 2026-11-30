import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { EarlyBookSceneState } from "../../types/lesson";
import { StageFrame } from "../StageFrame";
import { PersonAvatar } from "./QueueActionStage";

export function SquareMatrixStage({
  scene,
  matrix,
}: {
  scene: EarlyBookSceneState;
  matrix: NonNullable<EarlyBookSceneState["squareMatrix"]>;
}) {
  const [inspectMode, setInspectMode] = useState<"default" | "highlight">("default");

  useEffect(() => {
    setInspectMode("default");
  }, [scene.phase, matrix.kind, matrix.side, matrix.layers, matrix.splitMode]);

  const isExpand = matrix.kind === "expand-one";
  const gridDim = isExpand ? matrix.side + 1 : matrix.side;
  const layers = matrix.layers ?? 2;

  // Left stage safe area: x in [34..428], y in [66..330]
  const step = Math.min(44, Math.floor(220 / Math.max(1, gridDim - 1)));
  const gridW = (gridDim - 1) * step;
  const gridH = (gridDim - 1) * step;
  const originX = 231 - gridW / 2;
  const originY = 198 - gridH / 2;
  const avatarScale = Math.min(0.76, Math.max(0.42, step / 40));

  const cellX = (c: number) => originX + c * step;
  const cellY = (r: number) => originY + r * step;

  const isHollowInner = (r: number, c: number) => {
    if (isExpand) return false;
    return (
      r >= layers &&
      r < gridDim - layers &&
      c >= layers &&
      c < gridDim - layers
    );
  };

  const layerIndex = (r: number, c: number) =>
    Math.min(r, c, gridDim - 1 - r, gridDim - 1 - c);

  const controls = isExpand ? (
    <Button
      type="button"
      onClick={() =>
        setInspectMode((m) => (m === "default" ? "highlight" : "default"))
      }
      aria-label="点亮新增的一行、一列与交角"
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
        inspectMode === "highlight"
          ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
      }`}
    >
      <span>点亮新增的行、列与交角</span>
    </Button>
  ) : (
    <Button
      type="button"
      onClick={() =>
        setInspectMode((m) => (m === "default" ? "highlight" : "default"))
      }
      aria-label="演示空心方阵分层观察"
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
        inspectMode === "highlight"
          ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
      }`}
    >
      <span>点亮空心方阵各层</span>
    </Button>
  );

  const statusCaption = isExpand
    ? inspectMode === "highlight" || scene.phase >= 2
      ? `原方阵是 ${matrix.side}×${matrix.side}：底边补 1 行（${matrix.side}人），右边补 1 列（${matrix.side}人），别忘了右下角那个交角还差 1 人！`
      : `原来是每边 ${matrix.side} 人的正方形方阵，现在想在外面再加 1 行和 1 列，点击按钮看看右下角发生了什么！`
    : inspectMode === "highlight" || scene.phase >= 2
      ? `外层每边 ${matrix.side} 人，往里缩 1 层每边少 2 人（变成 ${Math.max(1, matrix.side - 2)} 人），中间虚线框是空心不站人的！`
      : `这是一个 ${layers} 层空心方阵，最外层每边 ${matrix.side} 人，中间空着。点击按钮分别看清每一层！`;

  return (
    <StageFrame
      ariaLabel={isExpand ? "方阵增加一行一列2D动画舞台" : "空心方阵分层2D动画舞台"}
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setInspectMode("default")}
    >
      {/* Left 2D Matrix Stage */}
      <rect
        x="24"
        y="56"
        width="414"
        height="314"
        rx="20"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
      />
      <rect x="34" y="66" width="394" height="264" rx="14" fill="var(--bg-stage)" />

      {/* Original block frame or hollow center box */}
      {isExpand ? (
        <rect
          x={originX - step * 0.42}
          y={originY - step * 0.42}
          width={(matrix.side - 1) * step + step * 0.84}
          height={(matrix.side - 1) * step + step * 0.84}
          rx="10"
          fill="var(--bg-surface)"
          fillOpacity="0.65"
          stroke="var(--border-strong)"
          strokeWidth="1.6"
          strokeDasharray="4 3"
        />
      ) : (
        matrix.side - layers * 2 > 0 && (
          <rect
            x={cellX(layers) - step * 0.42}
            y={cellY(layers) - step * 0.42}
            width={(matrix.side - layers * 2 - 1) * step + step * 0.84}
            height={(matrix.side - layers * 2 - 1) * step + step * 0.84}
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
        )
      )}

      {/* Hollow center label */}
      {!isExpand && matrix.side - layers * 2 > 0 && (
        <text
          x="231"
          y="202"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="var(--ink-muted)"
        >
          空心区
        </text>
      )}

      {/* Matrix Avatars */}
      {Array.from({ length: gridDim }).map((_, r) =>
        Array.from({ length: gridDim }).map((__, c) => {
          if (isHollowInner(r, c)) return null;
          const x = cellX(c);
          const y = cellY(r);

          if (isExpand) {
            const isNewRow = r === matrix.side && c < matrix.side;
            const isNewCol = c === matrix.side && r < matrix.side;
            const isCorner = r === matrix.side && c === matrix.side;
            const isAdded = isNewRow || isNewCol || isCorner;
            if (isAdded && matrix.hideAdded && scene.phase === 0) {
              return (
                <g key={`m-${r}-${c}`} transform={`translate(${x}, ${y})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r={Math.max(7, step * 0.24)}
                    fill="none"
                    stroke={isCorner ? "var(--accent-coral)" : "var(--accent-teal)"}
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill={isCorner ? "var(--accent-coral)" : "var(--accent-teal)"}
                  >
                    ?
                  </text>
                </g>
              );
            }
            const variant: "normal" | "p1" | "p2" = isCorner
              ? "p1"
              : isNewCol
                ? "p2"
                : "normal";
            const counted = isNewRow || (inspectMode === "highlight" && isAdded);
            return (
              <PersonAvatar
                key={`m-${r}-${c}`}
                x={x}
                y={y}
                scale={avatarScale}
                variant={variant}
                counted={counted}
                active={inspectMode === "highlight" && isCorner}
              />
            );
          }

          // Hollow matrix layers
          const layer = layerIndex(r, c);
          const isCorner =
            (r === layer || r === gridDim - 1 - layer) &&
            (c === layer || c === gridDim - 1 - layer);
          const variant: "normal" | "p1" | "p2" =
            layer === 0
              ? isCorner && matrix.splitMode === "corner-overlap"
                ? "p1"
                : "p2"
              : "normal";
          return (
            <PersonAvatar
              key={`h-${r}-${c}`}
              x={x}
              y={y}
              scale={avatarScale}
              variant={variant}
              counted={layer === 1 || inspectMode === "highlight"}
              active={inspectMode === "highlight" && layer === 0 && isCorner}
            />
          );
        }),
      )}

      {/* Corner callout pill for expand-one */}
      {isExpand && (scene.phase >= 2 || inspectMode === "highlight") && (
        <g transform={`translate(${cellX(matrix.side) - 18}, ${cellY(matrix.side) + 20})`}>
          <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
            <rect
              x="-32"
              y="-10"
              width="64"
              height="20"
              rx="10"
              fill="var(--accent-coral)"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill="#ffffff"
            >
              交角 +1
            </text>
          </motion.g>
        </g>
      )}

      {/* Bottom dark status pill inside left card */}
      <g transform="translate(231, 350)">
        <rect x="-180" y="-13" width="360" height="26" rx="13" fill="#1e1e1e" />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="700"
          fill="#ffffff"
        >
          {isExpand
            ? scene.phase < 3
              ? `原 ${matrix.side}×${matrix.side} 方阵 · 加 1 行 1 列需补 ? 人`
              : `补 1 行(${matrix.side}) + 补 1 列(${matrix.side}) + 交角 1 = ${scene.finalValue}`
            : scene.phase < 3
              ? `${layers} 层空心方阵 · 最外层每边 ${matrix.side} 人`
              : `各层合起来共 ${scene.finalValue}`}
        </text>
      </g>

      {/* Right 2D Math Model Panel */}
      <rect
        x="456"
        y="56"
        width="280"
        height="314"
        rx="20"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
      />
      <text
        x="476"
        y="88"
        fontSize="13.5"
        fontWeight="800"
        fill="var(--ink-primary)"
      >
        数学结构拆解
      </text>

      {scene.facts.map((fact, idx) => (
        <g key={`fact-${idx}`} transform={`translate(474, ${104 + idx * 36})`}>
          <rect
            width="244"
            height="28"
            rx="8"
            fill="var(--bg-stage)"
            stroke="var(--border-subtle)"
          />
          <text x="12" y="18" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
            • {fact}
          </text>
        </g>
      ))}

      {/* Middle Result Box */}
      <g transform="translate(474, 194)">
        <rect
          width="244"
          height="58"
          rx="12"
          fill={scene.phase >= 2 ? "var(--accent-teal-soft)" : "var(--bg-stage)"}
          stroke={scene.phase >= 2 ? "var(--accent-teal)" : "var(--border-strong)"}
          strokeWidth="1.6"
        />
        <text x="14" y="22" fontSize="11.5" fontWeight="700" fill="var(--ink-secondary)">
          {scene.middleLabel}
        </text>
        <text x="14" y="46" fontSize="17" fontWeight="800" fill="var(--accent-teal)">
          {scene.phase >= 2 ? scene.middleValue : "?"}
        </text>
      </g>

      {/* Final Result Box */}
      <g transform="translate(474, 270)">
        <rect
          width="244"
          height="70"
          rx="14"
          fill={scene.phase >= 3 ? "var(--accent-coral-soft)" : "var(--bg-stage)"}
          stroke={scene.phase >= 3 ? "var(--accent-coral)" : "var(--border-strong)"}
          strokeWidth="1.8"
        />
        <text x="14" y="24" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
          最终答案
        </text>
        <text x="14" y="54" fontSize="20" fontWeight="900" fill="var(--accent-coral)">
          {scene.phase >= 3 ? scene.finalValue : "? 人"}
        </text>
      </g>
    </StageFrame>
  );
}
