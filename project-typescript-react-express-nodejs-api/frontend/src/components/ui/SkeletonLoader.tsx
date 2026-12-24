"use client";

import React from "react";

interface TableSkeletonRowsProps {
  cols: number;
  rows?: number;
}

const COL_WIDTHS = ["75%", "65%", "55%", "80%", "60%", "70%", "50%"];

export function TableSkeletonRows({ cols, rows = 5 }: TableSkeletonRowsProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <tr key={`skeleton-row-${rowIdx}`} className="placeholder-glow" aria-hidden="true">
          {Array.from({ length: cols }).map((__, colIdx) => {
            const width = COL_WIDTHS[(rowIdx + colIdx) % COL_WIDTHS.length];
            const isFirst = colIdx === 0;
            const isLast = colIdx === cols - 1;
            return (
              <td
                key={`skeleton-cell-${rowIdx}-${colIdx}`}
                className={isFirst ? "ps-4 py-3" : isLast ? "pe-4 py-3 text-center" : "py-3"}
              >
                {isFirst ? (
                  <div className="d-flex flex-column gap-2">
                    <span
                      className="placeholder rounded"
                      style={{ width, height: "0.95rem" }}
                    />
                    <span
                      className="placeholder rounded opacity-50"
                      style={{ width: "45%", height: "0.7rem" }}
                    />
                  </div>
                ) : isLast ? (
                  <span
                    className="placeholder rounded-pill"
                    style={{ width: "70px", height: "1.6rem" }}
                  />
                ) : (
                  <span
                    className="placeholder rounded"
                    style={{ width, height: "0.85rem" }}
                  />
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

interface ListSkeletonProps {
  rows?: number;
}

export function ListSkeleton({ rows = 4 }: ListSkeletonProps) {
  return (
    <div className="p-3 d-flex flex-column gap-3 placeholder-glow" aria-busy="true" aria-label="กำลังโหลดข้อมูล">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={`list-skeleton-${idx}`}
          className="p-3 rounded-3 d-flex justify-content-between align-items-center gap-3"
          style={{
            backgroundColor: "var(--app-muted-bg)",
            border: "1px solid var(--app-border)",
          }}
        >
          <div className="d-flex flex-column gap-2 flex-grow-1">
            <span className="placeholder rounded" style={{ width: "42%", height: "1rem" }} />
            <span className="placeholder rounded opacity-50" style={{ width: "68%", height: "0.75rem" }} />
          </div>
          <span className="placeholder rounded-pill" style={{ width: "110px", height: "1.75rem" }} />
        </div>
      ))}
    </div>
  );
}
