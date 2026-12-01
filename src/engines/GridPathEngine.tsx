import { Button } from "@ui-sdk/react/button";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { GridPathSceneState } from "../types/lesson";
import { StageFrame } from "./StageFrame";

export function GridPathEngine({ scene }: { scene: GridPathSceneState }) {
  const [showArrows, setShowArrows] = useState(Boolean(scene.focusNode || scene.focusStep));

  useEffect(() => {
    setShowArrows(Boolean(scene.focusNode || scene.focusStep));
  }, [scene.mode, scene.focusNode?.[0], scene.focusNode?.[1], scene.focusStep]);

  if (scene.mode === "stairs") {
    const total = scene.totalSteps ?? 8;
    const broken = new Set(scene.brokenSteps ?? []);
    const vals = scene.revealedSteps ?? [];
    const startX = 94;
    const baseY = 340;
    const stepW = Math.min(72, Math.floor(580 / total));
    const stepH = Math.min(28, Math.floor(210 / total));
    const focus = scene.focusStep;

    const controls = (
      <Button
        type="button"
        onClick={() => setShowArrows((v) => !v)}
        aria-label={showArrows ? "隐藏爬台阶跳步箭头" : "点亮爬台阶跳步来源（+1级与+2级）"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
          showArrows
            ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
            : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
        }`}
      >
        <span>{showArrows ? "隐藏跳步来源箭头" : "看跳步来源（前1级 + 前2级）"}</span>
      </Button>
    );

    const statusCaption =
      focus && showArrows
        ? `要踏上第 ${focus} 级，最后一步只能从第 ${focus - 1} 级跨 1 级，或从第 ${focus - 2} 级跨 2 级！`
        : "每次只能跨 1 级或 2 级台阶，把前几级的走法一步步算出来，就能发现惊人的递推规律！";

    return (
      <StageFrame
        ariaLabel="爬台阶递推计数舞台"
        controls={controls}
        statusCaption={statusCaption}
        onReplay={() => setShowArrows(Boolean(scene.focusStep))}
      >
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

        {/* Ground label */}
        <text x={startX - 24} y={baseY + 4} textAnchor="end" fontSize="12.5" fontWeight="700" fill="var(--ink-secondary)">
          地面
        </text>
        <line x1={startX - 36} y1={baseY + 12} x2={startX + total * stepW + 16} y2={baseY + 12} stroke="var(--border-strong)" strokeWidth="2" />

        {/* Stairs */}
        {Array.from({ length: total }).map((_, idx) => {
          const stepNo = idx + 1;
          const x = startX + idx * stepW;
          const y = baseY - stepNo * stepH;
          const isBroken = broken.has(stepNo);
          const isFocus = focus === stepNo;
          const val = vals[idx];
          return (
            <g key={`st-${stepNo}`}>
              <rect
                x={x}
                y={y}
                width={stepW - 4}
                height={baseY + 12 - y}
                rx="6"
                fill={
                  isBroken
                    ? "url(#fig-hatch-coral)"
                    : isFocus
                      ? "var(--accent-coral-soft)"
                      : val !== undefined && val !== null && val !== "?"
                        ? "var(--accent-teal-soft)"
                        : "var(--bg-surface)"
                }
                stroke={
                  isBroken || isFocus
                    ? "var(--accent-coral)"
                    : "var(--ink-primary)"
                }
                strokeWidth={isFocus ? 2.8 : 2}
              />
              <text
                x={x + (stepW - 4) / 2}
                y={baseY + 30}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isBroken ? "var(--accent-coral)" : "var(--ink-secondary)"}
              >
                {stepNo}级
              </text>
              {isBroken ? (
                <text
                  x={x + (stepW - 4) / 2}
                  y={y - 8}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="900"
                  fill="var(--accent-coral)"
                >
                  ✕ 0
                </text>
              ) : (
                val !== undefined &&
                val !== null && (
                  <g transform={`translate(${x + (stepW - 4) / 2}, ${y - 18})`}>
                    <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <rect
                        x="-18"
                        y="-13"
                        width="36"
                        height="24"
                        rx="12"
                        fill={val === "?" ? "var(--accent-coral)" : "var(--accent-teal)"}
                      />
                      <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                        {val}
                      </text>
                    </motion.g>
                  </g>
                )
              )}
            </g>
          );
        })}

        {/* Incoming jump arcs for focusStep */}
        {showArrows && focus && focus >= 3 && (
          <g>
            {[focus - 1, focus - 2].map((fromStep, i) => {
              const x1 = startX + (fromStep - 1) * stepW + (stepW - 4) / 2;
              const y1 = baseY - fromStep * stepH - 32;
              const x2 = startX + (focus - 1) * stepW + (stepW - 4) / 2;
              const y2 = baseY - focus * stepH - 32;
              const midX = (x1 + x2) / 2;
              const midY = Math.min(y1, y2) - (i === 0 ? 22 : 44);
              return (
                <path
                  key={`arc-${fromStep}`}
                  d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
                  fill="none"
                  stroke={i === 0 ? "var(--accent-coral)" : "var(--accent-blue)"}
                  strokeWidth="2.8"
                  strokeDasharray="6 4"
                  className="fig-flow-dash"
                />
              );
            })}
          </g>
        )}
      </StageFrame>
    );
  }

  // Rectangular grid shortest-path mode (标数法)
  const cols = scene.cols ?? 4;
  const rows = scene.rows ?? 3;
  const gridW = 420;
  const gridH = 220;
  const ox = 170;
  const oy = 96;
  const dx = gridW / cols;
  const dy = gridH / rows;
  const blockedSet = new Set((scene.blocked ?? []).map(([c, r]) => `${c},${r}`));
  const revealed = scene.revealedNodes ?? {};
  const focus = scene.focusNode;

  const nodeX = (c: number) => ox + c * dx;
  const nodeY = (r: number) => oy + (rows - r) * dy;

  const controls = (
    <Button
      type="button"
      onClick={() => setShowArrows((v) => !v)}
      aria-label={showArrows ? "隐藏当前路口来路箭头" : "点亮路口来路箭头（左 + 下）"}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
        showArrows
          ? "border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral)]"
          : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-coral)]"
      }`}
    >
      <span>{showArrows ? "隐藏来路箭头" : "看路线方向（只能向右或向上）"}</span>
    </Button>
  );

  const statusCaption =
    focus && showArrows
      ? `路口 (${focus[0]}, ${focus[1]}) 只能从左边 (${focus[0] - 1}, ${focus[1]}) 向右走，或从下边 (${focus[0]}, ${focus[1] - 1}) 向上走过来，所以标数 = 左 + 下！`
      : "每次只能向右走或向上走！先在每个路口写下到达它的走法数，遇到障碍路口直接标 0。";

  return (
    <StageFrame
      ariaLabel="方格图最短路线标数法舞台"
      controls={controls}
      statusCaption={statusCaption}
      onReplay={() => setShowArrows(Boolean(scene.focusNode))}
    >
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

      {/* Grid lines */}
      {Array.from({ length: rows + 1 }).map((_, r) => (
        <line
          key={`hr-${r}`}
          x1={ox}
          y1={nodeY(r)}
          x2={ox + gridW}
          y2={nodeY(r)}
          stroke="var(--ink-primary)"
          strokeWidth="2.4"
          strokeOpacity="0.6"
        />
      ))}
      {Array.from({ length: cols + 1 }).map((_, c) => (
        <line
          key={`vc-${c}`}
          x1={nodeX(c)}
          y1={oy}
          x2={nodeX(c)}
          y2={oy + gridH}
          stroke="var(--ink-primary)"
          strokeWidth="2.4"
          strokeOpacity="0.6"
        />
      ))}

      {/* Incoming arrows to focusNode */}
      {showArrows && focus && (
        <g>
          {focus[0] > 0 && (
            <line
              x1={nodeX(focus[0] - 1) + 18}
              y1={nodeY(focus[1])}
              x2={nodeX(focus[0]) - 20}
              y2={nodeY(focus[1])}
              stroke="var(--accent-coral)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="6 4"
              className="fig-flow-dash"
            />
          )}
          {focus[1] > 0 && (
            <line
              x1={nodeX(focus[0])}
              y1={nodeY(focus[1] - 1) - 18}
              x2={nodeX(focus[0])}
              y2={nodeY(focus[1]) + 20}
              stroke="var(--accent-teal)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="6 4"
              className="fig-flow-dash"
            />
          )}
        </g>
      )}

      {/* Nodes */}
      {Array.from({ length: cols + 1 }).map((_, c) =>
        Array.from({ length: rows + 1 }).map((__, r) => {
          const key = `${c},${r}`;
          const x = nodeX(c);
          const y = nodeY(r);
          const isStart = c === 0 && r === 0;
          const isEnd = c === cols && r === rows;
          const isBlocked = blockedSet.has(key);
          const isMustPass =
            scene.mustPass?.[0] === c && scene.mustPass?.[1] === r;
          const isFocus = focus?.[0] === c && focus?.[1] === r;
          const val = revealed[key];

          return (
            <g key={key} transform={`translate(${x}, ${y})`}>
              <circle
                cx="0"
                cy="0"
                r={isFocus || isStart || isEnd || isBlocked || isMustPass ? 18 : 15}
                fill={
                  isBlocked
                    ? "var(--accent-coral-soft)"
                    : isFocus
                      ? "var(--accent-coral)"
                      : isMustPass
                        ? "var(--accent-amber)"
                        : isStart || isEnd
                          ? "var(--accent-teal)"
                          : val !== undefined
                            ? "var(--bg-surface)"
                            : "var(--bg-stage)"
                }
                stroke={
                  isBlocked
                    ? "var(--accent-coral)"
                    : isFocus
                      ? "var(--accent-coral)"
                      : isStart || isEnd
                        ? "var(--accent-teal)"
                        : "var(--ink-primary)"
                }
                strokeWidth={isFocus || isBlocked ? 2.8 : 2}
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fontSize={isBlocked ? "13" : "13.5"}
                fontWeight="800"
                fill={
                  isFocus || isStart || isEnd || isMustPass
                    ? "#ffffff"
                    : isBlocked
                      ? "var(--accent-coral)"
                      : val === "?"
                        ? "var(--accent-coral)"
                        : "var(--ink-primary)"
                }
              >
                {isBlocked
                  ? val !== undefined
                    ? "0"
                    : "✕"
                  : val !== undefined
                    ? String(val)
                    : isStart
                      ? "起"
                      : isEnd
                        ? "终"
                        : ""}
              </text>
            </g>
          );
        }),
      )}

      {/* Corner hints */}
      <text x={ox - 12} y={oy + gridH + 34} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-teal)">
        起点 (0,0)
      </text>
      <text x={ox + gridW + 12} y={oy - 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent-teal)">
        终点 ({cols},{rows})
      </text>
      <text x="380" y="382" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-secondary)">
        方向限制：只能向右（→）或向上（↑）
      </text>
    </StageFrame>
  );
}
