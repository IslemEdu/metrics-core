# metrics-core

A metrics ingestion and storage service for system health monitoring.

## ✨ Features
- **Secure ingestion** (`POST /metrics` with parameterized queries)
- **Time-series storage** (PostgreSQL optimized for metrics)
- **Health checks** (`/health` endpoint)
- **Structured logging** (Pino with trace IDs)

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- PostgreSQL ≥ 12

### Setup
```bash
# 1. Initialize DB
createdb metrics_core
psql metrics_core < schema.sql

# 2. Install
npm install

# 3. Start
npm start