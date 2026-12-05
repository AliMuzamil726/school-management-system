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
  : { bg: "bg-indigo-700", hover: "hover:bg-indigo-800", soft: "bg-indigo-50 text-indigo-800", bar: "bg-indigo-600", ring: "focus:ring-indigo-600" };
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
};
const entityIcon = (key) =>
  key.includes("fee") || key.includes("bill") ? ICONS.cash
  : key.includes("attendance") || key.includes("result") ? ICONS.check
  : key.includes("appointment") ? ICONS.calendar
  : key.includes("class") ? ICONS.list : ICONS.users;

function Badge({ value }) {
  const v = String(value || "");
  const tone = ["Paid", "Present", "Active", "Completed", "A+", "A", "Both"].includes(v)
    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
    : ["Unpaid", "Absent", "Cancelled", "F"].includes(v)
    ? "bg-red-50 text-red-700 ring-red-200"
    : ["Partial", "Leave", "Scheduled", "Admitted"].includes(v)
    ? "bg-amber-50 text-amber-700 ring-amber-200"
    : "bg-slate-100 text-slate-700 ring-slate-200";
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${tone}`}>{v || "-"}</span>;
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = `w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-transparent focus:ring-2 ${ACCENT.ring}`;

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
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 font-sans">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-lg text-base font-bold text-white ${ACCENT.bg}`}>
            {CONFIG.short.slice(0, 1)}
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight text-slate-900">{CONFIG.title}</h1>
            <p className="text-sm text-slate-500">Sign in to continue</p>
          </div>
        </div>
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}
        <div className="space-y-4">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Username</span>
            <input className={input} value={username} autoComplete="username"
              onChange={(e) => setUsername(e.target.value)} placeholder="admin" />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Password</span>
            <input className={input} type="password" value={password} autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
          </label>
          <button disabled={busy}
            className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
            {busy ? "Signing in..." : "Sign In"}
          </button>
          <p className="text-center text-xs text-slate-400">
            Default login: admin / admin123 (change it in production)
          </p>
        </div>
      </form>
    </div>
  );
}

