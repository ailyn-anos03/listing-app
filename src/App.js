import React, { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);

  const [darkMode, setDarkMode] = useState(false);
  const [selectedDate, setSelectedDate] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim() || !date || !time) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        date,
        time,
        completed: false
      }
    ]);

    setTask("");
    setDate("");
    setTime("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // 📊 Progress
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const progress = total === 0 ? 0 : (done / total) * 100;

  // 📅 Filter
  const filteredTasks =
    selectedDate === "all"
      ? tasks
      : tasks.filter((t) => t.date === selectedDate);

  // 🔽 Sort
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "az":
        return a.text.localeCompare(b.text);
      case "date":
        return a.date.localeCompare(b.date);
      case "time":
        return a.time.localeCompare(b.time);
      case "done":
        return b.completed - a.completed;
      case "pending":
        return a.completed - b.completed;
      default:
        return 0;
    }
  });

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const d = i + 1;
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  });

  const theme = darkMode ? dark : light;

  return (
    <div style={theme.page}>
      <div style={theme.card}>

        {/* HEADER */}
        <div style={theme.header}>
          <h1 style={theme.title}>Tasks</h1>

          <button
            style={theme.toggleBtn}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* COUNTER */}
        <div style={theme.counter}>
          {done}/{total} completed
        </div>

        {/* PROGRESS */}
        <div style={theme.progressBar}>
          <div
            style={{
              ...theme.progressFill,
              width: `${progress}%`
            }}
          />
        </div>

        {/* INPUT */}
        <input
          style={theme.input}
          placeholder="New task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <div style={theme.row}>
          <input
            type="date"
            style={theme.smallInput}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            style={theme.smallInput}
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button style={theme.addBtn} onClick={addTask}>
            +
          </button>
        </div>

        {/* SORT */}
        <div style={theme.sortRow}>
          <select
            style={theme.select}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date">Sort by Date</option>
            <option value="time">Sort by Time</option>
            <option value="az">A → Z</option>
            <option value="done">Completed First</option>
            <option value="pending">Pending First</option>
          </select>
        </div>

        {/* CALENDAR */}
        <div style={theme.calendar}>
          <button
            style={{
              ...theme.dayBtn,
              background: selectedDate === "all" ? "#111" : "transparent",
              color: selectedDate === "all" ? "#fff" : theme.text
            }}
            onClick={() => setSelectedDate("all")}
          >
            All
          </button>

          {calendarDays.map((d) => (
            <button
              key={d}
              style={{
                ...theme.dayBtn,
                background: selectedDate === d ? "#111" : "transparent",
                color: selectedDate === d ? "#fff" : theme.text
              }}
              onClick={() => setSelectedDate(d)}
            >
              {new Date(d).getDate()}
            </button>
          ))}
        </div>

        {/* TASKS */}
        <div style={theme.list}>
          {sortedTasks.map((t) => (
            <div key={t.id} style={theme.item}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t.id)}
              />

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    fontSize: "14px"
                  }}
                >
                  {t.text}
                </div>
                <div style={theme.subText}>
                  {t.date} • {t.time}
                </div>
              </div>

              <button
                style={theme.deleteBtn}
                onClick={() => deleteTask(t.id)}
              >
                ×
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* LIGHT THEME */
const light = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f6f7fb",
    fontFamily: "Arial"
  },
  card: {
    width: 380,
    background: "#fff",
    padding: 20,
    borderRadius: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
  },
  header: { display: "flex", justifyContent: "space-between" },
  title: { fontSize: 20, margin: 0 },
  toggleBtn: { border: "none", background: "transparent", fontSize: 18 },
  counter: { fontSize: 12, color: "#666", marginTop: 5 },

  progressBar: { height: 5, background: "#eee", borderRadius: 10, margin: "10px 0" },
  progressFill: { height: "100%", background: "#111", borderRadius: 10 },

  input: { width: "95%", padding: 10, borderRadius: 10, border: "1px solid #eee" },
  row: { display: "flex", gap: 6, marginTop: 10 },

  smallInput: { flex: 1, padding: 8, borderRadius: 20, border: "1px solid #eee" },
  addBtn: { width: 40, border: "none", background: "#111", color: "#fff", borderRadius: 8 },

  sortRow: { marginTop: 10 },
  select: { width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ddd" },

  calendar: { display: "flex", gap: 5, overflowX: "auto", margin: "10px 0" },
  dayBtn: { border: "1px solid #ddd", padding: "5px 8px", borderRadius: 6, fontSize: 12 },

  list: { display: "flex", flexDirection: "column", gap: 10 },
  item: { display: "flex", gap: 10, alignItems: "center" },
  subText: { fontSize: 11, color: "#888" },
  deleteBtn: { border: "none", background: "transparent", fontSize: 18, color: "#999" },
  text: "#111"
};

/* DARK THEME */
const dark = {
  ...light,
  page: { ...light.page, background: "#0f0f0f", color: "#fff" },
  card: { ...light.card, background: "#1a1a1a", color: "#fff" },
  counter: { color: "#aaa" },
  progressBar: { ...light.progressBar, background: "#333" },
  dayBtn: { ...light.dayBtn, border: "1px solid #333", color: "#fff" },
  subText: { fontSize: 11, color: "#aaa" }
};

export default App;