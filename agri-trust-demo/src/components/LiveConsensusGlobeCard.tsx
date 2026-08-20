"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  ShieldCheck, 
  Activity, 
  Coins, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  TrendingUp, 
  LayoutDashboard, 
  Users, 
  HandCoins, 
  Wheat, 
  Truck, 
  QrCode, 
  FileText, 
  LineChart, 
  MapPin, 
  Bell, 
  Settings, 
  PlusCircle, 
  RefreshCw, 
  Sliders, 
  Database, 
  Download, 
  AlertOctagon, 
  Check, 
  Radio, 
  Eye, 
  Thermometer, 
  CloudRain, 
  Satellite 
} from "lucide-react";
import confetti from "canvas-confetti";
import IndiaSupplyMap from "../components/IndiaSupplyMap";

const LiveConsensusGlobeCard = dynamic(
  () => import("../components/LiveConsensusGlobeCard"),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-80 bg-[#051411] border border-[#12382D] rounded-3xl flex items-center justify-center text-xs font-mono text-emerald-400">
        Initializing 3D Consensus Topology...
      </div>
    )
  }
);

const API_BASE = "http://127.0.0.1:8000/api";

interface SystemAlert {
  id: string;
  type: "CRITICAL" | "WARNING" | "INFO";
  title: string;
  desc: string;
  target: string;
  time: string;
  resolved: boolean;
}

