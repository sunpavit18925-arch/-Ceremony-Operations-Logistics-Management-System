"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDemo } from "@/context/DemoContext";
import { ComsLogo } from "@/components/branding/SystemBrand";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, currentRole, isInitialized, logout, resetAllData, isResetting, effectiveZone, setEffectiveZone } = useDemo();
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showResetModal, setShowResetModal] = useState<boolean>(false);
  const [resetSuccessToast, setResetSuccessToast] = useState<boolean>(false);

  // If not hydrated yet, not logged in, or on root login page or welcome page, hide navbar
  if (!isInitialized || !currentUser || pathname === "/" || pathname === "/welcome") {
    return null;
  }

  const isSuperAdmin = currentRole === "super_admin";
  const user_role = currentRole;

  // Effective role determines the menu links
  let activeRole: string = user_role;
  if (isSuperAdmin) {
    if (pathname.includes("admin2") || pathname.includes("admin") || pathname.includes("home_admin")) {
      activeRole = "admin";
    } else if (pathname.includes("head_operation") || pathname.includes("manage_operation2") || pathname.includes("manage_coordinator") || pathname.includes("manage_team") || pathname.includes("view_system_logs")) {
      activeRole = "head_operation";
    } else if (pathname.includes("staff_view_operation2")) {
      activeRole = "coordinator_operation";
    } else if (pathname.includes("staff_view_operation")) {
      activeRole = "staff_operation";
    } else if (pathname.includes("head_vehicle") || pathname.includes("manage_vehicles") || pathname.includes("manage_drivers")) {
      activeRole = "head_vehicle";
    } else if (pathname.includes("home_vehicle")) {
      activeRole = "staff_vehicle";
    } else {
      activeRole = effectiveZone || "admin";
    }
  }

  const roleNameMap: Record<string, string> = {
    super_admin: "ผู้ดูแลระบบสูงสุด",
    admin: "ผู้ดูแลระบบ",
    head_operation: "หัวหน้าฝ่ายปฏิบัติการ",
    coordinator_operation: "ฝ่ายปฏิบัติการ (ผู้ประสานงาน)",
    staff_operation: "ฝ่ายปฏิบัติการ",
    head_vehicle: "หัวหน้าฝ่ายยานยนต์",
    staff_vehicle: "ฝ่ายยานยนต์",
    pending: "รออนุมัติ",
    guest: "ผู้มาเยือน"
  };

  const handleLogout = () => {
    logout();
    router.push("/?logged_out=1");
  };

  const handleZoneSelect = (zone: string, targetUrl: string) => {
    setEffectiveZone(zone);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    router.push(targetUrl);
  };

  const handleConfirmReset = async () => {
    await resetAllData();
    setShowResetModal(false);
    setResetSuccessToast(true);
    window.setTimeout(() => setResetSuccessToast(false), 3000);
  };

  const displayName = currentUser ? `${currentUser.fname || ''} ${currentUser.lname || ''}`.trim() : "";

  const roleBadgeMap: Record<string, { label: string; className: string }> = {
    super_admin: { label: "SUPER ADMIN", className: "bg-danger text-white" },
    admin: { label: "ADMIN", className: "bg-dark text-white border border-light border-opacity-25" },
    head_operation: { label: "หน.ปฏิบัติการ", className: "bg-warning text-dark" },
    coordinator_operation: { label: "ผู้ประสานงาน", className: "bg-info text-dark" },
    staff_operation: { label: "จนท.ปฏิบัติการ", className: "bg-primary text-white" },
    head_vehicle: { label: "หน.ยานยนต์", className: "bg-success text-white" },
    staff_vehicle: { label: "จนท.ยานยนต์", className: "bg-secondary text-white" },
    pending: { label: "รออนุมัติ", className: "bg-light text-dark" },
  };
  const currentRoleBadge = roleBadgeMap[user_role];

  const renderZoneSwitcher = (mobile: boolean) => (
    <div className={`dropdown position-relative ${mobile ? "d-xl-none my-3" : "d-none d-xl-block"}`}>
      <button
        className="btn btn-sm btn-outline-warning dropdown-toggle d-flex align-items-center"
        type="button"
        aria-expanded={dropdownOpen}
        onClick={() => setDropdownOpen(!dropdownOpen)}
        style={{ borderRadius: "8px", fontSize: "0.82rem", padding: "0.35rem 0.65rem" }}
      >
        <i className="bi bi-grid-fill me-1"></i> โซนระบบ
      </button>
      {dropdownOpen && (
        <ul className="dropdown-menu shadow show position-absolute mt-1" style={{ zIndex: 1050 }}>
          <li><h6 className="dropdown-header text-primary fw-bold"><i className="bi bi-gear-fill me-1"></i> โซนผู้ดูแลระบบ</h6></li>
          <li>
            <button type="button" className={`dropdown-item ps-4 ${pathname.includes('home_admin') ? 'active' : ''}`} onClick={() => handleZoneSelect('admin', '/home_admin')}>
              <i className="bi bi-person-gear me-2"></i>ผู้ดูแลระบบ (Admin)
            </button>
          </li>

          <li><hr className="dropdown-divider" /></li>
          <li><h6 className="dropdown-header text-primary fw-bold"><i className="bi bi-building me-1"></i> โซนฝ่ายปฏิบัติการ</h6></li>
          <li>
            <button type="button" className={`dropdown-item ps-4 ${pathname.includes('home_head_operation') ? 'active' : ''}`} onClick={() => handleZoneSelect('head_operation', '/home_head_operation')}>
              <i className="bi bi-person-badge me-2"></i>หัวหน้าฝ่ายปฏิบัติการ
            </button>
          </li>
          <li>
            <button type="button" className={`dropdown-item ps-4 ${pathname.includes('home_operation') ? 'active' : ''}`} onClick={() => handleZoneSelect('coordinator_operation', '/home_operation')}>
              <i className="bi bi-people me-2"></i>ฝ่ายปฏิบัติการ
            </button>
          </li>

          <li><hr className="dropdown-divider" /></li>
          <li><h6 className="dropdown-header text-primary fw-bold"><i className="bi bi-truck me-1"></i> โซนฝ่ายยานยนต์</h6></li>
          <li>
            <button type="button" className={`dropdown-item ps-4 ${pathname.includes('home_head_vehicle') ? 'active' : ''}`} onClick={() => handleZoneSelect('head_vehicle', '/home_head_vehicle')}>
              <i className="bi bi-person-badge me-2"></i>หัวหน้าฝ่ายยานยนต์
            </button>
          </li>
          <li>
            <button type="button" className={`dropdown-item ps-4 ${pathname.includes('home_vehicle') ? 'active' : ''}`} onClick={() => handleZoneSelect('staff_vehicle', '/home_vehicle')}>
              <i className="bi bi-car-front me-2"></i>ฝ่ายยานยนต์
            </button>
          </li>
        </ul>
      )}
    </div>
  );

  return (
    <nav className="navbar navbar-expand-xl navbar-dark custom-navbar"
      onKeyDown={(event) => { if (event.key === "Escape") { setMobileMenuOpen(false); setDropdownOpen(false); } }}
      onClick={(event) => { if ((event.target as HTMLElement).closest("a")) { setMobileMenuOpen(false); setDropdownOpen(false); } }}
    >
      <div className="container-fluid px-3">
        <div className="d-flex align-items-center">
          <Link className="navbar-brand fw-semibold d-flex align-items-center me-2 me-xl-3 text-nowrap" href="/welcome">
            <ComsLogo size={36} className="me-2" decorative />
            COMS Portal
            {currentRoleBadge && (
              <span className={`badge ms-2 text-nowrap ${currentRoleBadge.className}`} style={{ fontSize: "0.65rem" }}>
                {currentRoleBadge.label}
              </span>
            )}
          </Link>

          {isSuperAdmin && renderZoneSwitcher(false)}
        </div>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-controls="primary-navigation"
          aria-expanded={mobileMenuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="primary-navigation" className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""} justify-content-between`}>
          {isSuperAdmin && renderZoneSwitcher(true)}
          <ul className={`navbar-nav ${activeRole === 'admin' ? 'navbar-nav-admin' : 'mx-auto'} mb-2 mb-xl-0`}>
            {activeRole === 'admin' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/home_admin' ? 'active' : ''}`} href="/home_admin">
                    <i className="bi bi-house-door-fill me-1"></i> หน้าหลัก
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/admin' ? 'active' : ''}`} href="/admin">
                    <i className="bi bi-person-check-fill me-1"></i> กำหนดสิทธิ์
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link text-nowrap ${pathname === '/admin2' ? 'active' : ''}`} href="/admin2">
                    <i className="bi bi-file-earmark-arrow-down me-1"></i> รับหนังสือ
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link text-nowrap ${pathname.includes('view_system_logs') ? 'active' : ''}`} href="/view_system_logs">
                    <i className="bi bi-clock-history me-1"></i> ประวัติระบบ
                  </Link>
                </li>
              </>
            )}

            {activeRole === 'head_operation' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/home_head_operation' ? 'active' : ''}`} href="/home_head_operation">
                    <i className="bi bi-house-door-fill me-1"></i> หน้าหลัก
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('manage_coordinator') ? 'active' : ''}`} href="/manage_coordinator_operation">
                    <i className="bi bi-shield-lock-fill me-1"></i> สิทธิ์ผู้ประสานงาน
                  </Link>
              
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('manage_operation2') ? 'active' : ''}`} href="/manage_operation2">
                    <i className="bi bi-person-badge me-1"></i> มอบหมายงาน
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('manage_team') ? 'active' : ''}`} href="/manage_team">
                    <i className="bi bi-people me-1"></i> จัดชุดงาน
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('view_system_logs') ? 'active' : ''}`} href="/view_system_logs">
                    <i className="bi bi-clock-history me-1"></i> ประวัติระบบ
                  </Link>
                </li>
              </>
            )}

            {activeRole === 'coordinator_operation' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/home_operation' ? 'active' : ''}`} href="/home_operation">
                    <i className="bi bi-house-door-fill me-1"></i> หน้าหลัก
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('staff_view_operation2') ? 'active' : ''}`} href="/staff_view_operation2">
                    <i className="bi bi-clipboard-check me-1"></i> งานที่ได้รับมอบหมาย
                  </Link>
                </li>
              </>
            )}

            {activeRole === 'staff_operation' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/staff_view_operation' ? 'active' : ''}`} href="/staff_view_operation">
                    <i className="bi bi-file-earmark-text me-1"></i> หนังสือที่ส่งถึงฉัน
                  </Link>
                </li>
              </>
            )}

            {activeRole === 'head_vehicle' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/home_head_vehicle' ? 'active' : ''}`} href="/home_head_vehicle">
                    <i className="bi bi-house-door-fill me-1"></i> หน้าหลัก
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('select_mission') || pathname.includes('manage_vehicle') ? 'active' : ''}`} href="/select_mission">
                    <i className="bi bi-car-front-fill me-1"></i> บริหารจัดการรถ
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('manage_vehicles') ? 'active' : ''}`} href="/manage_vehicles">
                    <i className="bi bi-truck me-1"></i> ข้อมูลรถ
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('manage_drivers') ? 'active' : ''}`} href="/manage_drivers">
                    <i className="bi bi-person-gear me-1"></i> ข้อมูลคนขับ
                  </Link>
                </li>
              </>
            )}

            {activeRole === 'staff_vehicle' && (
              <>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname === '/home_vehicle' ? 'active' : ''}`} href="/home_vehicle">
                    <i className="bi bi-house-door-fill me-1"></i> หน้าหลัก
                  </Link>
                </li>
                <li className="nav-item mx-1">
                  <Link className={`nav-link ${pathname.includes('select_mission') ? 'active' : ''}`} href="/select_mission">
                    <i className="bi bi-car-front-fill me-1"></i> ภารกิจยานยนต์
                  </Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2 ms-xl-auto mt-3 mt-xl-0 flex-shrink-0">
            <div className="text-white text-end me-2 d-none d-xxl-block">
              <div className="fw-semibold small text-nowrap" style={{ lineHeight: 1.2 }}>
                {displayName}
              </div>
              <small className="text-white-50 text-nowrap" style={{ fontSize: "0.75rem" }}>
                ({roleNameMap[user_role] || user_role})
              </small>
            </div>
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              disabled={isResetting}
              className="btn btn-outline-warning btn-sm d-flex align-items-center text-nowrap"
              style={{ borderRadius: "8px" }}
              title="รีเซ็ตข้อมูลเดโมกลับสู่ค่าเริ่มต้น"
            >
              <i className={`bi ${isResetting ? "bi-hourglass-split" : "bi-arrow-counterclockwise"} me-1`}></i>
              {isResetting ? "กำลังรีเซ็ต..." : "Reset Demo"}
            </button>
            <Link
              href="/"
              className="btn btn-outline-light btn-sm d-flex align-items-center text-nowrap"
              style={{ borderRadius: "8px" }}
              title="กลับหน้าเลือก Role"
            >
              <i className="bi bi-arrow-left-right me-1"></i> สลับ Role
            </Link>
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm text-white border-danger d-flex align-items-center text-nowrap"
              style={{ borderRadius: "8px" }}
              title="ออกจากระบบ"
            >
              <i className="bi bi-box-arrow-right me-1"></i> ออกจากระบบ
            </button>
          </div>
        </div>
      </div>

      {/* Reset Demo Confirmation Modal */}
      {showResetModal && (
        <div
          className="modal fade show d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: "rgba(15, 23, 42, 0.55)", zIndex: 2050 }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !isResetting) setShowResetModal(false);
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content border-0 shadow-lg"
              style={{
                borderRadius: "1rem",
                backgroundColor: "var(--app-surface)",
                color: "var(--app-text)",
                border: "1px solid var(--app-border)",
              }}
            >
              <div className="modal-header border-bottom" style={{ borderColor: "var(--app-border)" }}>
                <h5 className="modal-title fw-bold d-flex align-items-center gap-2" style={{ color: "var(--app-heading)" }}>
                  <i className="bi bi-arrow-counterclockwise text-warning"></i>
                  ยืนยันการรีเซ็ตข้อมูลเดโม
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  disabled={isResetting}
                  onClick={() => setShowResetModal(false)}
                  aria-label="Close"
                />
              </div>
              <div className="modal-body py-3">
                <p className="mb-1">
                  ต้องการรีเซ็ตข้อมูลจำลองทั้งหมด (หนังสือราชการ, ผู้ใช้งาน, การจัดรถ, การยืมอุปกรณ์ และ Audit Log) กลับสู่ค่าเริ่มต้นใช่หรือไม่?
                </p>
                <small style={{ color: "var(--app-muted)" }}>
                  ข้อมูลที่สร้างหรือแก้ไขระหว่างการทดสอบจะถูกล้างและกู้คืนเป็นชุดข้อมูลเดโมตั้งต้น
                </small>
              </div>
              <div className="modal-footer border-top" style={{ borderColor: "var(--app-border)" }}>
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill px-3"
                  disabled={isResetting}
                  onClick={() => setShowResetModal(false)}
                >
                  ยกเลิก
                </button>
                <button
                  type="button"
                  className="btn btn-warning text-dark fw-semibold rounded-pill px-4"
                  disabled={isResetting}
                  onClick={handleConfirmReset}
                >
                  {isResetting ? "กำลังรีเซ็ต..." : "ยืนยัน Reset Demo"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Success Toast */}
      {resetSuccessToast && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: "1.25rem",
            right: "1.25rem",
            zIndex: 2060,
          }}
        >
          <div className="alert alert-success shadow-lg mb-0 d-flex align-items-center gap-2 rounded-3 py-2 px-3">
            <i className="bi bi-check-circle-fill"></i>
            <span className="small fw-semibold">รีเซ็ตข้อมูลเดโมกลับสู่ค่าเริ่มต้นแล้ว</span>
          </div>
        </div>
      )}
    </nav>
  );
}

