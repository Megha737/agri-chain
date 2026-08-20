"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Plus, 
  Minus, 
  Crosshair, 
  Copy, 
  ChevronRight, 
  X, 
  Thermometer, 
  Sprout, 
  Activity, 
  CheckCircle2 
} from "lucide-react";

export interface Hub {
  id: string;
  name: string;
  state: string;
  x: number;
  y: number;
  type: string;
  image: string;
  description: string;
  soilData: { ph: string; nitrogen: string; moisture: string };
  stats: {
    crop: string;
    farmers: string;
    tonnage: string;
    health: string;
    stateIntegrity: string;
    hash: string;
  };
}

// 17 Active State Agricultural Hubs across India
export const HUBS: Record<string, Hub> = {
  sikkim: {
    id: "sikkim",
    name: "Sikkim Organic Highlands",
    state: "Sikkim Bio-Reserve",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    description: "India's first 100% organic certified high-altitude agricultural corridor. Specializes in organic large cardamom, Sikkim mandarin, ginger, and orthodox green tea.",
    soilData: { ph: "6.2 (Optimal)", nitrogen: "310 kg/ha", moisture: "42.5%" },
    x: 452,
    y: 260,
    stats: {
      crop: "Organic Spices & Tea",
      farmers: "6,200",
      tonnage: "380 MT",
      health: "100% Synced",
      stateIntegrity: "Certified Organic",
      hash: "0x7aa1...90fe"
    }
  },
  srinagar: {
    id: "srinagar",
    name: "Kashmir Valley Agri-Hub",
    state: "Jammu & Kashmir",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80",
    description: "GI-tagged Kashmiri saffron, Kashmiri walnuts, and premium organic temperate apple orchards with cryogenic packing validation.",
    soilData: { ph: "6.5 (Karewa Soil)", nitrogen: "380 kg/ha", moisture: "36.4%" },
    x: 232,
    y: 110,
    stats: {
      crop: "Kashmiri Saffron & Apples",
      farmers: "8,900",
      tonnage: "620 MT",
      health: "100% Synced",
      stateIntegrity: "GI Tag Certified",
      hash: "0x4a12...98c1"
    }
  },
  ludhiana: {
    id: "ludhiana",
    name: "Ludhiana Agro Hub",
    state: "Punjab Regional Terminal",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    description: "High-density Sharbati and Durum wheat aggregation facility. Features automated grain grading and freight rail direct dispatch.",
    soilData: { ph: "7.1 (Alluvial)", nitrogen: "490 kg/ha", moisture: "29.4%" },
    x: 215,
    y: 195,
    stats: {
      crop: "Sharbati Organic Wheat",
      farmers: "14,200",
      tonnage: "1,450 MT",
      health: "100% Synced",
      stateIntegrity: "Grade-A Pass",
      hash: "0x89a1...c4b2"
    }
  },
  jaipur: {
    id: "jaipur",
    name: "Jaipur Arid Agro Terminal",
    state: "Rajasthan Mandi Node",
    type: "PROCESSING HUB",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    description: "Specializes in organic mustard seed, cumin, coriander, and coarse millet grain processing networks.",
    soilData: { ph: "7.8 (Sandy Loam)", nitrogen: "240 kg/ha", moisture: "18.2%" },
    x: 210,
    y: 275,
    stats: {
      crop: "Mustard & Cumin Seeds",
      farmers: "11,400",
      tonnage: "890 MT",
      health: "100% Synced",
      stateIntegrity: "Direct APMC Sync",
      hash: "0x3e18...29fa"
    }
  },
  lucknow: {
    id: "lucknow",
    name: "Lucknow Bio Cluster",
    state: "Uttar Pradesh Regional Terminal",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80",
    description: "Central bio-testing laboratory and pulse distribution node. Performs automated aflatoxin and DNA provenance checks.",
    soilData: { ph: "6.9 (Neutral)", nitrogen: "380 kg/ha", moisture: "34.1%" },
    x: 325,
    y: 265,
    stats: {
      crop: "Pulses & Mustard Seeds",
      farmers: "11,800",
      tonnage: "980 MT",
      health: "100% Synced",
      stateIntegrity: "Merkle Root Synced",
      hash: "0x6fa2...81cc"
    }
  },
  patna: {
    id: "patna",
    name: "Patna Gangetic Agro Hub",
    state: "Bihar Regional Terminal",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80",
    description: "High-yield Shahi Litchi, Makhana (Fox Nuts), and aromatic Katarni rice aggregation terminal.",
    soilData: { ph: "7.0 (Gangetic Silt)", nitrogen: "410 kg/ha", moisture: "39.5%" },
    x: 395,
    y: 290,
    stats: {
      crop: "Shahi Litchi & Makhana",
      farmers: "9,600",
      tonnage: "740 MT",
      health: "100% Synced",
      stateIntegrity: "GI Provenance Pass",
      hash: "0x11b9...43ee"
    }
  },
  guwahati: {
    id: "guwahati",
    name: "Guwahati Northeast Gateway",
    state: "Assam Agro Corridor",
    type: "PROCESSING & EXPORT",
    image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&w=800&q=80",
    description: "Major distribution gateway for Assam Orthodox Tea, King Chilli (Bhut Jolokia), and Joha aromatic rice.",
    soilData: { ph: "5.5 (Acidic Tea Soil)", nitrogen: "360 kg/ha", moisture: "46.2%" },
    x: 525,
    y: 280,
    stats: {
      crop: "Assam Tea & King Chilli",
      farmers: "15,800",
      tonnage: "1,620 MT",
      health: "100% Synced",
      stateIntegrity: "Tea Board Valid",
      hash: "0x98f3...12ac"
    }
  },
  burdwan: {
    id: "burdwan",
    name: "Burdwan Rice Cluster",
    state: "West Bengal Regional Terminal",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    description: "The Rice Bowl of Bengal. Operates smart moisture telemetry across Gobindobhog and aromatic paddy varieties.",
    soilData: { ph: "6.8 (Neutral)", nitrogen: "420 kg/ha", moisture: "38.2%" },
    x: 430,
    y: 330,
    stats: {
      crop: "Gobindobhog Rice",
      farmers: "18,420",
      tonnage: "2,100 MT",
      health: "100% Synced",
      stateIntegrity: "NPOP Soil Certified",
      hash: "0x9ef2...b10a"
    }
  },
  ahmedabad: {
    id: "ahmedabad",
    name: "Gujarat Cotton & Groundnut Mandi",
    state: "Gujarat Terminal Node",
    type: "PROCESSING HUB",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80",
    description: "High-throughput organic cotton ginning, groundnut oil, and cumin export processing hub.",
    soilData: { ph: "7.6 (Black Cotton Soil)", nitrogen: "320 kg/ha", moisture: "22.5%" },
    x: 160,
    y: 345,
    stats: {
      crop: "Organic Cotton & Groundnut",
      farmers: "13,100",
      tonnage: "2,400 MT",
      health: "100% Synced",
      stateIntegrity: "Traceable Lot Pass",
      hash: "0x77ab...55d2"
    }
  },
  bhopal: {
    id: "bhopal",
    name: "Bhopal Central Soybean Depot",
    state: "Madhya Pradesh Terminal",
    type: "PROCESSING HUB",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80",
    description: "Central grain corridor specializing in non-GMO organic soybean, wheat, and pulses with instant moisture proofing.",
    soilData: { ph: "7.2 (Deep Black Soil)", nitrogen: "430 kg/ha", moisture: "27.0%" },
    x: 260,
    y: 335,
    stats: {
      crop: "Non-GMO Soybean & Pulses",
      farmers: "16,200",
      tonnage: "1,950 MT",
      health: "100% Synced",
      stateIntegrity: "Non-GMO Verified",
      hash: "0x22c4...78ee"
    }
  },
  nagpur: {
    id: "nagpur",
    name: "Nagpur Cold Depot #12",
    state: "Maharashtra Regional Terminal",
    type: "TRANSIT HUB",
    image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=800&q=80",
    description: "Multi-modal IoT-enabled cold storage logistics terminal. Maintains dynamic temperature curves between 3.8°C and 4.4°C.",
    soilData: { ph: "7.4 (Black Soil)", nitrogen: "340 kg/ha", moisture: "24.6%" },
    x: 310,
    y: 365,
    stats: {
      crop: "Organic Citrus & Pulses",
      farmers: "9,200",
      tonnage: "850 MT",
      health: "100% Synced",
      stateIntegrity: "IoT Cold Chain Valid",
      hash: "0x1bb8...99e3"
    }
  },
  bhubaneswar: {
    id: "bhubaneswar",
    name: "Bhubaneswar Coastal Grain Hub",
    state: "Odisha Regional Node",
    type: "FARM ORIGIN",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    description: "Coastal organic paddy, sweet potato, and aromatic turmeric farming clusters with coastal geofence validation.",
    soilData: { ph: "6.4 (Laterite Soil)", nitrogen: "350 kg/ha", moisture: "37.8%" },
    x: 390,
    y: 410,
    stats: {
      crop: "Kandhamal Turmeric & Rice",
      farmers: "10,800",
      tonnage: "1,120 MT",
      health: "100% Synced",
      stateIntegrity: "GI Turmeric Pass",
      hash: "0x89ee...451a"
    }
  },
  mumbai: {
    id: "mumbai",
    name: "Mumbai Port Terminal",
    state: "Maharashtra Settlement",
    type: "MANDI SETTLEMENT",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
    description: "International export customs point with real-time digital phytosanitary certificates and cryptographic bill-of-lading.",
    soilData: { ph: "6.5", nitrogen: "280 kg/ha", moisture: "31.0%" },
    x: 180,
    y: 410,
    stats: {
      crop: "Export Grain Settlement",
      farmers: "6,500",
      tonnage: "3,200 MT",
      health: "100% Synced",
      stateIntegrity: "Customs Cleared",
      hash: "0x4fe1...3a9c"
    }
  },
  hyderabad: {
    id: "hyderabad",
    name: "Hyderabad Seed Genetics Hub",
    state: "Telangana Terminal",
    type: "PROCESSING & TRANSIT",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=800&q=80",
    description: "India's seed capital hub. Performs bio-testing on hybrid crop genetics, millets, and cotton seeds before ledger commit.",
    soilData: { ph: "6.7 (Red Soil)", nitrogen: "390 kg/ha", moisture: "28.5%" },
    x: 290,
    y: 445,
    stats: {
      crop: "Certified Hybrid Seeds",
      farmers: "12,400",
      tonnage: "910 MT",
      health: "100% Synced",
      stateIntegrity: "DNA Provenance Checked",
      hash: "0x3ac4...77d1"
    }
  },
  bangalore: {
    id: "bangalore",
    name: "Bangalore Central Mandi",
    state: "Karnataka Regional Terminal",
    type: "MANDI SETTLEMENT",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    description: "Direct Smart-DBT wholesale aggregation hub for millets, organic ragi, coffee beans, and southern spices.",
    soilData: { ph: "6.6 (Red Loam)", nitrogen: "390 kg/ha", moisture: "33.8%" },
    x: 270,
    y: 520,
    stats: {
      crop: "Millets & Organic Ragi",
      farmers: "16,900",
      tonnage: "1,890 MT",
      health: "100% Synced",
      stateIntegrity: "Smart DBT Settled",
      hash: "0x77c2...51aa"
    }
  },
  chennai: {
    id: "chennai",
    name: "Chennai Mega Agripark",
    state: "Tamil Nadu Regional Terminal",
    type: "MANDI SETTLEMENT",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80",
    description: "Southern super-wholesale aggregation center connecting Tamil Nadu farmer producer companies (FPOs) directly to retail.",
    soilData: { ph: "7.0 (Coastal Alluvial)", nitrogen: "410 kg/ha", moisture: "36.2%" },
    x: 325,
    y: 540,
    stats: {
      crop: "Wholesale Super-Stock",
      farmers: "12,100",
      tonnage: "2,800 MT",
      health: "100% Synced",
      stateIntegrity: "PoA Consensus Valid",
      hash: "0x5ed0...18ff"
    }
  },
  kochi: {
    id: "kochi",
    name: "Kochi Spice & Marine Terminal",
    state: "Kerala Spice Corridor",
    type: "EXPORT HUB",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description: "Specializes in Malabar black pepper, organic cardamom, nutmeg, coconut, and coastal spice export lots.",
    soilData: { ph: "5.8 (Tropical Laterite)", nitrogen: "330 kg/ha", moisture: "48.0%" },
    x: 260,
    y: 590,
    stats: {
      crop: "Malabar Pepper & Spices",
      farmers: "8,300",
      tonnage: "640 MT",
      health: "100% Synced",
      stateIntegrity: "Spice Board Verified",
      hash: "0x66c0...81ff"
    }
  }
};

