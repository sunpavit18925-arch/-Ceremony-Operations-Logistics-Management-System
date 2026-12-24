"use client";

import React, { useEffect, useRef, useState } from "react";
import { subscribeApiLoading } from "@/services/api";

const SHOW_DELAY_MS = 1000;
const COLD_START_HINT_SECONDS = 2;

export default function BackendWakeupOverlay() {
  const [visible, setVisible] = useState(false);
  const [hasConnectedOnce, setHasConnectedOnce] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const showTimerRef = useRef<number | null>(null);
  const tickTimerRef = useRef<number | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const clearTimers = () => {
      if (showTimerRef.current !== null) {
        window.clearTimeout(showTimerRef.current);
        showTimerRef.current = null;
      }
      if (tickTimerRef.current !== null) {
        window.clearInterval(tickTimerRef.current);
        tickTimerRef.current = null;
      }
    };

    const unsubscribe = subscribeApiLoading(({ pendingCount, hasConnectedOnce: connected }) => {
      setHasConnectedOnce(connected);

      if (pendingCount > 0) {
        if (startedAtRef.current === null) {
          startedAtRef.current = Date.now();
          setElapsedSeconds(0);
        }

        if (showTimerRef.current === null && !isVisibleRef.current) {
          showTimerRef.current = window.setTimeout(() => {
            isVisibleRef.current = true;
            setVisible(true);
            showTimerRef.current = null;
          }, SHOW_DELAY_MS);
        }

        if (tickTimerRef.current === null) {
          tickTimerRef.current = window.setInterval(() => {
            if (startedAtRef.current !== null) {
              setElapsedSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
            }
          }, 1000);
        }
      } else {
        clearTimers();
        startedAtRef.current = null;
        isVisibleRef.current = false;
        setVisible(false);
        setElapsedSeconds(0);
      }
    });

    return () => {
      clearTimers();
      unsubscribe();
    };
  }, []);

  if (!visible) return null;

  const showColdStartNotice = !hasConnectedOnce || elapsedSeconds >= COLD_START_HINT_SECONDS;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "var(--app-surface)",
          color: "var(--app-text)",
          border: "1px solid var(--app-border)",
          borderRadius: "1rem",
          padding: "1.75rem 1.5rem",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
          textAlign: "center",
        }}
      >
        <div
          className="spinner-border text-primary mb-3"
          style={{ width: "3rem", height: "3rem", borderWidth: "0.28em" }}
          aria-hidden="true"
        />

        <h5 className="fw-semibold mb-1" style={{ color: "var(--app-heading)" }}>
          {showColdStartNotice
            ? "กำลังปลุกเซิร์ฟเวอร์ Backend..."
            : "กำลังโหลดข้อมูลจากเซิร์ฟเวอร์..."}
        </h5>

        <p className="small mb-3" style={{ color: "var(--app-muted)" }}>
          {elapsedSeconds > 0
            ? `กำลังเชื่อมต่อ (${elapsedSeconds} วินาที)...`
            : "กรุณารอสักครู่..."}
        </p>

        {showColdStartNotice && (
          <div
            style={{
              backgroundColor: "var(--app-muted-bg)",
              border: "1px solid var(--app-border)",
              borderRadius: "0.75rem",
              padding: "0.875rem 1rem",
              fontSize: "0.85rem",
              lineHeight: 1.55,
              textAlign: "left",
            }}
          >
            <div className="fw-semibold mb-1" style={{ color: "var(--app-heading)" }}>
              <i className="bi bi-info-circle-fill me-1 text-primary" />
              แจ้งเตือน Render Free Tier (Cold Start)
            </div>
            <p className="mb-2" style={{ color: "var(--app-text)" }}>
              เนื่องจาก Backend ใช้ <strong>Render Free Tier</strong> การโหลดครั้งแรกหลังจากที่ไม่ได้ใช้งานนาน
              อาจใช้เวลาปลุกระบบประมาณ <strong>10–15 วินาที</strong> (เปิดใช้งานทันทีในช่วง 08:00 – 20:00 น.)
            </p>
            <p className="mb-0 small" style={{ color: "var(--app-muted)" }}>
              The backend runs on the <strong>Render Free Tier</strong>. Outside 08:00 – 20:00 ICT, the first
              request after inactivity may take <strong>10–15 seconds</strong> to wake up.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
