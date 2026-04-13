# Robot Fleet Dashboard

Ein Fullstack-Projekt zur Echtzeit-Überwachung von Robotern auf einer interaktiven Karte.

## Architektur

Das Backend basiert auf Node.js mit Express und stellt eine REST-API sowie einen WebSocket-Server bereit. PostgreSQL (via Prisma ORM) dient als persistente Datenbank, Redis wird für Caching und Pub/Sub von Live-Positionsupdates verwendet. Das Frontend ist eine React/TypeScript-Anwendung mit einer OpenLayers-Karte, die Roboterpositionen in Echtzeit über WebSocket aktualisiert. Die gesamte Infrastruktur wird über Docker Compose orchestriert.


## Screenshots
Login Page
![Login](screenshots/loginpage.png)
Dashboard Page
![Dashboard](screenshots/dashboardpage.png)

## Tech Stack

**Backend:** Node.js, Express, PostgreSQL, Prisma, Redis, WebSocket, JWT

**Frontend:** React, TypeScript, OpenLayers, Tailwind CSS, Vite

**Infrastruktur:** Docker, Docker Compose

## Setup & Starten

### Voraussetzungen
- Docker
- Docker Compose

### Schritte

1. Repository klonen:
```bash
git clone <repository-url>
cd fullstack
```

2. Projekt starten:
```bash
docker compose up --build
```

Docker startet automatisch:
- PostgreSQL Datenbank
- Redis
- Backend API (Node.js + Express)
- Frontend (React)

Testdaten (Nutzer + 4 Roboter) werden automatisch beim Start erstellt.

### URLs nach dem Start

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |

## Verwendung

1. Im Browser öffnen: http://localhost:5173
2. Mit Testnutzer anmelden (admin@test.com / test123)
3. Auf **„Start"** klicken - Roboter beginnen sich alle 2 Sekunden zu bewegen
4. Auf **„Stop"** klicken - Bewegung stoppt