// 22 Animated Laser Freight Corridors Interconnecting India
const CORRIDORS = [
  { id: "c1", path: "M 232 110 L 215 195" },  // Srinagar -> Ludhiana
  { id: "c2", path: "M 215 195 L 325 265" },  // Ludhiana -> Lucknow
  { id: "c3", path: "M 215 195 L 210 275" },  // Ludhiana -> Jaipur
  { id: "c4", path: "M 210 275 L 160 345" },  // Jaipur -> Ahmedabad
  { id: "c5", path: "M 210 275 L 260 335" },  // Jaipur -> Bhopal
  { id: "c6", path: "M 325 265 L 260 335" },  // Lucknow -> Bhopal
  { id: "c7", path: "M 325 265 L 395 290" },  // Lucknow -> Patna
  { id: "c8", path: "M 395 290 L 452 260" },  // Patna -> Sikkim
  { id: "c9", path: "M 452 260 L 525 280" },  // Sikkim -> Guwahati
  { id: "c10", path: "M 395 290 L 430 330" }, // Patna -> Burdwan
  { id: "c11", path: "M 452 260 L 430 330" }, // Sikkim -> Burdwan
  { id: "c12", path: "M 430 330 L 390 410" }, // Burdwan -> Bhubaneswar
  { id: "c13", path: "M 160 345 L 180 410" }, // Ahmedabad -> Mumbai
  { id: "c14", path: "M 180 410 L 260 335" }, // Mumbai -> Bhopal
  { id: "c15", path: "M 260 335 L 310 365" }, // Bhopal -> Nagpur
  { id: "c16", path: "M 180 410 L 310 365" }, // Mumbai -> Nagpur
  { id: "c17", path: "M 310 365 L 390 410" }, // Nagpur -> Bhubaneswar
  { id: "c18", path: "M 310 365 L 290 445" }, // Nagpur -> Hyderabad
  { id: "c19", path: "M 390 410 L 290 445" }, // Bhubaneswar -> Hyderabad
  { id: "c20", path: "M 290 445 L 270 520" }, // Hyderabad -> Bangalore
  { id: "c21", path: "M 270 520 L 325 540" }, // Bangalore -> Chennai
  { id: "c22", path: "M 270 520 L 260 590" }  // Bangalore -> Kochi
];

