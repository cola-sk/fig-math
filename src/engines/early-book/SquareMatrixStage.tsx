import { Button } from "@ui-sdk/react/button";
import { useEffect, useRef, useState } from "react";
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
  if (matrix.kind === "expand-one") {
    return <ExpandOneMatrixStage scene={scene} matrix={matrix} />;
  }
  return <HollowMatrixStage scene={scene} matrix={matrix} />;
}

function ExpandOneMatrixStage({
  scene,
  matrix,
}: {
  scene: EarlyBookSceneState;
  matrix: NonNullable<EarlyBookSceneState["squareMatrix"]>;
}) {
  const side = matrix.side;
  const gridDim = side + 1;

  const [rowCursor, setRowCursor] = useState<number>(-1);
  const [colCursor, setColCursor] = useState<number>(-1);
  const [cornerMode, setCornerMode] = useState<"hidden" | "gap" | "filled">("hidden");
  const [manualPreview, setManualPreview] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const runRowColSequence = (fillCornerAtEnd: boolean, fromButton = false) => {
    clearTimers();
    setManualPreview(fromButton);
    setRowCursor(-1);
    setColCursor(-1);
    setCornerMode("hidden");

    const stepMs = 85;
    for (let c = 0; c < side; c++) {
      const id = window.setTimeout(() => setRowCursor(c), c * stepMs);
      timersRef.current.push(id);
    }
    const colStart = side * stepMs + 140;
    for (let r = 0; r < side; r++) {
      const id = window.setTimeout(() => setColCursor(r), colStart + r * stepMs);
      timersRef.current.push(id);
    }
    const gapAt = colStart + side * stepMs + 120;
    timersRef.current.push(window.setTimeout(() => setCornerMode("gap"), gapAt));
    if (fillCornerAtEnd) {
      timersRef.current.push(
        window.setTimeout(() => setCornerMode("filled"), gapAt + 340),
      );
    }
  };

  const runCornerPop = () => {
    clearTimers();
    setManualPreview(false);
    setRowCursor(side - 1);
    setColCursor(side - 1);
    setCornerMode("gap");
    timersRef.current.push(window.setTimeout(() => setCornerMode("filled"), 280));
  };

  useEffect(() => {
    clearTimers();
    setManualPreview(false);
    if (scene.phase === 0) {
      setRowCursor(-1);
      setColCursor(-1);
      setCornerMode("hidden");
    } else if (scene.phase === 1) {
      runRowColSequence(false);
    } else if (scene.phase === 2) {
      setRowCursor(side - 1);
      setColCursor(side - 1);
      setCornerMode("gap");
    } else if (scene.phase === 3) {
      runCornerPop();
    } else {
      setRowCursor(side - 1);
      setColCursor(side - 1);
      setCornerMode("filled");
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, side]);

  // Left stage safe area: x in [34..428], y in [66..330]
  const step = Math.min(44, Math.floor(210 / Math.max(1, gridDim - 1)));
  const gridW = (gridDim - 1) * step;
  const gridH = (gridDim - 1) * step;
  const originX = 231 - gridW / 2;
  const originY = 194 - gridH / 2;
  const avatarScale = Math.min(0.76, Math.max(0.42, step / 40));

  const cellX = (c: number) => originX + c * step;
  const cellY = (r: number) => originY + r * step;

  const controls = (
    <Button
      type="button"
      onClick={() =>
        runRowColSequence(scene.phase >= 3 || scene.phase === 0, true)
      }
      aria-label="点亮新增的一行、一列与交角"
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
        manualPreview
          ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
      }`}
    >
      <span>点亮新增的行、列与交角</span>
    </Button>
  );

  const statusCaption = (() => {
    if (manualPreview || scene.phase >= 3) {
      return `原方阵是 ${side}×${side}：底边补 1 行（${side}人），右边补 1 列（${side}人），别忘了右下角那个交角还差 1 人！`;
    }
    if (scene.phase === 2) {
      return `底边 ${side} 人和右边 ${side} 人贴好啦！快看右下角凹进去的虚线缺口——还差几人才能变成完整正方形？`;
    }
    if (scene.phase === 1) {
      return `沿着底边先补 ${side} 人，再沿着右边补 ${side} 人，算一算这两条长条一共补了多少人？`;
    }
    return `原来是每边 ${side} 人的正方形方阵，现在想在外面再加 1 行和 1 列，点击按钮演示增补过程！`;
  })();

  return (
    <StageFrame
      ariaLabel="方阵增加一行一列2D动画舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() =>
        scene.phase === 3
          ? runCornerPop()
          : runRowColSequence(scene.phase >= 3, false)
      }
    >
      {/* Left 2D Matrix Stage */}
      <rect x="24" y="56" width="414" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="34" y="66" width="394" height="264" rx="14" fill="var(--bg-stage)" />

      {/* Outer completed square frame on final step */}
      {scene.phase >= 4 && (
        <motion.rect
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          x={originX - step * 0.48}
          y={originY - step * 0.48}
          width={side * step + step * 0.96}
          height={side * step + step * 0.96}
          rx="12"
          fill="none"
          stroke="var(--accent-coral)"
          strokeWidth="2.2"
        />
      )}

      {/* Original block frame */}
      <rect
        x={originX - step * 0.42}
        y={originY - step * 0.42}
        width={(side - 1) * step + step * 0.84}
        height={(side - 1) * step + step * 0.84}
        rx="10"
        fill="var(--bg-surface)"
        fillOpacity="0.65"
        stroke="var(--border-strong)"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />

      {/* Matrix Avatars */}
      {Array.from({ length: gridDim }).map((_, r) =>
        Array.from({ length: gridDim }).map((__, c) => {
          const x = cellX(c);
          const y = cellY(r);
          const isNewRow = r === side && c < side;
          const isNewCol = c === side && r < side;
          const isCorner = r === side && c === side;

          if (isNewRow) {
            if (c > rowCursor) {
              return (
                <g key={`m-${r}-${c}`} transform={`translate(${x}, ${y})`}>
                  <circle cx="0" cy="0" r={Math.max(6, step * 0.22)} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 2" />
                </g>
              );
            }
            return (
              <g key={`m-${r}-${c}`} data-expand-cell="row">
                <PersonAvatar
                  x={x}
                  y={y}
                  scale={avatarScale}
                  variant="normal"
                  counted
                  active={c === rowCursor && colCursor < 0}
                />
              </g>
            );
          }

          if (isNewCol) {
            if (r > colCursor) {
              return (
                <g key={`m-${r}-${c}`} transform={`translate(${x}, ${y})`}>
                  <circle cx="0" cy="0" r={Math.max(6, step * 0.22)} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 2" />
                </g>
              );
            }
            return (
              <g key={`m-${r}-${c}`} data-expand-cell="col">
                <PersonAvatar
                  x={x}
                  y={y}
                  scale={avatarScale}
                  variant="p2"
                  counted
                  active={r === colCursor && cornerMode === "hidden"}
                />
              </g>
            );
          }

          if (isCorner) {
            if (cornerMode === "hidden") {
              return (
                <g key={`m-${r}-${c}`} transform={`translate(${x}, ${y})`}>
                  <circle cx="0" cy="0" r={Math.max(6, step * 0.22)} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 2" />
                </g>
              );
            }
            if (cornerMode === "gap") {
              return (
                <g key={`m-${r}-${c}`} transform={`translate(${x}, ${y})`} data-expand-cell="gap">
                  <motion.g initial={{ scale: 0.85 }} animate={{ scale: 1.08 }} transition={{ duration: 0.3 }}>
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.max(9, step * 0.28)}
                      fill="var(--accent-coral-soft)"
                      stroke="var(--accent-coral)"
                      strokeWidth="2.2"
                      strokeDasharray="3 2"
                    />
                    <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="900" fill="var(--accent-coral)">
                      ?
                    </text>
                  </motion.g>
                </g>
              );
            }
            return (
              <g key={`m-${r}-${c}`} data-expand-cell="corner">
                <PersonAvatar x={x} y={y} scale={avatarScale} variant="p1" counted active={scene.phase === 3 || manualPreview} />
              </g>
            );
          }

          // Original square member
          return (
            <PersonAvatar
              key={`m-${r}-${c}`}
              x={x}
              y={y}
              scale={avatarScale}
              variant="normal"
              counted={false}
            />
          );
        }),
      )}

      {/* Corner callout pill */}
      {cornerMode === "filled" && (
        <g transform={`translate(${cellX(side) - 18}, ${cellY(side) + 22})`}>
          <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
            <rect x="-32" y="-10" width="64" height="20" rx="10" fill="var(--accent-coral)" />
            <text x="0" y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
              交角 +1
            </text>
          </motion.g>
        </g>
      )}
      {cornerMode === "gap" && (
        <g transform={`translate(${cellX(side) - 18}, ${cellY(side) + 22})`}>
          <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
            <rect x="-34" y="-10" width="68" height="20" rx="10" fill="var(--accent-coral-soft)" stroke="var(--accent-coral)" />
            <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--accent-coral)">
              这里缺 ? 人
            </text>
          </motion.g>
        </g>
      )}

      {/* Bottom dark status pill inside left card */}
      <g transform="translate(231, 350)">
        <rect x="-180" y="-13" width="360" height="26" rx="13" fill="#1e1e1e" />
        <text x="0" y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
          {scene.phase < 4
            ? `原 ${side}×${side} 方阵 · 加 1 行 1 列需补 ? 人`
            : `补 1 行(${side}) + 补 1 列(${side}) + 交角 1 = ${scene.finalValue}`}
        </text>
      </g>

      {/* Right 2D Math Model Panel */}
      <rect x="456" y="56" width="280" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <text x="476" y="88" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
        数学结构拆解
      </text>

      {scene.facts.map((fact, idx) => (
        <g key={`fact-${idx}`} transform={`translate(474, ${104 + idx * 36})`}>
          <rect width="244" height="28" rx="8" fill="var(--bg-stage)" stroke="var(--border-subtle)" />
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
          fill={scene.phase >= 4 ? "var(--accent-coral-soft)" : "var(--bg-stage)"}
          stroke={scene.phase >= 4 ? "var(--accent-coral)" : "var(--border-strong)"}
          strokeWidth="1.8"
        />
        <text x="14" y="24" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
          最终答案
        </text>
        <text x="14" y="54" fontSize="20" fontWeight="900" fill="var(--accent-coral)">
          {scene.phase >= 4 ? scene.finalValue : "? 人"}
        </text>
      </g>
    </StageFrame>
  );
}

function HollowMatrixStage({
  scene,
  matrix,
}: {
  scene: EarlyBookSceneState;
  matrix: NonNullable<EarlyBookSceneState["squareMatrix"]>;
}) {
  const gridDim = matrix.side;
  const layers = matrix.layers ?? 2;
  const innerSide = Math.max(1, gridDim - 2);
  const hollowSide = Math.max(0, gridDim - layers * 2);

  // Pinwheel edge index (0: top, 1: right, 2: bottom, 3: left) on active layer (0 = outer, 1 = inner)
  const [pinwheelLayer, setPinwheelLayer] = useState<-1 | 0 | 1>(-1);
  const [pinwheelEdge, setPinwheelEdge] = useState<number>(-1);
  const [peelOuter, setPeelOuter] = useState(false);
  const [showGhostCenter, setShowGhostCenter] = useState(false);
  const [manualLayerDemo, setManualLayerDemo] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const runPinwheel = (layer: 0 | 1, fromButton = false) => {
    clearTimers();
    setManualLayerDemo(fromButton);
    setPeelOuter(layer === 1);
    setShowGhostCenter(false);
    setPinwheelLayer(layer);
    setPinwheelEdge(-1);
    for (let e = 0; e < 4; e++) {
      timersRef.current.push(window.setTimeout(() => setPinwheelEdge(e), e * 240));
    }
  };

  const runLayerPeelDemo = (fromButton = false) => {
    clearTimers();
    setManualLayerDemo(fromButton);
    setPinwheelLayer(-1);
    setPinwheelEdge(-1);
    setShowGhostCenter(false);
    setPeelOuter(false);
    timersRef.current.push(window.setTimeout(() => setPeelOuter(true), 220));
  };

  useEffect(() => {
    clearTimers();
    setManualLayerDemo(false);
    if (scene.phase === 0) {
      setPinwheelLayer(-1);
      setPinwheelEdge(-1);
      setPeelOuter(false);
      setShowGhostCenter(false);
    } else if (scene.phase === 1) {
      runPinwheel(0);
    } else if (scene.phase === 2) {
      runLayerPeelDemo(false);
    } else if (scene.phase === 3) {
      runPinwheel(1);
    } else {
      setPinwheelLayer(-1);
      setPinwheelEdge(-1);
      setPeelOuter(false);
      setShowGhostCenter(true);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, gridDim, layers]);

  const step = Math.min(40, Math.floor(210 / Math.max(1, gridDim - 1)));
  const gridW = (gridDim - 1) * step;
  const gridH = (gridDim - 1) * step;
  const originX = 231 - gridW / 2;
  const originY = 198 - gridH / 2;
  const avatarScale = Math.min(0.72, Math.max(0.4, step / 40));

  const cellX = (c: number) => originX + c * step;
  const cellY = (r: number) => originY + r * step;

  const isHollowInner = (r: number, c: number) =>
    r >= layers && r < gridDim - layers && c >= layers && c < gridDim - layers;

  const layerIndex = (r: number, c: number) =>
    Math.min(r, c, gridDim - 1 - r, gridDim - 1 - c);

  // Pinwheel edge assignment (0..3) for a cell on layer L (each edge takes sideL - 1 cells, zero overlap!)
  const getPinwheelEdge = (r: number, c: number, L: number): number => {
    const min = L;
    const max = gridDim - 1 - L;
    if (r === min && c < max) return 0; // Top edge (excluding top-right corner)
    if (c === max && r < max) return 1; // Right edge (excluding bottom-right corner)
    if (r === max && c > min) return 2; // Bottom edge (excluding bottom-left corner)
    if (c === min && r > min) return 3; // Left edge (excluding top-left corner)
    return -1;
  };

  const controls = (
    <>
      <Button
        type="button"
        onClick={() => runLayerPeelDemo(true)}
        aria-label="演示空心方阵分层观察"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          manualLayerDemo && peelOuter
            ? "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)]"
        }`}
      >
        <span>剥开外层看分层</span>
      </Button>
      {scene.phase >= 1 && (
        <Button
          type="button"
          onClick={() => runPinwheel(scene.phase === 3 ? 1 : 0, true)}
          aria-label="演示风车四边不重不漏分组"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            pinwheelLayer >= 0
              ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
          }`}
        >
          <span>演风车 4 边分组</span>
        </Button>
      )}
    </>
  );

  const statusCaption = (() => {
    if (manualLayerDemo || scene.phase === 2) {
      return `外层每边 ${gridDim} 人，往里缩 1 层左右各少 1 人（变成 ${innerSide} 人），中间虚线框是空心不站人的！`;
    }
    if (scene.phase === 1) {
      return `看「风车 4 边分组」：每条边只管自己一头的角（${gridDim - 1} 人），4 条边正好转一圈、不重不漏！`;
    }
    if (scene.phase === 3) {
      return `内层每边 ${innerSide} 人，同样按风车 4 边分组（每组 ${innerSide - 1} 人），再把两层合起来算总数！`;
    }
    if (scene.phase >= 4) {
      return `🎉 验算：补满中间空心（${hollowSide}×${hollowSide}），大实心 ${gridDim}×${gridDim} 减去空心区，结果完全一致！`;
    }
    return `这是一个 ${layers} 层空心方阵，最外层每边 ${gridDim} 人，中间虚线框空着不站人。点击按钮分层观察！`;
  })();

  const edgeColors = [
    "var(--accent-coral)",
    "var(--accent-teal)",
    "var(--accent-blue)",
    "var(--accent-amber, var(--accent-coral))",
  ];

  // Helper to draw a pinwheel edge group pill outline on layer L
  const pinwheelBox = (L: number, edge: number) => {
    const min = L;
    const max = gridDim - 1 - L;
    const pad = step * 0.34;
    const stroke = edgeColors[edge];
    if (edge === 0) {
      return (
        <rect
          key={`pw-${L}-0`}
          x={cellX(min) - pad}
          y={cellY(min) - pad}
          width={(max - 1 - min) * step + pad * 2}
          height={pad * 2}
          rx="8"
          fill={stroke}
          fillOpacity="0.12"
          stroke={stroke}
          strokeWidth="1.8"
        />
      );
    }
    if (edge === 1) {
      return (
        <rect
          key={`pw-${L}-1`}
          x={cellX(max) - pad}
          y={cellY(min) - pad}
          width={pad * 2}
          height={(max - 1 - min) * step + pad * 2}
          rx="8"
          fill={stroke}
          fillOpacity="0.12"
          stroke={stroke}
          strokeWidth="1.8"
        />
      );
    }
    if (edge === 2) {
      return (
        <rect
          key={`pw-${L}-2`}
          x={cellX(min + 1) - pad}
          y={cellY(max) - pad}
          width={(max - (min + 1)) * step + pad * 2}
          height={pad * 2}
          rx="8"
          fill={stroke}
          fillOpacity="0.12"
          stroke={stroke}
          strokeWidth="1.8"
        />
      );
    }
    return (
      <rect
        key={`pw-${L}-3`}
        x={cellX(min) - pad}
        y={cellY(min + 1) - pad}
        width={pad * 2}
        height={(max - (min + 1)) * step + pad * 2}
        rx="8"
        fill={stroke}
        fillOpacity="0.12"
        stroke={stroke}
        strokeWidth="1.8"
      />
    );
  };

  return (
    <StageFrame
      ariaLabel="空心方阵分层2D动画舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => {
        if (scene.phase === 1) runPinwheel(0);
        else if (scene.phase === 2) runLayerPeelDemo();
        else if (scene.phase === 3) runPinwheel(1);
      }}
    >
      {/* Left 2D Matrix Stage */}
      <rect x="24" y="56" width="414" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <rect x="34" y="66" width="394" height="264" rx="14" fill="var(--bg-stage)" />

      {/* Hollow center dashed box */}
      {hollowSide > 0 && (
        <rect
          x={cellX(layers) - step * 0.42}
          y={cellY(layers) - step * 0.42}
          width={(hollowSide - 1) * step + step * 0.84}
          height={(hollowSide - 1) * step + step * 0.84}
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--ink-muted)"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
      )}

      {/* Pinwheel 4-edge highlights */}
      {pinwheelLayer >= 0 &&
        Array.from({ length: Math.min(4, pinwheelEdge + 1) }, (_, e) =>
          pinwheelBox(pinwheelLayer, e),
        )}

      {/* Inward shrink callouts when peeling outer layer (phase 2 or button) */}
      {peelOuter && pinwheelLayer < 0 && (
        <g data-hollow-shrink="shown">
          <text x={cellX(0)} y={Math.max(82, originY - 22)} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--accent-coral)">
            左缩 1 →
          </text>
          <text x={cellX(gridDim - 1)} y={Math.max(82, originY - 22)} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--accent-coral)">
            ← 右缩 1
          </text>
        </g>
      )}

      {/* Hollow center label or ghost avatars for phase 4 verification */}
      {hollowSide > 0 && !showGhostCenter && (
        <text x="231" y="202" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--ink-muted)">
          空心区
        </text>
      )}
      {hollowSide > 0 && showGhostCenter && (
        <g opacity="0.32" data-hollow-verify="ghosts">
          {Array.from({ length: hollowSide }, (_, dr) =>
            Array.from({ length: hollowSide }, (__, dc) => (
              <PersonAvatar
                key={`g-${dr}-${dc}`}
                x={cellX(layers + dc)}
                y={cellY(layers + dr)}
                scale={avatarScale}
                variant="normal"
                counted={false}
                hiddenCount
              />
            )),
          )}
        </g>
      )}

      {/* Matrix Avatars */}
      {Array.from({ length: gridDim }).map((_, r) =>
        Array.from({ length: gridDim }).map((__, c) => {
          if (isHollowInner(r, c)) return null;
          const x = cellX(c);
          const y = cellY(r);
          const layer = layerIndex(r, c);
          const isDimmed =
            (peelOuter && layer === 0) ||
            (pinwheelLayer === 0 && layer !== 0);
          const edge =
            pinwheelLayer === layer ? getPinwheelEdge(r, c, layer) : -1;
          const edgeActive = edge >= 0 && edge <= pinwheelEdge;
          const isEdgeJumping = edge >= 0 && edge === pinwheelEdge && pinwheelEdge < 3;
          const isCorner =
            (r === layer || r === gridDim - 1 - layer) &&
            (c === layer || c === gridDim - 1 - layer);

          const variant: "normal" | "p1" | "p2" =
            layer === 0
              ? isCorner && (scene.phase >= 1 && pinwheelLayer === 0)
                ? "p1"
                : "p2"
              : "normal";

          return (
            <g key={`h-${r}-${c}`} opacity={isDimmed ? 0.24 : 1}>
              <PersonAvatar
                x={x}
                y={y}
                scale={avatarScale}
                variant={variant}
                counted={layer === 1 || edgeActive}
                active={isEdgeJumping}
              />
            </g>
          );
        }),
      )}

      {/* Bottom dark status pill inside left card */}
      <g transform="translate(231, 350)">
        <rect x="-180" y="-13" width="360" height="26" rx="13" fill="#1e1e1e" />
        <text x="0" y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
          {scene.phase === 0
            ? `${layers} 层空心方阵 · 最外层每边 ${gridDim} 人`
            : scene.phase === 1
              ? `风车 4 边分组：每组 ${gridDim - 1} 人 × 4 边 = ?`
              : scene.phase === 2
                ? `剥掉最外层 · 内层每边左右各缩 1 人 = ?`
                : scene.phase === 3
                  ? `内层每组 ${innerSide - 1} 人 × 4 边 · 两层合起来 = ?`
                  : `🎉 大实心 − 空心 = ${scene.finalValue}`}
        </text>
      </g>

      {/* Right 2D Math Model Panel */}
      <rect x="456" y="56" width="280" height="314" rx="20" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
      <text x="476" y="88" fontSize="13.5" fontWeight="800" fill="var(--ink-primary)">
        数学结构拆解
      </text>

      {scene.facts.map((fact, idx) => (
        <g key={`fact-${idx}`} transform={`translate(474, ${104 + idx * 36})`}>
          <rect width="244" height="28" rx="8" fill="var(--bg-stage)" stroke="var(--border-subtle)" />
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
          fill={scene.phase >= 4 ? "var(--accent-coral-soft)" : "var(--bg-stage)"}
          stroke={scene.phase >= 4 ? "var(--accent-coral)" : "var(--border-strong)"}
          strokeWidth="1.8"
        />
        <text x="14" y="24" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
          最终答案
        </text>
        <text x="14" y="54" fontSize="20" fontWeight="900" fill="var(--accent-coral)">
          {scene.phase >= 4 ? scene.finalValue : "? 人"}
        </text>
      </g>
    </StageFrame>
  );
}
