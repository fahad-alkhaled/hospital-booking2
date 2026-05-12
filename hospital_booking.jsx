import { useState, useEffect, useCallback } from "react";

// ─── SVG ICONS ───────────────────────────────────────────────────────────────
const IconCalendar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
  </svg>
);
const IconList = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>
  </svg>
);
const IconCheck = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5"/>
  </svg>
);
const IconUser = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconId = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 10h2M16 14h2M7 10h4v4H7z"/>
  </svg>
);
const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const IconLock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconClock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IconDate = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
  </svg>
);
const IconHospital = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/><path d="M12 7v4M10 9h4"/>
  </svg>
);
const IconTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

// ─── CLINIC DATA ──────────────────────────────────────────────────────────────
const CLINICS = [
  { val: "internal", ar: "الباطنية",      en: "Internal Medicine", icon: <IconHospital /> },
  { val: "derm",     ar: "الجلدية",       en: "Dermatology",       icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { val: "cardio",   ar: "القلبية",       en: "Cardiology",        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> },
  { val: "ortho",    ar: "العظام",        en: "Orthopedics",       icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
  { val: "neuro",    ar: "الأعصاب",      en: "Neurology",         icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> },
  { val: "eye",      ar: "العيون",        en: "Ophthalmology",     icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> },
  { val: "ent",      ar: "الأنف والأذن", en: "ENT",               icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
  { val: "peds",     ar: "الأطفال",      en: "Pediatrics",        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="7" r="4"/><path d="M5.5 22c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/></svg> },
];

const CLINIC_MAP = Object.fromEntries(CLINICS.map(c => [c.val, c]));

const TIMES = [
  "08:00 صباحاً","08:30 صباحاً","09:00 صباحاً","09:30 صباحاً",
  "10:00 صباحاً","10:30 صباحاً","11:00 صباحاً","11:30 صباحاً",
  "12:00 ظهراً","01:00 مساءً","01:30 مساءً","02:00 مساءً",
  "02:30 مساءً","03:00 مساءً","03:30 مساءً","04:00 مساءً","04:30 مساءً",
];

const DAYS_AR = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const MONTHS_AR = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

function generateDates() {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() === 5) continue;
    dates.push({
      value: d.toISOString().split("T")[0],
      label: `${DAYS_AR[d.getDay()]} ${d.getDate()} ${MONTHS_AR[d.getMonth()]} ${d.getFullYear()}`,
    });
  }
  return dates;
}

const DATES = generateDates();

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&family=Playfair+Display:wght@400;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --g50: #E8F5F0;
    --g100: #C3E8D8;
    --g400: #1D9E75;
    --g500: #178A64;
    --g600: #0F6E56;
    --g700: #0A5242;
    --g800: #063D31;
    --g900: #031F19;
    --gray50: #F7F9F8;
    --gray100: #EFF2F0;
    --gray200: #DDE3DF;
    --gray400: #8A9690;
    --gray600: #4A5550;
    --gray900: #1A211E;
    --white: #FFFFFF;
    --error: #B03030;
    --errorBg: #FDECEA;
    --shadow1: 0 1px 4px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    --shadow2: 0 4px 20px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04);
    --shadow3: 0 12px 40px rgba(0,0,0,0.10);
    --r1: 6px; --r2: 10px; --r3: 16px; --r4: 24px;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Tajawal', sans-serif;
    background: #EDF2EF;
    color: var(--gray900);
    direction: rtl;
    min-height: 100vh;
  }

  /* HEADER */
  .hdr {
    background: var(--white);
    border-bottom: 1px solid var(--gray200);
    position: sticky; top: 0; z-index: 100;
    box-shadow: var(--shadow1);
  }
  .hdr-inner {
    max-width: 1100px; margin: 0 auto;
    padding: 0 24px; height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .logo-wrap { display: flex; align-items: center; gap: 10px; }
  .logo-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, var(--g400), var(--g700));
    border-radius: var(--r2);
    display: flex; align-items: center; justify-content: center;
    color: white; flex-shrink: 0;
  }
  .logo-name-ar { font-size: 15px; font-weight: 700; color: var(--g700); line-height: 1.2; }
  .logo-name-en { font-size: 11px; color: var(--gray400); }

  .nav-tabs {
    display: flex; gap: 2px;
    background: var(--gray100);
    border-radius: 50px;
    padding: 3px;
  }
  .nav-btn {
    padding: 7px 18px;
    border-radius: 50px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-family: 'Tajawal', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--gray600);
    transition: all 0.2s;
    display: flex; align-items: center; gap: 6px;
  }
  .nav-btn.active {
    background: var(--white);
    color: var(--g600);
    box-shadow: var(--shadow1);
    font-weight: 600;
  }

  /* HERO */
  .hero {
    background: linear-gradient(135deg, var(--g800) 0%, var(--g600) 55%, var(--g400) 100%);
    color: white;
    padding: 44px 24px 52px;
    text-align: center;
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-image: repeating-linear-gradient(
      45deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 20px
    );
  }
  .hero-inner { position: relative; max-width: 580px; margin: 0 auto; }
  .hero-badge {
    display: inline-block;
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.25);
    border-radius: 50px;
    padding: 5px 14px;
    font-size: 12px;
    margin-bottom: 14px;
    letter-spacing: 0.5px;
  }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: 34px;
    font-weight: 600;
    margin-bottom: 6px;
  }
  .hero h1 span {
    font-family: 'Tajawal', sans-serif;
    font-weight: 700;
    font-size: 28px;
    display: block;
    margin-top: 2px;
  }
  .hero p { font-size: 14px; opacity: 0.82; line-height: 1.7; margin-top: 10px; }
  .hero-stats {
    display: flex; justify-content: center; gap: 36px; margin-top: 26px;
  }
  .stat-num { font-size: 24px; font-weight: 800; }
  .stat-lbl { font-size: 11px; opacity: 0.65; margin-top: 2px; }

  /* MAIN */
  .main { max-width: 1100px; margin: 0 auto; padding: 28px 24px 60px; }

  /* FORM CARD */
  .form-card {
    background: var(--white);
    border-radius: var(--r4);
    box-shadow: var(--shadow2);
    overflow: hidden;
    max-width: 740px;
    margin: 0 auto;
  }
  .form-card-hdr {
    background: linear-gradient(135deg, var(--g50), #FAFFFE);
    border-bottom: 1px solid var(--g100);
    padding: 20px 26px;
    display: flex; align-items: center; gap: 12px;
  }
  .form-card-icon-wrap {
    width: 44px; height: 44px;
    background: var(--g400);
    border-radius: var(--r2);
    display: flex; align-items: center; justify-content: center;
    color: white; flex-shrink: 0;
  }
  .form-card-title { font-size: 17px; font-weight: 700; color: var(--g800); }
  .form-card-sub { font-size: 12px; color: var(--gray400); margin-top: 2px; }

  .form-body { padding: 24px 26px; }

  .section-label {
    font-size: 11px; font-weight: 700;
    color: var(--g600);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin: 0 0 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--g100);
    display: flex; align-items: center; gap: 8px;
  }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 22px; }
  .form-group { display: flex; flex-direction: column; gap: 5px; }
  .form-group.full { grid-column: 1 / -1; }

  .lbl {
    font-size: 12px; font-weight: 600; color: var(--gray600);
    display: flex; align-items: center; gap: 5px;
  }
  .lbl em { font-style: normal; font-size: 10px; font-weight: 400; color: var(--gray400); }

  .inp-wrap { position: relative; }
  .inp-icon {
    position: absolute; right: 10px; top: 50%;
    transform: translateY(-50%);
    color: var(--gray400); pointer-events: none;
    display: flex; align-items: center;
  }
  input, select {
    width: 100%;
    border: 1.5px solid var(--gray200);
    border-radius: var(--r1);
    padding: 9px 34px 9px 12px;
    font-size: 13px;
    font-family: 'Tajawal', sans-serif;
    color: var(--gray900);
    background: var(--gray50);
    outline: none;
    transition: all 0.18s;
    appearance: none;
  }
  input:focus, select:focus {
    border-color: var(--g400);
    background: var(--white);
    box-shadow: 0 0 0 3px rgba(29,158,117,0.10);
  }
  input.err, select.err { border-color: var(--error); }
  input::placeholder { color: var(--gray400); font-size: 12px; }

  /* CLINICS GRID */
  .clinics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 10px;
    margin-bottom: 22px;
  }
  .clinic-card {
    background: var(--gray50);
    border: 1.5px solid var(--gray200);
    border-radius: var(--r2);
    padding: 14px 10px;
    text-align: center;
    cursor: pointer;
    transition: all 0.18s;
  }
  .clinic-card:hover { border-color: var(--g400); background: var(--g50); transform: translateY(-1px); box-shadow: var(--shadow1); }
  .clinic-card.selected { border-color: var(--g400); background: var(--g50); box-shadow: 0 0 0 3px rgba(29,158,117,0.12); }
  .clinic-card.err-c { border-color: var(--error); }
  .clinic-icon { color: var(--g500); margin-bottom: 7px; display: flex; justify-content: center; }
  .clinic-name-ar { font-size: 13px; font-weight: 700; color: var(--gray900); }
  .clinic-name-en { font-size: 10px; color: var(--gray400); margin-top: 1px; }

  /* SUBMIT BTN */
  .submit-btn {
    width: 100%;
    padding: 13px;
    background: linear-gradient(135deg, var(--g400), var(--g700));
    color: white;
    border: none;
    border-radius: var(--r2);
    font-size: 15px;
    font-weight: 700;
    font-family: 'Tajawal', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    box-shadow: 0 4px 14px rgba(15,110,86,0.30);
    margin-top: 4px;
  }
  .submit-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(15,110,86,0.40); }
  .submit-btn:active { transform: translateY(0); }

  /* BOOKINGS TABLE */
  .bookings-card {
    background: var(--white);
    border-radius: var(--r4);
    box-shadow: var(--shadow2);
    overflow: hidden;
  }
  .bookings-hdr {
    padding: 18px 22px;
    border-bottom: 1px solid var(--gray200);
    display: flex; align-items: center; justify-content: space-between;
  }
  .bookings-title { font-size: 16px; font-weight: 700; color: var(--gray900); }
  .bookings-sub { font-size: 12px; color: var(--gray400); }
  .count-pill {
    background: var(--g50); color: var(--g600);
    border: 1px solid var(--g100);
    padding: 3px 12px; border-radius: 50px;
    font-size: 12px; font-weight: 600;
  }
  .tbl-scroll { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; min-width: 680px; }
  th {
    background: var(--gray50); padding: 11px 14px;
    text-align: right; font-weight: 600; font-size: 11px;
    color: var(--gray600); border-bottom: 1px solid var(--gray200);
    white-space: nowrap;
  }
  td {
    padding: 12px 14px; border-bottom: 1px solid #F3F5F4;
    color: var(--gray900); text-align: right;
  }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: #FAFCFB; }

  .clinic-tag {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 9px; border-radius: 50px;
    font-size: 11px; font-weight: 600; white-space: nowrap;
  }
  .tag-internal { background: #E6F1FB; color: #185FA5; }
  .tag-derm     { background: #FBEAF0; color: #993556; }
  .tag-cardio   { background: #FCEBEB; color: #A32D2D; }
  .tag-ortho    { background: #FAEEDA; color: #854F0B; }
  .tag-neuro    { background: #EEEDFE; color: #534AB7; }
  .tag-eye      { background: #EAF3DE; color: #3B6D11; }
  .tag-ent      { background: #E1F5EE; color: #0F6E56; }
  .tag-peds     { background: #FAECE7; color: #993C1D; }

  .del-btn {
    background: none; border: none; cursor: pointer;
    color: var(--gray400); padding: 4px; border-radius: 4px;
    display: inline-flex; transition: all 0.15s;
  }
  .del-btn:hover { color: var(--error); background: var(--errorBg); }

  .empty-state {
    padding: 56px 24px; text-align: center; color: var(--gray400);
  }
  .empty-icon { color: var(--gray200); margin-bottom: 12px; display: flex; justify-content: center; }
  .empty-state h3 { font-size: 15px; font-weight: 600; color: var(--gray600); margin-bottom: 4px; }
  .empty-state p { font-size: 12px; }

  /* TOAST */
  .toast-wrap {
    position: fixed; bottom: 26px; left: 50%;
    transform: translateX(-50%) translateY(80px);
    z-index: 999;
    transition: transform 0.35s cubic-bezier(.34,1.56,.64,1);
    pointer-events: none;
  }
  .toast-wrap.show { transform: translateX(-50%) translateY(0); }
  .toast {
    background: var(--g800); color: var(--g100);
    padding: 11px 22px;
    border-radius: 50px;
    font-size: 13px; font-weight: 500;
    display: flex; align-items: center; gap: 8px;
    box-shadow: var(--shadow3);
    white-space: nowrap;
  }
  .toast.error { background: #6B1A1A; color: #F7C1C1; }

  /* FOOTER */
  footer {
    background: var(--g900); color: rgba(255,255,255,0.5);
    text-align: center; padding: 18px 24px; font-size: 12px;
  }
  footer strong { color: var(--g100); }

  /* LOADING */
  .loading-row td { text-align: center; padding: 24px; color: var(--gray400); font-size: 12px; }

  @media (max-width: 600px) {
    .form-grid { grid-template-columns: 1fr; }
    .hero h1 { font-size: 26px; }
    .hero-stats { gap: 20px; }
    .hdr-inner { padding: 0 14px; }
    .main { padding: 18px 14px 48px; }
    .form-body { padding: 18px 16px; }
    .clinics-grid { grid-template-columns: repeat(2, 1fr); }
    .nav-lbl { display: none; }
  }
`;

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function HospitalBooking() {
  const [tab, setTab] = useState("booking");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", natId: "", email: "", phone: "", pin: "", date: "", time: "" });
  const [clinic, setClinic] = useState("");
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ msg: "", type: "", show: false });

  // ── load from persistent storage ──
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("bookings");
        if (res?.value) setBookings(JSON.parse(res.value));
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  // ── save to persistent storage ──
  const saveBookings = useCallback(async (data) => {
    try { await window.storage.set("bookings", JSON.stringify(data)); } catch (_) {}
  }, []);

  const showToast = (msg, type = "ok") => {
    setToast({ msg, type, show: true });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3200);
  };

  const setField = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: false }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())   e.name  = true;
    if (!/^\d{10}$/.test(form.natId)) e.natId = true;
    if (!form.email.includes("@")) e.email = true;
    if (!form.phone.trim())  e.phone = true;
    if (!form.pin.trim())    e.pin   = true;
    if (!form.date)          e.date  = true;
    if (!form.time)          e.time  = true;
    if (!clinic)             e.clinic = true;
    return e;
  };

  const submitBooking = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      showToast("يرجى تعبئة جميع الحقول بشكل صحيح — Please fill all fields", "error");
      return;
    }
    const dateLabel = DATES.find(d => d.value === form.date)?.label || form.date;
    const newBooking = {
      id: Date.now(),
      name: form.name.trim(), natId: form.natId, email: form.email.trim(),
      phone: form.phone.trim(), clinic, date: dateLabel, time: form.time,
    };
    const updated = [...bookings, newBooking];
    setBookings(updated);
    await saveBookings(updated);
    showToast("تم تسجيل الحجز بنجاح — Booking confirmed!");
    setForm({ name: "", natId: "", email: "", phone: "", pin: "", date: "", time: "" });
    setClinic("");
    setErrors({});
    setTimeout(() => setTab("list"), 1800);
  };

  const deleteBooking = async (id) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    await saveBookings(updated);
    showToast("تم حذف الحجز — Booking deleted", "error");
  };

  return (
    <>
      <style>{styles}</style>

      {/* HEADER */}
      <header className="hdr">
        <div className="hdr-inner">
          <div className="logo-wrap">
            <div className="logo-icon"><IconHospital /></div>
            <div>
              <div className="logo-name-ar">مستشفى الرعاية الشاملة</div>
              <div className="logo-name-en">General Care Hospital</div>
            </div>
          </div>
          <nav className="nav-tabs">
            <button className={`nav-btn${tab === "booking" ? " active" : ""}`} onClick={() => setTab("booking")}>
              <IconCalendar />
              <span className="nav-lbl">حجز جديد / New</span>
            </button>
            <button className={`nav-btn${tab === "list" ? " active" : ""}`} onClick={() => setTab("list")}>
              <IconList />
              <span className="nav-lbl">الحجوزات / Bookings</span>
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-inner">
          <div className="hero-badge">خدمة متاحة 24/7 — Available 24/7</div>
          <h1>General Care Hospital<span>نظام حجوزات المرضى</span></h1>
          <p>احجز موعدك بسهولة وسرعة — Book your appointment easily and quickly</p>
          <div className="hero-stats">
            <div className="stat-item"><div className="stat-num">8</div><div className="stat-lbl">عيادات متخصصة / Clinics</div></div>
            <div className="stat-item"><div className="stat-num">30</div><div className="stat-lbl">يوم متاح / Days available</div></div>
            <div className="stat-item"><div className="stat-num">17</div><div className="stat-lbl">وقت يومي / Daily slots</div></div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="main">

        {/* BOOKING TAB */}
        {tab === "booking" && (
          <div className="form-card">
            <div className="form-card-hdr">
              <div className="form-card-icon-wrap"><IconCalendar /></div>
              <div>
                <div className="form-card-title">حجز موعد جديد — New Appointment</div>
                <div className="form-card-sub">يرجى تعبئة جميع الحقول — Please fill in all required fields</div>
              </div>
            </div>
            <div className="form-body">

              {/* Patient Info */}
              <div className="section-label"><IconUser /> معلومات المريض — Patient Information</div>
              <div className="form-grid">
                <Field label="اسم المريض" labelEn="Patient Name" icon={<IconUser />} error={errors.name}>
                  <input value={form.name} onChange={e => setField("name", e.target.value)}
                    className={errors.name ? "err" : ""} placeholder="الاسم الكامل / Full name" />
                </Field>
                <Field label="رقم الهوية الوطنية" labelEn="National ID" icon={<IconId />} error={errors.natId}>
                  <input value={form.natId} onChange={e => setField("natId", e.target.value)}
                    className={errors.natId ? "err" : ""} placeholder="10 أرقام / 10 digits" maxLength={10} inputMode="numeric" />
                </Field>
                <Field label="البريد الإلكتروني" labelEn="Email" icon={<IconMail />} error={errors.email}>
                  <input type="email" value={form.email} onChange={e => setField("email", e.target.value)}
                    className={errors.email ? "err" : ""} placeholder="example@email.com" />
                </Field>
                <Field label="رقم الجوال" labelEn="Mobile" icon={<IconPhone />} error={errors.phone}>
                  <input value={form.phone} onChange={e => setField("phone", e.target.value)}
                    className={errors.phone ? "err" : ""} placeholder="05XXXXXXXX" maxLength={10} inputMode="tel" />
                </Field>
                <div className="form-group full">
                  <Field label="رمز التحقق (PIN)" labelEn="Verification PIN" icon={<IconLock />} error={errors.pin}>
                    <input type="password" value={form.pin} onChange={e => setField("pin", e.target.value)}
                      className={errors.pin ? "err" : ""} placeholder="أدخل رمز سري خاص بك / Enter your personal PIN" maxLength={8} />
                  </Field>
                </div>
              </div>

              {/* Clinic */}
              <div className="section-label"><IconHospital /> نوع العيادة — Select Clinic</div>
              <div className="clinics-grid">
                {CLINICS.map(c => (
                  <div key={c.val}
                    className={`clinic-card${clinic === c.val ? " selected" : ""}${errors.clinic && clinic === "" ? " err-c" : ""}`}
                    onClick={() => { setClinic(c.val); setErrors(e => ({ ...e, clinic: false })); }}>
                    <div className="clinic-icon">{c.icon}</div>
                    <div className="clinic-name-ar">{c.ar}</div>
                    <div className="clinic-name-en">{c.en}</div>
                  </div>
                ))}
              </div>

              {/* Date & Time */}
              <div className="section-label"><IconDate /> تاريخ ووقت الموعد — Date & Time</div>
              <div className="form-grid" style={{ marginBottom: "20px" }}>
                <Field label="تاريخ الموعد" labelEn="Appointment Date" icon={<IconDate />} error={errors.date}>
                  <select value={form.date} onChange={e => setField("date", e.target.value)} className={errors.date ? "err" : ""}>
                    <option value="">اختر التاريخ / Select Date</option>
                    {DATES.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                  </select>
                </Field>
                <Field label="وقت الموعد" labelEn="Appointment Time" icon={<IconClock />} error={errors.time}>
                  <select value={form.time} onChange={e => setField("time", e.target.value)} className={errors.time ? "err" : ""}>
                    <option value="">اختر الوقت / Select Time</option>
                    {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </Field>
              </div>

              <button className="submit-btn" onClick={submitBooking}>
                <IconCheck />
                تأكيد الحجز — Confirm Appointment
              </button>
            </div>
          </div>
        )}

        {/* LIST TAB */}
        {tab === "list" && (
          <div className="bookings-card">
            <div className="bookings-hdr">
              <div>
                <div className="bookings-title">سجل الحجوزات — Bookings Registry</div>
                <div className="bookings-sub">جميع المواعيد المسجلة — All registered appointments</div>
              </div>
              <span className="count-pill">{bookings.length} حجز</span>
            </div>
            <div className="tbl-scroll">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>المريض / Patient</th>
                    <th>الهوية / ID</th>
                    <th>البريد / Email</th>
                    <th>العيادة / Clinic</th>
                    <th>التاريخ / Date</th>
                    <th>الوقت / Time</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr className="loading-row"><td colSpan="8">جارٍ التحميل... / Loading...</td></tr>
                  ) : bookings.length === 0 ? (
                    <tr><td colSpan="8">
                      <div className="empty-state">
                        <div className="empty-icon"><IconList /></div>
                        <h3>لا توجد حجوزات حتى الآن</h3>
                        <p>No bookings yet — ابدأ بحجز موعد جديد</p>
                      </div>
                    </td></tr>
                  ) : bookings.map((b, i) => {
                    const cl = CLINIC_MAP[b.clinic] || { ar: b.clinic, en: "" };
                    return (
                      <tr key={b.id}>
                        <td style={{ color: "var(--gray400)", fontSize: "11px" }}>{i + 1}</td>
                        <td><strong style={{ fontWeight: 600 }}>{b.name}</strong></td>
                        <td style={{ fontFamily: "monospace", letterSpacing: "0.5px" }}>{b.natId}</td>
                        <td style={{ color: "var(--gray400)" }}>{b.email}</td>
                        <td><span className={`clinic-tag tag-${b.clinic}`}>{cl.ar} / {cl.en}</span></td>
                        <td>{b.date}</td>
                        <td style={{ fontWeight: 600 }}>{b.time}</td>
                        <td>
                          <button className="del-btn" onClick={() => deleteBooking(b.id)} title="حذف"><IconTrash /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer>
        <strong>مستشفى الرعاية الشاملة — General Care Hospital</strong><br />
        جميع الحقوق محفوظة &copy; 2025 &middot; نظام حجوزات المرضى الرقمي
      </footer>

      {/* TOAST */}
      <div className={`toast-wrap${toast.show ? " show" : ""}`}>
        <div className={`toast${toast.type === "error" ? " error" : ""}`}>{toast.msg}</div>
      </div>
    </>
  );
}

// ── Field Helper ──────────────────────────────────────────────────────────────
function Field({ label, labelEn, icon, error, children }) {
  return (
    <div className="form-group">
      <label className="lbl">
        {icon} {label} <em>/ {labelEn}</em>
      </label>
      <div className="inp-wrap">
        <span className="inp-icon">{icon}</span>
        {children}
      </div>
    </div>
  );
}