const ISOMETRIC_INDIA_OUTLINE =
  "M 205 60 C 215 70, 235 75, 245 85 C 255 100, 260 115, 250 130 C 240 145, 225 155, 220 170 C 205 185, 185 200, 175 220 C 160 240, 145 255, 140 270 C 150 272, 168 265, 178 268 C 180 278, 162 290, 152 298 C 145 310, 155 320, 162 322 C 150 335, 125 340, 115 352 C 122 362, 142 355, 152 352 C 140 370, 125 380, 130 395 C 138 402, 155 395, 162 382 C 172 390, 182 415, 192 438 C 202 465, 218 500, 232 532 C 248 565, 262 600, 280 635 C 292 662, 305 668, 312 650 C 322 622, 318 595, 330 575 C 342 542, 338 512, 352 480 C 370 450, 390 445, 410 430 C 435 418, 460 402, 480 382 C 500 360, 512 338, 510 320 C 498 315, 492 305, 495 290 C 505 285, 512 275, 510 260 C 500 255, 490 252, 485 240 C 490 225, 500 220, 508 235 C 520 240, 532 238, 540 242 C 555 240, 568 220, 582 215 C 600 205, 625 198, 640 215 C 652 228, 648 245, 635 255 C 622 268, 610 278, 612 298 C 605 322, 588 345, 580 365 C 570 348, 565 325, 558 310 C 545 302, 535 310, 522 300 C 510 288, 498 278, 485 275 C 465 278, 442 268, 425 260 C 390 242, 362 225, 345 200 C 335 180, 355 165, 348 145 C 340 130, 320 125, 325 105 C 332 92, 348 88, 350 75 C 340 62, 315 65, 302 52 C 290 42, 272 20, 254 25 Z";

