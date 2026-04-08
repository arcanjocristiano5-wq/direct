import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  PlusCircle, 
  Link as LinkIcon, 
  BrainCircuit, 
  Video, 
  Clock, 
  Send, 
  BarChart3, 
  ScrollText, 
  AlertCircle,
  Power,
  Pause,
  Youtube,
  Instagram,
  Music2,
  ChevronRight,
  Zap,
  Bot,
  Repeat,
  Cpu,
  HardDrive,
  Thermometer,
  Activity,
  Globe,
  Users,
  TrendingUp,
  MousePointer2,
  Calendar,
  Plus,
  Trash2,
  CheckCircle2,
  Wallet,
  Coins,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";

// --- Types ---

interface Channel {
  id: string;
  name: string;
  niche: string;
  platform: "YouTube" | "TikTok" | "Instagram";
  connected: boolean;
  status: "ESCALAR" | "OTIMIZAR" | "TESTAR" | "PARAR" | "PENDING";
  lastAnalysis?: string;
  strategy?: string;
}

interface Metrics {
  totalViews: number;
  avgRetention: string;
  activeWorkers: number;
  growthRate: string;
  chartData: { name: string; views: number; engagement: number; retention: number }[];
  platformDistribution: { name: string; value: number; color: string }[];
}

interface SystemStats {
  cpu: number;
  ram: number;
  disk: number;
  temp: number;
  uptime: string;
  network: {
    in: string;
    out: string;
  };
}

interface Schedule {
  id: string;
  time: string;
  day: string;
  platform: string;
  status: string;
  type: "AI" | "Manual" | "Analysis";
}

