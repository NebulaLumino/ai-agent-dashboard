"use client";

import { useState, useEffect } from "react";

interface Task {
  id: string;
  name: string;
  status: "running" | "pending" | "done" | "error";
  agent: string;
  startedAt: string;
  duration: string;
  tokens: number;
}

interface Agent {
  id: string;
  name: string;
  emoji: string;
  status: "active" | "idle" | "error";
  tasksCompleted: number;
  currentTask: string;
  uptime: string;
}

const AGENTS: Agent[] = [
  { id: "orchestrator", name: "Orchestrator", emoji: "🎛️", status: "active", tasksCompleted: 1, currentTask: "Task 201 — Agent Orchestrator", uptime: "2h 15m" },
  { id: "builder", name: "Builder Agent", emoji: "🔨", status: "active", tasksCompleted: 6, currentTask: "Task 208 — Agent Dashboard", uptime: "4h 32m" },
  { id: "researcher", name: "Researcher", emoji: "🔍", status: "idle", tasksCompleted: 14, currentTask: "Waiting for next task", uptime: "6h 10m" },
  { id: "deployer", name: "Deployer", emoji: "🚀", status: "active", tasksCompleted: 24, currentTask: "Deploying to Vercel", uptime: "3h 45m" },
];

const MOCK_TASKS: Task[] = [
  { id: "T201", name: "AI Agent Orchestrator", status: "done", agent: "Builder", startedAt: "10:54 AM", duration: "—", tokens: 4800 },
  { id: "T202", name: "AI Memory Manager", status: "done", agent: "Builder", startedAt: "11:04 AM", duration: "—", tokens: 3200 },
  { id: "T203", name: "AI RAG Knowledge Base", status: "done", agent: "Builder", startedAt: "11:14 AM", duration: "—", tokens: 5600 },
  { id: "T204", name: "AI Local Model Server", status: "done", agent: "Builder", startedAt: "11:24 AM", duration: "—", tokens: 2900 },
  { id: "T205", name: "AI Code Interpreter", status: "done", agent: "Builder", startedAt: "11:34 AM", duration: "—", tokens: 4100 },
  { id: "T206", name: "AI Multimodal Analyzer", status: "done", agent: "Builder", startedAt: "11:44 AM", duration: "—", tokens: 3800 },
  { id: "T207", name: "AI Voice Interface", status: "done", agent: "Builder", startedAt: "11:54 AM", duration: "—", tokens: 2600 },
  { id: "T208", name: "AI Agent Dashboard", status: "running", agent: "Builder", startedAt: "12:04 PM", duration: "building...", tokens: 800 },
  { id: "T209", name: "AI Data Agent", status: "pending", agent: "—", startedAt: "—", duration: "—", tokens: 0 },
  { id: "T210", name: "AI Observability Panel", status: "pending", agent: "—", startedAt: "—", duration: "—", tokens: 0 },
];

