"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SystemBrand, { ComsLogo } from "@/components/branding/SystemBrand";

function LoginContent() {
  const searchParams = useSearchParams();
  const loggedOut = searchParams.get("logged_out") === "1";

  const roleHref = (roleId: string) => `/welcome?role=${encodeURIComponent(roleId)}`;

  return (
    <div
      style={{
        background: "var(--app-login-bg)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 20px 90px",
        margin: 0
      }}
    >
      <div
        className="login-card"
        style={{
          border: "none",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
          padding: "35px 30px",
          textAlign: "center",
          maxWidth: "480px",
          width: "100%",
          background: "var(--app-surface)"
        }}
      >
        <div className="mb-3 text-center">
          <SystemBrand variant="login" />
        </div>

        {loggedOut && (
          <div className="alert alert-success py-2 px-3 small rounded-3 mb-3 text-start">
            <i className="bi bi-check-circle-fill me-1"></i> ออกจากระบบเรียบร้อยแล้ว
          </div>
        )}

        {/* Portfolio / Local Demo Sandbox Panel matching PHP index.php */}
        <div
          className="demo-panel"
          style={{
            backgroundColor: "var(--app-muted-bg)",
            border: "1px dashed var(--app-border)",
            borderRadius: "14px",
            padding: "18px",
            marginTop: "20px",
            textAlign: "left"
          }}
        >
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="badge bg-warning text-dark px-2 py-1">
              <i className="bi bi-code-slash me-1"></i> Portfolio Demo Mode
            </span>
            <small className="text-muted" style={{ fontSize: "0.75rem" }}>
              ข้อมูลจำลอง 100%
            </small>
          </div>
          <p className="text-muted small mb-3" style={{ fontSize: "0.8rem" }}>
            สามารถเลือกทดสอบสิทธิ์ของแต่ละบทบาทได้ทันที (แต่ละบทบาทจะเปิดในแท็บใหม่แยกกัน)
          </p>

          <div className="d-flex flex-wrap gap-1">
            <a
              href={roleHref("super_admin")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-danger role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-shield-shaded me-1"></i> Super Admin
            </a>

            <a
              href={roleHref("admin")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark role-btn role-btn-admin"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-fill-gear me-1"></i> Admin
            </a>

            <a
              href={roleHref("head_operation")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-warning role-btn text-dark"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-badge-fill me-1"></i> หน.ปฏิบัติการ
            </a>

            <a
              href={roleHref("coordinator_operation")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-info role-btn text-dark"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-clipboard-check-fill me-1"></i> ผู้ประสานงาน
            </a>

            <a
              href={roleHref("staff_operation")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-workspace me-1"></i> จนท.ปฏิบัติการ
            </a>

            <a
              href={roleHref("head_vehicle")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-success role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-truck-front-fill me-1"></i> หน.ยานยนต์
            </a>

            <a
              href={roleHref("staff_vehicle")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-car-front-fill me-1"></i> จนท.ยานยนต์
            </a>

            <a
              href={roleHref("pending")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light text-muted border role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-hourglass-split me-1"></i> รออนุมัติ
            </a>
          </div>

          {/* <hr className="my-2 border-secondary-subtle" />
          <small className="text-muted d-block" style={{ fontSize: "0.72rem" }}>
            * รหัสผ่านสำหรับบัญชีทดสอบทุกบทบาทคือ <code>password123</code>
          </small> */}
        </div>

        <a
          href="/workflow"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary w-100 mt-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
          style={{
            borderRadius: "12px",
            padding: "10px 16px",
            fontSize: "0.9rem",
            fontWeight: 500,
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            border: "none"
          }}
        >
          <i className="bi bi-diagram-3-fill"></i>
          <span>ดูผังการทำงาน &amp; หน้าที่แต่ละ Role (Flowchart)</span>
          <i className="bi bi-box-arrow-up-right small opacity-75"></i>
        </a>
        <small className="text-muted d-block mt-1" style={{ fontSize: "0.73rem" }}>
          เปิดในแท็บใหม่ — แนะนำสำหรับ HR / Tech Lead เพื่อเข้าใจภาพรวมก่อนทดสอบระบบ
        </small>

        <div className="mt-4 text-center">
          <small className="text-muted d-inline-flex align-items-center justify-content-center gap-2" style={{ fontSize: "0.75rem" }}>
            <ComsLogo size={24} decorative />
            <span>&copy; 2026 COMS Project. All Rights Reserved.</span>
          </small>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center p-5">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
