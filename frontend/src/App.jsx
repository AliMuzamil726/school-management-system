import { useCallback, useEffect, useMemo, useState } from "react";

const CONFIG = {
  "title": "School Management System",
  "short": "SchoolMS",
  "accent": "indigo",
  "subtitle": "Students, teachers, classes, attendance, fees and results",
  "workflowLabel": "Mark Attendance",
  "workflow": "attendance",
  "entities": [
    {
      "key": "students",
      "label": "Students",
      "singular": "Student",
      "filterBy": "status",
      "columns": [
        {
          "key": "name",
          "label": "Name"
        },
        {
          "key": "roll_no",
          "label": "Roll No"
        },
        {
          "key": "class_name",
          "label": "Class"
        },
        {
          "key": "section",
          "label": "Section"
        },
        {
          "key": "guardian",
          "label": "Guardian"
        },
        {
          "key": "phone",
          "label": "Phone"
        },
        {
          "key": "status",
          "label": "Status",
          "badge": true
        }
      ],
      "fields": [
        {
          "key": "name",
          "label": "Full Name",
          "type": "text"
        },
        {
          "key": "roll_no",
          "label": "Roll No",
          "type": "text"
        },
        {
          "key": "class_name",
          "label": "Class",
          "type": "select",
          "options": [
            "Class 6",
            "Class 7",
            "Class 8",
            "Class 9",
            "Class 10"
          ]
        },
        {
          "key": "section",
          "label": "Section",
          "type": "select",
          "options": [
            "A",
            "B",
            "C"
          ]
        },
        {
          "key": "gender",
          "label": "Gender",
          "type": "select",
          "options": [
            "Male",
            "Female"
          ]
        },
        {
          "key": "guardian",
          "label": "Guardian Name",
          "type": "text"
        },
        {
          "key": "phone",
          "label": "Phone",
          "type": "text"
        },
        {
          "key": "address",
          "label": "Address",
          "type": "text"
        },
        {
          "key": "admission_date",
          "label": "Admission Date",
          "type": "date"
        },
        {
          "key": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Active",
            "Inactive"
          ]
        }
      ]
    },
    {
      "key": "teachers",
      "label": "Teachers",
      "singular": "Teacher",
      "columns": [
        {
          "key": "name",
          "label": "Name"
        },
        {
          "key": "subject",
          "label": "Subject"
        },
        {
          "key": "qualification",
          "label": "Qualification"
        },
        {
          "key": "phone",
          "label": "Phone"
        },
        {
          "key": "email",
          "label": "Email"
        },
        {
          "key": "salary",
          "label": "Salary",
          "format": "currency"
        }
      ],
      "fields": [
        {
          "key": "name",
          "label": "Full Name",
          "type": "text"
        },
        {
          "key": "subject",
          "label": "Subject",
          "type": "text"
        },
        {
          "key": "phone",
          "label": "Phone",
          "type": "text"
        },
        {
          "key": "email",
          "label": "Email",
          "type": "email"
        },
        {
          "key": "qualification",
          "label": "Qualification",
          "type": "text"
        },
        {
          "key": "salary",
          "label": "Monthly Salary (Rs.)",
          "type": "number"
        },
        {
          "key": "joining_date",
          "label": "Joining Date",
          "type": "date"
        }
      ]
    },
    {
      "key": "classes",
      "label": "Classes",
      "singular": "Class",
      "columns": [
        {
          "key": "name",
          "label": "Class"
        },
        {
          "key": "section",
          "label": "Section"
        },
        {
          "key": "class_teacher",
          "label": "Class Teacher"
        },
        {
          "key": "room",
          "label": "Room"
        },
        {
          "key": "capacity",
          "label": "Capacity"
        }
      ],
      "fields": [
        {
          "key": "name",
          "label": "Class",
          "type": "select",
          "options": [
            "Class 6",
            "Class 7",
            "Class 8",
            "Class 9",
            "Class 10"
          ]
        },
        {
          "key": "section",
          "label": "Section",
          "type": "select",
          "options": [
            "A",
            "B",
            "C"
          ]
        },
        {
          "key": "class_teacher",
          "label": "Class Teacher",
          "type": "text"
        },
        {
          "key": "room",
          "label": "Room",
          "type": "text"
        },
        {
          "key": "capacity",
          "label": "Capacity",
          "type": "number"
        }
      ]
    },
    {
      "key": "attendance",
      "label": "Attendance",
      "singular": "Attendance Record",
      "filterBy": "status",
      "columns": [
        {
          "key": "student_id",
          "label": "Student",
          "lookup": "students"
        },
        {
          "key": "date",
          "label": "Date"
        },
        {
          "key": "status",
          "label": "Status",
          "badge": true
        }
      ],
      "fields": [
        {
          "key": "student_id",
          "label": "Student",
          "type": "select",
          "optionsFrom": "students"
        },
        {
          "key": "date",
          "label": "Date",
          "type": "date"
        },
        {
          "key": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Present",
            "Absent",
            "Leave"
          ]
        }
      ]
    },
    {
      "key": "fees",
      "label": "Fees",
      "singular": "Fee Record",
      "filterBy": "status",
      "payAction": true,
      "columns": [
        {
          "key": "student_id",
          "label": "Student",
          "lookup": "students"
        },
        {
          "key": "month",
          "label": "Month"
        },
        {
          "key": "amount",
          "label": "Amount",
          "format": "currency"
        },
        {
          "key": "paid_amount",
          "label": "Paid",
          "format": "currency"
        },
        {
          "key": "status",
          "label": "Status",
          "badge": true
        },
        {
          "key": "due_date",
          "label": "Due Date"
        }
      ],
      "fields": [
        {
          "key": "student_id",
          "label": "Student",
          "type": "select",
          "optionsFrom": "students"
        },
        {
          "key": "month",
          "label": "Month (e.g. December 2026)",
          "type": "text"
        },
        {
          "key": "amount",
          "label": "Amount (Rs.)",
          "type": "number"
        },
        {
          "key": "paid_amount",
          "label": "Paid Amount (Rs.)",
          "type": "number"
        },
        {
          "key": "due_date",
          "label": "Due Date",
          "type": "date"
        },
        {
          "key": "paid_date",
          "label": "Paid Date",
          "type": "date"
        }
      ]
    },
    {
      "key": "results",
      "label": "Results",
      "singular": "Result",
      "filterBy": "exam",
      "columns": [
        {
          "key": "student_id",
          "label": "Student",
          "lookup": "students"
        },
        {
          "key": "subject",
          "label": "Subject"
        },
        {
          "key": "exam",
          "label": "Exam"
        },
        {
          "key": "marks_obtained",
          "label": "Obtained"
        },
        {
          "key": "total_marks",
          "label": "Total"
        },
        {
          "key": "grade",
          "label": "Grade",
          "badge": true
        }
      ],
      "fields": [
        {
          "key": "student_id",
          "label": "Student",
          "type": "select",
          "optionsFrom": "students"
        },
        {
          "key": "subject",
          "label": "Subject",
          "type": "select",
          "options": [
            "Mathematics",
            "English",
            "Urdu",
            "Physics",
            "Chemistry",
            "Biology",
            "Science",
            "Computer Science",
            "Islamiat",
            "Pakistan Studies"
          ]
        },
        {
          "key": "exam",
          "label": "Exam",
          "type": "select",
          "options": [
            "Monthly Test",
            "Mid Term",
            "Final Term"
          ]
        },
        {
          "key": "marks_obtained",
          "label": "Marks Obtained",
          "type": "number"
        },
        {
          "key": "total_marks",
          "label": "Total Marks",
          "type": "number"
        }
      ]
    }
  ]
};
const ACCENT = CONFIG.accent === "teal"
  ? { bg: "bg-teal-700", hover: "hover:bg-teal-800", soft: "bg-teal-50 text-teal-800", bar: "bg-teal-600", ring: "focus:ring-teal-600" }
  : { bg: "bg-violet-600", hover: "hover:bg-violet-700", soft: "bg-violet-50 text-violet-800", bar: "bg-violet-500", ring: "focus:ring-violet-500" };