const MEMORY_STATS = { entries: 47, searchesToday: 23, avgRelevance: 8.1 };
const CYCLE_STATS = { cycle: 8, totalTasks: 220, completed: 207, remaining: 13, pct: 94 };

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; text: string; dot: string }> = {
    active: { bg: "bg-emerald-500/20", text: "text-emerald-300", dot: "bg-emerald-400 animate-pulse" },
    running: { bg: "bg-blue-500/20", text: "text-blue-300", dot: "bg-blue-400 animate-pulse" },
    idle: { bg: "bg-slate-500/20", text: "text-slate-400", dot: "bg-slate-500" },
    done: { bg: "bg-emerald-500/20", text: "text-emerald-300", dot: "bg-emerald-400" },
    pending: { bg: "bg-amber-500/20", text: "text-amber-300", dot: "bg-amber-400" },
    error: { bg: "bg-red-500/20", text: "text-red-300", dot: "bg-red-400" },
  };
  const s = map[status] || map.idle;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState<"overview" | "agents" | "tasks">("overview");

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const totalTokens = tasks.reduce((s, t) => s + t.tokens, 0);
  const completedTasks = tasks.filter((t) => t.status === "done").length;

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90 sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📊</span>
            <div>
              <h1 className="text-white font-bold text-lg">Agent Dashboard</h1>
              <p className="text-slate-500 text-xs">Nova's AI fleet · Live monitoring</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-mono text-sm">{time.toLocaleTimeString()}</p>
              <p className="text-slate-500 text-xs">Pacific Time</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="System online" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-white/5 rounded-xl p-1 border border-white/10 w-fit">
          {([["overview","📊 Overview"],["agents","🤖 Agents"],["tasks","📋 Tasks"]] as const).map(([tab,label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab===tab?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: "Active Agents", value: AGENTS.filter(a => a.status==="active").length, sub: `of ${AGENTS.length} total`, emoji: "🤖", color: "text-emerald-300" },
                { label: "Tasks Completed", value: completedTasks, sub: "Cycle 8", emoji: "✅", color: "text-blue-300" },
                { label: "Total Tokens Used", value: totalTokens.toLocaleString(), sub: "DeepSeek API", emoji: "🔢", color: "text-purple-300" },
                { label: "Cycle Progress", value: `${CYCLE_STATS.pct}%`, sub: `${CYCLE_STATS.completed}/${CYCLE_STATS.totalTasks} total`, emoji: "🌀", color: "text-amber-300" },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{kpi.emoji}</span>
                    <span className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</span>
                  </div>
                  <p className="text-white font-semibold text-sm">{kpi.label}</p>
                  <p className="text-slate-500 text-xs">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Cycle Progress Bar */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-white font-bold text-sm">Cycle 8 Progress</p>
                <p className="text-indigo-300 text-sm font-semibold">{CYCLE_STATS.completed}/{CYCLE_STATS.totalTasks} tasks</p>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all" style={{ width: `${CYCLE_STATS.pct}%` }} />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-slate-500 text-xs">Task 201</span>
                <span className="text-slate-500 text-xs">Task 220</span>
              </div>
            </div>

            {/* Memory & Token Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-white font-bold text-sm">🧠 Memory Stats</p>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Stored entries</span><span className="text-emerald-300 text-xs font-semibold">{MEMORY_STATS.entries}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Searches today</span><span className="text-blue-300 text-xs font-semibold">{MEMORY_STATS.searchesToday}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Avg relevance</span><span className="text-purple-300 text-xs font-semibold">{MEMORY_STATS.avgRelevance}/10</span></div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-white font-bold text-sm">💰 API Costs (Est.)</p>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Total tokens</span><span className="text-amber-300 text-xs font-semibold">{totalTokens.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Est. cost @ $0.001/1K</span><span className="text-emerald-300 text-xs font-semibold">${(totalTokens * 0.000001).toFixed(4)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Avg per task</span><span className="text-blue-300 text-xs font-semibold">{Math.round(totalTokens/completedTasks).toLocaleString()}</span></div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-white font-bold text-sm">🚀 Deployment Stats</p>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Apps deployed</span><span className="text-emerald-300 text-xs font-semibold">{completedTasks}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Avg deploy time</span><span className="text-blue-300 text-xs font-semibold">~33s</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Platform</span><span className="text-purple-300 text-xs font-semibold">Vercel</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Agents Tab */}
        {activeTab === "agents" && (
          <div className="grid grid-cols-2 gap-4">
            {AGENTS.map((agent) => (
              <div key={agent.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{agent.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-white font-bold text-sm">{agent.name}</p>
                      <StatusBadge status={agent.status} />
                    </div>
                    <p className="text-slate-500 text-xs">Uptime: {agent.uptime}</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Current task</span><span className="text-slate-200 text-xs text-right max-w-xs truncate">{agent.currentTask}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400 text-xs">Tasks completed</span><span className="text-indigo-300 text-xs font-semibold">{agent.tasksCompleted}</span></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-12 gap-2 px-5 py-3 bg-white/5 border-b border-white/10">
              {["Task","Name","Agent","Status","Started","Duration","Tokens"].map((h,i) => (
                <p key={h} className={`text-xs text-slate-400 font-semibold uppercase tracking-wide ${i===1?"col-span-4":""}`}>{h}</p>
              ))}
            </div>
            {tasks.map((task, i) => (
              <div key={task.id} className={`grid grid-cols-12 gap-2 px-5 py-3 items-center border-b border-white/5 ${i%2===0?"":"bg-white/[0.02]"}`}>
                <p className="text-indigo-300 text-xs font-mono font-semibold">{task.id}</p>
                <p className="col-span-4 text-slate-200 text-xs truncate pr-4">{task.name}</p>
                <p className="text-slate-400 text-xs">{task.agent}</p>
                <div><StatusBadge status={task.status} /></div>
                <p className="text-slate-500 text-xs">{task.startedAt}</p>
                <p className="text-slate-500 text-xs">{task.duration}</p>
                <p className="text-slate-400 text-xs">{task.tokens > 0 ? task.tokens.toLocaleString() : "—"}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-center text-xs text-slate-600 pb-8 mt-4">Agent Dashboard · Nova · Cycle 8 · {time.toLocaleDateString()}</p>
    </main>
  );
}