const SIKKIM_3D_PATH = "M 445 250 C 455 245, 465 245, 470 255 C 472 265, 468 275, 460 278 C 450 278, 442 270, 445 250 Z";

const STATE_TABS = [
  { name: "Sikkim (Organic Hub)", hubKey: "sikkim" },
  { name: "West Bengal", hubKey: "burdwan" },
  { name: "Punjab", hubKey: "ludhiana" },
  { name: "Jammu & Kashmir", hubKey: "srinagar" },
  { name: "Rajasthan", hubKey: "jaipur" },
  { name: "Uttar Pradesh", hubKey: "lucknow" },
  { name: "Bihar", hubKey: "patna" },
  { name: "Assam", hubKey: "guwahati" },
  { name: "Gujarat", hubKey: "ahmedabad" },
  { name: "Madhya Pradesh", hubKey: "bhopal" },
  { name: "Maharashtra", hubKey: "nagpur" },
  { name: "Odisha", hubKey: "bhubaneswar" },
  { name: "Telangana", hubKey: "hyderabad" },
  { name: "Karnataka", hubKey: "bangalore" },
  { name: "Tamil Nadu", hubKey: "chennai" },
  { name: "Kerala", hubKey: "kochi" }
];

export default function IndiaSupplyMap({ isDark }: { isDark: boolean }) {
  const [selectedHub, setSelectedHub] = useState<Hub>(HUBS["sikkim"]);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* 1. 3D ISOMETRIC RELIEF MAP (LEFT COL 8) */}
        <div className={`lg:col-span-8 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden transition-all duration-300 border ${
          isDark 
            ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-2xl shadow-emerald-950/40" 
            : "bg-gradient-to-b from-white to-emerald-50/40 border-emerald-100/80 shadow-xl shadow-emerald-900/5 backdrop-blur-md"
        }`}>
          
          <div className="flex justify-between items-start mb-2 z-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#00E599] font-bold">
                  GIS 3D GEOSPATIAL RELIEF RADAR
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse" />
              </div>
              <p className={`text-[11px] mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500 font-medium"}`}>
                Multi-Modal Agro-Logistics & Multi-State Mesh Corridor
              </p>
            </div>

            <div className={`px-3 py-1 rounded-xl text-[10px] font-mono border font-medium ${
              isDark ? "bg-[#03140e] border-[#0b3323] text-slate-300" : "bg-white/80 border-emerald-200 text-emerald-800 shadow-sm"
            }`}>
              3D Elevation ▾
            </div>
          </div>

          <div className="relative h-[390px] flex items-center justify-center overflow-hidden [perspective:1000px]">
            
            {/* Floating Overview Badge */}
            <div className={`absolute top-2 left-2 z-20 rounded-2xl p-3 text-[10px] space-y-2 backdrop-blur-md border ${
              isDark 
                ? "bg-[#010c08]/90 border-[#0a3a27] shadow-xl" 
                : "bg-white/95 border-emerald-100 shadow-lg shadow-emerald-900/5"
            }`}>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">NETWORK OVERVIEW</span>
              <div className={`flex items-center gap-2 font-mono ${isDark ? "text-white" : "text-slate-800 font-semibold"}`}>
                <span className="text-[#00E599]">🏛 17</span> <span className="text-slate-400 text-[10px]">State Hubs</span>
              </div>
              <div className={`flex items-center gap-2 font-mono ${isDark ? "text-white" : "text-slate-800 font-semibold"}`}>
                <span className="text-[#00E5FF]">⚡ 22</span> <span className="text-slate-400 text-[10px]">Active Corridors</span>
              </div>
              <div className={`flex items-center gap-2 font-mono ${isDark ? "text-white" : "text-slate-800 font-semibold"}`}>
                <span className="text-rose-500">📍 1</span> <span className="text-slate-400 text-[10px]">Focus Hub</span>
              </div>
            </div>

            {/* Floating Zoom Controls */}
            <div className={`absolute right-2 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-1 rounded-xl p-1.5 border backdrop-blur-md ${
              isDark 
                ? "bg-[#010c08]/90 border-[#0a3a27]" 
                : "bg-white/95 border-emerald-200 shadow-md shadow-emerald-900/5"
            }`}>
              <button onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 1.8))} className="p-1 hover:text-[#00E599] text-slate-400 cursor-pointer"><Plus className="w-3.5 h-3.5" /></button>
              <button onClick={() => setZoomLevel(prev => Math.max(prev - 0.2, 0.9))} className="p-1 hover:text-[#00E599] text-slate-400 cursor-pointer"><Minus className="w-3.5 h-3.5" /></button>
              <button onClick={() => setZoomLevel(1)} className="p-1 hover:text-[#00E599] text-slate-400 cursor-pointer"><Crosshair className="w-3.5 h-3.5" /></button>
            </div>

            {/* 3D Isometric Map */}
            <motion.div 
              animate={{ scale: zoomLevel }}
              className="w-full h-full flex items-center justify-center select-none [transform:rotateX(25deg)_rotateY(-15deg)_rotateZ(6deg)] transition-transform duration-500"
            >
              <svg viewBox="0 0 680 700" className="w-full max-w-[460px] h-auto drop-shadow-2xl">
                <defs>
                  <filter id="isoReliefShadow" x="-20%" y="-20%" width="160%" height="160%">
                    <feDropShadow dx="-16" dy="26" stdDeviation="18" floodColor="#000000" floodOpacity={isDark ? "0.95" : "0.18"} />
                  </filter>

                  <linearGradient id="reliefTopSurface" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#052e20" : "#ffffff"} />
                    <stop offset="50%" stopColor={isDark ? "#021d13" : "#f0fdf4"} />
                    <stop offset="100%" stopColor={isDark ? "#010e09" : "#dcfce7"} />
                  </linearGradient>

                  <linearGradient id="reliefSideWall" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#02170f" : "#86efac"} />
                    <stop offset="100%" stopColor={isDark ? "#000805" : "#4ade80"} />
                  </linearGradient>

                  <linearGradient id="red3DTop" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#991B1B" />
                  </linearGradient>
                </defs>

                {/* 1. Deep Shadow */}
                <path
                  d={ISOMETRIC_INDIA_OUTLINE}
                  fill="#000000"
                  transform="translate(-16, 26)"
                  filter="url(#isoReliefShadow)"
                  opacity={isDark ? "1" : "0.25"}
                />

                {/* 2. Extrusion Walls */}
                <path d={ISOMETRIC_INDIA_OUTLINE} fill="url(#reliefSideWall)" transform="translate(-12, 20)" />
                <path d={ISOMETRIC_INDIA_OUTLINE} fill="url(#reliefSideWall)" transform="translate(-8, 14)" />
                <path d={ISOMETRIC_INDIA_OUTLINE} fill="url(#reliefSideWall)" transform="translate(-4, 7)" />

                {/* 3. Top Surface */}
                <path
                  d={ISOMETRIC_INDIA_OUTLINE}
                  fill="url(#reliefTopSurface)"
                  stroke={isDark ? "#00E599" : "#10b981"}
                  strokeWidth="1.8"
                  strokeOpacity={isDark ? "0.9" : "0.7"}
                />

                {/* 4. State Gridlines */}
                <path
                  d="M 220 170 Q 280 230 325 265 T 430 330 M 162 382 Q 240 365 310 365 T 410 430 M 310 365 L 305 455 L 270 520 L 292 662"
                  fill="none"
                  stroke={isDark ? "#00E599" : "#059669"}
                  strokeWidth="0.9"
                  strokeDasharray="3 4"
                  strokeOpacity={isDark ? "0.3" : "0.35"}
                />

                {/* 5. Highlighted 3D Red State (Sikkim) */}
                <g className="cursor-pointer" onClick={() => setSelectedHub(HUBS["sikkim"])}>
                  <path d={SIKKIM_3D_PATH} fill="#581010" transform="translate(-3, 6)" />
                  <path d={SIKKIM_3D_PATH} fill="url(#red3DTop)" stroke="#FCA5A5" strokeWidth="1" />
                </g>

                {/* 6. 22 Interconnected Active Freight Corridors */}
                {CORRIDORS.map((c) => (
                  <g key={c.id}>
                    <path d={c.path} fill="none" stroke={isDark ? "#042217" : "#bbf7d0"} strokeWidth="2.2" strokeDasharray="3 3" />
                    <motion.path
                      d={c.path}
                      fill="none"
                      stroke={isDark ? "#00E599" : "#059669"}
                      strokeWidth="2.6"
                      initial={{ strokeDasharray: "12 120", strokeDashoffset: 132 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                    />
                  </g>
                ))}

                {/* 7. 17 Geo Pins */}
                {Object.values(HUBS).map((h) => {
                  const isSelected = selectedHub.id === h.id;
                  return (
                    <g key={h.id} className="cursor-pointer" onClick={() => setSelectedHub(h)}>
                      {isSelected && (
                        <circle cx={h.x} cy={h.y} r={14} fill="none" stroke={isDark ? "#00E599" : "#059669"} strokeWidth="1.8" strokeDasharray="3 3" />
                      )}
                      <circle 
                        cx={h.x} 
                        cy={h.y} 
                        r={isSelected ? 6.5 : 4} 
                        fill={h.id === "sikkim" ? "#EF4444" : isSelected ? (isDark ? "#00E599" : "#059669") : "#00E5FF"} 
                        stroke={isDark ? "#020b08" : "#FFFFFF"} 
                        strokeWidth="1.8" 
                      />
                      
                      <rect 
                        x={h.x + 6} 
                        y={h.y - 7} 
                        width={h.name.split(" ")[0].length * 6.5 + 10} 
                        height="14" 
                        rx="3.5" 
                        fill={isDark ? "#02120b" : "#ffffff"} 
                        stroke={isSelected ? (isDark ? "#00E599" : "#059669") : isDark ? "#083321" : "#a7f3d0"} 
                      />
                      <text x={h.x + 11} y={h.y + 3} fill={isSelected ? (isDark ? "#00E599" : "#059669") : isDark ? "#94A3B8" : "#1e293b"} fontSize="8" fontFamily="monospace" fontWeight="bold">
                        {h.name.split(" ")[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          </div>

          {/* 16+ State Tabs Selector */}
          <div className={`flex items-center gap-2 overflow-x-auto pt-3 border-t no-scrollbar ${
            isDark ? "border-[#082a1d]" : "border-emerald-100"
          }`}>
            {STATE_TABS.map((st, i) => (
              <button
                key={i}
                onClick={() => setSelectedHub(HUBS[st.hubKey])}
                className={`px-3 py-1.5 rounded-xl border text-[10px] font-mono shrink-0 flex items-center gap-2 transition-all cursor-pointer ${
                  selectedHub.id === st.hubKey 
                    ? isDark 
                      ? "bg-[#062c1d] border-[#00E599] text-[#00E599] shadow-md shadow-emerald-500/10" 
                      : "bg-emerald-600 border-emerald-600 text-white font-semibold shadow-md shadow-emerald-600/20"
                    : isDark
                      ? "bg-[#02140e] border-[#082a1d] text-slate-400 hover:text-slate-200"
                      : "bg-white border-emerald-100 text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/60 shadow-sm"
                }`}
              >
                <span>{st.name}</span>
                <span className={`text-[8px] ${selectedHub.id === st.hubKey && !isDark ? "text-emerald-100" : "text-[#00E599]"}`}>Active</span>
                <span className={`text-[8px] ${selectedHub.id === st.hubKey && !isDark ? "text-emerald-100" : "text-[#00E599]"}`}>ılı</span>
              </button>
            ))}
            <button className={`p-1.5 rounded-lg border shrink-0 ${
              isDark ? "bg-[#02140e] border-[#082a1d] text-slate-400" : "bg-white border-emerald-100 text-slate-600 shadow-sm"
            }`}><ChevronRight className="w-3.5 h-3.5" /></button>
          </div>

        </div>

        {/* 2. FARM ORIGIN INSIGHTS CARD (RIGHT COL 4) */}
        <div className={`lg:col-span-4 rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 border ${
          isDark 
            ? "bg-gradient-to-b from-[#020b08] to-[#010604] border-[#082a1d] shadow-2xl shadow-emerald-950/40" 
            : "bg-gradient-to-b from-white to-emerald-50/30 border-emerald-100/80 shadow-xl shadow-emerald-900/5 backdrop-blur-md"
        }`}>
          <AnimatePresence mode="wait">
            <motion.div key={selectedHub.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#00E599] font-bold block">
                  FARM ORIGIN INSIGHTS
                </span>
                <h4 className={`text-base font-bold flex items-center gap-1.5 mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  <MapPin className="w-4 h-4 text-[#00E599]" />
                  {selectedHub.name}
                </h4>
                <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500 font-medium"}`}>{selectedHub.state}</p>
              </div>

              {/* Lush Green Imagery Thumbnail with Overlay */}
              <div className={`w-full h-28 rounded-2xl overflow-hidden border relative group shadow-md ${
                isDark ? "border-[#082a1d]" : "border-emerald-100"
              }`}>
                <img 
                  src={selectedHub.image} 
                  alt={selectedHub.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-2 left-2.5 text-[9px] font-mono text-emerald-300 bg-black/70 px-2 py-0.5 rounded-md backdrop-blur-md border border-emerald-500/30 font-medium">
                  ● Geo-Verified National Corridor
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                <div className={`p-2.5 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100/80 shadow-sm"
                }`}>
                  <span className="text-[9px] text-slate-400 block font-sans">Primary Crop</span>
                  <p className="font-bold text-[#00E599] text-[11px] truncate mt-0.5">{selectedHub.stats.crop}</p>
                </div>
                <div className={`p-2.5 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100/80 shadow-sm"
                }`}>
                  <span className="text-[9px] text-slate-400 block font-sans">Active Producers</span>
                  <p className={`font-bold text-[11px] mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>{selectedHub.stats.farmers}</p>
                </div>
                <div className={`p-2.5 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100/80 shadow-sm"
                }`}>
                  <span className="text-[9px] text-slate-400 block font-sans">Dispatched Tonnage</span>
                  <p className="font-bold text-[#00E599] text-[11px] mt-0.5">{selectedHub.stats.tonnage}</p>
                </div>
                <div className={`p-2.5 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-emerald-50/50 border-emerald-100/80 shadow-sm"
                }`}>
                  <span className="text-[9px] text-slate-400 block font-sans">Consensus Health</span>
                  <p className="font-bold text-[#00E599] text-[11px] mt-0.5">{selectedHub.stats.health}</p>
                </div>
              </div>

              <div className={`grid grid-cols-2 gap-2 border-t pt-2.5 text-[10px] font-mono ${
                isDark ? "border-[#082a1d]" : "border-emerald-100"
              }`}>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00E599]" />
                  <span>State Integrity: <b className="text-[#00E599] block font-sans">{selectedHub.stats.stateIntegrity}</b></span>
                </div>
                <div className="text-slate-400">
                  <span>Ledger Block Proof:</span>
                  <div className={`flex items-center gap-1 mt-0.5 ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                    <span className="truncate">{selectedHub.stats.hash}</span>
                    <Copy className="w-3 h-3 text-slate-500 cursor-pointer hover:text-emerald-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={() => setShowModal(true)}
            className={`mt-4 w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95 ${
              isDark 
                ? "bg-[#05281a] hover:bg-[#083b27] text-[#00E599] border border-[#0a422b] shadow-emerald-950/50" 
                : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20"
            }`}
          >
            View Full Cluster Details <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* CLUSTER MODAL */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`w-full max-w-2xl rounded-3xl p-6 border shadow-2xl relative ${
                isDark ? "bg-[#020b08] border-[#082a1d] text-slate-100" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/40 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-500/30 shrink-0">
                  <img src={selectedHub.image} alt={selectedHub.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-[#00E599] border border-emerald-500/30 font-bold">
                    {selectedHub.type}
                  </span>
                  <h3 className={`text-xl font-bold mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>{selectedHub.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00E599]" /> {selectedHub.state} • GPS Geofence Bound
                  </p>
                </div>
              </div>

              <p className={`text-xs leading-relaxed p-3.5 rounded-xl border mb-4 ${
                isDark ? "bg-[#010705] border-[#082a1d] text-slate-300" : "bg-emerald-50/50 border-emerald-100 text-slate-700"
              }`}>
                {selectedHub.description}
              </p>

              <div className="grid grid-cols-3 gap-3 text-xs font-mono mb-4">
                <div className={`p-3 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
                }`}>
                  <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                    <Sprout className="w-3 h-3 text-[#00E599]" /> Soil pH Level
                  </span>
                  <p className={`font-bold mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>{selectedHub.soilData.ph}</p>
                </div>
                <div className={`p-3 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
                }`}>
                  <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                    <Activity className="w-3 h-3 text-[#00E5FF]" /> Soil Nitrogen
                  </span>
                  <p className="font-bold text-[#00E5FF] mt-1">{selectedHub.soilData.nitrogen}</p>
                </div>
                <div className={`p-3 rounded-xl border ${
                  isDark ? "bg-[#02140e] border-[#082a1d]" : "bg-white border-emerald-100 shadow-sm"
                }`}>
                  <span className="text-[10px] text-slate-400 block font-sans flex items-center gap-1">
                    <Thermometer className="w-3 h-3 text-emerald-400" /> Moisture Index
                  </span>
                  <p className="font-bold text-[#00E599] mt-1">{selectedHub.soilData.moisture}</p>
                </div>
              </div>

              <div className={`p-3 rounded-xl border space-y-1.5 text-[11px] font-mono ${
                isDark ? "bg-[#010705] border-[#082a1d]" : "bg-slate-50 border-slate-200"
              }`}>
                <div className="flex justify-between text-slate-400">
                  <span>State Standard:</span>
                  <span className="text-[#00E599] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {selectedHub.stats.stateIntegrity}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 truncate">
                  <span>Merkle Block Hash:</span>
                  <span className={isDark ? "text-slate-200" : "text-slate-800"}>{selectedHub.stats.hash}</span>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#00E599] hover:bg-[#00c584] text-slate-950 font-bold text-xs cursor-pointer shadow-md shadow-emerald-500/20"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}