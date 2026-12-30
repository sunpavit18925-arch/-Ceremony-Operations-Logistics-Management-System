"use client";

import React from "react";
import Link from "next/link";
import { RoleType } from "@/types";

interface RoleGuide {
  id: RoleType;
  title: string;
  english: string;
  badgeClass: string;
  icon: string;
  summary: string;
  actions: string[];
  targetPath: string;
}

const ROLE_GUIDES: RoleGuide[] = [
  {
    id: "super_admin",
    title: "ผู้ดูแลระบบสูงสุด",
    english: "Super Admin",
    badgeClass: "bg-danger text-white",
    icon: "bi-shield-shaded",
    summary: "เห็นและจัดการได้ทุกเมนูในระบบ รวมถึงสิทธิ์ของ Admin และภาพรวมทุกฝ่าย",
    actions: [
      "สลับดูเมนูของทุกฝ่าย (Admin / ปฏิบัติการ / ยานยนต์)",
      "กำหนดและแก้ไขสิทธิ์ผู้ใช้งานทั้งหมด รวมถึง Super Admin",
      "ตรวจสอบประวัติการทำงาน (Audit Logs) และรีเซ็ตข้อมูลเดโม",
    ],
    targetPath: "/home_admin",
  },
  {
    id: "admin",
    title: "ผู้ดูแลระบบ / ฝ่ายสารบรรณ",
    english: "Admin",
    badgeClass: "bg-dark text-white",
    icon: "bi-person-fill-gear",
    summary: "จุดเริ่มต้นของงาน: ลงรับหนังสือราชการเข้าระบบ และจัดการสิทธิ์ผู้ใช้งานทั่วไป",
    actions: [
      "ลงรับหนังสือราชการใหม่ แก้ไข และลบรายการที่ยังไม่ส่งต่อ",
      "กำหนดสิทธิ์ผู้ใช้ทั่วไปและอนุมัติบัญชีที่รออนุมัติ",
      "ส่งต่องานไปยังฝ่ายปฏิบัติการและตรวจสอบรายการเอกสารทั้งหมด",
    ],
    targetPath: "/admin2",
  },
  {
    id: "head_operation",
    title: "หัวหน้าฝ่ายปฏิบัติการ",
    english: "Head of Operation",
    badgeClass: "bg-warning text-dark",
    icon: "bi-person-badge-fill",
    summary: "วางแผนกำลังคน แต่งตั้งผู้ประสานงาน และมอบหมายภารกิจพร้อมชุดปฏิบัติงาน",
    actions: [
      "กำหนด/ถอดถอนสิทธิ์ผู้ประสานงานจากรายชื่อเจ้าหน้าที่ปฏิบัติการ",
      "มอบหมายผู้ประสานงานและจัดชุดปฏิบัติงานให้กับงานหนังสือ",
      "สร้าง/จัดการชุดปฏิบัติงานส่วนกลาง และยืม-คืนอุปกรณ์",
    ],
    targetPath: "/manage_operation2",
  },
  {
    id: "coordinator_operation",
    title: "ผู้ประสานงานภารกิจ",
    english: "Coordinator",
    badgeClass: "bg-info text-dark",
    icon: "bi-clipboard-check-fill",
    summary: "รับทราบภารกิจที่ได้รับมอบหมาย ประสานงานพื้นที่ และบันทึกรายงานการประชุม",
    actions: [
      "กดยืนยันรับทราบงานที่หัวหน้าฝ่ายปฏิบัติการมอบหมายมา",
      "บันทึกรายงานการประชุมและผังงานสำหรับการลงพื้นที่",
      "เบิกยืมและติดตามอุปกรณ์ประจำภารกิจ",
    ],
    targetPath: "/staff_view_operation2",
  },
  {
    id: "staff_operation",
    title: "เจ้าหน้าที่ฝ่ายปฏิบัติการ",
    english: "Operation Staff",
    badgeClass: "bg-primary text-white",
    icon: "bi-person-workspace",
    summary: "ตรวจสอบรายละเอียดภารกิจและชุดงานที่ตนเองได้รับมอบหมาย (โหมดดูข้อมูล)",
    actions: [
      "ดูรายการงานที่ส่งมาจากหัวหน้าฝ่าย",
      "เปิดดูรายละเอียดสถานที่ วันเวลา และหน่วยงานเจ้าภาพ",
    ],
    targetPath: "/staff_view_operation",
  },
  {
    id: "head_vehicle",
    title: "หัวหน้าฝ่ายยานยนต์",
    english: "Head of Vehicle",
    badgeClass: "bg-success text-white",
    icon: "bi-truck-front-fill",
    summary: "บริหารกองรถ ประเภทรถ คุณสมบัติพนักงานขับรถ และจัดรถให้แต่ละภารกิจ",
    actions: [
      "เลือกภารกิจที่ต้องการรถ แล้วจัดสรรรถราชการ พนักงานขับรถ และผู้ช่วย",
      "เพิ่ม/ลบ/แก้ไขข้อมูลยานพาหนะและประเภทรถ",
      "กำหนดใบอนุญาตประเภทรถที่พนักงานขับรถแต่ละคนขับได้",
    ],
    targetPath: "/select_mission",
  },
  {
    id: "staff_vehicle",
    title: "เจ้าหน้าที่ฝ่ายยานยนต์ / พลขับ",
    english: "Vehicle Staff",
    badgeClass: "bg-secondary text-white",
    icon: "bi-car-front-fill",
    summary: "ตรวจสอบตารางภารกิจที่ต้องออกรถและข้อมูลยานพาหนะที่เกี่ยวข้อง",
    actions: [
      "ดูรายการภารกิจและสถานะการจัดชุด/จัดยานพาหนะ",
      "ตรวจสอบข้อมูลรายละเอียดการเดินทางและสถานที่",
    ],
    targetPath: "/home_vehicle",
  },
  {
    id: "pending",
    title: "ผู้ใช้งานรออนุมัติ",
    english: "Pending User",
    badgeClass: "bg-secondary bg-opacity-25 text-muted border",
    icon: "bi-hourglass-split",
    summary: "บัญชีที่เพิ่งลงทะเบียนใหม่ ยังไม่ได้รับสิทธิ์เข้าถึงระบบปฏิบัติงาน",
    actions: [
      "จำกัดสิทธิ์ไม่ให้เข้าถึงเมนูแก้ไขข้อมูล จนกว่า Admin จะอนุมัติบทบาท",
    ],
    targetPath: "/welcome",
  },
];