const MAIN_ENTITY = CONFIG.entities[0].key;
const TOKEN_KEY = "auth_token";
const PAGE_SIZE = 10;
const REQUIRED_KEYS = new Set([
  "name", "roll_no", "class_name", "subject", "section", "month",
  "description", "specialization", "date", "time",
]);

const today = () => new Date().toISOString().slice(0, 10);
const fmt = (v, format) => {
  if (format === "currency") return "Rs. " + Number(v || 0).toLocaleString("en-PK");
  if (format === "percent") return `${v}%`;
  return Number(v || 0).toLocaleString("en-PK");
};

let onUnauthorized = null;

async function api(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const res = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (typeof body.detail === "string") msg = body.detail;
      else if (Array.isArray(body.detail)) {
        msg = body.detail.map((e) => e.msg || JSON.stringify(e)).join("; ");
      }
    } catch { /* keep default message */ }
    if (res.status === 401 && !path.includes("/api/auth/login")) {
      localStorage.removeItem(TOKEN_KEY);
      if (onUnauthorized) onUnauthorized();
    }
    throw new Error(msg);
  }
  return res.json();
}

function Icon({ d }) {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}
const ICONS = {
  dashboard: "M4 5a1 1 0 011-1h4v6H5a1 1 0 01-1-1V5zm10-1h5a1 1 0 011 1v4h-6V4zM4 14h6v6H5a1 1 0 01-1-1v-5zm10 0h6v5a1 1 0 01-1 1h-5v-6z",
  users: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 015-3.87m6-1.13a4 4 0 10-4-4m4 4a4 4 0 01-4-4m4 4v.01",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
  check: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  cash: "M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm9 7a3 3 0 100-6 3 3 0 000 6z",
  calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  cap: "M12 3L2 8l10 5 10-5-10-5zM6 10.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-5.5M22 8v6",
  book: "M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2zm0 0v14",
  chart: "M4 20h16M7 20v-6m5 6V9m5 11v-9",
};
const entityIcon = (key) =>
  key === "students" ? ICONS.users
  : key === "teachers" ? ICONS.book
  : key === "classes" ? ICONS.cap
  : key === "attendance" ? ICONS.check
  : key === "fees" ? ICONS.cash
  : key === "results" ? ICONS.chart : ICONS.list;

