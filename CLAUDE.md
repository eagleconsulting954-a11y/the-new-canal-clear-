# VesselShield — Maritime Cybersecurity Platform

## What This Is

A fully self-contained demo of VesselShield, a maritime OT/IT cybersecurity SaaS platform. The frontend is a Vite + React single-page app with an in-memory simulated backend. The Express server proxies AI agent calls to Anthropic so the API key stays server-side.

## Quick Start

```bash
npm install
cp .env.example .env        # add your ANTHROPIC_API_KEY
npm run dev                 # starts Express on :3000 + Vite on :5173
```

Open http://localhost:5173. All demo features work without an API key; AI agents show a setup prompt instead.

## Repository Layout

```
├── server.js              # Express backend — proxies /api/agents/chat to Anthropic
├── vite.config.js         # Vite dev server, proxies /api/* → localhost:3000
├── index.html             # Vite entry point
├── src/
│   ├── main.jsx           # React root mount
│   └── VesselShield.jsx   # Entire app — 1200+ lines, single file
├── .env.example           # Copy to .env and fill in ANTHROPIC_API_KEY
└── package.json
```

## Architecture

### Frontend (`src/VesselShield.jsx`)

Single-file React app using `useReducer` as a Redux-style state machine. No external state library needed.

**Key sections (all in one file):**
- `SEED_*` constants — in-memory database seed data (vessels, threats, incidents, assets, etc.)
- `vsReducer` — handles all state mutations via typed actions
- `VSProvider` / `VSContext` — wraps the app, runs three `useEffect` simulation loops:
  - AIS drift tick every 8 s (moves underway vessels)
  - Live threat injection every 35–60 s (cycles through 4 threat templates)
  - Background network event stream every 6–12 s
- `callAgent()` — sends chat to `/api/agents/chat` (the Express proxy)
- 9 page components: Dashboard, Fleet, Threats, Incidents, NetGuard, Compliance, Assets, AuditLog, AgentsPanel

### Backend (`server.js`)

Minimal Express server with one meaningful route:

```
POST /api/agents/chat
  body: { system: string, messages: [{role, content}] }
  response: { content: string }
```

In dev mode only the API route runs. In production (`NODE_ENV=production`) it also serves the Vite build from `dist/`.

### AI Agents

Four agents with injected live fleet context:
- **ThreatWatch** — MITRE ATT&CK for ICS threat analyst
- **IncidentBridge** — NIST IR workflow coordinator
- **ComplyDesk** — IMO/BIMCO/IEC 62443/NIST CSF compliance expert
- **AnomalyWatch** — OT/IT anomaly detection specialist (NMEA, Modbus, AIS, GNSS)

## State Machine Actions

| Action | Effect |
|---|---|
| `AIS_TICK` | Drifts underway vessels by heading/speed |
| `THREAT_STATUS` | Updates threat status (ACTIVE → CONTAINED → RESOLVED) |
| `INC_PHASE` | Advances incident through NIST IR phases |
| `INC_TIMELINE` | Appends entry to incident timeline |
| `INC_NOTIFY_DPA` | Marks DPA notified, adds timeline entry |
| `INC_SUBMIT_REPORT` | Marks IMO flag state report submitted |
| `LIVE_THREAT` | Injects new threat + net event (simulation) |
| `LIVE_NET_EVENT` | Injects network event into live feed |
| `COMPLIANCE_ASSESS` | Increments compliance score for a standard |
| `DRILL_COMPLETE` | Marks drill/exercise complete |
| `NOTIF_DISMISS` | Removes a toast notification |
| `AUDIT_VIEW` | Appends VIEW entry to audit log |

## Data Model

| Entity | Key Fields |
|---|---|
| Vessel | id, name, type, flag, imo, mmsi, status, lat, lon, heading, speed, risk, riskScore |
| Asset | id, vesselId, name, type, zone, crit, os, fw, ip, patchStatus, cves, critCves, status |
| Threat | id, vesselId, type, severity, status, module, mitre, detectedAt, iocs, desc, targetZone |
| Incident | id, vesselId, title, status, phase, priority, assignee, flagState, timeline[], linkedThreats[] |
| Compliance | id, standard, domain, score, passed, controls, critical[] |
| NetEvent | id, vesselId, ts, src, dst, proto, action, sev, port, desc |
| Drill | id, vesselId, type, title, scheduledDate, status, frequency, requiredBy |
| AuditLog | id, userId, action, resource, detail, ts |
| User | id, name, role, email, mfa, lastLogin |

## Maritime Domain Context

- **OT/IT Zones**: OT-NAV (navigation), OT-MACH (machinery), IT-SHIP (ship server), IT-CREW (crew/comms)
- **NIST IR Phases**: PREPARE → DETECT → CONTAIN → ERADICATE → RECOVER → REPORT
- **Key standards**: IMO MSC.428(98), IEC 62443, BIMCO Cyber Guidelines v2, NIST CSF 2.0, ISM Code, ISPS Code, ABS CyberSafety, DNV Cyber Secure
- **MITRE ATT&CK for ICS**: T0856 (GPS spoofing), T0836 (Modbus abuse), T0865 (phishing), T0869 (VSAT intercept), T0828, T0830, T0839, T0846
- **IMO reporting**: 72-hour flag state report obligation for significant cyber incidents (SOLAS)

## Development Notes

- All UI is inline styles — no CSS files, no Tailwind. Design tokens live in the `T` object at the top of `VesselShield.jsx`.
- `concurrently` runs Express and Vite simultaneously with `npm run dev`.
- The `/api` proxy in `vite.config.js` forwards dev requests to Express on port 3000.
- The `callAgent` function in `VesselShield.jsx` hits `/api/agents/chat` — never the Anthropic API directly from the browser.
- Seed timestamps are all relative to `Date.now()` at startup, so the demo always shows recent-looking data.
- The live simulation (`LIVE_THREAT`, `AIS_TICK`) runs purely client-side; no WebSocket needed.

## Production Build

```bash
npm run build           # vite build → dist/
NODE_ENV=production node server.js   # serves dist/ + /api/agents/chat
```