export default function WorkflowPage() {
  const rolePageHref = (roleId: RoleType, targetPath: string) =>
    `${targetPath}?role=${encodeURIComponent(roleId)}`;

  return (
    <div className="content-wrapper" style={{ backgroundColor: "var(--app-page-bg)", minHeight: "100vh" }}>
      {/* Header */}
      <div
        className="page-header text-center"
        style={{
          background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
          color: "white",
          padding: "2.5rem 0 3.5rem",
          marginBottom: "-2rem",
          borderRadius: "0 0 1.5rem 1.5rem",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <Link href="/" className="btn btn-sm btn-outline-light rounded-pill px-3">
              <i className="bi bi-arrow-left me-1"></i> กลับหน้าเลือก Role
            </Link>
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">
              <i className="bi bi-lightbulb-fill me-1"></i> คู่มือสำหรับ HR / Tech Lead
            </span>
          </div>
          <h2 className="fw-bold mb-2">
            <i className="bi bi-diagram-3 me-2"></i>
            ผังกระบวนการทำงาน &amp; บทบาทแต่ละ Role
          </h2>
          <p className="mb-0 text-white-50 mx-auto" style={{ maxWidth: "700px" }}>
            อธิบายภาพรวมตั้งแต่การลงรับหนังสือราชการ การมอบหมายงาน การจัดสรรยานพาหนะ
            ไปจนถึงการเบิก-คืนอุปกรณ์ เพื่อให้เข้าใจ flow การทำงานก่อนเริ่มทดสอบระบบ
          </p>
        </div>
      </div>

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        {/* 1. End-to-End Flowchart */}
        <div
          className="card border-0 shadow-sm p-4 mb-4"
          style={{ borderRadius: "1.25rem", backgroundColor: "var(--app-surface)" }}
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <h5 className="fw-bold mb-0" style={{ color: "var(--app-heading)" }}>
              <i className="bi bi-signpost-split-fill text-primary me-2"></i>
              Flowchart ภาพรวม 5 ขั้นตอนหลัก (End-to-End Workflow)
            </h5>
            <small style={{ color: "var(--app-muted)" }}>
              คลิกปุ่มในแต่ละขั้นเพื่อสวมบทบาทและลองใช้งานจริงได้ทันที
            </small>
          </div>

          <div className="row g-3 text-center align-items-stretch">
            {[
              {
                step: "1. ลงรับหนังสือ",
                role: "ฝ่ายสารบรรณ (Admin)",
                desc: "บันทึกเลขรับ ประเภทงาน สถานที่ และกำหนดการ",
                icon: "bi-file-earmark-arrow-down",
                color: "text-primary",
                btnClass: "btn-outline-primary",
                btnLabel: "ไปหน้า Admin",
                roleId: "admin" as RoleType,
                path: "/admin2",
              },
              {
                step: "2. มอบหมายงาน",
                role: "หัวหน้าฝ่ายปฏิบัติการ",
                desc: "เลือกผู้ประสานงานและจัดชุดปฏิบัติการลงพื้นที่",
                icon: "bi-person-check",
                color: "text-warning",
                btnClass: "btn-outline-warning text-dark",
                btnLabel: "มอบหมายงาน",
                roleId: "head_operation" as RoleType,
                path: "/manage_operation2",
              },
              {
                step: "3. รับทราบ & ประชุม",
                role: "ผู้ประสานงาน",
                desc: "ยืนยันรับทราบงาน และบันทึกรายงานการประชุม",
                icon: "bi-clipboard-check",
                color: "text-info",
                btnClass: "btn-outline-info text-dark",
                btnLabel: "ดูงานที่ได้รับ",
                roleId: "coordinator_operation" as RoleType,
                path: "/staff_view_operation2",
              },
              {
                step: "4. จัดสรรยานพาหนะ",
                role: "หัวหน้าฝ่ายยานยนต์",
                desc: "จับคู่รถราชการ พนักงานขับรถ และผู้ช่วย",
                icon: "bi-truck",
                color: "text-success",
                btnClass: "btn-outline-success",
                btnLabel: "เลือกภารกิจจัดรถ",
                roleId: "head_vehicle" as RoleType,
                path: "/select_mission",
              },
              {
                step: "5. อุปกรณ์ & Audit Log",
                role: "ทุกฝ่าย / Admin",
                desc: "เบิก-คืนอุปกรณ์ และตรวจสอบประวัติย้อนหลัง",
                icon: "bi-check2-circle",
                color: "text-danger",
                btnClass: "btn-outline-danger",
                btnLabel: "ดูประวัติระบบ",
                roleId: "super_admin" as RoleType,
                path: "/view_system_logs",
              },
            ].map((item, idx, arr) => (
              <React.Fragment key={item.step}>
                <div className="col-12 col-md">
                  <div
                    className="p-3 h-100 d-flex flex-column justify-content-between"
                    style={{
                      backgroundColor: "var(--app-muted-bg)",
                      border: "1px solid var(--app-border)",
                      borderRadius: "1rem",
                    }}
                  >
                    <div>
                      <div className={`fs-1 mb-2 ${item.color}`}>
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <h6 className="fw-bold mb-1" style={{ color: "var(--app-heading)" }}>
                        {item.step}
                      </h6>
                      <div className="small fw-semibold mb-2" style={{ color: "var(--app-text)" }}>
                        {item.role}
                      </div>
                      <p className="small mb-3" style={{ color: "var(--app-muted)", fontSize: "0.78rem" }}>
                        {item.desc}
                      </p>
                    </div>
                    <a
                      href={rolePageHref(item.roleId, item.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn btn-sm rounded-pill d-inline-flex align-items-center justify-content-center gap-1 text-nowrap flex-shrink-0 px-3 ${item.btnClass}`}
                    >
                      <span>{item.btnLabel}</span>
                      <i className="bi bi-box-arrow-up-right" style={{ fontSize: "0.7rem" }}></i>
                    </a>
                  </div>
                </div>
                {idx < arr.length - 1 && (
                  <div className="col-auto d-none d-md-flex align-items-center fs-4" style={{ color: "var(--app-muted)" }}>
                    →
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 2. Quick Test Guide */}
        <div
          className="card border-0 shadow-sm p-4 mb-4"
          style={{
            borderRadius: "1.25rem",
            backgroundColor: "var(--app-surface)",
            borderLeft: "5px solid #0ea5e9",
          }}
        >
          <h5 className="fw-bold mb-2" style={{ color: "var(--app-heading)" }}>
            <i className="bi bi-stopwatch-fill text-info me-2"></i>
            ลำดับการทดสอบแนะนำ (ใช้เวลาประมาณ 2 นาที)
          </h5>
          <ol className="mb-0 small" style={{ color: "var(--app-text)", lineHeight: 1.8 }}>
            <li>
              เข้า <strong>Admin</strong> → ลองกด <strong>เพิ่ม</strong> หนังสือราชการใหม่ 1 รายการ
            </li>
            <li>
              สลับเป็น <strong>หน.ปฏิบัติการ</strong> → มอบหมายผู้ประสานงานและจัดชุดปฏิบัติงาน
            </li>
            <li>
              สลับเป็น <strong>ผู้ประสานงาน</strong> → กดยืนยันรับทราบงาน บันทึกประชุม หรือเบิกอุปกรณ์
            </li>
            <li>
              สลับเป็น <strong>หน.ยานยนต์</strong> → เลือกภารกิจเพื่อจัดสรรรถราชการและพนักงานขับรถ
            </li>
            <li>
              สลับเป็น <strong>Super Admin</strong> → เพื่อตรวจสอบ Audit Trail ของทุกขั้นตอนที่ผ่านมา
            </li>
          </ol>
          <div className="mt-3 small" style={{ color: "var(--app-muted)" }}>
            <i className="bi bi-info-circle me-1"></i>
            <strong>หมายเหตุ Demo:</strong> ระบบนี้ใช้ in-memory store ข้อมูลจำลองจะรีเซ็ตกลับค่าเริ่มต้นเมื่อเซิร์ฟเวอร์รีสตาร์ตหรือกด Reset Demo
          </div>
        </div>

        {/* 3. Role-by-Role Breakdown */}
        <div className="mb-5">
          <h5 className="fw-bold mb-3 px-1" style={{ color: "var(--app-heading)" }}>
            <i className="bi bi-people-fill text-primary me-2"></i>
            รายละเอียดหน้าที่ของทั้ง 8 บทบาท (Role &amp; Permission Guide)
          </h5>
          <div className="row g-3">
            {ROLE_GUIDES.map((role) => (
              <div key={role.id} className="col-12 col-md-6">
                <div
                  className="card border-0 shadow-sm h-100 p-4"
                  style={{ borderRadius: "1rem", backgroundColor: "var(--app-surface)" }}
                >
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span className={`badge rounded-pill px-3 py-2 ${role.badgeClass}`}>
                        <i className={`bi ${role.icon} me-1`}></i>
                        {role.english}
                      </span>
                    </div>
                    <a
                      href={rolePageHref(role.id, role.targetPath)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary rounded-pill px-3 text-nowrap d-inline-flex align-items-center gap-1"
                    >
                      <span>ทดลอง Role นี้</span>
                      <i className="bi bi-box-arrow-up-right" style={{ fontSize: "0.7rem" }}></i>
                    </a>
                  </div>
                  <h6 className="fw-bold mb-1" style={{ color: "var(--app-heading)" }}>
                    {role.title}
                  </h6>
                  <p className="small mb-2" style={{ color: "var(--app-muted)" }}>
                    {role.summary}
                  </p>
                  <ul className="small mb-0 ps-3" style={{ color: "var(--app-text)", lineHeight: 1.65 }}>
                    {role.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
