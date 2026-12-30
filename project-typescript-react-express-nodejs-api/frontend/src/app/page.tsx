"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { RoleType } from "@/types";
import SystemBrand, { ComsLogo } from "@/components/branding/SystemBrand";

function LoginContent() {
  const searchParams = useSearchParams();
  const { loginAsRole } = useDemo();
  const loggedOut = searchParams.get("logged_out") === "1";

  const roleRouteMap: Record<string, string> = {
    super_admin: "/home_admin",
    admin: "/home_admin",
    head_operation: "/home_head_operation",
    coordinator_operation: "/home_operation",
    staff_operation: "/staff_view_operation",
    head_vehicle: "/home_head_vehicle",
    staff_vehicle: "/home_vehicle",
    pending: "/welcome",
  };

  const roleHref = (roleId: string) =>
    `${roleRouteMap[roleId] || "/welcome"}?role=${encodeURIComponent(roleId)}`;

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
            สามารถเลือกทดสอบสิทธิ์ของแต่ละบทบาทได้ทันที (สลับบทบาทได้ทุกเมื่อจากแถบเมนูด้านบน)
          </p>

          <div className="d-flex flex-wrap gap-1">
            <Link
              href={roleHref("super_admin")}
              onClick={() => loginAsRole("super_admin" as RoleType)}
              className="btn btn-outline-danger role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-shield-shaded me-1"></i> Super Admin
            </Link>

            <Link
              href={roleHref("admin")}
              onClick={() => loginAsRole("admin" as RoleType)}
              className="btn btn-outline-dark role-btn role-btn-admin"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-fill-gear me-1"></i> Admin
            </Link>

            <Link
              href={roleHref("head_operation")}
              onClick={() => loginAsRole("head_operation" as RoleType)}
              className="btn btn-outline-warning role-btn text-dark"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-badge-fill me-1"></i> หน.ปฏิบัติการ
            </Link>

            <Link
              href={roleHref("coordinator_operation")}
              onClick={() => loginAsRole("coordinator_operation" as RoleType)}
              className="btn btn-outline-info role-btn text-dark"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-clipboard-check-fill me-1"></i> ผู้ประสานงาน
            </Link>

            <Link
              href={roleHref("staff_operation")}
              onClick={() => loginAsRole("staff_operation" as RoleType)}
              className="btn btn-outline-primary role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-person-workspace me-1"></i> จนท.ปฏิบัติการ
            </Link>

            <Link
              href={roleHref("head_vehicle")}
              onClick={() => loginAsRole("head_vehicle" as RoleType)}
              className="btn btn-outline-success role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-truck-front-fill me-1"></i> หน.ยานยนต์
            </Link>

            <Link
              href={roleHref("staff_vehicle")}
              onClick={() => loginAsRole("staff_vehicle" as RoleType)}
              className="btn btn-outline-secondary role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-car-front-fill me-1"></i> จนท.ยานยนต์
            </Link>

            <Link
              href={roleHref("pending")}
              onClick={() => loginAsRole("pending" as RoleType)}
              className="btn btn-outline-light text-muted border role-btn"
              style={{ fontSize: "0.8rem", padding: "6px 10px", borderRadius: "8px", marginBottom: "6px" }}
            >
              <i className="bi bi-hourglass-split me-1"></i> รออนุมัติ
            </Link>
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