function Dashboard({ dash, go, loading }) {
  if (loading && !dash) return <p className="text-slate-500">Loading dashboard...</p>;
  if (!dash) return <p className="text-slate-500">Dashboard data is not available yet.</p>;
  const max = Math.max(1, ...dash.chart.data.map((x) => x.value));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {CONFIG.entities.map((e) => (
          <button key={e.key} onClick={() => go(e.key)}
            className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-slate-300">
            <div className={`mb-3 inline-flex rounded-lg p-2 ${ACCENT.soft}`}><Icon d={entityIcon(e.key)} /></div>
            <div className="text-3xl font-semibold text-slate-900">{dash.counts[e.key] ?? 0}</div>
            <div className="mt-1 text-sm text-slate-500">Total {e.label}</div>
          </button>
        ))}
        {dash.sums.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-2xl font-semibold text-slate-900">{fmt(s.value, s.format)}</div>
            <div className="mt-1 text-sm text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
          <h2 className="mb-5 text-base font-semibold text-slate-900">{dash.chart.title}</h2>
          {dash.chart.data.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
          <div className="space-y-3">
            {dash.chart.data.map((row) => (
              <div key={row.label} className="flex items-center gap-3 text-sm">
                <span className="w-44 shrink-0 truncate text-slate-600">{row.label}</span>
                <div className="h-6 flex-1 rounded bg-slate-100">
                  <div className={`flex h-6 items-center justify-end rounded pr-2 text-xs font-semibold text-white ${ACCENT.bar}`}
                    style={{ width: `${Math.max(8, (row.value / max) * 100)}%` }}>{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold text-slate-900">{dash.recent.title}</h2>
          {dash.recent.items.length === 0 && <p className="text-sm text-slate-500">No records yet.</p>}
          <ul className="divide-y divide-slate-100">
            {dash.recent.items.map((item, i) => (
              <li key={i} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="text-sm font-medium text-slate-900">{item.title}</div>
                  <div className="text-xs text-slate-500">{item.subtitle}</div>
                </div>
                <Badge value={item.meta} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function FieldInput({ field, value, onChange, data }) {
  const cls = `w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-transparent focus:ring-2 ${ACCENT.ring}`;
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
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
        <input value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder={`Search ${entity.label.toLowerCase()}...`}
          className="w-64 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-400" />
        {!isMain && entity.filterBy && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none">
            <option value="">All {entity.filterBy.replace("_", " ")}</option>
            {filterValues.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        )}
        {isMain && (
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none" aria-label="Sort by">
            <option value="id:desc">Newest first</option>
            <option value="id:asc">Oldest first</option>
            <option value="name:asc">Name A-Z</option>
            <option value="name:desc">Name Z-A</option>
          </select>
        )}
        <span className="text-sm text-slate-500">
          {isMain ? `${total} record(s)` : `${visible.length} record(s)`}
        </span>
        <div className="ml-auto flex gap-2">
          {isMain && (
            <button onClick={exportCsv} disabled={exporting}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60">
              {exporting ? "Exporting..." : "Export CSV"}
            </button>
          )}
          <button onClick={() => openForm(null)}
            className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${ACCENT.bg} ${ACCENT.hover}`}>
            + Add {entity.singular}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              {entity.columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                {entity.columns.map((c) => (
                  <td key={c.key} className="px-4 py-3 text-slate-700">
                    {c.badge ? <Badge value={cell(row, c)} /> : cell(row, c)}
                  </td>
                ))}
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {entity.payAction && row.status !== "Paid" && (
                    <button onClick={() => pay(row)} className="mr-3 font-medium text-emerald-700 hover:underline">Mark Paid</button>
                  )}
                  <button onClick={() => openForm(row)} className="mr-3 font-medium text-slate-700 hover:underline">Edit</button>
                  <button onClick={() => remove(row)} className="font-medium text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {showLoading && visible.length === 0 && (
              <tr><td colSpan={entity.columns.length + 1} className="px-4 py-10 text-center text-slate-500">
                Loading {entity.label.toLowerCase()}...
              </td></tr>
            )}
            {!showLoading && visible.length === 0 && (
              <tr><td colSpan={entity.columns.length + 1} className="px-4 py-10 text-center text-slate-500">
                {query
                  ? `No ${entity.label.toLowerCase()} match "${query}". Try a different search.`
                  : `No records yet. Click "Add ${entity.singular}" to create one.`}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isMain && (
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
          <span>Page {page} of {totalPages} ({total} record(s))</span>
          <div className="ml-auto flex gap-2">
            <button disabled={page <= 1 || listLoading} onClick={() => setPage(page - 1)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
              Previous
            </button>
            <button disabled={page >= totalPages || listLoading} onClick={() => setPage(page + 1)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
              Next
            </button>
          </div>
        </div>
      )}

      {editing !== null && (
        <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4">
          <form onSubmit={submit} className="mt-10 w-full max-w-lg rounded-xl bg-white p-6 shadow-xl" noValidate>
            <h3 className="mb-5 text-lg font-semibold text-slate-900">
              {editing.id ? `Edit ${entity.singular}` : `Add ${entity.singular}`}
            </h3>
            {formError && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</div>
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
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
              <button disabled={busy} className={`rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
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
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
        <label className="text-sm text-slate-600">Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="ml-2 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">All Classes</option>
          {classes.map((c) => <option key={c}>{c}</option>)}
        </select>
        <span className="text-sm text-slate-500">
          Present: {counts.Present || 0} | Absent: {counts.Absent || 0} | Leave: {counts.Leave || 0}
        </span>
        <button onClick={save} disabled={busy}
          className={`ml-auto rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
          {busy ? "Saving..." : "Save Attendance"}
        </button>
      </div>
      <ul className="divide-y divide-slate-100">
        {students.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <div className="min-w-52">
              <div className="text-sm font-medium text-slate-900">{s.name}</div>
              <div className="text-xs text-slate-500">{s.class_name} - {s.section} | Roll {s.roll_no}</div>
            </div>
            <div className="ml-auto flex overflow-hidden rounded-lg border border-slate-300">
              {["Present", "Absent", "Leave"].map((st) => (
                <button key={st} onClick={() => setMarks({ ...marks, [s.id]: st })}
                  className={`px-4 py-1.5 text-sm font-medium ${
                    statusOf(s.id) === st
                      ? st === "Present" ? "bg-emerald-600 text-white"
                        : st === "Absent" ? "bg-red-600 text-white" : "bg-amber-500 text-white"
                      : "bg-white text-slate-600 hover:bg-slate-50"}`}>
                  {st}
                </button>
              ))}
            </div>
          </li>
        ))}
        {students.length === 0 && <li className="px-4 py-10 text-center text-slate-500">No students found.</li>}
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
  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600";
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
      <form onSubmit={book} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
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
            className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
            {busy === "book" ? "Booking..." : "Book Appointment"}
          </button>
        </div>
      </form>

      <form onSubmit={generate} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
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
            className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60 ${ACCENT.bg} ${ACCENT.hover}`}>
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
      <div className="flex min-h-screen items-center justify-center bg-slate-50 font-sans text-slate-500">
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
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
        view === key ? "bg-slate-800 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
      <Icon d={icon} />{label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="border-b border-slate-200 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white ${ACCENT.bg}`}>
              {CONFIG.short.slice(0, 1)}
            </div>
            <div>
              <div className="text-sm font-semibold leading-tight">{CONFIG.title}</div>
              <div className="text-xs text-slate-500">{CONFIG.short} Admin Panel</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItem("dashboard", "Dashboard", ICONS.dashboard)}
          {CONFIG.entities.map((e) => navItem(e.key, e.label, entityIcon(e.key)))}
          <div className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Workflow</div>
          {navItem("workflow", CONFIG.workflowLabel, ICONS.check)}
        </nav>
        <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500">
          <div className="mb-2">Signed in as <span className="font-medium text-slate-700">{user.username}</span></div>
          <button onClick={logout}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Logout
          </button>
          <div className="mt-3">Local SQLite database<br />FastAPI + React</div>
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <h1 className="text-xl font-semibold">{heading}</h1>
              <p className="text-sm text-slate-500">{CONFIG.subtitle}</p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden text-sm text-slate-500 sm:block">
                {new Date().toLocaleDateString("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </span>
              <button onClick={refresh} disabled={loading}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60">
                {loading ? "Refreshing..." : "Refresh"}
              </button>
              <button onClick={logout}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 md:hidden">
                Logout
              </button>
            </div>
          </div>
          <nav className="mt-3 flex gap-2 overflow-x-auto md:hidden">
            {["dashboard", ...CONFIG.entities.map((e) => e.key), "workflow"].map((key) => (
              <button key={key} onClick={() => setView(key)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${
                  view === key ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                {key === "dashboard" ? "Dashboard" : key === "workflow" ? CONFIG.workflowLabel
                  : CONFIG.entities.find((e) => e.key === key).label}
              </button>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-8">
          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}
          {view === "dashboard" && <Dashboard dash={dash} go={setView} loading={loading} />}
          {activeEntity && (
            <CrudPage key={activeEntity.key} entity={activeEntity} rows={data[activeEntity.key] || []}
              data={data} refresh={refresh} notify={notify} loading={loading} />
          )}
          {view === "workflow" && (CONFIG.workflow === "attendance"
            ? <AttendanceWorkflow data={data} refresh={refresh} notify={notify} />
            : <HospitalWorkflow data={data} refresh={refresh} notify={notify} />)}
        </main>
      </div>

      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${
          toast.isError ? "bg-red-600" : "bg-emerald-600"}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
