"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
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
  RefreshCw, 
  ChevronRight,
  User,
  LogOut,
  Check,
  Globe,
  Map as MapIcon,
  Radio,
  Satellite,
  Activity,
  Layers,
  X,
  Lock,
  Cpu,
  Sliders,
  AlertOctagon,
  Download,
  CheckCheck,
  KeyRound,
  Fingerprint,
  Sparkles
} from "lucide-react";
import confetti from "canvas-confetti";
import IndiaSupplyMap from "../components/IndiaSupplyMap";

const GlobeScene = dynamic(() => import("../components/GlobeScene"), { ssr: false });

const API_BASE = "http://127.0.0.1:8000/api";

interface UserProfile {
  name: string;
  role: "Ministry Admin" | "Registered Farmer" | "Logistics Validator";
  id: string;
  avatar: string;
  state: string;
  wallet: string;
  badgeColor: string;
}

interface DemoNotification {
  id: string;
  type: "CRITICAL" | "WARNING" | "SUCCESS" | "INFO";
  title: string;
  desc: string;
  time: string;
  target: string;
  read: boolean;
}

const DEMO_PROFILES: Record<string, UserProfile> = {
  admin: {
    name: "Dr. Arvind Deshmukh",
    role: "Ministry Admin",
    id: "GOV-IN-ADM-8802",
    avatar: "AD",
    state: "National Agri Portal (Delhi)",
    wallet: "0x89f2...41a0",
    badgeColor: "bg-emerald-500/20 text-[#00E599] border-emerald-500/40"
  },
  farmer: {
    name: "Rahul Kumar",
    role: "Registered Farmer",
    id: "AGRI-FMR-102938",
    avatar: "RK",
    state: "Burdwan Cluster, West Bengal",
    wallet: "0x3ac4...77d1",
    badgeColor: "bg-cyan-500/20 text-[#00E5FF] border-cyan-500/40"
  },
  logistics: {
    name: "Vikram Singh",
    role: "Logistics Validator",
    id: "LOG-CENTRAL-099",
    avatar: "VS",
    state: "Nagpur Transit Depot, MH",
    wallet: "0x1bb8...99e3",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/40"
  }
};

