import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { z } from "zod";

// --- Types & Mock Data ---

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

let systemActive = false;
let systemBusy = false; // Tracks if system is producing videos or posting
let channels: Channel[] = [];
let logs: string[] = ["Sistema inicializado."];
let schedules: any[] = [
  { id: "1", time: "09:00", day: "Segunda", platform: "YouTube", status: "Agendado", type: "AI" },
  { id: "2", time: "18:30", day: "Quarta", platform: "TikTok", status: "Agendado", type: "Manual" },
  { id: "3", time: "21:00", day: "Sexta", platform: "Instagram", status: "Agendado", type: "AI" },
];

let aiBudgets: any[] = [
  { id: "gemini", name: "Google Gemini", tokensUsed: 125400, balance: 45.50, costPer1k: 0.001, type: "cloud" },
  { id: "gpt4", name: "OpenAI GPT-4", tokensUsed: 85000, balance: 12.20, costPer1k: 0.03, type: "cloud" },
  { id: "llama", name: "Llama 3 (Local)", tokensUsed: 450000, balance: 0, costPer1k: 0, type: "local" },
];

// --- Server Setup ---

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- API Routes ---

  // System Control
  app.get("/api/status", (req, res) => {
    res.json({ active: systemActive, busy: systemBusy });
  });

  app.post("/api/system-busy", (req, res) => {
    const { busy } = req.body;
    systemBusy = !!busy;
    logs.push(`[${new Date().toLocaleTimeString()}] Status do Sistema: ${systemBusy ? "OCUPADO (Produção/Postagem)" : "OCIOSO"}`);
    res.json({ success: true, busy: systemBusy });
  });

  app.post("/api/activate", (req, res) => {
    systemActive = true;
    logs.push(`[${new Date().toLocaleTimeString()}] Sistema ATIVADO. Workers iniciados.`);
    res.json({ success: true, message: "Sistema ativado com sucesso." });
  });

  app.post("/api/pause", (req, res) => {
    systemActive = false;
    logs.push(`[${new Date().toLocaleTimeString()}] Sistema PAUSADO.`);
    res.json({ success: true, message: "Sistema pausado." });
  });

  // Channel Management
  app.get("/api/channels", (req, res) => {
    res.json(channels);
  });

  app.post("/api/channels", (req, res) => {
    const schema = z.object({
      name: z.string().min(1),
      niche: z.string().min(1),
      platform: z.enum(["YouTube", "TikTok", "Instagram"]),
    });

    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    const newChannel: Channel = {
      id: Math.random().toString(36).substring(7),
      ...result.data,
      connected: false,
      status: "PENDING",
    };

    channels.push(newChannel);
    logs.push(`[${new Date().toLocaleTimeString()}] Novo canal criado: ${newChannel.name} (${newChannel.platform})`);
    res.json(newChannel);
  });

  app.post("/api/channels/:id/connect", (req, res) => {
    const channel = channels.find((c) => c.id === req.params.id);
    if (!channel) return res.status(404).json({ error: "Canal não encontrado" });

    channel.connected = true;
    logs.push(`[${new Date().toLocaleTimeString()}] Canal ${channel.name} conectado à plataforma.`);
    res.json({ success: true, channel });
  });

  // AI Logic
  app.post("/api/channels/:id/analyze", (req, res) => {
    if (!systemActive) return res.status(403).json({ error: "Ative o sistema primeiro." });

    const channel = channels.find((c) => c.id === req.params.id);
    if (!channel) return res.status(404).json({ error: "Canal não encontrado" });

    const statuses: Channel["status"][] = ["ESCALAR", "OTIMIZAR", "TESTAR", "PARAR"];
    channel.status = statuses[Math.floor(Math.random() * statuses.length)];
    channel.lastAnalysis = new Date().toISOString();
    
    logs.push(`[${new Date().toLocaleTimeString()}] IA analisou ${channel.name}: Resultado -> ${channel.status}`);
    res.json({ success: true, channel });
  });

  app.post("/api/channels/:id/strategy", (req, res) => {
    if (!systemActive) return res.status(403).json({ error: "Ative o sistema primeiro." });

    const channel = channels.find((c) => c.id === req.params.id);
    if (!channel) return res.status(404).json({ error: "Canal não encontrado" });

    const strategies = [
      "Focar em vídeos curtos com hooks rápidos.",
      "Aumentar a frequência de postagem para 2x ao dia.",
      "Melhorar a qualidade visual e usar legendas dinâmicas.",
      "Explorar nichos adjacentes para expandir audiência.",
    ];
    channel.strategy = strategies[Math.floor(Math.random() * strategies.length)];
    
    logs.push(`[${new Date().toLocaleTimeString()}] Estratégia gerada para ${channel.name}: ${channel.strategy}`);
    res.json({ success: true, strategy: channel.strategy });
  });

  // Monitoring
  app.get("/api/metrics", (req, res) => {
    const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
    const chartData = days.map(day => ({
      name: day,
      views: Math.floor(Math.random() * 5000) + 2000,
      engagement: Math.floor(Math.random() * 1000) + 500,
      retention: Math.floor(Math.random() * 30) + 50,
    }));

    res.json({
      totalViews: channels.length * 12500,
      avgRetention: "68%",
      activeWorkers: systemActive ? 12 : 0,
      growthRate: "+15.4%",
      chartData,
      platformDistribution: [
        { name: "YouTube", value: 45, color: "#ef4444" },
        { name: "TikTok", value: 35, color: "#ffffff" },
        { name: "Instagram", value: 20, color: "#ec4899" },
      ]
    });
  });

  app.get("/api/logs", (req, res) => {
    res.json(logs.slice(-50).reverse());
  });

  app.get("/api/schedules", (req, res) => {
    res.json(schedules);
  });

  app.post("/api/schedules", (req, res) => {
    const newSchedule = {
      id: Math.random().toString(36).substr(2, 9),
      ...req.body,
      status: "Agendado",
      type: "Manual"
    };
    schedules.push(newSchedule);
    logs.push(`[${new Date().toLocaleTimeString()}] NOVO AGENDAMENTO: ${newSchedule.time} (${newSchedule.day})`);
    res.json(newSchedule);
  });

  app.delete("/api/schedules/:id", (req, res) => {
    schedules = schedules.filter(s => s.id !== req.params.id);
    res.json({ success: true });
  });

  app.get("/api/ai-budgets", (req, res) => {
    res.json(aiBudgets);
  });

  app.post("/api/ai-budgets/:id/add-funds", (req, res) => {
    const { amount } = req.body;
    const budget = aiBudgets.find(b => b.id === req.params.id);
    if (budget && budget.type === "cloud") {
      budget.balance += parseFloat(amount);
      logs.push(`[${new Date().toLocaleTimeString()}] RECARGA: $${amount} adicionados ao ${budget.name}.`);
      res.json(budget);
    } else {
      res.status(400).json({ error: "Invalid AI or local AI" });
    }
  });

  app.get("/api/system-stats", (req, res) => {
    const activeFactor = systemActive ? 1.5 : 1.0;
    res.json({
      cpu: Math.min(100, Math.floor((Math.random() * 20 + 10) * activeFactor)),
      ram: Math.min(100, Math.floor((Math.random() * 15 + 40) * activeFactor)),
      disk: 64,
      temp: Math.floor((Math.random() * 10 + 35) * activeFactor),
      uptime: "12d 4h 22m",
      network: {
        in: (Math.random() * 5 + 2).toFixed(1) + " MB/s",
        out: (Math.random() * 2 + 0.5).toFixed(1) + " MB/s",
      }
    });
  });

  // --- Vite Middleware ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