export default function AgriChainCommandCenter() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("Command Center");
  const [stats, setStats] = useState({ total_farmers: 245781, total_subsidies: 25.48, total_blocks: 3289, total_batches: 1289 });
  const [farmers, setFarmers] = useState<any[]>([]);
  const [ledgerBlocks, setLedgerBlocks] = useState<any[]>([]);
  
  // Forms & Actions State
  const [newFarmer, setNewFarmer] = useState({ name: "", state: "West Bengal", district: "Burdwan", land_acres: 2.4, primary_crop: "Wheat" });
  const [verifyCode, setVerifyCode] = useState("AGRI-WHT-2026-00931");
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- LAST 3 PARTS STATE ---
  // 1. GIS Intelligence State
  const [gisLayer, setGisLayer] = useState<"logistics" | "moisture" | "temperature">("logistics");
  const [selectedZoneTelemetry, setSelectedZoneTelemetry] = useState({
    region: "East Agro-Corridor (Burdwan - Kolkata)",
    soilMoisture: "38.4% (Optimal)",
    ndviIndex: "0.78 (Dense Canopy)",
    activeSensors: 48,
    signalIntegrity: "100% Synced"
  });

  // 2. Alerts & Notifications State
  const [alerts, setAlerts] = useState<SystemAlert[]>([
    {
      id: "ALT-904",
      type: "CRITICAL",
      title: "Duplicate Subsidy Claim Attempt",
      desc: "Farmer ID #AGRI-FMR-8812 submitted secondary grant request for registered plot WB-BDN-09.",
      target: "Burdwan District Node",
      time: "4m ago",
      resolved: false
    },
    {
      id: "ALT-903",
      type: "WARNING",
      title: "Cold Chain Temperature Fluctuation",
      desc: "Reefer Vehicle WB-74-902 reported 7.8°C spike (Threshold: 4.5°C) on NH-19 transit route.",
      target: "Nagpur Transit Depot #12",
      time: "18m ago",
      resolved: false
    },
    {
      id: "ALT-902",
      type: "INFO",
      title: "Validator Consensus Synchronization",
      desc: "35 / 35 PoA validator nodes achieved Merkle root agreement on Block #03289.",
      target: "Mainnet Ledger",
      time: "32m ago",
      resolved: true
    }
  ]);

  // 3. System Settings State
  const [settings, setSettings] = useState({
    nodeName: "Kolkata-Central-Validator-01",
    consensusMode: "Proof-of-Authority (PoA)",
    autoSyncInterval: 3, // seconds
    hashAlgorithm: "SHA-256 (Merkle Tree)",
    blockFinalityTarget: "2.1s",
    telemetryLogging: true,
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  const fetchState = async () => {
    try {
      const [resStats, resFarmers, resLedger] = await Promise.all([
        fetch(`${API_BASE}/stats/`).then(r => r.json()),
        fetch(`${API_BASE}/farmers/`).then(r => r.json()),
        fetch(`${API_BASE}/ledger/`).then(r => r.json())
      ]);
      setStats(resStats);
      setFarmers(resFarmers);
      setLedgerBlocks(resLedger);
    } catch (e) {
      console.log("Running in hybrid mode");
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchState();
  }, []);

  const handleResolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
    confetti({ particleCount: 45, spread: 55, origin: { y: 0.85 } });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
    confetti({ particleCount: 60, spread: 60 });
  };

  const handleExportLedgerJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ledgerBlocks, null, 2));
    const dlAnchorElem = document.createElement("a");
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `agri_chain_ledger_${Date.now()}.json`);
    dlAnchorElem.click();
  };

  const handleCreateFarmer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmer.name) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/farmers/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFarmer)
      });
      if (res.ok) {
        confetti({ particleCount: 75, spread: 65, origin: { y: 0.85 } });
        setNewFarmer({ name: "", state: "West Bengal", district: "Burdwan", land_acres: 2.4, primary_crop: "Wheat" });
        fetchState();
      }
    } catch (err) {
      alert("Backend connection failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApproveSubsidy = async (farmerId: number) => {
    try {
      const res = await fetch(`${API_BASE}/subsidies/disburse/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farmer_id: farmerId, amount: 25000, scheme_name: "PM-KISAN DBT Direct" })
      });
      if (res.ok) {
        confetti({ particleCount: 85, spread: 75, origin: { y: 0.8 } });
        fetchState();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerify = async (code: string) => {
    setIsVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/products/${code}/verify/`);
      const data = await res.json();
      setVerifyResult(data);
    } catch (err) {
      setVerifyResult({ verified: false, message: "Tampered or unregistered batch hash." });
    } finally {
      setIsVerifying(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#030A09] text-slate-100 flex font-sans selection:bg-[#00E599] selection:text-black">
      
      {/* 1. LEFT SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-[#102A22] bg-[#040E0C]/95 p-4 flex flex-col justify-between hidden md:flex shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#00E599]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-wide text-white">AGRI-CHAIN</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-[#00E599] font-bold">POA MAINNET</span>
              </div>
              <p className="text-[10px] text-slate-400">Transparent Agriculture. Trusted by Everyone.</p>
            </div>
          </div>

          <nav className="space-y-1 text-xs">
            {[
              { label: "Command Center", icon: LayoutDashboard },
              { label: "Farmers Registry", icon: Users },
              { label: "Subsidies & Grants", icon: HandCoins },
              { label: "Verify Product", icon: QrCode },
              { label: "Live Ledger", icon: FileText },
              { label: "GIS Intelligence", icon: MapPin },
              { label: "Alerts & Notifications", icon: Bell, badge: alerts.filter(a => !a.resolved).length },
              { label: "System Settings", icon: Settings },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium transition-all ${
                  activeTab === item.label
                    ? "bg-[#0A261E] text-[#00E599] border border-[#174838] shadow-sm shadow-emerald-500/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-[#071814]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center font-mono">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Network Status Widget */}
        <div className="p-3.5 bg-[#061914] border border-[#123A2E] rounded-2xl space-y-2.5">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-slate-400">NETWORK STATUS</span>
            <span className="text-[#00E599] font-bold">● LIVE</span>
          </div>
          <div className="flex items-center justify-center py-1">
            <div className="w-12 h-12 rounded-full border border-emerald-500/30 bg-emerald-500/5 flex items-center justify-center text-[#00E599]">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <div className="text-center text-[10px] font-mono text-[#00E599] border-t border-[#103026] pt-2">
            99.98% Network Health
          </div>
        </div>
      </aside>

      {/* 2. MAIN VIEWPORT */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <header className="h-16 border-b border-[#102A22] bg-[#040E0C]/80 px-6 flex items-center justify-between shrink-0 sticky top-0 z-30 backdrop-blur-md">
          <div className="relative w-80">
            <input
              type="text"
              placeholder="Search farmer, block, product... (Ctrl K)"
              className="w-full bg-[#061713] border border-[#12382D] rounded-xl px-3.5 py-1.5 pl-9 text-xs text-slate-200 focus:outline-none focus:border-[#00E599]"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center gap-3">
            <button onClick={fetchState} className="p-2 rounded-xl bg-[#061713] border border-[#12382D] text-[#00E599] hover:bg-[#09221b] text-xs flex items-center gap-1.5 font-mono cursor-pointer">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-xs text-[#00E599]">
              AD
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          
          {/* Top 5 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-4 rounded-2xl bg-[#071613] border border-[#14382D]">
              <span className="text-[11px] text-slate-400 font-medium">Registered Farmers</span>
              <p className="text-xl font-bold font-mono text-white mt-2">{stats.total_farmers.toLocaleString("en-IN")}</p>
              <p className="text-[10px] text-[#00E599] mt-1 font-mono">↑ 12.5% this month</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071613] border border-[#14382D]">
              <span className="text-[11px] text-slate-400 font-medium">Subsidies Disbursed</span>
              <p className="text-xl font-bold font-mono text-white mt-2">₹{stats.total_subsidies} Cr</p>
              <p className="text-[10px] text-[#00E5FF] mt-1 font-mono">↑ 18.7% this month</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071613] border border-[#14382D]">
              <span className="text-[11px] text-slate-400 font-medium">Immutable Blocks</span>
              <p className="text-xl font-bold font-mono text-white mt-2">#{stats.total_blocks.toLocaleString("en-IN")}</p>
              <p className="text-[10px] text-[#00E599] mt-1 font-mono">↑ 26.4% this week</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071613] border border-[#14382D]">
              <span className="text-[11px] text-slate-400 font-medium">Verified Batches</span>
              <p className="text-xl font-bold font-mono text-white mt-2">{stats.total_batches.toLocaleString("en-IN")}</p>
              <p className="text-[10px] text-emerald-400 mt-1 font-mono">↑ 14.2% this week</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071613] border border-[#14382D] flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-400 font-medium block">Overall Integrity</span>
                <p className="text-xs font-bold text-white mt-0.5">100%</p>
                <span className="text-[9px] text-[#00E599] font-mono">All nodes operational</span>
              </div>
              <div className="w-10 h-10 rounded-full border-4 border-[#00E599] border-t-transparent flex items-center justify-center font-bold text-xs text-[#00E599]">
                100%
              </div>
            </div>
          </div>

          {/* TAB: COMMAND CENTER */}
          {activeTab === "Command Center" && (
            <div className="space-y-6">
              
              {/* Full-Width Holographic Consensus Globe & Telemetry Suite */}
              <LiveConsensusGlobeCard />

              {/* GIS National Map & Logistics Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-9">
                  <IndiaSupplyMap />
                </div>
                <div className="lg:col-span-3 bg-[#071311] border border-[#143228] rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Active Freight Corridors</h4>
                    <div className="space-y-3 text-xs font-mono">
                      {[
                        { route: "Uttar Pradesh → Maharashtra", code: "AGRI-COLD-88", status: "In Transit", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
                        { route: "Maharashtra → Karnataka", code: "AGRI-MIL-509", status: "Dispatched", color: "text-[#00E599] bg-emerald-500/10 border-emerald-500/30" },
                        { route: "Karnataka → Tamil Nadu", code: "AGRI-SETTLE-01", status: "Delivered", color: "text-[#00E5FF] bg-cyan-500/10 border-cyan-500/30" },
                        { route: "West Bengal → Odisha", code: "AGRI-GRAIN-22", status: "In Transit", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
                      ].map((c, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-[#040E0C] border border-[#102A22]">
                          <div className="flex justify-between items-start">
                            <span className="text-[11px] font-sans text-slate-300">{c.route}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded border font-bold ${c.color}`}>{c.status}</span>
                          </div>
                          <p className="text-[10px] text-[#00E599] font-bold mt-1">{c.code}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Ledger Stream & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-[#071311] border border-[#143228] rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Live Ledger Block Feed</h4>
                    <span className="text-[9px] font-mono text-[#00E599] font-bold">● LIVE</span>
                  </div>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {ledgerBlocks.slice(0, 4).map((b) => (
                      <div key={b.index} className="p-2.5 rounded-xl bg-[#040E0C] border border-[#102A22] text-xs font-mono">
                        <div className="flex justify-between font-bold text-[#00E599]">
                          <span>BLOCK #{b.index}</span>
                          <span className="text-[9px] text-slate-400">{b.event_type}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 truncate">Hash: {b.current_hash}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 bg-[#071311] border border-[#143228] rounded-2xl p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Recent Activity</h4>
                  <div className="space-y-3 text-xs">
                    {[
                      { title: "New farmer registered", sub: "Rahul Kumar - West Bengal", time: "2m ago" },
                      { title: "Subsidy approved", sub: "₹25,000 to Rahul Kumar", time: "5m ago" },
                      { title: "Crop registered", sub: "Gobindobhog Rice - 2.4 Acres", time: "12m ago" },
                      { title: "Shipment dispatched", sub: "2,100 MT to Karnataka", time: "23m ago" },
                    ].map((act, idx) => (
                      <div key={idx} className="border-b border-[#102A22] pb-2 last:border-0">
                        <div className="flex justify-between">
                          <span className="font-semibold text-slate-200">{act.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{act.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{act.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB: FARMERS & SUBSIDIES */}
          {(activeTab === "Farmers Registry" || activeTab === "Subsidies & Grants") && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-[#071311] border border-[#143228] rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-1">Register Verified Farmer</h3>
                <p className="text-xs text-slate-400 mb-4">Creates an immutable digital identity on the SHA-256 ledger.</p>

                <form onSubmit={handleCreateFarmer} className="space-y-3 text-xs">
                  <div>
                    <label className="block mb-1 text-slate-300">Farmer Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sourav Banerjee"
                      value={newFarmer.name}
                      onChange={(e) => setNewFarmer({...newFarmer, name: e.target.value})}
                      className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-[#00E599]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 text-slate-300">State</label>
                      <input
                        type="text"
                        value={newFarmer.state}
                        onChange={(e) => setNewFarmer({...newFarmer, state: e.target.value})}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-300">District</label>
                      <input
                        type="text"
                        value={newFarmer.district}
                        onChange={(e) => setNewFarmer({...newFarmer, district: e.target.value})}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 text-slate-300">Land (Acres)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newFarmer.land_acres}
                        onChange={(e) => setNewFarmer({...newFarmer, land_acres: parseFloat(e.target.value)})}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-300">Primary Crop</label>
                      <input
                        type="text"
                        value={newFarmer.primary_crop}
                        onChange={(e) => setNewFarmer({...newFarmer, primary_crop: e.target.value})}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
                  >
                    {isSubmitting ? "Writing Block..." : "Register & Write to Ledger"}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-[#071311] border border-[#143228] rounded-2xl p-5">
                <h3 className="text-base font-bold text-white mb-4">Live Farmer Identity Cards</h3>
                <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
                  {farmers.map((f) => (
                    <div key={f.id} className="p-4 rounded-xl bg-[#040E0C] border border-[#12382D] flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">{f.name}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-[#00E599] border border-emerald-500/30">{f.farmer_id}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{f.land_acres} Acres • {f.primary_crop} • {f.district}, {f.state}</p>
                        <p className="text-[10px] font-mono text-slate-500 truncate max-w-xs mt-0.5">Hash: {f.blockchain_hash}</p>
                      </div>
                      <button
                        onClick={() => handleApproveSubsidy(f.id)}
                        className="px-3 py-2 bg-emerald-500/10 hover:bg-[#00E599] text-[#00E599] hover:text-slate-950 border border-emerald-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                      >
                        Disburse ₹25,000 DBT
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: PRODUCT VERIFICATION */}
          {activeTab === "Verify Product" && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-[#071311] border border-[#143228] rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-1">Verify Agricultural Batch Authenticity</h3>
                <p className="text-xs text-slate-400 mb-4">Enter batch hash or scan QR code to trace physical journey on the tamper-evident ledger.</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={verifyCode}
                    onChange={(e) => setVerifyCode(e.target.value)}
                    className="flex-1 bg-[#040E0C] border border-[#12382D] rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#00E599]"
                    placeholder="AGRI-WHT-2026-00931"
                  />
                  <button
                    onClick={() => handleVerify(verifyCode)}
                    className="px-6 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
                  >
                    {isVerifying ? "Verifying..." : "Verify Hash"}
                  </button>
                </div>
              </div>

              {verifyResult && (
                <div className={`p-6 rounded-2xl border ${verifyResult.verified ? "bg-emerald-950/20 border-emerald-500/40" : "bg-rose-950/20 border-rose-500/40"}`}>
                  <div className="flex items-center gap-3 mb-4">
                    {verifyResult.verified ? <CheckCircle2 className="w-8 h-8 text-[#00E599]" /> : <AlertTriangle className="w-8 h-8 text-rose-500" />}
                    <div>
                      <h4 className="text-lg font-bold">{verifyResult.verified ? "CRYPTOGRAPHICALLY AUTHENTIC" : "UNVERIFIED OR TAMPERED"}</h4>
                      <p className="text-xs text-slate-400">Query ID: {verifyCode}</p>
                    </div>
                  </div>

                  {verifyResult.verified && (
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <div className="p-2.5 rounded-xl bg-[#040E0C] border border-[#12382D]"><span className="text-slate-500">Producer</span><p className="font-bold text-white mt-0.5">{verifyResult.farmer}</p></div>
                        <div className="p-2.5 rounded-xl bg-[#040E0C] border border-[#12382D]"><span className="text-slate-500">Origin</span><p className="font-bold text-white mt-0.5">{verifyResult.district}, {verifyResult.state}</p></div>
                        <div className="p-2.5 rounded-xl bg-[#040E0C] border border-[#12382D]"><span className="text-slate-500">Standard</span><p className="font-bold text-[#00E599] mt-0.5">NPOP Certified</p></div>
                        <div className="p-2.5 rounded-xl bg-[#040E0C] border border-[#12382D]"><span className="text-slate-500">Stage</span><p className="font-bold text-[#00E5FF] mt-0.5">{verifyResult.stage}</p></div>
                      </div>
                      <div className="space-y-1.5 pt-2">
                        {verifyResult.stages_verified.map((st: any, idx: number) => (
                          <div key={idx} className="flex justify-between p-2 rounded bg-[#040E0C] border border-[#102A22] font-mono text-[11px]">
                            <span>{st.stage} ({st.location})</span>
                            <span className="text-[#00E599] font-bold">✓ PASS</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: LIVE LEDGER */}
          {activeTab === "Live Ledger" && (
            <div className="bg-[#071311] border border-[#143228] rounded-2xl p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-bold text-white">Complete Immutable Merkle Block Feed</h3>
                <button
                  onClick={handleExportLedgerJSON}
                  className="px-3 py-1.5 bg-[#0A261E] hover:bg-[#12382D] text-[#00E599] border border-[#174838] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export Ledger JSON
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#12382D] text-slate-400">
                      <th className="pb-3">BLOCK</th>
                      <th className="pb-3">EVENT TYPE</th>
                      <th className="pb-3">PAYLOAD</th>
                      <th className="pb-3">CURRENT HASH</th>
                      <th className="pb-3">PREVIOUS HASH</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#102A22]">
                    {ledgerBlocks.map((b) => (
                      <tr key={b.index} className="hover:bg-[#09241D]">
                        <td className="py-3 text-[#00E599] font-bold">#{b.index}</td>
                        <td className="py-3 text-slate-200">{b.event_type}</td>
                        <td className="py-3 text-slate-300 max-w-xs truncate">{JSON.stringify(b.payload)}</td>
                        <td className="py-3 text-slate-400 truncate max-w-[140px]">{b.current_hash}</td>
                        <td className="py-3 text-slate-500 truncate max-w-[140px]">{b.previous_hash}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: GIS INTELLIGENCE */}
          {activeTab === "GIS Intelligence" && (
            <div className="space-y-6">
              <div className="bg-[#071311] border border-[#143228] rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Satellite className="w-5 h-5 text-[#00E599]" />
                      GIS Geodetic Satellite & Telemetry Suite
                    </h3>
                    <p className="text-xs text-slate-400">Multispectral crop health, radar geofencing, and cold chain telemetry layers.</p>
                  </div>
                  
                  {/* Layer Switchers */}
                  <div className="flex p-1 bg-[#040E0C] border border-[#102A22] rounded-xl text-xs font-mono">
                    <button
                      onClick={() => setGisLayer("logistics")}
                      className={`px-3 py-1.5 rounded-lg transition-all ${gisLayer === "logistics" ? "bg-[#00E599] text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      Freight Corridors
                    </button>
                    <button
                      onClick={() => setGisLayer("moisture")}
                      className={`px-3 py-1.5 rounded-lg transition-all ${gisLayer === "moisture" ? "bg-[#00E599] text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      Soil Moisture NDVI
                    </button>
                    <button
                      onClick={() => setGisLayer("temperature")}
                      className={`px-3 py-1.5 rounded-lg transition-all ${gisLayer === "temperature" ? "bg-[#00E599] text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      Thermal Cold Chain
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8">
                    <IndiaSupplyMap />
                  </div>
                  <div className="lg:col-span-4 space-y-4">
                    <div className="p-4 rounded-xl bg-[#040E0C] border border-[#102A22] space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#00E599] flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 animate-pulse" /> Live Telemetry Feed
                      </h4>
                      <p className="text-xs font-bold text-white">{selectedZoneTelemetry.region}</p>
                      
                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between border-b border-[#102A22] pb-1.5 text-slate-400">
                          <span>Soil Moisture:</span>
                          <span className="text-[#00E599] font-bold">{selectedZoneTelemetry.soilMoisture}</span>
                        </div>
                        <div className="flex justify-between border-b border-[#102A22] pb-1.5 text-slate-400">
                          <span>NDVI Canopy Index:</span>
                          <span className="text-[#00E5FF] font-bold">{selectedZoneTelemetry.ndviIndex}</span>
                        </div>
                        <div className="flex justify-between border-b border-[#102A22] pb-1.5 text-slate-400">
                          <span>IoT Nodes Active:</span>
                          <span className="text-white font-bold">{selectedZoneTelemetry.activeSensors} Units</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Consensus Hash:</span>
                          <span className="text-emerald-400">{selectedZoneTelemetry.signalIntegrity}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#040E0C] border border-[#102A22] text-xs space-y-2">
                      <span className="text-slate-400 font-medium block">Geofence Boundary Pass:</span>
                      <p className="text-slate-300">All registered transit shipments adhere strictly to permitted agricultural trade routes.</p>
                      <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-[#00E599] font-mono text-[11px] flex items-center justify-between">
                        <span>Tamper Verification: PASS</span>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ALERTS & NOTIFICATIONS */}
          {activeTab === "Alerts & Notifications" && (
            <div className="space-y-6">
              <div className="bg-[#071311] border border-[#143228] rounded-2xl p-5">
                <div className="flex justify-between items-center mb-5">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Bell className="w-5 h-5 text-[#00E599]" />
                      Real-Time Security & Fraud Incident Alerts
                    </h3>
                    <p className="text-xs text-slate-400">Automated ledger heuristics flagging duplicate claims and cold-chain temperature violations.</p>
                  </div>
                  <span className="text-xs font-mono text-[#00E599] bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl">
                    {alerts.filter(a => !a.resolved).length} Pending Actions
                  </span>
                </div>

                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                        alert.resolved 
                          ? "bg-[#040E0C]/40 border-[#102A22] opacity-60"
                          : alert.type === "CRITICAL"
                            ? "bg-rose-950/20 border-rose-500/40"
                            : alert.type === "WARNING"
                              ? "bg-amber-950/20 border-amber-500/40"
                              : "bg-emerald-950/20 border-emerald-500/40"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg mt-0.5 ${
                          alert.type === "CRITICAL" ? "bg-rose-500/20 text-rose-400" : alert.type === "WARNING" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-[#00E599]"
                        }`}>
                          {alert.type === "CRITICAL" ? <AlertOctagon className="w-4 h-4" /> : alert.type === "WARNING" ? <AlertTriangle className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-white">{alert.title}</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border text-slate-300 bg-[#040E0C]">
                              {alert.target}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">{alert.time}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{alert.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {alert.resolved ? (
                          <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-[#00E599] border border-emerald-500/20 text-xs font-mono flex items-center gap-1 font-semibold">
                            <Check className="w-3.5 h-3.5" /> Resolved
                          </span>
                        ) : (
                          <button
                            onClick={() => handleResolveAlert(alert.id)}
                            className="px-3 py-1.5 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-lg text-xs transition-all shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
                          >
                            Resolve & Audit Block
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: SYSTEM SETTINGS */}
          {activeTab === "System Settings" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-[#071311] border border-[#143228] rounded-2xl p-6">
                <div className="flex justify-between items-center mb-5">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-[#00E599]" />
                      Consensus Node & Protocol Settings
                    </h3>
                    <p className="text-xs text-slate-400">Configure validator parameters, auto-sync intervals, and cryptographic proof engines.</p>
                  </div>
                  {settingsSaved && (
                    <span className="text-xs font-mono text-[#00E599] bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl animate-fade-in flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Configuration Committed
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-slate-300 font-medium">Validator Node Identity</label>
                      <input
                        type="text"
                        value={settings.nodeName}
                        onChange={(e) => setSettings({ ...settings, nodeName: e.target.value })}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-[#00E599] font-mono"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-300 font-medium">Consensus Mechanism</label>
                      <select
                        value={settings.consensusMode}
                        onChange={(e) => setSettings({ ...settings, consensusMode: e.target.value })}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-[#00E599]"
                      >
                        <option>Proof-of-Authority (PoA)</option>
                        <option>Raft Fault-Tolerant Consensus</option>
                        <option>Proof-of-Stake (Hybrid Testnet)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-slate-300 font-medium">Cryptographic Hash Engine</label>
                      <input
                        type="text"
                        disabled
                        value={settings.hashAlgorithm}
                        className="w-full bg-[#040E0C]/60 border border-[#102A22] rounded-xl p-2.5 text-xs text-slate-400 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-300 font-medium">Auto-Sync Polling Interval (Seconds)</label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={settings.autoSyncInterval}
                        onChange={(e) => setSettings({ ...settings, autoSyncInterval: parseInt(e.target.value) || 3 })}
                        className="w-full bg-[#040E0C] border border-[#12382D] rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-[#00E599] font-mono"
                      />
                    </div>
                  </div>

                  {/* Database Maintenance Section */}
                  <div className="p-4 rounded-xl bg-[#040E0C] border border-[#102A22] flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white text-xs block">Relational Ledger (SQLite Backend)</span>
                      <span className="text-[11px] text-slate-400">Database connected at <code className="font-mono text-[#00E599]">agri-chain-backend/db.sqlite3</code></span>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportLedgerJSON}
                      className="px-3 py-1.5 bg-[#0A261E] hover:bg-[#12382D] text-[#00E599] border border-[#174838] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Backup Ledger
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
                  >
                    Save Protocol Configuration
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}