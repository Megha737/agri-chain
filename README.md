# 🌾 Agri-Chain: Decentralized Agricultural Provenance & DBT Ledger

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Django](https://img.shields.io/badge/Django-5.0-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](#)

> **Agri-Chain** is an AI and Cryptographic Ledger ecosystem providing farm-to-table traceability, 3D GIS supply chain telemetry, Direct Benefit Transfer (DBT) fraud prevention, and Proof-of-Authority consensus monitoring for Indian agriculture.

---

## 🌟 Key Features

* **3D Isometric Geospatial Radar**: Interactive, elevated 3D topology of India featuring 17 agricultural state hubs and 22 active multi-modal freight corridors with live telemetry.
* **3D Interactive Consensus Globe**: Real-time rotating Three.js/WebGL Earth displaying Proof-of-Authority validator nodes, intercontinental transport arcs, and satellite orbits.
* **Cryptographic SHA-256 Merkle Ledger**: Immutable recording of farmer onboarding, Aadhaar/KYC land parcel verifications, DBT grant disbursals, and cold-chain temperature logs.
* **Multi-Persona Simulation**: Instant switching between **Ministry Admin (Dr. Arvind Deshmukh)**, **Registered Farmer (Rahul Kumar)**, and **Logistics Validator (Vikram Singh)** with dynamic permissions.
* **Dual Theme Engine**: High-contrast Cyber-Green Dark Mode alongside a modern frosted-glass Mint Light Mode.
* **Batch Verification Engine**: Public consumer verification tool checking QR/Batch hashes against the cryptographic audit trail.

---

## 🏗️ System Architecture

agri-chain/
├── agri-chain-backend/          # Django REST Framework API & Blockchain Engine
│   ├── api/
│   │   ├── blockchain.py        # SHA-256 Merkle Block Generation & Validation
│   │   ├── models.py            # SQLite / PostgreSQL Relational Models
│   │   ├── serializers.py       # DRF API Serializers
│   │   └── views.py             # DBT, Farmer Registry & Batch Endpoints
│   ├── config/                  # Django Core Settings & Routing
│   └── manage.py
│
└── agri-trust-demo/             # Next.js 15 App Router Frontend
├── public/                  # 3D Textures & Static Vector Assets
├── src/
│   ├── app/
│   │   ├── globals.css      # Custom Cyber-Grid & Scrollbar Styles
│   │   ├── layout.tsx       # Root Layout & Metadata
│   │   └── page.tsx         # Command Center & Interactive Views
│   └── components/
│       ├── GlobeScene.tsx   # Three.js / React Three Fiber Consensus Earth
│       └── IndiaSupplyMap.tsx# 3D Isometric State-Partitioned India Radar
├── tailwind.config.ts
└── package.json

## 🚀 Quick Start Guide

### 1. Prerequisites
* **Node.js**: `v18.17.0` or higher
* **Python**: `v3.10` or higher
* **Git**

---

### 2. Backend Setup (Django)

```bash
# Navigate to the backend directory
cd agri-chain-backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install django djangorestframework django-cors-headers

# Run database migrations
python manage.py migrate

# Start the development server
python manage.py runserver
Backend API will run on http://127.0.0.1:8000/
3. Frontend Setup (Next.js)

# Open a new terminal and navigate to the frontend directory
cd agri-trust-demo

# Install Node dependencies
npm install

# Start the Next.js development server
npm run dev
Frontend application will run on http://localhost:3000/

💻 Tech Stack
Frontend: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Canvas Confetti

3D Graphics & GIS: Three.js, @react-three/fiber, @react-three/drei, Custom SVG Isometric Projection

Backend: Python 3.12, Django 5.x, Django REST Framework

Ledger Engine: Python hashlib (SHA-256 Merkle Chaining)

Database: SQLite (Development) / PostgreSQL (Production)