function Badge({ value }) {
  const v = String(value || "");
  const tone = ["Paid", "Present", "Active", "Completed", "A+", "A", "Both"].includes(v)
    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
    : ["Unpaid", "Absent", "Cancelled", "F"].includes(v)
    ? "bg-red-50 text-red-700 ring-red-200"
    : ["Partial", "Leave", "Scheduled", "Admitted"].includes(v)
    ? "bg-amber-50 text-amber-700 ring-amber-200"
    : "bg-slate-100 text-slate-700 ring-slate-200";
  return (<span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${tone}`}><span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />{v || "-"}</span>);
}

const initials = (name = "") => {
  const parts = String(name).replace(/^(Dr\.|Miss|Sir|Mr\.|Mrs\.)\s+/i, "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

function Avatar({ name, tone, size = "h-9 w-9 text-xs" }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full font-bold ${size} ${tone}`}>
      {initials(name)}
    </span>
  );
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = `w-full rounded-2xl border border-violet-200 bg-violet-50/50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-transparent focus:bg-white focus:ring-2 ${ACCENT.ring}`;

  const submit = async (e) => {
    e.preventDefault();
    if (!username.trim()) { setError("Username is required."); return; }
    if (!password) { setError("Password is required."); return; }
    setBusy(true);
    setError("");
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username: username.trim(), password }),
      });
      localStorage.setItem(TOKEN_KEY, res.access_token);
      onLogin(res.user);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    }
    setBusy(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-violet-100 px-4 py-8 font-sans">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="relative overflow-hidden bg-indigo-700 p-8 text-white sm:p-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-600" />
          <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-indigo-800" />
          <div className="absolute bottom-24 right-10 h-14 w-14 rounded-full bg-amber-400" />
          <div className="relative">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-700">
              <Icon d={ICONS.cap} />
            </div>
            <h1 className="text-2xl font-bold leading-tight">School Management System</h1>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100">
              Students, teachers, classes, attendance, fees and results — everything
              your school office needs in one friendly place.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-indigo-50">
              {["Daily attendance in one click", "Fee collection with paid / pending status", "Exam results with automatic grades"].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[11px] font-bold text-indigo-950">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <form onSubmit={submit} className="p-8 sm:p-10">
          <h2 className="text-xl font-bold text-indigo-950">Welcome back</h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">Sign in to your school office account.</p>
          {error && (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}
          <div className="space-y-4">
            <label className="block text-sm">
              <span className="mb-1.5 block font-semibold text-slate-700">Username</span>
              <input className={input} value={username} autoComplete="username"
                onChange={(e) => setUsername(e.target.value)} placeholder="admin" />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block font-semibold text-slate-700">Password</span>
              <input className={input} type="password" value={password} autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
            </label>
            <button disabled={busy}
              className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
              {busy ? "Signing in..." : "Sign In"}
            </button>
            <p className="text-center text-xs text-slate-400">
              Default login: admin / admin123 (change it in production)
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ dash, go, loading, data }) {
  if (loading && !dash) return <p className="text-slate-500">Loading dashboard...</p>;
  if (!dash) return <p className="text-slate-500">Dashboard data is not available yet.</p>;
  const max = Math.max(1, ...dash.chart.data.map((x) => x.value));
  const students = data.students || [];
  const classes = data.classes || [];
  const recentStudents = [...students].sort((a, b) => b.id - a.id).slice(0, 5);
  const tiles = [
    "bg-violet-100 text-violet-950", "bg-amber-100 text-amber-950", "bg-sky-100 text-sky-950",
    "bg-emerald-100 text-emerald-950", "bg-rose-100 text-rose-950", "bg-cyan-100 text-cyan-950",
  ];
  const chips = [
    "bg-white text-violet-600", "bg-white text-amber-600", "bg-white text-sky-600",
    "bg-white text-emerald-600", "bg-white text-rose-600", "bg-white text-cyan-600",
  ];
  const bars = ["bg-violet-500", "bg-amber-400", "bg-sky-500", "bg-emerald-500", "bg-rose-400", "bg-cyan-500"];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const enrolledIn = (cls) =>
    students.filter((s) => s.class_name === cls.name && s.section === cls.section).length;
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-indigo-700 p-6 text-white shadow-sm sm:p-8">
        <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full bg-violet-600" />
        <div className="absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-indigo-800" />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="min-w-64 flex-1">
            <p className="text-sm font-medium text-indigo-200">
              {new Date().toLocaleDateString("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{greeting}!</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-100">
              {dash.counts.students ?? 0} students, {dash.counts.teachers ?? 0} teachers and{" "}
              {dash.counts.classes ?? 0} classes are on record. Mark today&apos;s attendance
              or check fee collection below.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => go("workflow")}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-indigo-800 shadow-sm hover:bg-violet-50">
                Mark Attendance
              </button>
              <button onClick={() => go("students")}
                className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/40 hover:bg-indigo-500">
                View Students
              </button>
            </div>
          </div>
          <div className="hidden h-28 w-28 items-center justify-center rounded-3xl bg-white/10 lg:flex [&>svg]:h-14 [&>svg]:w-14">
            <Icon d={ICONS.cap} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {CONFIG.entities.map((e, i) => (
          <button key={e.key} onClick={() => go(e.key)}
            className={`rounded-3xl p-5 text-left shadow-sm transition hover:-translate-y-0.5 ${tiles[i % tiles.length]}`}>
            <div className={`mb-4 inline-flex rounded-2xl p-2.5 ${chips[i % chips.length]}`}><Icon d={entityIcon(e.key)} /></div>
            <div className="text-3xl font-bold">{dash.counts[e.key] ?? 0}</div>
            <div className="mt-1 text-sm font-medium opacity-70">Total {e.label}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {dash.sums.map((s) => (
          <div key={s.label} className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wide text-violet-500">{s.label}</div>
            <div className="mt-2 text-2xl font-bold text-indigo-950">{fmt(s.value, s.format)}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm lg:col-span-3">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-indigo-950">{dash.chart.title}</h2>
            <button onClick={() => go("students")} className="text-sm font-semibold text-violet-700 hover:underline">View students</button>
          </div>
          {dash.chart.data.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
          <div className="flex h-52 items-end gap-3 border-b-2 border-violet-100 px-1 sm:gap-5">
            {dash.chart.data.map((row, i) => (
              <div key={row.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-sm font-bold text-indigo-950">{row.value}</span>
                <div className={`w-full max-w-14 rounded-t-2xl ${bars[i % bars.length]}`}
                  style={{ height: `${Math.max(10, (row.value / max) * 78)}%` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-3 px-1 pt-3 sm:gap-5">
            {dash.chart.data.map((row) => (
              <div key={row.label} className="flex-1 truncate text-center text-xs font-medium text-slate-500">{row.label}</div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-indigo-950">Recent Students</h2>
            <button onClick={() => go("students")} className="text-sm font-semibold text-violet-700 hover:underline">View all</button>
          </div>
          {recentStudents.length === 0 && <p className="text-sm text-slate-500">No students yet.</p>}
          <ul className="space-y-1">
            {recentStudents.map((s, i) => (
              <li key={s.id} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 hover:bg-violet-50">
                <Avatar name={s.name} tone={tiles[i % tiles.length]} size="h-11 w-11 text-sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-indigo-950">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.class_name} - Section {s.section}</div>
                </div>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">Roll {s.roll_no}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-indigo-950">Classes &amp; Rooms</h2>
            <p className="text-sm text-slate-500">Class teachers, rooms and how full each class is.</p>
          </div>
          <button onClick={() => go("classes")} className="shrink-0 text-sm font-semibold text-violet-700 hover:underline">View classes</button>
        </div>
        {classes.length === 0 && <p className="text-sm text-slate-500">No classes yet.</p>}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {classes.map((cls, i) => {
            const enrolled = enrolledIn(cls);
            const pct = cls.capacity ? Math.min(100, Math.round((enrolled / cls.capacity) * 100)) : 0;
            return (
              <div key={cls.id} className="rounded-2xl bg-violet-50/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-indigo-950">{cls.name}</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${tiles[i % tiles.length]}`}>Section {cls.section}</span>
                </div>
                <div className="mt-2 text-sm text-slate-600">{cls.class_teacher || "No class teacher"}</div>
                <div className="mt-0.5 text-xs text-slate-500">{cls.room} · Capacity {cls.capacity}</div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                  <div className={`h-full rounded-full ${bars[i % bars.length]}`} style={{ width: `${Math.max(4, pct)}%` }} />
                </div>
                <div className="mt-1.5 text-xs font-medium text-slate-500">{enrolled} of {cls.capacity} seats filled ({pct}%)</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function FieldInput({ field, value, onChange, data }) {
  const cls = `w-full rounded-xl border border-violet-200 bg-violet-50/40 px-3 py-2 text-sm text-slate-900 outline-none focus:border-transparent focus:bg-white focus:ring-2 ${ACCENT.ring}`;
  if (field.type === "select") {
    const options = field.optionsFrom
      ? (data[field.optionsFrom] || []).map((r) => ({ value: r.id, label: r.name }))
      : (field.options || []).map((o) => ({ value: o, label: o }));
    return (
      <select className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} required>
        <option value="">Select {field.label}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  }
  return (
    <input className={cls} type={field.type} value={value ?? ""}
      min={field.type === "number" ? "0" : undefined}
      step={field.type === "number" ? "any" : undefined}
      required={REQUIRED_KEYS.has(field.key)}
      onChange={(e) => onChange(e.target.value)} />
  );
}

function validateForm(entity, form) {
  for (const f of entity.fields) {
    const value = form[f.key];
    if (REQUIRED_KEYS.has(f.key) && (value === "" || value === null || value === undefined)) {
      return `${f.label} is required.`;
    }
    if (f.type === "email" && value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
      return `${f.label} must be a valid email address.`;
    }
    if (f.key === "phone" && value && !/^[0-9+\-\s()]{7,20}$/.test(value)) {
      return `${f.label} must be a valid phone number (7-20 digits, +, - or spaces).`;
    }
    if (f.type === "number" && value !== "" && value !== undefined) {
      const num = Number(value);
      if (Number.isNaN(num)) return `${f.label} must be a number.`;
      if (num < 0) return `${f.label} cannot be negative.`;
      if (f.key === "age" && num > 150) return "Age must be between 0 and 150.";
      if (f.key === "capacity" && (num < 1 || num > 500)) return "Capacity must be between 1 and 500.";
    }
  }
  if (form.paid_amount !== undefined && form.amount !== undefined
      && Number(form.paid_amount || 0) > Number(form.amount || 0)) {
    return "Paid amount cannot be greater than the total amount.";
  }
  if (form.marks_obtained !== undefined && form.total_marks !== undefined
      && Number(form.marks_obtained || 0) > Number(form.total_marks || 0)) {
    return "Marks obtained cannot be greater than total marks.";
  }
  return "";
}

function CrudPage({ entity, rows, data, refresh, notify, loading }) {
  const isMain = entity.key === MAIN_ENTITY;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null); // null=closed, {}=new, row=edit
  const [form, setForm] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  // Server-side pagination / search / sort for the main list.
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [serverRows, setServerRows] = useState([]);
  const [sort, setSort] = useState("id:desc");
  const [listLoading, setListLoading] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!isMain) return undefined;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setListLoading(true);
      try {
        const [sortBy, sortDir] = sort.split(":");
        const params = new URLSearchParams({
          page: String(page), page_size: String(PAGE_SIZE),
          search: query, sort_by: sortBy, sort_dir: sortDir,
        });
        const res = await api(`/api/${entity.key}?${params.toString()}`);
        if (!cancelled) { setServerRows(res.items); setTotal(res.total); }
      } catch (err) {
        if (!cancelled) notify(err.message, true);
      }
      if (!cancelled) setListLoading(false);
    }, 300);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [isMain, entity.key, page, query, sort, reloadKey, notify]);

  const lookupName = (key, id) => (data[key] || []).find((r) => r.id === Number(id))?.name || `#${id}`;
  const cell = (row, col) => {
    if (col.lookup) return lookupName(col.lookup, row[col.key]);
    if (col.format) return fmt(row[col.key], col.format);
    return row[col.key] ?? "-";
  };
  const filterValues = useMemo(
    () => entity.filterBy ? [...new Set(rows.map((r) => r[entity.filterBy]).filter(Boolean))] : [],
    [rows, entity]
  );
  const visible = isMain ? serverRows : rows.filter((row) => {
    if (filter && String(row[entity.filterBy]) !== filter) return false;
    if (!query) return true;
    const hay = entity.columns.map((c) => String(cell(row, c))).join(" ").toLowerCase();
    return hay.includes(query.toLowerCase());
  });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const showLoading = isMain ? listLoading : loading;

  const afterChange = async () => {
    setReloadKey((k) => k + 1);
    await refresh();
  };

  const openForm = (row) => {
    setEditing(row || {});
    setFormError("");
    const initial = {};
    entity.fields.forEach((f) => {
      initial[f.key] = row ? row[f.key] ?? "" : f.type === "date" ? today() : "";
    });
    setForm(initial);
  };

  const submit = async (e) => {
    e.preventDefault();
    const problem = validateForm(entity, form);
    if (problem) { setFormError(problem); return; }
    setBusy(true);
    setFormError("");
    try {
      const payload = { ...form };
      entity.fields.forEach((f) => {
        if (f.type === "number" || f.optionsFrom) payload[f.key] = Number(payload[f.key] || 0);
      });
      if (editing.id) {
        await api(`/api/${entity.key}/${editing.id}`, { method: "PUT", body: JSON.stringify(payload) });
        notify(`${entity.singular} updated successfully.`);
      } else {
        await api(`/api/${entity.key}`, { method: "POST", body: JSON.stringify(payload) });
        notify(`${entity.singular} added successfully.`);
      }
      setEditing(null);
      await afterChange();
    } catch (err) { setFormError(err.message); }
    setBusy(false);
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete this ${entity.singular.toLowerCase()} record? This cannot be undone.`)) return;
    try {
      await api(`/api/${entity.key}/${row.id}`, { method: "DELETE" });
      notify(`${entity.singular} deleted.`);
      await afterChange();
    } catch (err) { notify(err.message, true); }
  };

  const pay = async (row) => {
    try {
      await api(`/api/${entity.key}/${row.id}/pay`, { method: "POST" });
      notify("Payment recorded. Status is now Paid.");
      await afterChange();
    } catch (err) { notify(err.message, true); }
  };

  const exportCsv = async () => {
    setExporting(true);
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const params = query ? `?search=${encodeURIComponent(query)}` : "";
      const res = await fetch(`/api/${entity.key}/export.csv${params}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(`Export failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${entity.key}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      notify(`${entity.label} exported to CSV.`);
    } catch (err) { notify(err.message, true); }
    setExporting(false);
  };

  return (
    <div className="rounded-3xl border border-violet-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-violet-100 px-5 py-4">
        <div className="mr-1">
          <h2 className="text-base font-semibold text-indigo-950">{entity.label}</h2>
          <p className="text-xs text-slate-500">{isMain ? total : visible.length} record(s)</p>
        </div>
        <input value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder={`Search ${entity.label.toLowerCase()}...`}
          className="w-64 rounded-full border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-violet-500" />
        {!isMain && entity.filterBy && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="rounded-full border border-violet-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500">
            <option value="">All {entity.filterBy.replace("_", " ")}</option>
            {filterValues.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        )}
        {isMain && (
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}
            className="rounded-full border border-violet-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500" aria-label="Sort by">
            <option value="id:desc">Newest first</option>
            <option value="id:asc">Oldest first</option>
            <option value="name:asc">Name A-Z</option>
            <option value="name:desc">Name Z-A</option>
          </select>
        )}
        <div className="ml-auto flex gap-2">
          {isMain && (
            <button onClick={exportCsv} disabled={exporting}
              className="rounded-full border border-violet-200 px-4 py-2.5 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-60">
              {exporting ? "Exporting..." : "Export CSV"}
            </button>
          )}
          <button onClick={() => openForm(null)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm text-white ${ACCENT.bg} ${ACCENT.hover}`}>
            + Add {entity.singular}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-violet-100 bg-violet-50 text-violet-900/60 text-xs uppercase tracking-wide">
              {entity.columns.map((c) => <th key={c.key} className="px-5 py-3.5 font-semibold">{c.label}</th>)}
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-50">
            {visible.map((row) => (
              <tr key={row.id} className="hover:bg-violet-50/70">
                {entity.columns.map((c) => (
                  <td key={c.key} className="px-5 py-3.5 text-slate-700">
                    {c.badge ? <Badge value={cell(row, c)} />
                      : c.key === "name" ? (
                        <span className="flex items-center gap-3">
                          <Avatar name={row.name} tone="bg-violet-100 text-violet-700" />
                          <span className="font-medium text-indigo-950">{cell(row, c)}</span>
                        </span>
                      ) : cell(row, c)}
                  </td>
                ))}
                <td className="whitespace-nowrap px-5 py-3.5 text-right">
                  {entity.payAction && row.status !== "Paid" && (
                    <button onClick={() => pay(row)} className="mr-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">Mark Paid</button>
                  )}
                  <button onClick={() => openForm(row)} className="mr-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200 hover:bg-violet-100">Edit</button>
                  <button onClick={() => remove(row)} className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-100">Delete</button>
                </td>
              </tr>
            ))}
            {showLoading && visible.length === 0 && (
              <tr><td colSpan={entity.columns.length + 1} className="px-5 py-12 text-center text-slate-500">
                Loading {entity.label.toLowerCase()}...
              </td></tr>
            )}
            {!showLoading && visible.length === 0 && (
              <tr><td colSpan={entity.columns.length + 1} className="px-5 py-12 text-center text-slate-500">
                {query
                  ? `No ${entity.label.toLowerCase()} match "${query}". Try a different search.`
                  : `No records yet. Click "Add ${entity.singular}" to create one.`}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isMain && (
        <div className="flex flex-wrap items-center gap-3 border-t border-violet-100 px-5 py-3.5 text-sm text-slate-600">
          <span>Page {page} of {totalPages} ({total} record(s))</span>
          <div className="ml-auto flex gap-2">
            <button disabled={page <= 1 || listLoading} onClick={() => setPage(page - 1)}
              className="rounded-full border border-violet-200 px-4 py-1.5 font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50">
              Previous
            </button>
            <button disabled={page >= totalPages || listLoading} onClick={() => setPage(page + 1)}
              className="rounded-full border border-violet-200 px-4 py-1.5 font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50">
              Next
            </button>
          </div>
        </div>
      )}

      {editing !== null && (
        <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-indigo-950/50 backdrop-blur-[2px] p-4">
          <form onSubmit={submit} className="mt-10 w-full max-w-lg rounded-3xl bg-white p-7 shadow-xl" noValidate>
            <h3 className="mb-5 text-lg font-bold text-indigo-950">
              {editing.id ? `Edit ${entity.singular}` : `Add ${entity.singular}`}
            </h3>
            {formError && (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</div>
            )}
            <div className="grid grid-cols-2 gap-4">
              {entity.fields.map((f) => (
                <label key={f.key} className="block text-sm">
                  <span className="mb-1 block font-medium text-slate-700">
                    {f.label}{REQUIRED_KEYS.has(f.key) ? " *" : ""}
                  </span>
                  <FieldInput field={f} value={form[f.key]} data={data}
                    onChange={(v) => { setForm({ ...form, [f.key]: v }); setFormError(""); }} />
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)}
                className="rounded-full border border-violet-200 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-violet-50">Cancel</button>
              <button disabled={busy} className={`rounded-full px-5 py-2 text-sm font-semibold shadow-sm text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
                {busy ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function AttendanceWorkflow({ data, refresh, notify }) {
  const [date, setDate] = useState(today());
  const [classFilter, setClassFilter] = useState("");
  const [marks, setMarks] = useState({});
  const [busy, setBusy] = useState(false);
  const students = (data.students || []).filter((s) => !classFilter || s.class_name === classFilter);
  const classes = [...new Set((data.students || []).map((s) => s.class_name))];

  useEffect(() => {
    const existing = {};
    (data.attendance || []).filter((a) => a.date === date)
      .forEach((a) => { existing[a.student_id] = a.status; });
    setMarks(existing);
  }, [date, data.attendance]);

  const statusOf = (id) => marks[id] || "Present";
  const counts = students.reduce((acc, s) => {
    acc[statusOf(s.id)] = (acc[statusOf(s.id)] || 0) + 1; return acc;
  }, {});

  const save = async () => {
    if (students.length === 0) { notify("No students to mark attendance for.", true); return; }
    setBusy(true);
    try {
      const records = students.map((s) => ({ student_id: s.id, status: statusOf(s.id) }));
      const res = await api("/api/attendance/mark", {
        method: "POST", body: JSON.stringify({ date, records }),
      });
      notify(`Attendance saved for ${res.saved} student(s) on ${res.date}.`);
      await refresh();
    } catch (err) { notify(err.message, true); }
    setBusy(false);
  };

  return (
    <div className="rounded-3xl border border-violet-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-violet-100 px-5 py-4">
        <label className="text-sm text-slate-600">Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="ml-2 rounded-full border border-violet-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500" />
        </label>
        <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}
          className="rounded-full border border-violet-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500">
          <option value="">All Classes</option>
          {classes.map((c) => <option key={c}>{c}</option>)}
        </select>
        <span className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700 ring-1 ring-emerald-200">Present: {counts.Present || 0}</span>
          <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-700 ring-1 ring-red-200">Absent: {counts.Absent || 0}</span>
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700 ring-1 ring-amber-200">Leave: {counts.Leave || 0}</span>
        </span>
        <button onClick={save} disabled={busy}
          className={`ml-auto rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
          {busy ? "Saving..." : "Save Attendance"}
        </button>
      </div>
      <ul className="divide-y divide-violet-50">
        {students.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
            <Avatar name={s.name} tone="bg-violet-100 text-violet-700" />
            <div className="min-w-52">
              <div className="text-sm font-semibold text-indigo-950">{s.name}</div>
              <div className="text-xs text-slate-500">{s.class_name} - {s.section} | Roll {s.roll_no}</div>
            </div>
            <div className="ml-auto flex gap-1 rounded-full bg-violet-50 p-1">
              {["Present", "Absent", "Leave"].map((st) => (
                <button key={st} onClick={() => setMarks({ ...marks, [s.id]: st })}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                    statusOf(s.id) === st
                      ? st === "Present" ? "bg-emerald-600 text-white"
                        : st === "Absent" ? "bg-red-600 text-white" : "bg-amber-500 text-white"
                      : "text-slate-600 hover:bg-white"}`}>
                  {st}
                </button>
              ))}
            </div>
          </li>
        ))}
        {students.length === 0 && <li className="px-5 py-12 text-center text-slate-500">No students found.</li>}
      </ul>
    </div>
  );
}

function HospitalWorkflow({ data, refresh, notify }) {
  const [appt, setAppt] = useState({ patient_id: "", doctor_id: "", date: today(), time: "10:00", reason: "" });
  const [bill, setBill] = useState({ patient_id: "", doctor_id: "", lab: 0, medicine: 0, other: 0 });
  const [busy, setBusy] = useState("");
  const doctor = (data.doctors || []).find((x) => x.id === Number(bill.doctor_id));
  const total = Number(doctor?.fee || 0) + Number(bill.lab || 0) + Number(bill.medicine || 0) + Number(bill.other || 0);
  const input = "w-full rounded-xl border border-violet-200 bg-violet-50/40 px-3 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-violet-500";
  const people = (key) => (data[key] || []).map((r) => <option key={r.id} value={r.id}>{r.name}</option>);

  const book = async (e) => {
    e.preventDefault();
    if (!appt.patient_id || !appt.doctor_id) { notify("Please select a patient and a doctor.", true); return; }
    setBusy("book");
    try {
      await api("/api/appointments", {
        method: "POST",
        body: JSON.stringify({ ...appt, patient_id: Number(appt.patient_id), doctor_id: Number(appt.doctor_id), status: "Scheduled" }),
      });
      notify("Appointment booked successfully.");
      setAppt({ ...appt, reason: "" });
      await refresh();
    } catch (err) { notify(err.message, true); }
    setBusy("");
  };

  const generate = async (e) => {
    e.preventDefault();
    if (!bill.patient_id) { notify("Please select a patient.", true); return; }
    if (total <= 0) { notify("Add at least one charge before generating a bill.", true); return; }
    const parts = [];
    if (doctor) parts.push(`Consultation (${doctor.name}) Rs. ${Number(doctor.fee).toLocaleString()}`);
    if (Number(bill.lab)) parts.push(`Lab tests Rs. ${Number(bill.lab).toLocaleString()}`);
    if (Number(bill.medicine)) parts.push(`Medicines Rs. ${Number(bill.medicine).toLocaleString()}`);
    if (Number(bill.other)) parts.push(`Other charges Rs. ${Number(bill.other).toLocaleString()}`);
    setBusy("bill");
    try {
      await api("/api/bills", {
        method: "POST",
        body: JSON.stringify({
          patient_id: Number(bill.patient_id),
          description: parts.join(" + ") || "Hospital charges",
          amount: total, paid_amount: 0, date: today(),
        }),
      });
      notify(`Bill generated: ${fmt(total, "currency")}. Collect payment from the Billing page.`);
      await refresh();
    } catch (err) { notify(err.message, true); }
    setBusy("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={book} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-base font-semibold text-slate-900">Book Appointment</h2>
        <p className="mb-5 text-sm text-slate-500">Choose a patient and doctor, then pick a date and time.</p>
        <div className="space-y-4">
          <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Patient *</span>
            <select required className={input} value={appt.patient_id} onChange={(e) => setAppt({ ...appt, patient_id: e.target.value })}>
              <option value="">Select patient</option>{people("patients")}</select></label>
          <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Doctor *</span>
            <select required className={input} value={appt.doctor_id} onChange={(e) => setAppt({ ...appt, doctor_id: e.target.value })}>
              <option value="">Select doctor</option>{people("doctors")}</select></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Date *</span>
              <input required type="date" className={input} value={appt.date} onChange={(e) => setAppt({ ...appt, date: e.target.value })} /></label>
            <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Time *</span>
              <input required type="time" className={input} value={appt.time} onChange={(e) => setAppt({ ...appt, time: e.target.value })} /></label>
          </div>
          <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Reason for Visit</span>
            <input className={input} value={appt.reason} onChange={(e) => setAppt({ ...appt, reason: e.target.value })} placeholder="e.g. Fever and cough" /></label>
          <button disabled={busy === "book"}
            className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold shadow-sm text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
            {busy === "book" ? "Booking..." : "Book Appointment"}
          </button>
        </div>
      </form>

      <form onSubmit={generate} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-base font-semibold text-slate-900">Generate Bill</h2>
        <p className="mb-5 text-sm text-slate-500">Consultation fee is taken from the selected doctor automatically.</p>
        <div className="space-y-4">
          <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Patient *</span>
            <select required className={input} value={bill.patient_id} onChange={(e) => setBill({ ...bill, patient_id: e.target.value })}>
              <option value="">Select patient</option>{people("patients")}</select></label>
          <label className="block text-sm"><span className="mb-1 block font-medium text-slate-700">Doctor (consultation)</span>
            <select className={input} value={bill.doctor_id} onChange={(e) => setBill({ ...bill, doctor_id: e.target.value })}>
              <option value="">No consultation</option>{people("doctors")}</select></label>
          <div className="grid grid-cols-3 gap-4">
            {[["lab", "Lab Tests (Rs.)"], ["medicine", "Medicines (Rs.)"], ["other", "Other (Rs.)"]].map(([k, label]) => (
              <label key={k} className="block text-sm"><span className="mb-1 block font-medium text-slate-700">{label}</span>
                <input type="number" min="0" className={input} value={bill[k]}
                  onChange={(e) => setBill({ ...bill, [k]: e.target.value })} /></label>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
            <span className="text-sm font-medium text-slate-600">Total Bill</span>
            <span className="text-lg font-semibold text-slate-900">{fmt(total, "currency")}</span>
          </div>
          <button disabled={busy === "bill"}
            className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold shadow-sm text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
            {busy === "bill" ? "Generating..." : "Generate Bill"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("dashboard");
  const [data, setData] = useState({});
  const [dash, setDash] = useState(null);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const notify = useCallback((message, isError = false) => {
    setToast({ message, isError });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setData({});
    setDash(null);
    setView("dashboard");
  }, []);

  useEffect(() => {
    onUnauthorized = () => { setUser(null); setData({}); setDash(null); };
    return () => { onUnauthorized = null; };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [dashboard, ...lists] = await Promise.all([
        api("/api/dashboard"),
        ...CONFIG.entities.map((e) => api(`/api/${e.key}?page=1&page_size=100`)),
      ]);
      setDash(dashboard);
      const next = {};
      CONFIG.entities.forEach((e, i) => { next[e.key] = lists[i].items || []; });
      setData(next);
      setError("");
    } catch (err) {
      if (localStorage.getItem(TOKEN_KEY)) {
        setError("Cannot reach the backend API. Make sure the FastAPI server is running on port 8000, then refresh.");
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) { setCheckingAuth(false); return; }
    api("/api/auth/me")
      .then((me) => { setUser(me); setCheckingAuth(false); })
      .catch(() => { setCheckingAuth(false); });
  }, []);

  useEffect(() => { if (user) refresh(); }, [user, refresh]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-violet-100 font-sans text-violet-700">
        Loading...
      </div>
    );
  }
  if (!user) {
    return <LoginPage onLogin={(loggedInUser) => setUser(loggedInUser)} />;
  }

  const activeEntity = CONFIG.entities.find((e) => e.key === view);
  const heading = view === "dashboard" ? "Dashboard"
    : view === "workflow" ? CONFIG.workflowLabel : activeEntity?.label;

  const navItem = (key, label, icon) => (
    <button key={key} onClick={() => setView(key)}
      className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
        view === key ? "bg-violet-600 text-white shadow-sm" : "text-slate-600 hover:bg-violet-50 hover:text-violet-800"}`}>
      <Icon d={icon} />{label}
    </button>
  );

  return (
    <div className="min-h-screen bg-violet-50 font-sans text-slate-900">
      <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-white">
                <Icon d={ICONS.cap} />
              </div>
              <div>
                <div className="text-base font-bold leading-tight text-indigo-950">{CONFIG.title}</div>
                <div className="text-xs text-slate-500">{CONFIG.subtitle}</div>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2.5">
              <span className="hidden text-sm text-slate-500 xl:block">
                {new Date().toLocaleDateString("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </span>
              <button onClick={refresh} disabled={loading}
                className="rounded-full border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-60">
                {loading ? "Refreshing..." : "Refresh"}
              </button>
              <span className="hidden items-center gap-2 rounded-full bg-violet-50 py-1 pl-1 pr-3 sm:flex">
                <Avatar name={user.username} tone="bg-violet-600 text-white" size="h-8 w-8 text-xs" />
                <span className="text-sm font-semibold text-indigo-950">{user.username}</span>
              </span>
              <button onClick={logout}
                className="rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-100">
                Logout
              </button>
            </div>
          </div>
          <nav className="flex gap-1.5 overflow-x-auto pb-3">
            {navItem("dashboard", "Dashboard", ICONS.dashboard)}
            {CONFIG.entities.map((e) => navItem(e.key, e.label, entityIcon(e.key)))}
            <span className="mx-1 hidden w-px shrink-0 bg-violet-100 sm:block" />
            {navItem("workflow", CONFIG.workflowLabel, ICONS.check)}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-indigo-950">{heading}</h1>
          <p className="mt-0.5 text-sm text-slate-500">{CONFIG.subtitle}</p>
        </div>
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}
        {view === "dashboard" && <Dashboard dash={dash} go={setView} loading={loading} data={data} />}
        {activeEntity && (
          <CrudPage key={activeEntity.key} entity={activeEntity} rows={data[activeEntity.key] || []}
            data={data} refresh={refresh} notify={notify} loading={loading} />
        )}
        {view === "workflow" && (CONFIG.workflow === "attendance"
          ? <AttendanceWorkflow data={data} refresh={refresh} notify={notify} />
          : <HospitalWorkflow data={data} refresh={refresh} notify={notify} />)}
      </main>

      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
          toast.isError ? "bg-red-600" : "bg-indigo-700"}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