interface AIBudget {
  id: string;
  name: string;
  tokensUsed: number;
  balance: number;
  costPer1k: number;
  type: "cloud" | "local";
}

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [systemActive, setSystemActive] = useState(false);
  const [systemBusy, setSystemBusy] = useState(false);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [systemStats, setSystemStats] = useState<SystemStats | null>(null);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [aiBudgets, setAiBudgets] = useState<AIBudget[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchStatus();
    fetchChannels();
    fetchMetrics();
    fetchSystemStats();
    fetchSchedules();
    fetchAiBudgets();
    fetchLogs();
    
    const interval = setInterval(() => {
      fetchLogs();
      fetchMetrics();
      fetchSystemStats();
      fetchSchedules();
      fetchAiBudgets();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchStatus = async () => {
    const res = await fetch("/api/status");
    const data = await res.json();
    setSystemActive(data.active);
    setSystemBusy(data.busy);
  };

  const fetchChannels = async () => {
    const res = await fetch("/api/channels");
    const data = await res.json();
    setChannels(data);
  };

  const fetchMetrics = async () => {
    const res = await fetch("/api/metrics");
    const data = await res.json();
    setMetrics(data);
  };

  const fetchSystemStats = async () => {
    const res = await fetch("/api/system-stats");
    const data = await res.json();
    setSystemStats(data);
  };

  const fetchSchedules = async () => {
    const res = await fetch("/api/schedules");
    const data = await res.json();
    setSchedules(data);
  };

  const fetchAiBudgets = async () => {
    const res = await fetch("/api/ai-budgets");
    const data = await res.json();
    setAiBudgets(data);
  };

  const fetchLogs = async () => {
    const res = await fetch("/api/logs");
    const data = await res.json();
    setLogs(data);
  };

  const toggleSystem = async () => {
    setLoading(true);
    const endpoint = systemActive ? "/api/pause" : "/api/activate";
    await fetch(endpoint, { method: "POST" });
    await fetchStatus();
    await fetchLogs();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[#0f0f12] border-r border-white/5 z-50 hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-white">DirectAdmin</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")} 
          />
          
          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Gestão</p>
          </div>
          <NavItem 
            icon={<PlusCircle size={20} />} 
            label="Canais" 
            active={activeTab === "channels"} 
            onClick={() => setActiveTab("channels")} 
          />
          <NavItem 
            icon={<LinkIcon size={20} />} 
            label="Conexões" 
            active={activeTab === "connections"} 
            onClick={() => setActiveTab("connections")} 
          />

          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Inteligência IA</p>
          </div>
          <NavItem 
            icon={<BrainCircuit size={20} />} 
            label="Estratégia IA" 
            active={activeTab === "strategy"} 
            onClick={() => setActiveTab("strategy")} 
          />
          <NavItem 
            icon={<Bot size={20} />} 
            label="Modo Auto" 
            active={activeTab === "automation"} 
            onClick={() => setActiveTab("automation")} 
          />

          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Produção</p>
          </div>
          <NavItem 
            icon={<Video size={20} />} 
            label="Gerar Vídeo" 
            active={activeTab === "production"} 
            onClick={() => setActiveTab("production")} 
          />
          <NavItem 
            icon={<Send size={20} />} 
            label="Postagem" 
            active={activeTab === "posting"} 
            onClick={() => setActiveTab("posting")} 
          />

          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Monitoramento</p>
          </div>
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="Métricas" 
            active={activeTab === "metrics"} 
            onClick={() => setActiveTab("metrics")} 
          />
          <NavItem 
            icon={<ScrollText size={20} />} 
            label="Logs IA" 
            active={activeTab === "logs"} 
            onClick={() => setActiveTab("logs")} 
          />
          <NavItem 
            icon={<Activity size={20} />} 
            label="Hardware" 
            active={activeTab === "hardware"} 
            onClick={() => setActiveTab("hardware")} 
          />
          <NavItem 
            icon={<Wallet size={20} />} 
            label="Finanças" 
            active={activeTab === "budget"} 
            onClick={() => setActiveTab("budget")} 
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={toggleSystem}
            disabled={loading}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300",
              systemActive 
                ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20" 
                : "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20"
            )}
          >
            {systemActive ? <Pause size={18} /> : <Power size={18} />}
            {systemActive ? "PAUSAR SISTEMA" : "ATIVAR SISTEMA"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 p-8 min-h-screen">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white capitalize">{activeTab}</h2>
            <p className="text-slate-400 text-sm">Bem-vindo ao centro de comando de automação.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#16161a] border border-white/5 rounded-full">
              <div className={cn("w-2 h-2 rounded-full animate-pulse", systemActive ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-red-500")} />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">
                {systemActive ? "Sistema Online" : "Sistema Offline"}
              </span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "dashboard" && <DashboardView metrics={metrics} channels={channels} setActiveTab={setActiveTab} />}
            {activeTab === "channels" && <ChannelsView channels={channels} onRefresh={fetchChannels} />}
            {activeTab === "connections" && <ConnectionsView channels={channels} onRefresh={fetchChannels} />}
            {activeTab === "strategy" && <StrategyView channels={channels} systemActive={systemActive} onRefresh={fetchChannels} />}
            {activeTab === "logs" && <LogsView logs={logs} />}
            {activeTab === "hardware" && <HardwareView stats={systemStats} />}
            {activeTab === "metrics" && <MetricsView metrics={metrics} />}
            {activeTab === "posting" && <PostingView schedules={schedules} systemBusy={systemBusy} onRefresh={fetchSchedules} />}
            {activeTab === "budget" && <BudgetView budgets={aiBudgets} onRefresh={fetchAiBudgets} />}
            {/* Other views would be implemented similarly */}
            {["automation", "production"].includes(activeTab) && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Zap className="text-slate-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">Módulo em Desenvolvimento</h3>
                <p className="text-slate-400 max-w-md mt-2">Este recurso faz parte do pipeline futuro e será desbloqueado em breve.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- Sub-Views ---

function DashboardView({ metrics, channels, setActiveTab }: { metrics: Metrics | null, channels: Channel[], setActiveTab: (t: string) => void }) {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Views" value={metrics?.totalViews.toLocaleString() || "0"} change="+12.5%" icon={<Youtube className="text-red-500" />} />
        <StatCard label="Retenção Média" value={metrics?.avgRetention || "0%"} change="+2.1%" icon={<BarChart3 className="text-indigo-500" />} />
        <StatCard label="Workers Ativos" value={metrics?.activeWorkers.toString() || "0"} change="Estável" icon={<Zap className="text-amber-500" />} />
        <StatCard label="Crescimento" value={metrics?.growthRate || "0%"} change="+5.4%" icon={<Zap className="text-emerald-500" />} />
      </div>

      {/* DirectAdmin Style Grid */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Acesso Rápido</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          <AdminCard icon={<PlusCircle />} label="Novo Canal" onClick={() => setActiveTab("channels")} color="indigo" />
          <AdminCard icon={<LinkIcon />} label="Conectar" onClick={() => setActiveTab("connections")} color="blue" />
          <AdminCard icon={<BrainCircuit />} label="Estratégia IA" onClick={() => setActiveTab("strategy")} color="purple" />
          <AdminCard icon={<Video />} label="Gerar Vídeo" onClick={() => setActiveTab("production")} color="pink" />
          <AdminCard icon={<Clock />} label="Horários" onClick={() => setActiveTab("automation")} color="amber" />
          <AdminCard icon={<Send />} label="Postar Agora" onClick={() => setActiveTab("posting")} color="emerald" />
          <AdminCard icon={<Repeat />} label="Auto Post" onClick={() => setActiveTab("automation")} color="cyan" />
          <AdminCard icon={<BarChart3 />} label="Métricas" onClick={() => setActiveTab("metrics")} color="rose" />
          <AdminCard icon={<ScrollText />} label="Logs IA" onClick={() => setActiveTab("logs")} color="slate" />
          <AdminCard icon={<AlertCircle />} label="Alertas" onClick={() => {}} color="orange" />
        </div>
      </section>

      {/* Recent Channels */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Canais Recentes</h3>
          <button onClick={() => setActiveTab("channels")} className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            Ver todos <ChevronRight size={14} />
          </button>
        </div>
        <div className="bg-[#111115] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Canal</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Plataforma</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status IA</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Conexão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {channels.slice(0, 5).map((channel) => (
                <tr key={channel.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{channel.name}</div>
                    <div className="text-xs text-slate-500">{channel.niche}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {channel.platform === "YouTube" && <Youtube size={16} className="text-red-500" />}
                      {channel.platform === "TikTok" && <Music2 size={16} className="text-white" />}
                      {channel.platform === "Instagram" && <Instagram size={16} className="text-pink-500" />}
                      <span className="text-sm">{channel.platform}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={channel.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      channel.connected ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                    )}>
                      {channel.connected ? "Conectado" : "Pendente"}
                    </div>
                  </td>
                </tr>
              ))}
              {channels.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500 italic">
                    Nenhum canal criado ainda. Comece criando um novo canal.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function ChannelsView({ channels, onRefresh }: { channels: Channel[], onRefresh: () => void }) {
  const [name, setName] = useState("");
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState<"YouTube" | "TikTok" | "Instagram">("YouTube");
  const [loading, setLoading] = useState(false);

  const createChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/channels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, niche, platform }),
    });
    setName("");
    setNiche("");
    onRefresh();
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6 sticky top-8">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <PlusCircle className="text-indigo-500" /> Novo Canal
          </h3>
          <form onSubmit={createChannel} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Nome do Canal</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#16161a] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                placeholder="Ex: Tech Insights"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Nicho</label>
              <input 
                type="text" 
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full bg-[#16161a] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                placeholder="Ex: Tecnologia, Culinária..."
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Plataforma</label>
              <div className="grid grid-cols-3 gap-2">
                {(["YouTube", "TikTok", "Instagram"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={cn(
                      "py-2 rounded-lg text-xs font-bold border transition-all",
                      platform === p 
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                        : "bg-[#16161a] border-white/5 text-slate-400 hover:border-white/10"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
            >
              CRIAR CANAL
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {channels.map((channel) => (
            <div key={channel.id} className="bg-[#111115] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-indigo-500/10 transition-colors">
                  {channel.platform === "YouTube" && <Youtube className="text-red-500" />}
                  {channel.platform === "TikTok" && <Music2 className="text-white" />}
                  {channel.platform === "Instagram" && <Instagram className="text-pink-500" />}
                </div>
                <StatusBadge status={channel.status} />
              </div>
              <h4 className="text-lg font-bold text-white">{channel.name}</h4>
              <p className="text-sm text-slate-500 mb-6">{channel.niche}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", channel.connected ? "bg-emerald-500" : "bg-amber-500")} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    {channel.connected ? "Conectado" : "Desconectado"}
                  </span>
                </div>
                <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">Detalhes</button>
              </div>
            </div>
          ))}
          {channels.length === 0 && (
            <div className="col-span-2 py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
              <p className="text-slate-500 italic">Nenhum canal encontrado.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConnectionsView({ channels, onRefresh }: { channels: Channel[], onRefresh: () => void }) {
  const connect = async (id: string) => {
    await fetch(`/api/channels/${id}/connect`, { method: "POST" });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <LinkIcon className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Gerenciador de Conexões</h3>
          <p className="text-sm text-slate-400">Vincule seus canais às plataformas para permitir a postagem automática.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((channel) => (
          <div key={channel.id} className="bg-[#111115] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                {channel.platform === "YouTube" && <Youtube size={16} className="text-red-500" />}
                {channel.platform === "TikTok" && <Music2 size={16} className="text-white" />}
                {channel.platform === "Instagram" && <Instagram size={16} className="text-pink-500" />}
              </div>
              <h4 className="font-bold text-white">{channel.name}</h4>
            </div>
            
            {channel.connected ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Vinculado</span>
                </div>
                <button className="text-[10px] font-bold text-slate-500 hover:text-red-400 uppercase tracking-widest">Desconectar</button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">Este canal ainda não está vinculado à conta {channel.platform}.</p>
                <button 
                  onClick={() => connect(channel.id)}
                  className="w-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold py-3 rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <LinkIcon size={14} /> CONECTAR {channel.platform.toUpperCase()}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function StrategyView({ channels, systemActive, onRefresh }: { channels: Channel[], systemActive: boolean, onRefresh: () => void }) {
  const [loading, setLoading] = useState<string | null>(null);

  const analyze = async (id: string) => {
    setLoading(id);
    await fetch(`/api/channels/${id}/analyze`, { method: "POST" });
    await onRefresh();
    setLoading(null);
  };

  const generateStrategy = async (id: string) => {
    setLoading(id);
    await fetch(`/api/channels/${id}/strategy`, { method: "POST" });
    await onRefresh();
    setLoading(null);
  };

  if (!systemActive) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-[#111115] border border-white/5 rounded-3xl">
        <AlertCircle className="w-12 h-12 text-amber-500 mb-4" />
        <h3 className="text-xl font-bold text-white">Sistema Desativado</h3>
        <p className="text-slate-400 max-w-md mt-2 mb-6">A Inteligência Artificial requer que o sistema esteja ATIVADO para processar dados e gerar estratégias.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {channels.map((channel) => (
          <div key={channel.id} className="bg-[#111115] border border-white/5 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                  {channel.platform === "YouTube" && <Youtube className="text-red-500" />}
                  {channel.platform === "TikTok" && <Music2 className="text-white" />}
                  {channel.platform === "Instagram" && <Instagram className="text-pink-500" />}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{channel.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={channel.status} />
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                      Última análise: {channel.lastAnalysis ? new Date(channel.lastAnalysis).toLocaleTimeString() : "Nunca"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => analyze(channel.id)}
                  disabled={loading === channel.id}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-xl border border-white/10 transition-all flex items-center gap-2"
                >
                  {loading === channel.id ? "Processando..." : <><BarChart3 size={14} /> ANALISAR CANAL</>}
                </button>
                <button 
                  onClick={() => generateStrategy(channel.id)}
                  disabled={loading === channel.id}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
                >
                  {loading === channel.id ? "Gerando..." : <><Zap size={14} /> FORÇAR ESTRATÉGIA</>}
                </button>
              </div>
            </div>

            {channel.strategy && (
              <div className="mt-6 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <BrainCircuit size={14} className="text-indigo-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Estratégia Recomendada</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{channel.strategy}</p>
              </div>
            )}
          </div>
        ))}
        {channels.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <p className="text-slate-500 italic">Crie um canal para começar a gerar estratégias.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function LogsView({ logs }: { logs: string[] }) {
  return (
    <div className="bg-[#0d0d10] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
      <div className="p-4 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ScrollText size={16} className="text-slate-500" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Console de Eventos IA</h3>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-amber-500/50" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
        </div>
      </div>
      <div className="p-6 font-mono text-xs space-y-2 h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-4 group">
            <span className="text-slate-600 select-none">{logs.length - i}</span>
            <span className={cn(
              "flex-1",
              log.includes("ATIVADO") ? "text-emerald-400" : 
              log.includes("PAUSADO") ? "text-red-400" : 
              log.includes("Estratégia") ? "text-indigo-400" : 
              "text-slate-400"
            )}>
              {log}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HardwareView({ stats }: { stats: SystemStats | null }) {
  if (!stats) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <HardwareCard 
          label="Uso de CPU" 
          value={`${stats.cpu}%`} 
          progress={stats.cpu} 
          icon={<Cpu className="text-indigo-500" />} 
          color="indigo"
        />
        <HardwareCard 
          label="Memória RAM" 
          value={`${stats.ram}%`} 
          progress={stats.ram} 
          icon={<Activity className="text-emerald-500" />} 
          color="emerald"
        />
        <HardwareCard 
          label="Armazenamento" 
          value={`${stats.disk}%`} 
          progress={stats.disk} 
          icon={<HardDrive className="text-amber-500" />} 
          color="amber"
        />
        <HardwareCard 
          label="Temperatura" 
          value={`${stats.temp}°C`} 
          progress={stats.temp} 
          icon={<Thermometer className="text-red-500" />} 
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Informações do Sistema</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-sm text-slate-400">Tempo de Atividade</span>
              <span className="text-sm font-mono text-white">{stats.uptime}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-sm text-slate-400">Rede (Entrada)</span>
              <span className="text-sm font-mono text-emerald-400">{stats.network.in}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-sm text-slate-400">Rede (Saída)</span>
              <span className="text-sm font-mono text-indigo-400">{stats.network.out}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-400">Status do Kernel</span>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">OTIMIZADO</span>
            </div>
          </div>
        </div>

        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Carga de Trabalho IA</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Processamento de Vídeo</span>
                <span className="text-xs font-bold text-white">42%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: "42%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Análise de Dados</span>
                <span className="text-xs font-bold text-white">78%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: "78%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Geração de Estratégia</span>
                <span className="text-xs font-bold text-white">15%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "15%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HardwareCard({ label, value, progress, icon, color }: { label: string, value: string, progress: number, icon: React.ReactNode, color: string }) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    red: "bg-red-500",
  };

  return (
    <div className="bg-[#111115] border border-white/5 p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
          {icon}
        </div>
        <h4 className="text-xl font-bold text-white font-mono">{value}</h4>
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">{label}</p>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={cn("h-full rounded-full", colors[color])} 
        />
      </div>
    </div>
  );
}

function MetricsView({ metrics }: { metrics: Metrics | null }) {
  if (!metrics) return null;

  return (
    <div className="space-y-8 pb-12">
      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricKpiCard 
          title="Visualizações" 
          value={metrics.totalViews.toLocaleString()} 
          subValue="by Amount spent, CPM, and Impressions"
          change="+111.7%" 
          color="indigo"
        />
        <MetricKpiCard 
          title="Engajamento" 
          value="166.2K" 
          subValue="by Clicks, CTR, and CPC"
          change="+84.4%" 
          color="blue"
        />
        <MetricKpiCard 
          title="Conversões" 
          value="37.0" 
          subValue="by Conversions, Cost / conv."
          change="+3,600%" 
          color="emerald"
        />
        <MetricKpiCard 
          title="Retenção" 
          value={metrics.avgRetention} 
          subValue="Average lead value"
          change="-3.0%" 
          color="rose"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-[#111115] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Performance Funnel</h3>
            <TrendingUp size={16} className="text-indigo-500" />
          </div>
          <div className="space-y-6">
            <FunnelStep label="Impressions" value="44.9K" percentage="100%" color="bg-indigo-500" />
            <FunnelStep label="Clicks" value="2.0K" percentage="4.4%" color="bg-blue-500" />
            <FunnelStep label="Leads" value="338" percentage="17.2%" color="bg-emerald-500" />
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#111115] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Amount spend & Leads value</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-[10px] text-slate-400 uppercase font-bold">Spend</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-slate-400 uppercase font-bold">Leads</span>
              </div>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="views" stroke="#6366f1" fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="engagement" stroke="#10b981" fillOpacity={1} fill="url(#colorEng)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Impressions & CPM</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                />
                <Bar dataKey="views" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Clicks & CPC</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="engagement" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Leads & CPL</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                />
                <Area type="step" dataKey="retention" stroke="#06b6d4" fill="#06b6d420" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Top Campaigns</h3>
            <button className="text-[10px] font-bold text-indigo-400 uppercase">View All</button>
          </div>
          <div className="space-y-3">
            <CampaignRow name="Tech Launch 2024" spend="805.28" cost="35.01" roas="0.8" color="emerald" />
            <CampaignRow name="Summer Sale Promo" spend="347.93" cost="38.66" roas="0.67" color="blue" />
            <CampaignRow name="Brand Awareness" spend="134.03" cost="44.68" roas="0.47" color="indigo" />
            <CampaignRow name="Retargeting Ads" spend="430.35" cost="215.18" roas="0.09" color="rose" />
          </div>
        </div>

        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Country Breakdown</h3>
            <Globe size={16} className="text-slate-500" />
          </div>
          <div className="flex items-center justify-center h-[200px] relative">
            <div className="absolute inset-0 opacity-20 flex items-center justify-center">
              <Globe size={120} className="text-indigo-500" />
            </div>
            <div className="z-10 text-center">
              <div className="text-3xl font-bold text-white">42.3K</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Global Reach</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-sm font-bold text-white">USA</div>
              <div className="text-[10px] text-emerald-500">45%</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-white">UK</div>
              <div className="text-[10px] text-blue-500">22%</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-white">Brazil</div>
              <div className="text-[10px] text-indigo-500">18%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricKpiCard({ title, value, subValue, change, color }: { title: string, value: string, subValue: string, change: string, color: string }) {
  const colors: Record<string, string> = {
    indigo: "border-indigo-500/30",
    blue: "border-blue-500/30",
    emerald: "border-emerald-500/30",
    rose: "border-rose-500/30",
  };

  return (
    <div className={cn("bg-[#111115] border p-5 rounded-2xl", colors[color])}>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{title}</p>
      <p className="text-[9px] text-slate-600 mb-3">{subValue}</p>
      <div className="flex items-end justify-between">
        <h4 className="text-2xl font-bold text-white">{value}</h4>
        <div className={cn(
          "text-[10px] font-bold flex items-center gap-1",
          change.startsWith("+") ? "text-emerald-500" : "text-rose-500"
        )}>
          {change.startsWith("+") ? "▲" : "▼"} {change}
        </div>
      </div>
    </div>
  );
}

function FunnelStep({ label, value, percentage, color }: { label: string, value: string, percentage: string, color: string }) {
  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-slate-400">{label}</span>
        <span className="text-xs font-bold text-white">{value}</span>
      </div>
      <div className="w-full h-8 bg-white/5 rounded-lg overflow-hidden flex items-center px-4">
        <div className={cn("absolute left-0 h-full opacity-20", color)} style={{ width: percentage }} />
        <span className="text-[10px] font-bold text-slate-500 ml-auto">{percentage}</span>
      </div>
    </div>
  );
}

function CampaignRow({ name, spend, cost, roas, color }: { name: string, spend: string, cost: string, roas: string, color: string }) {
  const colors: Record<string, string> = {
    emerald: "bg-emerald-500/20 text-emerald-500",
    blue: "bg-blue-500/20 text-blue-500",
    indigo: "bg-indigo-500/20 text-indigo-500",
    rose: "bg-rose-500/20 text-rose-500",
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/5">
      <div className="flex-1">
        <div className="text-xs font-bold text-white">{name}</div>
        <div className="text-[9px] text-slate-500 uppercase tracking-tighter">Spend: ${spend}</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-[10px] font-bold text-white">${cost}</div>
          <div className="text-[8px] text-slate-600 uppercase">Cost/Conv</div>
        </div>
        <div className={cn("px-2 py-1 rounded text-[10px] font-bold min-w-[40px] text-center", colors[color])}>
          {roas}
        </div>
      </div>
    </div>
  );
}

function PostingView({ schedules, systemBusy, onRefresh }: { schedules: Schedule[], systemBusy: boolean, onRefresh: () => void }) {
  const [newTime, setNewTime] = useState("");
  const [newDay, setNewDay] = useState("Segunda");
  const [newPlatform, setNewPlatform] = useState("YouTube");
  const [isAnalysis, setIsAnalysis] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime) return;
    await fetch("/api/schedules", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        time: newTime, 
        day: newDay, 
        platform: isAnalysis ? "SISTEMA" : newPlatform,
        type: isAnalysis ? "Analysis" : "Manual"
      }),
    });
    setNewTime("");
    setIsAnalysis(false);
    onRefresh();
  };

  const toggleBusy = async () => {
    await fetch("/api/system-busy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ busy: !systemBusy }),
    });
    onRefresh();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/schedules/${id}`, { method: "DELETE" });
    onRefresh();
  };

  const bestTimes = [
    { time: "08:00", score: 85, platform: "YouTube" },
    { time: "12:30", score: 92, platform: "TikTok" },
    { time: "18:00", score: 98, platform: "Instagram" },
    { time: "21:00", score: 88, platform: "YouTube" },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* System Status Banner */}
      <div className={cn(
        "p-4 rounded-xl border flex items-center justify-between transition-all duration-500",
        systemBusy 
          ? "bg-amber-500/10 border-amber-500/20 text-amber-500" 
          : "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
      )}>
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-2 h-2 rounded-full animate-pulse",
            systemBusy ? "bg-amber-500" : "bg-emerald-500"
          )} />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest">
              Status do Motor: {systemBusy ? "OCUPADO (Produção/Postagem)" : "OCIOSO (Pronto para Análise)"}
            </p>
            <p className="text-[10px] opacity-70 uppercase mt-0.5">
              {systemBusy ? "Agendamentos de análise aguardarão a conclusão das tarefas atuais." : "O sistema executará análises agendadas normalmente."}
            </p>
          </div>
        </div>
        <button 
          onClick={toggleBusy}
          className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-current hover:bg-current hover:text-[#08080a] transition-all"
        >
          Simular {systemBusy ? "Ociosidade" : "Ocupação"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Best Times Card */}
        <div className="lg:col-span-2 bg-[#111115] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Melhores Horários (IA)</h3>
              <p className="text-[10px] text-slate-600 uppercase mt-1">Baseado em análise de engajamento global</p>
            </div>
            <Bot size={20} className="text-indigo-500 animate-pulse" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bestTimes.map((bt, i) => (
              <div key={i} className="bg-white/[0.02] border border-white/5 p-4 rounded-xl flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                    <Clock size={18} className="text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{bt.time}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold">{bt.platform}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-500">{bt.score}% Score</div>
                  <button 
                    onClick={() => {
                      setNewTime(bt.time);
                      setNewPlatform(bt.platform);
                      setIsAnalysis(false);
                    }}
                    className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest mt-1 hover:text-indigo-300"
                  >
                    Definir
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Heatmap Simulation */}
          <div className="mt-8 pt-8 border-t border-white/5">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Mapa de Calor Semanal</h4>
            <div className="grid grid-cols-7 gap-1">
              {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-[8px] text-center text-slate-600 font-bold mb-2">{d}</div>
                  {[...Array(8)].map((_, j) => (
                    <div 
                      key={j} 
                      className={cn(
                        "h-4 rounded-sm",
                        Math.random() > 0.7 ? "bg-indigo-500" : 
                        Math.random() > 0.4 ? "bg-indigo-500/40" : 
                        "bg-white/5"
                      )} 
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Manual Add Card */}
        <div className="bg-[#111115] border border-white/5 rounded-2xl p-6 h-fit sticky top-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Agendar Tarefa</h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="flex items-center gap-2 mb-4 p-2 bg-white/5 rounded-xl border border-white/5">
              <button 
                type="button"
                onClick={() => setIsAnalysis(false)}
                className={cn(
                  "flex-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                  !isAnalysis ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" : "text-slate-500 hover:text-slate-300"
                )}
              >
                Postagem
              </button>
              <button 
                type="button"
                onClick={() => setIsAnalysis(true)}
                className={cn(
                  "flex-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                  isAnalysis ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "text-slate-500 hover:text-slate-300"
                )}
              >
                Análise
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Horário</label>
              <input 
                type="time" 
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Dia da Semana</label>
              <select 
                value={newDay}
                onChange={e => setNewDay(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-white appearance-none"
              >
                {["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            {!isAnalysis && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Plataforma</label>
                <select 
                  value={newPlatform}
                  onChange={e => setNewPlatform(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-white appearance-none"
                >
                  <option value="YouTube">YouTube</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Instagram">Instagram</option>
                </select>
              </div>
            )}
            
            {isAnalysis && (
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest leading-relaxed">
                  A análise automática preencherá os dados dos canais apenas se o sistema estiver ocioso.
                </p>
              </div>
            )}

            <button className={cn(
              "w-full text-white font-bold py-4 rounded-xl text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg flex items-center justify-center gap-2",
              isAnalysis ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20"
            )}>
              <Plus size={14} />
              {isAnalysis ? "Agendar Análise" : "Agendar Horário"}
            </button>
          </form>
        </div>
      </div>

      {/* Scheduled List */}
      <div className="bg-[#111115] border border-white/5 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Próximas Tarefas</h3>
          <Calendar size={18} className="text-slate-500" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Horário</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dia</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Alvo / Plataforma</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tipo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {schedules.map(s => (
                <tr key={s.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                        <Clock size={14} className="text-slate-400" />
                      </div>
                      <span className="text-sm font-bold text-white">{s.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium">{s.day}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                      {s.platform === "YouTube" && <Youtube size={12} className="text-red-500" />}
                      {s.platform === "TikTok" && <Music2 size={12} className="text-white" />}
                      {s.platform === "Instagram" && <Instagram size={12} className="text-pink-500" />}
                      {s.platform === "SISTEMA" && <BrainCircuit size={12} className="text-emerald-500" />}
                      {s.platform}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded",
                      s.type === "AI" ? "bg-indigo-500/10 text-indigo-400" : 
                      s.type === "Analysis" ? "bg-emerald-500/10 text-emerald-400" :
                      "bg-white/5 text-slate-500"
                    )}>
                      {s.type === "Analysis" ? "Análise" : s.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(s.id)}
                      className="p-2 text-slate-600 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function BudgetView({ budgets, onRefresh }: { budgets: AIBudget[], onRefresh: () => void }) {
  const [addAmount, setAddAmount] = useState<Record<string, string>>({});

  const handleAddFunds = async (id: string) => {
    const amount = addAmount[id];
    if (!amount || isNaN(parseFloat(amount))) return;

    await fetch(`/api/ai-budgets/${id}/add-funds`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    
    setAddAmount(prev => ({ ...prev, [id]: "" }));
    onRefresh();
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {budgets.map(budget => (
          <div key={budget.id} className="bg-[#111115] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  budget.type === "cloud" ? "bg-indigo-500/10 text-indigo-500" : "bg-emerald-500/10 text-emerald-500"
                )}>
                  {budget.type === "cloud" ? <Coins size={20} /> : <ShieldCheck size={20} />}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">{budget.name}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{budget.type === "cloud" ? "Cloud API" : "Local Engine"}</p>
                </div>
              </div>
              {budget.type === "cloud" && (
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Saldo Atual</div>
                  <div className="text-lg font-black text-emerald-400">${budget.balance.toFixed(2)}</div>
                </div>
              )}
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Tokens Consumidos</p>
                  <p className="text-lg font-mono font-bold text-white">{(budget.tokensUsed / 1000).toFixed(1)}K</p>
                </div>
                <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Custo Estimado</p>
                  <p className="text-lg font-mono font-bold text-rose-400">
                    {budget.type === "cloud" ? `$${((budget.tokensUsed / 1000) * budget.costPer1k).toFixed(2)}` : "GRÁTIS"}
                  </p>
                </div>
              </div>

              {budget.type === "cloud" && (
                <div className="pt-6 border-t border-white/5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 block mb-3">Recarregar Saldo</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                      <input 
                        type="number" 
                        value={addAmount[budget.id] || ""}
                        onChange={e => setAddAmount(prev => ({ ...prev, [budget.id]: e.target.value }))}
                        className="w-full bg-white/5 border border-white/5 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
                        placeholder="0.00"
                      />
                    </div>
                    <button 
                      onClick={() => handleAddFunds(budget.id)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2"
                    >
                      <ArrowUpRight size={14} />
                      Adicionar
                    </button>
                  </div>
                </div>
              )}

              {budget.type === "local" && (
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest leading-relaxed">
                    Esta IA está rodando localmente. O consumo de tokens não gera custos financeiros diretos, apenas processamento de hardware.
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- UI Components ---

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
        active 
          ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20" 
          : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
      )}
    >
      <span className={cn("transition-colors", active ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")}>
        {icon}
      </span>
      {label}
      {active && <motion.div layoutId="nav-active" className="ml-auto w-1 h-4 bg-indigo-500 rounded-full" />}
    </button>
  );
}

function StatCard({ label, value, change, icon }: { label: string, value: string, change: string, icon: React.ReactNode }) {
  return (
    <div className="bg-[#111115] border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
          {icon}
        </div>
        <span className={cn(
          "text-[10px] font-bold px-2 py-1 rounded-lg",
          change.startsWith("+") ? "bg-emerald-500/10 text-emerald-500" : "bg-slate-500/10 text-slate-500"
        )}>
          {change}
        </span>
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">{label}</p>
      <h4 className="text-2xl font-bold text-white">{value}</h4>
    </div>
  );
}

function AdminCard({ icon, label, onClick, color }: { icon: React.ReactNode, label: string, onClick: () => void, color: string }) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20 hover:bg-indigo-500/20",
    blue: "bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20",
    purple: "bg-purple-500/10 text-purple-500 border-purple-500/20 hover:bg-purple-500/20",
    pink: "bg-pink-500/10 text-pink-500 border-pink-500/20 hover:bg-pink-500/20",
    amber: "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20",
    emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20",
    cyan: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20 hover:bg-cyan-500/20",
    rose: "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20",
    slate: "bg-slate-500/10 text-slate-500 border-slate-500/20 hover:bg-slate-500/20",
    orange: "bg-orange-500/10 text-orange-500 border-orange-500/20 hover:bg-orange-500/20",
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border transition-all duration-300 group active:scale-95",
        colors[color] || colors.slate
      )}
    >
      <div className="w-12 h-12 flex items-center justify-center transition-transform group-hover:scale-110">
        {React.cloneElement(icon as React.ReactElement, { size: 32 })}
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-center">{label}</span>
    </button>
  );
}

function StatusBadge({ status }: { status: Channel["status"] }) {
  const styles = {
    ESCALAR: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    OTIMIZAR: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    TESTAR: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    PARAR: "bg-red-500/10 text-red-500 border-red-500/20",
    PENDING: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  };

  return (
    <div className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold border uppercase tracking-wider", styles[status])}>
      {status}
    </div>
  );
}
