"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Inbox,
  CheckSquare,
  Calendar,
  TrendingUp,
  Search,
  ArrowUpDown,
  Download,
  Eye,
  Trash2,
  Check,
  RotateCcw,
  Reply,
  LogOut,
  Lock,
  Loader2,
  Mail,
  X,
  User,
  Clock,
  Globe,
  Terminal,
} from "lucide-react";

interface MessageType {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  time: string;
  status: "unread" | "read" | "replied";
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

interface StatsType {
  total: number;
  unread: number;
  replied: number;
  today: number;
  thisMonth: number;
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard state
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [stats, setStats] = useState<StatsType>({
    total: 0,
    unread: 0,
    replied: 0,
    today: 0,
    thisMonth: 0,
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read" | "replied">("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Modal State
  const [selectedMessage, setSelectedMessage] = useState<MessageType | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<string | null>(null);

  // Toast State
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  // Check auth session on load
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Fetch stats as a simple probe. If it returns 200, we are logged in.
        const res = await fetch("/api/admin/stats");
        if (res.ok) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      } catch {
        setIsLoggedIn(false);
      }
    };
    checkSession();
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  }, []);

  const fetchMessages = useCallback(async () => {
    try {
      const query = new URLSearchParams({
        search,
        filter,
        sort,
      }).toString();
      const res = await fetch(`/api/admin/messages?${query}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  }, [search, filter, sort]);

  const fetchDashboardData = useCallback(async () => {
    setIsLoadingData(true);
    await Promise.all([fetchStats(), fetchMessages()]);
    setIsLoadingData(false);
  }, [fetchStats, fetchMessages]);

  // Fetch stats and messages if logged in
  useEffect(() => {
    if (isLoggedIn === true) {
      fetchDashboardData();
    }
  }, [isLoggedIn, fetchDashboardData]);

  // Separate trigger for search with slight debounce
  useEffect(() => {
    if (isLoggedIn !== true) return;
    const delayDebounce = setTimeout(() => {
      fetchMessages();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [isLoggedIn, search, fetchMessages]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();
      setIsLoggingIn(false);

      if (res.ok && data.success) {
        setIsLoggedIn(true);
        showToast("success", "Logged in successfully!");
      } else {
        setLoginError(data.message || "Invalid credentials.");
      }
    } catch {
      setIsLoggingIn(false);
      setLoginError("Failed to authenticate. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setIsLoggedIn(false);
      setMessages([]);
      setStats({ total: 0, unread: 0, replied: 0, today: 0, thisMonth: 0 });
      showToast("success", "Logged out successfully!");
    } catch {
      showToast("error", "Failed to logout.");
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: "unread" | "read" | "replied") => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setMessages((prev) =>
          prev.map((msg) => (msg._id === id ? { ...msg, status: newStatus } : msg))
        );
        fetchStats();
        showToast("success", `Marked message as ${newStatus}`);
        if (selectedMessage && selectedMessage._id === id) {
          setSelectedMessage((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      } else {
        showToast("error", "Failed to update status.");
      }
    } catch {
      showToast("error", "Error updating status.");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setMessages((prev) => prev.filter((msg) => msg._id !== id));
        fetchStats();
        setDeleteConfirmationId(null);
        setSelectedMessage(null);
        showToast("success", "Message deleted successfully.");
      } else {
        showToast("error", "Failed to delete message.");
      }
    } catch {
      showToast("error", "Error deleting message.");
    }
  };

  const handleOpenMessage = (msg: MessageType) => {
    setSelectedMessage(msg);
    if (msg.status === "unread") {
      handleUpdateStatus(msg._id, "read");
    }
  };

  const handleExportCSV = () => {
    if (!messages.length) {
      showToast("error", "No messages to export.");
      return;
    }
    const headers = ["Name", "Email", "Subject", "Message", "Date", "Time", "Status", "IP Address", "User Agent"];
    const rows = messages.map((m) => [
      m.name,
      m.email,
      m.subject,
      m.message,
      m.date,
      m.time,
      m.status,
      m.ipAddress || "",
      m.userAgent || "",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `recruiter_messages_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("success", "CSV file exported successfully!");
  };

  if (isLoggedIn === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 size={36} className="animate-spin text-accent-primary" />
          <p className="text-sm font-mono tracking-widest text-gray-500">Checking credentials session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 font-sans pb-12 relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-600/5 blur-[120px]" />

      {/* Sleek Toast Alerts */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-8 right-8 z-50 flex items-center space-x-3 rounded-xl border p-4 shadow-2xl backdrop-blur-md max-w-sm text-white ${
              toast.type === "success" ? "bg-slate-900/90 border-emerald-500/30" : "bg-slate-900/90 border-rose-500/30"
            }`}
            role="alert"
          >
            {toast.type === "success" ? (
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <Check size={14} />
              </div>
            ) : (
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-400">
                <X size={14} />
              </div>
            )}
            <div className="text-xs sm:text-sm font-semibold tracking-wide">{toast.message}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoggedIn ? (
        /* ==================== LOGIN SCREEN ==================== */
        <div className="flex min-h-screen items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md rounded-2xl border border-gray-800 bg-slate-900/40 p-8 backdrop-blur-md shadow-2xl space-y-6"
          >
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
                <Lock size={22} />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-white mt-4">Admin Dashboard Login</h1>
              <p className="text-xs text-gray-400">Enter your credentials to manage recruiter communications.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-800 bg-slate-950 pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all"
                    placeholder="shreeshridhar79@gmail.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-800 bg-slate-950 pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all"
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              {loginError && (
                <div className="flex items-center space-x-2 text-xs font-medium text-rose-500 bg-rose-500/10 p-3 rounded-lg border border-rose-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary py-3 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-all disabled:opacity-50"
              >
                {isLoggingIn ? <Loader2 size={16} className="animate-spin" /> : null}
                <span>{isLoggingIn ? "Logging in..." : "Access Dashboard"}</span>
              </button>
            </form>
          </motion.div>
        </div>
      ) : (
        /* ==================== DASHBOARD PANEL ==================== */
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-900 pb-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Recruiter Dashboard
                <span className="rounded-full bg-accent-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-accent-secondary border border-accent-secondary/20">
                  Secure Admin Mode
                </span>
              </h1>
              <p className="text-sm text-gray-400 mt-1">Manage, screen, and organize direct communications from visitors.</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 rounded-xl border border-gray-800 bg-slate-900/50 hover:bg-slate-900 px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white shadow-sm transition-all focus:outline-none"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Stats Aggregates */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: "Total Messages", val: stats.total, icon: MessageSquare, color: "text-accent-primary bg-accent-primary/10 border-accent-primary/20" },
              { label: "Unread Messages", val: stats.unread, icon: Inbox, color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
              { label: "Replied Messages", val: stats.replied, icon: CheckSquare, color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
              { label: "Today's Messages", val: stats.today, icon: Calendar, color: "text-pink-400 bg-pink-400/10 border-pink-400/20" },
              { label: "This Month", val: stats.thisMonth, icon: TrendingUp, color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-gray-800 bg-slate-900/20 p-5 backdrop-blur-sm flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stat.label}</span>
                  <div className={`rounded-lg p-2 border ${stat.color}`}>
                    <stat.icon size={16} />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{stat.val}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Filters, Search & Table Operations */}
          <div className="rounded-2xl border border-gray-800 bg-slate-900/20 p-6 backdrop-blur-sm space-y-6">
            <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  placeholder="Search by name, email, or subject..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-gray-800 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-accent-primary focus:border-transparent transition-all placeholder-gray-600"
                />
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Sort selector */}
                <div className="flex items-center space-x-1.5 rounded-xl border border-gray-800 bg-slate-950 px-3 py-2 text-xs text-gray-400">
                  <ArrowUpDown size={14} />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as "newest" | "oldest")}
                    className="bg-transparent text-gray-300 focus:outline-none cursor-pointer"
                  >
                    <option value="newest" className="bg-slate-950">Newest First</option>
                    <option value="oldest" className="bg-slate-950">Oldest First</option>
                  </select>
                </div>

                {/* Status Filter */}
                <div className="flex items-center space-x-1 rounded-xl border border-gray-800 bg-slate-950 p-1">
                  {(["all", "unread", "read", "replied"] as const).map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFilter(opt)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                        filter === opt ? "bg-accent-primary text-white" : "text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {/* CSV Exporter */}
                <button
                  onClick={handleExportCSV}
                  className="flex items-center space-x-1.5 rounded-xl border border-gray-800 bg-slate-950 hover:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-gray-300 hover:text-white transition-all shadow-sm"
                >
                  <Download size={14} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Messages Table & Responsive List */}
            {isLoadingData ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-3">
                <Loader2 size={32} className="animate-spin text-accent-primary" />
                <p className="text-xs text-gray-500 font-mono">Syncing messages...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-2 border border-dashed border-gray-800 rounded-xl">
                <Inbox size={32} className="text-gray-600" />
                <h3 className="text-sm font-bold text-gray-300">No Messages Found</h3>
                <p className="text-xs text-gray-500 max-w-xs">
                  There are no recruiter inquiries matching your filter or search query.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-gray-900 rounded-xl">
                <table className="w-full border-collapse text-left text-sm text-gray-400">
                  <thead className="bg-slate-950 text-xs font-semibold uppercase tracking-wider text-gray-500 font-mono border-b border-gray-900">
                    <tr>
                      <th className="px-6 py-4">Sender</th>
                      <th className="px-6 py-4">Subject</th>
                      <th className="px-6 py-4">Message Preview</th>
                      <th className="px-6 py-4">Received</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-900 bg-slate-900/10">
                    {messages.map((msg) => (
                      <motion.tr
                        key={msg._id}
                        layoutId={msg._id}
                        className={`hover:bg-slate-900/30 transition-colors group ${
                          msg.status === "unread" ? "text-white font-medium bg-white/[0.01]" : ""
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-gray-200">{msg.name}</span>
                            <span className="text-xs text-gray-500">{msg.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="truncate max-w-[150px] inline-block">{msg.subject}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="truncate max-w-[200px] text-xs text-gray-500">
                            {msg.message}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col text-xs">
                            <span>{msg.date}</span>
                            <span className="text-[10px] text-gray-500">{msg.time}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                              msg.status === "unread"
                                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                                : msg.status === "replied"
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-blue-500/10 border-blue-500/30 text-blue-400"
                            }`}
                          >
                            {msg.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            <button
                              onClick={() => handleOpenMessage(msg)}
                              className="rounded-lg p-1.5 text-gray-500 hover:text-white hover:bg-slate-800 transition-colors"
                              title="View Full Message"
                            >
                              <Eye size={16} />
                            </button>
                            {msg.status !== "replied" ? (
                              <button
                                onClick={() => handleUpdateStatus(msg._id, "replied")}
                                className="rounded-lg p-1.5 text-gray-500 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
                                title="Mark as Replied"
                              >
                                <Reply size={16} />
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUpdateStatus(msg._id, "read")}
                                className="rounded-lg p-1.5 text-gray-500 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                                title="Mark as Read Only"
                              >
                                <RotateCcw size={16} />
                              </button>
                            )}
                            <button
                              onClick={() => setDeleteConfirmationId(msg._id)}
                              className="rounded-lg p-1.5 text-gray-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                              title="Delete Message"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== VIEW DETAILS MODAL ==================== */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-800 bg-slate-900 p-6 sm:p-8 shadow-2xl backdrop-blur-md flex flex-col gap-6"
            >
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-accent-secondary">
                    Recruiter Inquiry Details
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedMessage.subject}</h2>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="rounded-lg border border-gray-800 bg-slate-950 p-1.5 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Grid Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-gray-800/60 bg-slate-950/50 p-4 text-xs font-medium">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <User size={14} className="text-gray-500" />
                    <span className="font-bold text-gray-200">{selectedMessage.name}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                    <Mail size={14} className="text-gray-500" />
                    <a href={`mailto:${selectedMessage.email}`} className="underline">{selectedMessage.email}</a>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Clock size={14} className="text-gray-500" />
                    <span>{selectedMessage.date} at {selectedMessage.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <CheckSquare size={14} className="text-gray-500" />
                    <span className="capitalize">{selectedMessage.status}</span>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">Message Text</h4>
                <div className="rounded-xl border border-gray-800 bg-slate-950 p-5 text-sm text-gray-300 leading-relaxed max-h-[220px] overflow-y-auto whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Technical Footnotes */}
              <div className="flex flex-col gap-2 rounded-lg bg-gray-950/20 p-3 text-[10px] text-gray-500 font-mono border border-gray-900/50">
                <div className="flex items-center space-x-1">
                  <Globe size={10} />
                  <span>IP Address: {selectedMessage.ipAddress || "Unknown"}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Terminal size={10} />
                  <span className="truncate">Browser Details: {selectedMessage.userAgent || "Unknown"}</span>
                </div>
              </div>

              {/* Action Operations */}
              <div className="flex justify-between items-center mt-2 pt-4 border-t border-gray-900">
                <button
                  onClick={() => setDeleteConfirmationId(selectedMessage._id)}
                  className="flex items-center space-x-1 text-xs font-semibold text-rose-500 hover:text-rose-400 hover:bg-rose-500/5 px-3.5 py-2 rounded-xl transition-all"
                >
                  <Trash2 size={14} />
                  <span>Delete Inquiry</span>
                </button>

                <div className="flex space-x-2">
                  {selectedMessage.status !== "replied" && (
                    <button
                      onClick={() => handleUpdateStatus(selectedMessage._id, "replied")}
                      className="flex items-center space-x-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-400 transition-all"
                    >
                      <Reply size={14} />
                      <span>Mark Replied</span>
                    </button>
                  )}
                  {selectedMessage.status === "unread" ? (
                    <button
                      onClick={() => handleUpdateStatus(selectedMessage._id, "read")}
                      className="flex items-center space-x-1 rounded-xl bg-gray-800 hover:bg-gray-700 px-4 py-2 text-xs font-semibold text-white transition-all"
                    >
                      <Check size={14} />
                      <span>Mark Read</span>
                    </button>
                  ) : selectedMessage.status === "read" ? (
                    <button
                      onClick={() => handleUpdateStatus(selectedMessage._id, "unread")}
                      className="flex items-center space-x-1 rounded-xl bg-gray-800 hover:bg-gray-700 px-4 py-2 text-xs font-semibold text-white transition-all"
                    >
                      <Inbox size={14} />
                      <span>Mark Unread</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== DELETE CONFIRMATION MODAL ==================== */}
      <AnimatePresence>
        {deleteConfirmationId && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirmationId(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm rounded-2xl border border-gray-800 bg-slate-900 p-6 shadow-2xl text-center space-y-4"
            >
              <h3 className="text-base font-bold text-white">Permanently Delete Inquiry?</h3>
              <p className="text-xs text-gray-400 leading-normal">
                This action is destructive and cannot be undone. The message will be removed from your database.
              </p>
              <div className="flex justify-center space-x-3 pt-2">
                <button
                  onClick={() => setDeleteConfirmationId(null)}
                  className="rounded-xl border border-gray-800 bg-slate-950 px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteMessage(deleteConfirmationId)}
                  className="rounded-xl bg-rose-500 hover:bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-all shadow-md"
                >
                  Delete Message
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