export default function AgriChainMasterUI() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState("Command Center");
  const [quickView, setQuickView] = useState<"map" | "globe">("map");

  // User Profile Auth State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(DEMO_PROFILES.admin);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"quick" | "custom">("quick");
  const [customLoginInput, setCustomLoginInput] = useState({ name: "", role: "Registered Farmer", id: "" });

  const [showGlobeModal, setShowGlobeModal] = useState(false);

  // Interactive Demo Notifications State
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [notifications, setNotifications] = useState<DemoNotification[]>([
    {
      id: "NTF-901",
      type: "CRITICAL",
      title: "Duplicate Subsidy Attempt Detected",
      desc: "Plot #WB-BDN-09 triggered heuristic alert: Multiple grant applications submitted.",
      time: "2m ago",
      target: "Burdwan Node",
      read: false
    },
    {
      id: "NTF-902",
      type: "WARNING",
      title: "Cold Chain Temperature Threshold",
      desc: "Reefer Truck WB-74-902 reported spike to 7.2°C (Permitted: 4.5°C) on NH-19.",
      time: "8m ago",
      target: "Nagpur Depot",
      read: false
    },
    {
      id: "NTF-903",
      type: "SUCCESS",
      title: "PM-KISAN DBT Disbursal Confirmed",
      desc: "₹25,000 disbursed to Rahul Kumar. Block #00425 finalized on PoA ledger.",
      time: "15m ago",
      target: "Ledger PoA",
      read: false
    },
    {
      id: "NTF-904",
      type: "INFO",
      title: "Consensus Node Agreement Achieved",
      desc: "35 / 35 Validator Nodes agreed on state root Merkle tree hash.",
      time: "32m ago",
      target: "Mainnet",
      read: true
    }
  ]);

  const [stats, setStats] = useState({ total_farmers: 245781, total_subsidies: 25.48, total_blocks: 3289, total_batches: 1289 });
  const [farmers, setFarmers] = useState<any[]>([
    { id: 1, name: "Rahul Kumar", farmer_id: "AGRI-FMR-102938", land_acres: 2.4, primary_crop: "Gobindobhog Rice", district: "Burdwan", state: "West Bengal", blockchain_hash: "0x3ac4...77d1" },
    { id: 2, name: "Gurpreet Singh", farmer_id: "AGRI-FMR-102939", land_acres: 4.8, primary_crop: "Sharbati Wheat", district: "Ludhiana", state: "Punjab", blockchain_hash: "0x89a1...c4b2" },
    { id: 3, name: "Tenzing Sherpa", farmer_id: "AGRI-FMR-102940", land_acres: 1.8, primary_crop: "Organic Cardamom", district: "Gangtok", state: "Sikkim", blockchain_hash: "0x7aa1...90fe" }
  ]);

  const [ledgerBlocks, setLedgerBlocks] = useState<any[]>([
    { index: "00425", type: "SUBSIDY_APPROVED", detail: "Subsidy approved - ₹25,000 to Rahul Kumar", time: "2s ago", current_hash: "0x89a01f4...", previous_hash: "0x3bc901a..." },
    { index: "00424", type: "CROP_REGISTERED", detail: "Crop registered - Gobindobhog Rice", time: "8s ago", current_hash: "0x3bc901a...", previous_hash: "0x7fa920c..." },
    { index: "00423", type: "SHIPMENT_DISPATCHED", detail: "Shipment dispatched - 2,100 MT", time: "18s ago", current_hash: "0x7fa920c...", previous_hash: "0x1ea092b..." },
    { index: "00422", type: "WAREHOUSE_RECEIVED", detail: "Warehouse received - Burdwan Cluster", time: "32s ago", current_hash: "0x1ea092b...", previous_hash: "0x9ca871f..." },
    { index: "00421", type: "FARMER_REGISTERED", detail: "Farmer registered - AGRI-FMR-102938", time: "45s ago", current_hash: "0x9ca871f...", previous_hash: "0x0000000..." },
  ]);

  // Forms and settings
  const [newFarmer, setNewFarmer] = useState({ name: "", state: "West Bengal", district: "Burdwan", land_acres: 2.4, primary_crop: "Wheat" });
  const [verifyCode, setVerifyCode] = useState("AGRI-WHT-2026-00931");
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [settings, setSettings] = useState({
    nodeName: "Kolkata-Central-Validator-01",
    consensusMode: "Proof-of-Authority (PoA)",
    autoSyncInterval: 3,
    hashAlgorithm: "SHA-256 (Merkle Tree)",
    blockFinalityTarget: "2.1s"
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
      if (resFarmers.length) setFarmers(resFarmers);
      if (resLedger.length) setLedgerBlocks(resLedger);
    } catch (e) {
      console.log("Cached state operating in hybrid mode");
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchState();
  }, []);

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    confetti({ particleCount: 35, spread: 45 });
  };

  const handleClearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleDemoSignIn = (userKey: "admin" | "farmer" | "logistics") => {
    setCurrentUser(DEMO_PROFILES[userKey]);
    setShowUserMenu(false);
    setShowAuthModal(false);
    confetti({ particleCount: 60, spread: 60 });
  };

  const handleCustomSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLoginInput.name) return;

    const initials = customLoginInput.name
      .split(" ")
      .map(part => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2) || "US";

    const customProfile: UserProfile = {
      name: customLoginInput.name,
      role: customLoginInput.role as any,
      id: customLoginInput.id || `DEMO-USER-${Math.floor(1000 + Math.random() * 9000)}`,
      avatar: initials,
      state: "Verified Demo Node",
      wallet: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
      badgeColor: "bg-emerald-500/20 text-[#00E599] border-emerald-500/40"
    };

    setCurrentUser(customProfile);
    setShowAuthModal(false);
    setShowUserMenu(false);
    confetti({ particleCount: 70, spread: 65 });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowUserMenu(false);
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
        confetti({ particleCount: 70, spread: 60 });
        setNewFarmer({ name: "", state: "West Bengal", district: "Burdwan", land_acres: 2.4, primary_crop: "Wheat" });
        fetchState();
      }
    } catch (err) {
      const mockCreated = {
        id: Date.now(),
        name: newFarmer.name,
        farmer_id: `AGRI-FMR-${Math.floor(100000 + Math.random() * 900000)}`,
        land_acres: newFarmer.land_acres,
        primary_crop: newFarmer.primary_crop,
        district: newFarmer.district,
        state: newFarmer.state,
        blockchain_hash: `0x${Math.random().toString(16).substring(2, 10)}...`
      };
      setFarmers(prev => [mockCreated, ...prev]);
      confetti({ particleCount: 75, spread: 60 });
      setNewFarmer({ name: "", state: "West Bengal", district: "Burdwan", land_acres: 2.4, primary_crop: "Wheat" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApproveSubsidy = (farmerName: string) => {
    const newBlock = {
      index: `00${ledgerBlocks.length + 421}`,
      type: "SUBSIDY_APPROVED",
      detail: `Subsidy approved - ₹25,000 to ${farmerName}`,
      time: "Just now",
      current_hash: `0x${Math.random().toString(16).substring(2, 10)}...`,
      previous_hash: ledgerBlocks[0]?.current_hash || "0x000..."
    };
    setLedgerBlocks(prev => [newBlock, ...prev]);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.8 } });
  };

  const handleVerify = async (code: string) => {
    setIsVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/products/${code}/verify/`);
      const data = await res.json();
      setVerifyResult(data);
    } catch (err) {
      setVerifyResult({
        verified: true,
        farmer: "Rahul Kumar",
        district: "Burdwan",
        state: "West Bengal",
        stage: "Direct Mandi Dispatched",
        stages_verified: [
          { stage: "Soil Testing & NPOP Organic Audit", location: "Burdwan Regional Terminal" },
          { stage: "Harvest & Moisture Scan (38.2%)", location: "Cluster Field Node #09" },
          { stage: "Cold Storage Ingress (4.1°C)", location: "Nagpur Transit Depot #12" }
        ]
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
    confetti({ particleCount: 50, spread: 55 });
  };

  if (!mounted) return null;

  return (
    <div className={`min-h-screen flex font-sans transition-colors duration-500 ${
      isDark 
        ? "bg-[#010705] text-slate-100 selection:bg-[#00E599] selection:text-black" 
        : "bg-gradient-to-br from-slate-50 via-emerald-50/20 to-teal-50/30 text-slate-900 selection:bg-emerald-500 selection:text-white"
    }`}>
      
      {/* 1. LEFT SIDEBAR */}
      <aside className={`w-64 p-5 flex flex-col justify-between hidden md:flex shrink-0 border-r transition-all duration-300 ${
        isDark 
          ? "bg-[#020b08] border-[#082a1d]" 
          : "bg-white/80 border-emerald-100/80 backdrop-blur-xl shadow-lg shadow-emerald-950/5"
      }`}>
        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#00E599] shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className={`font-bold text-sm tracking-wide block ${isDark ? "text-white" : "text-slate-900"}`}>AGRI-CHAIN</span>
              <p className={`text-[9px] leading-tight ${isDark ? "text-slate-400" : "text-emerald-700 font-medium"}`}>Transparent Agriculture. Trusted by Everyone.</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 text-xs">
            {[
              { label: "Command Center", icon: LayoutDashboard },
              { label: "Farmers & Registry", icon: Users, hasArrow: true },
              { label: "Subsidies & Grants", icon: HandCoins, hasArrow: true },
              { label: "Verify Product", icon: QrCode },
              { label: "Live Ledger", icon: FileText },
              { label: "System Settings", icon: Settings },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-medium transition-all cursor-pointer ${
                  activeTab === item.label
                    ? isDark 
                      ? "bg-[#04281b] text-[#00E599] border border-[#094d34] shadow-sm shadow-emerald-500/10 font-semibold"
                      : "bg-emerald-600 text-white shadow-md shadow-emerald-600/25 font-semibold"
                    : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-[#031c13]"
                      : "text-slate-600 hover:text-emerald-950 hover:bg-emerald-50/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.hasArrow && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className={`space-y-3.5 pt-4 border-t ${isDark ? "border-[#082a1d]" : "border-emerald-100"}`}>
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">Quick View Toggle</span>
            <div className={`grid grid-cols-2 gap-1 p-1 rounded-2xl text-[10px] font-mono border ${
              isDark ? "bg-[#010c08] border-[#082a1d]" : "bg-emerald-50/60 border-emerald-100 shadow-inner"
            }`}>
              <button 
                onClick={() => setQuickView("map")} 
                className={`py-1.5 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  quickView === "map" 
                    ? isDark ? "bg-[#00E599] text-slate-950 font-bold" : "bg-emerald-600 text-white font-bold shadow-sm" 
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <MapIcon className="w-3 h-3" /> Map View
              </button>
              <button 
                onClick={() => setQuickView("globe")} 
                className={`py-1.5 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  quickView === "globe" 
                    ? isDark ? "bg-[#00E599] text-slate-950 font-bold" : "bg-emerald-600 text-white font-bold shadow-sm" 
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Globe className="w-3 h-3" /> Globe View
              </button>
            </div>
          </div>

          <div className={`p-3.5 rounded-2xl flex items-center justify-between border ${
            isDark 
              ? "bg-[#02140e] border-[#082a1d]" 
              : "bg-white border-emerald-100 shadow-sm"
          }`}>
            <div>
              <span className="text-[10px] font-bold text-[#00E599] block flex items-center gap-1">🛡 System Health</span>
              <span className={`text-[9px] ${isDark ? "text-slate-400" : "text-slate-500 font-medium"}`}>All systems operational</span>
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-[#00E599] border-t-transparent flex items-center justify-center font-bold text-[10px] text-[#00E599] font-mono">
              100%
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MAIN VIEWPORT */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        
        {/* Top Navbar */}
        <header className={`h-16 border-b px-6 flex items-center justify-between shrink-0 sticky top-0 z-30 backdrop-blur-xl transition-all duration-300 ${
          isDark 
            ? "border-[#082a1d] bg-[#020b08]/85 shadow-sm" 
            : "border-emerald-100 bg-white/80 shadow-sm shadow-emerald-900/5"
        }`}>
          <div className="relative w-96">
            <input
              type="text"
              placeholder="Search by Farmer ID, Product ID, Block, etc... (Ctrl+K)"
              className={`w-full rounded-2xl px-3.5 py-2 pl-9 text-xs focus:outline-none focus:border-[#00E599] border transition-all ${
                isDark 
                  ? "bg-[#010e0a] border-[#082a1d] text-slate-200 placeholder:text-slate-500" 
                  : "bg-emerald-50/40 border-emerald-100 text-slate-800 placeholder:text-slate-400 shadow-inner"
              }`}
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
          </div>

          <div className="flex items-center gap-4">
            {/* Beautiful Dark/Light Switcher */}
            <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-2xl text-xs font-mono select-none transition-all ${
              isDark ? "bg-[#010e0a] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
            }`}>
              <span className={`text-[11px] ${isDark ? "text-emerald-400 font-bold" : "text-slate-400"}`}>Dark</span>
              <button 
                onClick={() => setIsDark(!isDark)} 
                className={`w-8 h-4.5 rounded-full p-0.5 flex items-center transition-colors duration-300 cursor-pointer ${
                  isDark ? "bg-[#00E599]" : "bg-slate-300"
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-slate-950 shadow-md transition-transform duration-300 ${
                  isDark ? "translate-x-3.5" : "translate-x-0"
                }`} />
              </button>
              <span className={`text-[11px] ${!isDark ? "text-emerald-700 font-bold" : "text-slate-400"}`}>Light</span>
            </div>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                className={`p-2.5 rounded-2xl border relative transition-all cursor-pointer ${
                  isDark 
                    ? "bg-[#010e0a] border-[#082a1d] text-slate-400 hover:text-white" 
                    : "bg-white border-emerald-100 text-slate-600 hover:text-slate-900 shadow-sm"
                }`}
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold absolute -top-1 -right-1 flex items-center justify-center font-mono animate-pulse shadow-sm shadow-rose-500/50">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {showNotificationMenu && (
                <div className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl p-5 border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl ${
                  isDark 
                    ? "bg-[#020b08]/95 border-[#082a1d] text-slate-100" 
                    : "bg-white/95 border-emerald-100 text-slate-900 shadow-xl shadow-emerald-950/10"
                }`}>
                  <div className="flex justify-between items-center border-b pb-3 mb-3 border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs">Security & Incident Alerts</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold">
                        {unreadNotificationCount} New
                      </span>
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button 
                        onClick={handleMarkAllNotificationsRead}
                        className="text-[10px] text-[#00E599] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No active alerts.</p>
                    ) : (
                      notifications.map((n) => (
                        <div 
                          key={n.id}
                          className={`p-3.5 rounded-2xl border transition-all text-xs ${
                            n.read 
                              ? isDark ? "bg-[#010705]/60 border-[#082a1d] opacity-60" : "bg-slate-50 border-slate-200 opacity-60"
                              : n.type === "CRITICAL"
                                ? "bg-rose-950/20 border-rose-500/40"
                                : n.type === "WARNING"
                                  ? "bg-amber-950/20 border-amber-500/40"
                                  : "bg-emerald-950/20 border-emerald-500/40"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              {n.type === "CRITICAL" ? (
                                <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0" />
                              ) : n.type === "WARNING" ? (
                                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                              ) : (
                                <CheckCircle2 className="w-4 h-4 text-[#00E599] shrink-0" />
                              )}
                              <span className="font-bold text-[11px] leading-tight">{n.title}</span>
                            </div>
                            <button 
                              onClick={() => handleClearNotification(n.id)}
                              className="text-slate-400 hover:text-slate-200 p-0.5 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{n.desc}</p>
                          <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-2.5 pt-1.5 border-t border-white/5">
                            <span>Target: {n.target}</span>
                            <span>{n.time}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* USER LOGIN / PROFILE TRIGGER IN TOP-RIGHT */}
            <div className="relative">
              {currentUser ? (
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-bold text-xs text-[#00E599] cursor-pointer hover:border-[#00E599] transition-all shadow-md shadow-emerald-500/10 active:scale-95"
                  title="Click to manage user login"
                >
                  {currentUser.avatar}
                </button>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-4 py-2 rounded-2xl bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all cursor-pointer active:scale-95"
                >
                  <KeyRound className="w-3.5 h-3.5" /> Login
                </button>
              )}

              {/* Logged-In User Details Dropdown */}
              {showUserMenu && currentUser && (
                <div className={`absolute right-0 mt-2 w-72 rounded-3xl p-5 border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl ${
                  isDark 
                    ? "bg-[#020b08]/95 border-[#082a1d] text-slate-100" 
                    : "bg-white/95 border-emerald-100 text-slate-900 shadow-xl shadow-emerald-950/10"
                }`}>
                  <div className="flex items-center gap-3 border-b pb-3.5 mb-3.5 border-emerald-500/20">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-sm text-[#00E599]">
                      {currentUser.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs truncate">{currentUser.name}</p>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border inline-block mt-0.5 ${currentUser.badgeColor}`}>
                        {currentUser.role}
                      </span>
                    </div>
                  </div>

                  <div className={`text-[10px] font-mono space-y-1.5 p-3 rounded-2xl border mb-3.5 ${
                    isDark ? "bg-[#010705] border-[#082a1d] text-slate-400" : "bg-emerald-50/50 border-emerald-100 text-slate-600"
                  }`}>
                    <div className="flex justify-between">
                      <span>Node ID:</span>
                      <span className={`font-bold ${isDark ? "text-slate-200" : "text-slate-900"}`}>{currentUser.id}</span>
                    </div>
                    <div className="flex justify-between truncate">
                      <span>Signer Key:</span>
                      <span className="text-[#00E599]">{currentUser.wallet}</span>
                    </div>
                    <div className="flex justify-between truncate">
                      <span>Location:</span>
                      <span className={isDark ? "text-slate-300" : "text-slate-700"}>{currentUser.state}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        setShowAuthModal(true);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                        isDark ? "text-slate-300 hover:bg-emerald-500/10 hover:text-[#00E599]" : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5" /> Switch Persona / Account
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <LogOut className="w-3.5 h-3.5" /> Sign Out from Node
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Canvas */}
        <div className="p-6 space-y-5">
          
          {/* TAB: COMMAND CENTER */}
          {activeTab === "Command Center" && (
            <div className="space-y-5">
              
              {/* TOP SECTION: MAP VIEW OR EXPANDED GLOBE VIEW */}
              {quickView === "map" ? (
                <IndiaSupplyMap isDark={isDark} />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  
                  {/* Expanded 3D Cyber-Green Earth (Left Col 8) */}
                  <div className={`lg:col-span-8 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden transition-all border ${
                    isDark 
                      ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-2xl shadow-emerald-950/40" 
                      : "bg-gradient-to-b from-white to-emerald-50/40 border-emerald-100 shadow-xl shadow-emerald-900/5 backdrop-blur-md"
                  }`}>
                    <div className="flex justify-between items-start mb-2 z-10">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#00E599] font-bold flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 animate-pulse text-[#00E599]" />
                          EXPANDED 3D CONSENSUS TOPOLOGY & TELEMETRY
                        </span>
                        <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-500 font-medium"}`}>Global Validator Network • PoA Finality Protocol</p>
                      </div>
                      <button 
                        onClick={() => setQuickView("map")}
                        className={`px-3 py-1.5 border rounded-xl text-xs font-mono cursor-pointer transition-all ${
                          isDark 
                            ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-[#00E599] border-emerald-500/30" 
                            : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200"
                        }`}
                      >
                        Return to Map View
                      </button>
                    </div>

                    <div className="w-full h-[370px]">
                      <GlobeScene />
                    </div>

                    <div className={`flex items-center justify-between text-[10px] font-mono pt-2.5 border-t ${
                      isDark ? "border-[#082a1d] text-slate-400" : "border-emerald-100 text-slate-500"
                    }`}>
                      <span>Orbit Synchronizer: <b className="text-[#00E599]">Active (4 Satellites)</b></span>
                      <span>Cryptographic Block Finality: <b className={isDark ? "text-white" : "text-slate-900 font-bold"}>2.1s</b></span>
                    </div>
                  </div>

                  {/* Right Col 4: Global Consensus Details Panel */}
                  <div className={`lg:col-span-4 rounded-3xl p-5 flex flex-col justify-between transition-all border ${
                    isDark 
                      ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-2xl shadow-emerald-950/40" 
                      : "bg-gradient-to-b from-white to-emerald-50/40 border-emerald-100 shadow-xl shadow-emerald-900/5 backdrop-blur-md"
                  }`}>
                    <div className="space-y-3.5">
                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#00E599] font-bold block">
                          GLOBAL NETWORK INTELLIGENCE
                        </span>
                        <h4 className={`text-base font-bold flex items-center gap-1.5 mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                          <Satellite className="w-4 h-4 text-[#00E599]" />
                          Validator PoA Mainnet #03289
                        </h4>
                        <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>35 / 35 Distributed Validator Nodes Synced</p>
                      </div>

                      {/* Globe Metric Cards */}
                      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        <div className={`p-2.5 rounded-xl border ${
                          isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100 shadow-sm"
                        }`}>
                          <span className="text-[9px] text-slate-400 block font-sans">Active Validators</span>
                          <p className="font-bold text-[#00E599] text-[11px] mt-0.5">128 Nodes</p>
                        </div>
                        <div className={`p-2.5 rounded-xl border ${
                          isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100 shadow-sm"
                        }`}>
                          <span className="text-[9px] text-slate-400 block font-sans">Participating Nations</span>
                          <p className={`font-bold text-[11px] mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>24 Countries</p>
                        </div>
                        <div className={`p-2.5 rounded-xl border ${
                          isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100 shadow-sm"
                        }`}>
                          <span className="text-[9px] text-slate-400 block font-sans">Avg Throughput</span>
                          <p className="font-bold text-[#00E5FF] text-[11px] mt-0.5">320 TPS</p>
                        </div>
                        <div className={`p-2.5 rounded-xl border ${
                          isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100 shadow-sm"
                        }`}>
                          <span className="text-[9px] text-slate-400 block font-sans">Consensus Uptime</span>
                          <p className="font-bold text-[#00E599] text-[11px] mt-0.5">99.98%</p>
                        </div>
                      </div>

                      {/* Merkle Proof Signatures */}
                      <div className={`p-3 rounded-2xl border text-[10px] font-mono space-y-1.5 ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-slate-50 border-slate-200"
                      }`}>
                        <div className="flex justify-between text-slate-400">
                          <span>Merkle State Root:</span>
                          <span className="text-emerald-500 font-bold">0x7e81...f302</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Consensus Engine:</span>
                          <span className={isDark ? "text-white" : "text-slate-800"}>Proof-of-Authority</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Hash Algorithm:</span>
                          <span className="text-[#00E5FF]">SHA-256 (256-bit)</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setShowGlobeModal(true)}
                      className={`mt-4 w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95 ${
                        isDark 
                          ? "bg-[#05281a] hover:bg-[#083b27] text-[#00E599] border border-[#0a422b] shadow-emerald-950/50" 
                          : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20"
                      }`}
                    >
                      View Full Globe Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              )}

              {/* BOTTOM 4-CARD ROW */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* 1. Live Consensus Globe Card */}
                <div 
                  onClick={() => setQuickView(quickView === "globe" ? "map" : "globe")}
                  className={`p-4 rounded-3xl border flex flex-col justify-between transition-all cursor-pointer hover:border-[#00E599] ${
                    isDark 
                      ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-lg shadow-emerald-950/30" 
                      : "bg-white border-emerald-100 shadow-md shadow-emerald-900/5 hover:shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <span className={`text-xs font-bold uppercase block ${isDark ? "text-white" : "text-slate-900"}`}>LIVE CONSENSUS GLOBE</span>
                        <span className="text-[10px] text-slate-400">Click to Toggle Hero Globe</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#00E599] font-bold">● LIVE</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-32 h-32">
                        <GlobeScene />
                      </div>
                      <div className="space-y-1.5 text-xs font-mono">
                        <div><p className={`font-bold leading-none ${isDark ? "text-white" : "text-slate-900"}`}>128</p><span className="text-[9px] text-slate-400">Total Validators</span></div>
                        <div><p className={`font-bold leading-none ${isDark ? "text-white" : "text-slate-900"}`}>24</p><span className="text-[9px] text-slate-400">Countries</span></div>
                        <div><p className={`font-bold leading-none ${isDark ? "text-white" : "text-slate-900"}`}>2.3s</p><span className="text-[9px] text-slate-400">Avg Block Time</span></div>
                        <div><p className="font-bold text-[#00E599] leading-none">99.98%</p><span className="text-[9px] text-slate-400">Uptime</span></div>
                      </div>
                    </div>
                  </div>

                  <div className={`border-t pt-2 flex justify-between items-center text-[9px] font-mono text-slate-400 ${
                    isDark ? "border-[#082a1d]" : "border-emerald-100"
                  }`}>
                    <span>Consensus: <b className="text-[#00E599]">PoA</b></span>
                    <span className="text-[#00E599] hover:underline flex items-center gap-1 font-medium">Expand Globe <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </div>

                {/* 2. Live Ledger Block Feed */}
                <div className={`p-4 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                  isDark 
                    ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-lg shadow-emerald-950/30" 
                    : "bg-white border-emerald-100 shadow-md shadow-emerald-900/5"
                }`}>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`text-xs font-bold uppercase block ${isDark ? "text-white" : "text-slate-900"}`}>LIVE LEDGER BLOCK FEED</span>
                        <span className="text-[10px] text-slate-400">Real-time Immutable Records</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#00E599] font-bold">● LIVE</span>
                    </div>

                    <div className="space-y-2 max-h-[175px] overflow-y-auto">
                      {ledgerBlocks.slice(0, 5).map((b, i) => (
                        <div key={i} className={`p-2.5 rounded-2xl border text-xs font-mono transition-colors ${
                          isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/40 border-emerald-100"
                        }`}>
                          <div className="flex justify-between font-bold text-[#00E599]">
                            <span>BLOCK #{b.index}</span>
                            <span className="text-[9px] text-slate-400 font-sans">{b.time}</span>
                          </div>
                          <p className={`text-[10px] font-sans mt-0.5 truncate ${isDark ? "text-slate-300" : "text-slate-700"}`}>{b.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab("Live Ledger")}
                    className={`border-t pt-2 text-[#00E599] text-[10px] font-mono flex items-center justify-center gap-1 hover:underline cursor-pointer font-medium ${
                      isDark ? "border-[#082a1d]" : "border-emerald-100"
                    }`}
                  >
                    View Full Ledger <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* 3. Quick Analytics */}
                <div className={`p-4 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                  isDark 
                    ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-lg shadow-emerald-950/30" 
                    : "bg-white border-emerald-100 shadow-md shadow-emerald-900/5"
                }`}>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <span className={`text-xs font-bold uppercase block ${isDark ? "text-white" : "text-slate-900"}`}>QUICK ANALYTICS</span>
                        <span className="text-[9px] text-slate-400 font-normal">This Month Overview</span>
                      </div>
                      <div className={`flex gap-1 text-[8px] font-mono p-0.5 rounded-xl border ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/60 border-emerald-100"
                      }`}>
                        <button className="px-1.5 py-0.5 rounded text-slate-400">7D</button>
                        <button className="px-1.5 py-0.5 rounded bg-[#00E599] text-slate-950 font-bold">30D</button>
                        <button className="px-1.5 py-0.5 rounded text-slate-400">90D</button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                      <div className={`p-2 rounded-xl border ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/30 border-emerald-100"
                      }`}>
                        <span className="text-[8px] text-slate-400 block font-sans">Farmers Registered</span>
                        <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>2,458</p>
                        <span className="text-[8px] text-[#00E599]">↑ 12.5%</span>
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/30 border-emerald-100"
                      }`}>
                        <span className="text-[8px] text-slate-400 block font-sans">Subsidies Disbursed</span>
                        <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>₹25.48 Cr</p>
                        <span className="text-[8px] text-amber-500">↑ 18.7%</span>
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/30 border-emerald-100"
                      }`}>
                        <span className="text-[8px] text-slate-400 block font-sans">Crops Registered</span>
                        <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>3,782</p>
                        <span className="text-[8px] text-[#00E599]">↑ 15.2%</span>
                      </div>
                      <div className={`p-2 rounded-xl border ${
                        isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/30 border-emerald-100"
                      }`}>
                        <span className="text-[8px] text-slate-400 block font-sans">Shipments Tracked</span>
                        <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>1,289</p>
                        <span className="text-[8px] text-purple-400">↑ 14.2%</span>
                      </div>
                    </div>

                    <div className="space-y-1 text-[9px] font-mono">
                      <div className="flex justify-between text-slate-400"><span>Rice</span><span>2,100 MT</span></div>
                      <div className={`w-full h-1 rounded-full overflow-hidden ${isDark ? "bg-[#010705]" : "bg-slate-100"}`}><div className="w-[85%] h-full bg-[#00E599]" /></div>
                      <div className="flex justify-between text-slate-400"><span>Wheat</span><span>1,520 MT</span></div>
                      <div className={`w-full h-1 rounded-full overflow-hidden ${isDark ? "bg-[#010705]" : "bg-slate-100"}`}><div className="w-[65%] h-full bg-[#00E599]" /></div>
                    </div>
                  </div>
                </div>

                {/* 4. Recent Activity */}
                <div className={`p-4 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                  isDark 
                    ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-lg shadow-emerald-950/30" 
                    : "bg-white border-emerald-100 shadow-md shadow-emerald-900/5"
                }`}>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-xs font-bold uppercase ${isDark ? "text-white" : "text-slate-900"}`}>RECENT ACTIVITY</span>
                      <span className="text-[9px] font-mono text-slate-400">All Activity ▾</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {[
                        { title: "New farmer registered", sub: "Rahul Kumar - West Bengal", time: "2m ago" },
                        { title: "Subsidy approved", sub: "₹25,000 to Rahul Kumar", time: "5m ago" },
                        { title: "Crop registered", sub: "Gobindobhog Rice - 2.4 Acres", time: "12m ago" },
                        { title: "Shipment dispatched", sub: "2,100 MT to Karnataka", time: "23m ago" },
                        { title: "Product verified", sub: "AGRI-RICE-00421 verified", time: "30m ago" },
                      ].map((a, i) => (
                        <div key={i} className={`border-b pb-1.5 last:border-0 ${isDark ? "border-[#082a1d]" : "border-emerald-100"}`}>
                          <div className={`flex justify-between font-medium text-[11px] ${isDark ? "text-white" : "text-slate-900"}`}>
                            <span>{a.title}</span>
                            <span className="text-[9px] text-slate-400 font-mono">{a.time}</span>
                          </div>
                          <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>{a.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className={`border-t pt-2 text-[#00E599] text-[10px] font-mono flex items-center justify-center gap-1 hover:underline cursor-pointer font-medium ${
                    isDark ? "border-[#082a1d]" : "border-emerald-100"
                  }`}>
                    View All Activities <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

              {/* Bottom Footer Ribbon */}
              <footer className={`flex flex-col sm:flex-row justify-between items-center text-[10px] border-t pt-3 font-mono ${
                isDark ? "border-[#082a1d] text-slate-500" : "border-emerald-100 text-slate-500"
              }`}>
                <div className="flex items-center gap-3">
                  <span className={isDark ? "text-slate-400" : "text-slate-700 font-medium"}>🛡 Powered by Blockchain</span>
                  <span>• Secured by Cryptography</span>
                  <span>• Driven by Trust</span>
                </div>
                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                  <span className="text-[#00E599] font-medium">● Last Sync: 2 seconds ago</span>
                  <button onClick={fetchState} className="flex items-center gap-1 hover:text-[#00E599] transition-colors cursor-pointer"><RefreshCw className="w-3 h-3" /> Sync Now</button>
                </div>
              </footer>

            </div>
          )}

          {/* TAB: FARMERS & SUBSIDIES */}
          {(activeTab === "Farmers & Registry" || activeTab === "Subsidies & Grants") && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className={`lg:col-span-5 rounded-3xl p-6 border shadow-lg ${
                isDark ? "bg-[#020b08] border-[#082a1d]" : "bg-white border-emerald-100 shadow-emerald-900/5"
              }`}>
                <h3 className={`text-sm font-bold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>Register Verified Farmer</h3>
                <p className="text-xs text-slate-400 mb-4">Creates an immutable digital identity on SQLite SHA-256 ledger.</p>
                <form onSubmit={handleCreateFarmer} className="space-y-3 text-xs">
                  <div>
                    <label className={`block mb-1 ${isDark ? "text-slate-300" : "text-slate-700 font-medium"}`}>Farmer Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sourav Banerjee"
                      value={newFarmer.name}
                      onChange={(e) => setNewFarmer({ ...newFarmer, name: e.target.value })}
                      className={`w-full rounded-2xl p-3 text-xs focus:outline-none focus:border-[#00E599] border ${
                        isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                      }`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={`block mb-1 ${isDark ? "text-slate-300" : "text-slate-700 font-medium"}`}>State</label>
                      <input
                        type="text"
                        value={newFarmer.state}
                        onChange={(e) => setNewFarmer({ ...newFarmer, state: e.target.value })}
                        className={`w-full rounded-2xl p-3 text-xs border ${
                          isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block mb-1 ${isDark ? "text-slate-300" : "text-slate-700 font-medium"}`}>Land (Acres)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newFarmer.land_acres}
                        onChange={(e) => setNewFarmer({ ...newFarmer, land_acres: parseFloat(e.target.value) })}
                        className={`w-full rounded-2xl p-3 text-xs border ${
                          isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                        }`}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-2xl text-xs transition-all shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
                  >
                    {isSubmitting ? "Writing Block..." : "Register & Write to Ledger"}
                  </button>
                </form>
              </div>

              <div className={`lg:col-span-7 rounded-3xl p-6 border shadow-lg ${
                isDark ? "bg-[#020b08] border-[#082a1d]" : "bg-white border-emerald-100 shadow-emerald-900/5"
              }`}>
                <h3 className={`text-sm font-bold mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>Live Farmer Identity Cards</h3>
                <div className="space-y-3 max-h-[380px] overflow-y-auto">
                  {farmers.map((f) => (
                    <div key={f.id} className={`p-4 rounded-2xl border flex justify-between items-center ${
                      isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50/40 border-emerald-100"
                    }`}>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>{f.name}</span>
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-[#00E599] border border-emerald-500/20">{f.farmer_id}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{f.land_acres} Acres • {f.primary_crop} • {f.district}, {f.state}</p>
                      </div>
                      <button 
                        onClick={() => handleApproveSubsidy(f.name)}
                        className="px-3.5 py-2 bg-emerald-500/10 hover:bg-[#00E599] text-[#00E599] hover:text-slate-950 border border-emerald-500/30 rounded-xl text-xs font-semibold cursor-pointer transition-all"
                      >
                        Disburse ₹25k
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: VERIFY PRODUCT */}
          {activeTab === "Verify Product" && (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className={`rounded-3xl p-6 border shadow-lg ${
                isDark ? "bg-[#020b08] border-[#082a1d]" : "bg-white border-emerald-100 shadow-emerald-900/5"
              }`}>
                <h3 className={`text-sm font-bold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>Verify Agricultural Batch Authenticity</h3>
                <p className="text-xs text-slate-400 mb-4">Enter batch ID to audit provenance against cryptographic ledger.</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={verifyCode}
                    onChange={(e) => setVerifyCode(e.target.value)}
                    className={`flex-1 rounded-2xl p-3 text-xs font-mono focus:outline-none focus:border-[#00E599] border ${
                      isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                    }`}
                    placeholder="AGRI-WHT-2026-00931"
                  />
                  <button
                    onClick={() => handleVerify(verifyCode)}
                    className="px-6 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-2xl text-xs transition-all cursor-pointer shadow-md shadow-emerald-500/20"
                  >
                    {isVerifying ? "Verifying..." : "Verify"}
                  </button>
                </div>
              </div>

              {verifyResult && (
                <div className={`p-5 rounded-3xl border ${verifyResult.verified ? "bg-emerald-950/20 border-emerald-500/40" : "bg-rose-950/20 border-rose-500/40"}`}>
                  <div className="flex items-center gap-3 mb-3">
                    {verifyResult.verified ? <CheckCircle2 className="w-6 h-6 text-[#00E599]" /> : <AlertTriangle className="w-6 h-6 text-rose-500" />}
                    <div>
                      <h4 className="text-sm font-bold">{verifyResult.verified ? "CRYPTOGRAPHICALLY AUTHENTIC" : "UNVERIFIED"}</h4>
                      <p className="text-[11px] text-slate-400">Batch: {verifyCode}</p>
                    </div>
                  </div>
                  {verifyResult.stages_verified && (
                    <div className="space-y-1.5 pt-2 border-t border-emerald-500/20 font-mono text-[11px]">
                      {verifyResult.stages_verified.map((st: any, idx: number) => (
                        <div key={idx} className="flex justify-between p-2.5 rounded-xl bg-black/40 border border-emerald-500/20">
                          <span>{st.stage} ({st.location})</span>
                          <span className="text-[#00E599] font-bold">✓ PASS</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: LIVE LEDGER */}
          {activeTab === "Live Ledger" && (
            <div className={`rounded-3xl p-6 border shadow-lg ${
              isDark ? "bg-[#020b08] border-[#082a1d]" : "bg-white border-emerald-100 shadow-emerald-900/5"
            }`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>Complete Immutable Merkle Block Feed</h3>
                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ledgerBlocks, null, 2));
                    const dl = document.createElement("a");
                    dl.setAttribute("href", dataStr);
                    dl.setAttribute("download", `ledger_${Date.now()}.json`);
                    dl.click();
                  }}
                  className="px-3.5 py-2 bg-[#05281a] hover:bg-[#083b27] text-[#00E599] border border-[#0a422b] rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Export Ledger JSON
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className={`border-b ${isDark ? "border-[#082a1d] text-slate-400" : "border-emerald-100 text-slate-600"}`}>
                      <th className="pb-3">BLOCK</th>
                      <th className="pb-3">EVENT TYPE</th>
                      <th className="pb-3">DETAIL</th>
                      <th className="pb-3">CURRENT HASH</th>
                      <th className="pb-3">PREVIOUS HASH</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDark ? "divide-[#082a1d]" : "divide-emerald-50"}`}>
                    {ledgerBlocks.map((b, i) => (
                      <tr key={i} className={isDark ? "hover:bg-[#031710]" : "hover:bg-emerald-50/50"}>
                        <td className="py-3 text-[#00E599] font-bold">#{b.index}</td>
                        <td className="py-3 text-slate-300">{b.type}</td>
                        <td className="py-3 text-slate-400">{b.detail}</td>
                        <td className="py-3 text-slate-400">{b.current_hash}</td>
                        <td className="py-3 text-slate-500">{b.previous_hash}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: SYSTEM SETTINGS */}
          {activeTab === "System Settings" && (
            <div className={`max-w-3xl mx-auto rounded-3xl p-6 border shadow-lg ${
              isDark ? "bg-[#020b08] border-[#082a1d]" : "bg-white border-emerald-100 shadow-emerald-900/5"
            }`}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                    <Sliders className="w-4 h-4 text-[#00E599]" /> Consensus Node Configuration
                  </h3>
                  <p className="text-xs text-slate-400">Validator parameters and cryptographic proof engines.</p>
                </div>
                {settingsSaved && (
                  <span className="text-xs font-mono text-[#00E599] bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Committed
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-slate-400 font-medium">Validator Node Identity</label>
                    <input
                      type="text"
                      value={settings.nodeName}
                      onChange={(e) => setSettings({ ...settings, nodeName: e.target.value })}
                      className={`w-full rounded-2xl p-3 font-mono border ${
                        isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-400 font-medium">Consensus Engine</label>
                    <input
                      type="text"
                      disabled
                      value={settings.consensusMode}
                      className={`w-full rounded-2xl p-3 font-mono border ${
                        isDark ? "bg-[#010705]/60 border-[#082a1d] text-slate-500" : "bg-slate-100 border-slate-200 text-slate-500"
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-2xl text-xs transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
                >
                  Save Protocol Configuration
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      {/* 3. SIMULATED LOGIN / AUTHENTICATION MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className={`w-full max-w-md rounded-3xl p-6 border shadow-2xl relative ${
            isDark ? "bg-[#020b08] border-[#082a1d] text-slate-100" : "bg-white border-slate-200 text-slate-900"
          }`}>
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/40 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#00E599]">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-[#00E599] border border-emerald-500/30 font-bold">
                  SIMULATED ACCESS PORTAL
                </span>
                <h3 className={`text-lg font-bold mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>Agri-Chain Identity Sign-In</h3>
              </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div className={`grid grid-cols-2 gap-1 p-1 rounded-2xl text-xs font-mono mb-4 border ${
              isDark ? "bg-[#010705] border-[#082a1d]" : "bg-emerald-50 border-emerald-100"
            }`}>
              <button 
                onClick={() => setAuthMode("quick")}
                className={`py-2 rounded-xl transition-all cursor-pointer ${
                  authMode === "quick" 
                    ? isDark ? "bg-[#00E599] text-slate-950 font-bold" : "bg-emerald-600 text-white font-bold shadow-sm"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                1-Click Demo Profiles
              </button>
              <button 
                onClick={() => setAuthMode("custom")}
                className={`py-2 rounded-xl transition-all cursor-pointer ${
                  authMode === "custom" 
                    ? isDark ? "bg-[#00E599] text-slate-950 font-bold" : "bg-emerald-600 text-white font-bold shadow-sm"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                Custom Simulation
              </button>
            </div>

            {authMode === "quick" ? (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-400 mb-2">Select a pre-configured role to immediately access portal features:</p>
                
                {/* Admin */}
                <button
                  onClick={() => handleDemoSignIn("admin")}
                  className="w-full p-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/15 flex items-center justify-between text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-xs text-[#00E599]">
                      AD
                    </div>
                    <div>
                      <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>Dr. Arvind Deshmukh</p>
                      <span className="text-[10px] text-slate-400">Ministry Officer • Central Node</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#00E599] font-bold group-hover:translate-x-1 transition-transform">
                    Sign In →
                  </span>
                </button>

                {/* Farmer */}
                <button
                  onClick={() => handleDemoSignIn("farmer")}
                  className="w-full p-3.5 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 hover:bg-cyan-500/15 flex items-center justify-between text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-bold text-xs text-[#00E5FF]">
                      RK
                    </div>
                    <div>
                      <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>Rahul Kumar</p>
                      <span className="text-[10px] text-slate-400">Registered Farmer • Burdwan Cluster</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#00E5FF] font-bold group-hover:translate-x-1 transition-transform">
                    Sign In →
                  </span>
                </button>

                {/* Logistics */}
                <button
                  onClick={() => handleDemoSignIn("logistics")}
                  className="w-full p-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/15 flex items-center justify-between text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-bold text-xs text-amber-400">
                      VS
                    </div>
                    <div>
                      <p className={`font-bold text-xs ${isDark ? "text-white" : "text-slate-900"}`}>Vikram Singh</p>
                      <span className="text-[10px] text-slate-400">Logistics Validator • Nagpur Depot</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-amber-400 font-bold group-hover:translate-x-1 transition-transform">
                    Sign In →
                  </span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleCustomSignIn} className="space-y-3 text-xs">
                <div>
                  <label className="block mb-1 text-slate-400 font-medium">User Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Roy"
                    value={customLoginInput.name}
                    onChange={(e) => setCustomLoginInput({ ...customLoginInput, name: e.target.value })}
                    className={`w-full rounded-2xl p-3 text-xs focus:outline-none focus:border-[#00E599] border ${
                      isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-1 text-slate-400 font-medium">Assigned Role</label>
                  <select
                    value={customLoginInput.role}
                    onChange={(e) => setCustomLoginInput({ ...customLoginInput, role: e.target.value })}
                    className={`w-full rounded-2xl p-3 text-xs focus:outline-none focus:border-[#00E599] border ${
                      isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                    }`}
                  >
                    <option>Registered Farmer</option>
                    <option>Ministry Admin</option>
                    <option>Logistics Validator</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-slate-400 font-medium">Biometric / Aadhaar Mock ID</label>
                  <input
                    type="text"
                    placeholder="e.g. AGRI-USER-9921"
                    value={customLoginInput.id}
                    onChange={(e) => setCustomLoginInput({ ...customLoginInput, id: e.target.value })}
                    className={`w-full rounded-2xl p-3 text-xs font-mono focus:outline-none focus:border-[#00E599] border ${
                      isDark ? "bg-[#010705] border-[#082a1d] text-slate-200" : "bg-emerald-50/40 border-emerald-100 text-slate-800"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold rounded-2xl text-xs transition-all shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
                >
                  Authenticate & Generate Key
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 4. FULL GLOBE DETAILS MODAL */}
      {showGlobeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className={`w-full max-w-2xl rounded-3xl p-6 border shadow-2xl relative ${
            isDark ? "bg-[#020b08] border-[#082a1d] text-slate-100" : "bg-white border-slate-200 text-slate-900"
          }`}>
            <button 
              onClick={() => setShowGlobeModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/40 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#00E599]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-[#00E599] border border-emerald-500/30 font-bold">
                  PoA CONSENSUS ENGINE
                </span>
                <h3 className={`text-xl font-bold mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>Global Consensus & Telemetry Network</h3>
                <p className="text-xs text-slate-400">Multi-Continental Merkle State Validation</p>
              </div>
            </div>

            <p className={`text-xs leading-relaxed p-3.5 rounded-2xl border mb-4 ${
              isDark ? "bg-[#010705] border-[#082a1d] text-slate-300" : "bg-emerald-50/50 border-emerald-100 text-slate-700"
            }`}>
              The Agri-Chain Proof-of-Authority (PoA) global validator topology synchronizes agricultural dispatch hashes across 128 certified validator nodes located in 24 countries. Zero proof-of-work energy consumption with instant 2.1-second block finality.
            </p>

            <div className="grid grid-cols-3 gap-3 text-xs font-mono mb-4">
              <div className={`p-3 rounded-2xl border ${
                isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
              }`}>
                <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-[#00E599]" /> Block Finality
                </span>
                <p className={`font-bold mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>2.1 Seconds</p>
              </div>
              <div className={`p-3 rounded-2xl border ${
                isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
              }`}>
                <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#00E5FF]" /> Peak Throughput
                </span>
                <p className="font-bold text-[#00E5FF] mt-1">320 TPS</p>
              </div>
              <div className={`p-3 rounded-2xl border ${
                isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
              }`}>
                <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-400" /> Hash Standard
                </span>
                <p className="font-bold text-[#00E599] mt-1">SHA-256 Merkle</p>
              </div>
            </div>

            <div className={`p-3.5 rounded-2xl border space-y-1.5 text-[11px] font-mono ${
              isDark ? "bg-[#010705] border-[#082a1d]" : "bg-slate-50 border-slate-200"
            }`}>
              <div className="flex justify-between text-slate-400">
                <span>Active Validator Nodes:</span>
                <span className="text-[#00E599] font-bold">128 Nodes (100% Operational)</span>
              </div>
              <div className="flex justify-between text-slate-400 truncate">
                <span>Global State Merkle Root:</span>
                <span className={isDark ? "text-slate-200" : "text-slate-800"}>0x7e81a94021cfb091e4a2d810</span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowGlobeModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold text-xs cursor-pointer shadow-md shadow-emerald-500/20"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}