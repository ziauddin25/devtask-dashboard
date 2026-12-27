import { useMemo, useState } from "react";

import {
  CheckCircle,
  Clock,
  ListTodo,
  Plus,
} from "lucide-react";

import { useTasks } from "./hooks/useTasks";

import StatCard from "./components/StatCard";
// import SearchBar from "./components/SearchBar";
// import FilterBar from "./components/FilterBar";
// import Pagination from "./components/Pagination";
// import Loading from "./components/Loading";
// import EmptyState from "./components/EmptyState";
// import TaskForm from "./components/TaskForm";

import type {
  Task,
  TaskFormData,
  TaskStatus,
} from "./types/task";

import "./App.css";

export default function App() {
  const { tasks, setTasks, loading, error } = useTasks();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TaskStatus | "all">("all");

  const [currentPage, setCurrentPage] = useState(1);

  const [showForm, setShowForm] = useState(false);

  const itemsPerPage = 5;

  // Search + Filtering
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "all" || task.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, status]);

  // Pagination
  const totalPages = Math.ceil(
    filteredTasks.length / itemsPerPage
  );

  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const completed = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  // Add Task
  function handleAddTask(data: TaskFormData) {
    const newTask: Task = {
      ...data,
      id: Date.now(),
      status: "pending",
    };

    setTasks((prev) => [newTask, ...prev]);

    setShowForm(false);
    setCurrentPage(1);
    setStatus("all");
    setSearch("");
  }

  function handleStatusChange(
    id: number,
    newStatus: TaskStatus
  ) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>DevTask</h1>
          <p>Manage your work efficiently.</p>
        </div>

        <button onClick={() => setShowForm(!showForm)}>
          <Plus size={18} />
          Add Task
        </button>
      </header>

      <section className="stats-grid">
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon={<ListTodo />}
          color="#e0e7ff"
        />

        <StatCard
          title="Completed"
          value={completed}
          icon={<CheckCircle />}
          color="#dcfce7"
        />

        <StatCard
          title="Pending"
          value={pending}
          icon={<Clock />}
          color="#fef3c7"
        />
      </section>
    </main>
  );
}