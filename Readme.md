# InfraVision AI — Intelligent 3D Digital Twin Generator for Infrastructure

**Tagline:** *Transform ordinary photos into intelligent 3D digital twins for infrastructure inspection, analysis, and visualization.*

---

## 🎯 Vision Statement

Create a **single, unified platform** that enables engineers, architects, and project managers to upload site images and automatically generate **AI‑enhanced, measurable 3D digital twins** — integrated with industry‑grade APIs like **Autodesk, Bentley iTwin, ArcGIS, Cesium, and Azure AI**.

---

## 🚧 Problem Statement

Infrastructure inspection and monitoring are **manual, time‑consuming, and data‑siloed**. Photos and drone captures remain unstructured, preventing real‑time measurements, defect detection, or digital twin integration.

**Current challenges:**

* No easy way to convert site images into 3D models without LiDAR scanners.
* Engineers rely on tape/manual tools for measurement and progress tracking.
* Visual defects (cracks, corrosion, PPE) require manual inspection.
* Disconnected workflows between field data and BIM/digital twin systems.

**Our solution:**

> InfraVision AI automates image‑to‑3D reconstruction, provides intelligent measurements, detects defects with AI, and seamlessly integrates with leading Infra platforms.

---

## 💡 Core Idea

Upload photos → AI reconstructs the environment into a **textured 3D model** → Users can **measure, annotate, detect defects, compare versions, and sync with digital twin APIs.**

---

## 🚀 Key Features

### 🟢 Core 3D Reconstruction & Visualization

| Feature                                   | Description                                                         | Value                                    |
| ----------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| **Photogrammetry Engine**                 | Reconstructs 3D models from overlapping photos using COLMAP/OpenMVS | Core 3D reconstruction without LiDAR     |
| **Neural 3D Viewer (Gaussian Splatting)** | Real‑time, high‑fidelity model rendering with AI‑based splatting    | Faster visualization, cinematic quality  |
| **3D Viewer (WebGL/Three.js)**            | Orbit, pan, clip, zoom, and select objects in real‑time             | Intuitive user interaction               |
| **Measurement Tools**                     | Point‑to‑point, area, and volume measurement in metric units        | Enables engineering‑grade quantification |
| **Annotations**                           | 3D pins, drawings, text notes, and file attachments                 | Contextual collaboration                 |
| **Scaling & Georeferencing**              | Automatic or manual scaling using markers or GCPs                   | Real‑world accuracy                      |
| **Texture Mapping & Lighting Controls**   | Realistic rendering and adjustable lighting                         | Improved visual interpretation           |

---

### 🧠 AI‑Powered Analysis & Detection

| AI Module                                 | Description                                                       | Output                         |
| ----------------------------------------- | ----------------------------------------------------------------- | ------------------------------ |
| **Defect Detection (YOLOv8)**             | Detect cracks, spalling, corrosion, PPE violations                | 3D pins + CSV/JSON report      |
| **Change Detection (OpenCV + CNN)**       | Compare two 3D scans or image sets                                | Heatmap of change regions      |
| **Material Classification (ResNet)**      | Identify materials (concrete, steel, wood)                        | Smart labeling in viewer       |
| **Semantic Segmentation (SAM + DeepLab)** | Label surfaces and zones in 3D                                    | Colored classification map     |
| **AI Summarizer (LLM)**                   | Auto‑generate site summaries (“5 defects detected near column B”) | Text insights + report section |

---

### 🌐 Integrations & External APIs

| Platform                              | Integration Type                           | Purpose                           |
| ------------------------------------- | ------------------------------------------ | --------------------------------- |
| **Bentley iTwin Platform API**        | Push models/issues to iTwin projects       | Digital twin sync & collaboration |
| **Autodesk Construction Cloud API**   | Import CAD/BIM models for comparison       | BIM overlay and validation        |
| **Cesium Ion / ArcGIS REST API**      | Stream 3D tiles & geospatial overlay       | Map‑based twin visualization      |
| **Azure AI Vision / AWS Rekognition** | Image intelligence (PPE, object detection) | Faster AI inference               |
| **Google Earth Engine**               | Terrain & DEM overlay                      | Elevation context                 |
| **OpenAI GPT‑4‑Vision / Gemini**      | Text+image reasoning                       | AI report narration & smart QA    |

---

### 🧩 Infrastructure Analytics

| Feature                      | Description                                        |
| ---------------------------- | -------------------------------------------------- |
| **DEM Generation**           | Digital Elevation Model from depth fusion          |
| **Ortho Projection**         | Orthomosaic for site plan overlay                  |
| **Progress Tracking**        | Compare versions to estimate completion %          |
| **Cut‑Fill Analysis**        | Compute excavation/earthwork volume difference     |
| **Thermal Layer (optional)** | Integrate drone thermal captures for heat analysis |
| **Time‑Lapse Viewer**        | Temporal playback for progress evolution           |

---

### 📊 Collaboration & Reports

| Feature                                 | Description                                                |
| --------------------------------------- | ---------------------------------------------------------- |
| **Role‑based Access**                   | Admin, engineer, viewer roles with project scoping         |
| **Live Comment Threads**                | Chat + pin collaboration in 3D space                       |
| **Auto Report Generator**               | PDF summarizing stats, measurements, defects               |
| **Shareable 3D Links (Public/Private)** | Read‑only viewer links for clients                         |
| **Export Formats**                      | `.glb`, `.obj`, `.ply`, `.las`, `.tif`, `.pdf`, `.geojson` |

---

### 🧭 Data Management & Cloud Workflow

| Component           | Technology                                        |
| ------------------- | ------------------------------------------------- |
| **Storage**         | MinIO/S3 — raw photos, 3D assets, AI outputs      |
| **Database**        | PostgreSQL + PostGIS — metadata, geometry         |
| **Queue**           | RabbitMQ — job orchestration                      |
| **Compute Workers** | Dockerized Python (COLMAP, OpenMVS, PyTorch)      |
| **Auth**            | Keycloak / JWT                                    |
| **Frontend**        | React + Three.js + Zustand + Tailwind + shadcn/ui |
| **Backend**         | Node + Express + Prisma + Zod                     |

---

## 🧱 System Architecture

```
User → React UI → Express API → RabbitMQ → Python Worker → S3 Storage
                                              ↓
                                         AI Models (YOLOv8, SAM, LLM)
                                              ↓
                                   Postgres + PostGIS for metadata
                                              ↓
                                      iTwin / Cesium / ArcGIS Sync
```

---

## 🧮 AI Model Stack

| Purpose               | Model                      | Framework         |
| --------------------- | -------------------------- | ----------------- |
| Feature Extraction    | SIFT / SuperGlue           | COLMAP / PyColmap |
| Dense Reconstruction  | OpenMVS                    | C++ / Python      |
| Neural Rendering      | 3D Gaussian Splatting      | PyTorch           |
| Defect Detection      | YOLOv8 / YOLOv11           | Ultralytics       |
| Semantic Segmentation | Segment‑Anything + DeepLab | Meta + Google     |
| Change Detection      | Siamese CNN                | PyTorch           |
| Summarization         | GPT‑4‑Vision / Gemini      | OpenAI / Google   |

---

## 🧭 Example Workflow

1️⃣ Upload site/dataset photos.
2️⃣ Reconstruction job (COLMAP → OpenMVS → GLB).
3️⃣ AI analysis job (YOLOv8 → defects.json → pins).
4️⃣ Generate Ortho/DEM (optional step).
5️⃣ Export report (PDF) & sync with iTwin/Autodesk.
6️⃣ View, measure, annotate, and share results.

---

## 🧠 Sample Datasets for Demo

| Dataset                      | Type            | Size   | Purpose                                       |
| ---------------------------- | --------------- | ------ | --------------------------------------------- |
| **Conference Room (Indoor)** | 60 DSLR images  | 150 MB | Showcase indoor reconstruction accuracy       |
| **Bridge Site (Outdoor)**    | 80 drone images | 250 MB | Demonstrate Infra relevance (volume + cracks) |
| **Building Facade**          | 50 phone photos | 120 MB | Defect detection + AI overlay demo            |
| **Stockpile Yard**           | 40 drone photos | 200 MB | Volume & cut‑fill analysis                    |

*(All datasets preprocessed to 2–3 MP for fast hackathon processing.)*

---

## 🧩 Demo Scenario for Judges

> Upload a set of drone photos of a bridge under construction → InfraVision AI reconstructs a 3D model → highlights cracks and PPE issues using AI → measures volume excavated and progress completion → exports report and syncs the issue with **iTwin** and **Autodesk Construction Cloud**.

---

## 🧰 Advanced Integrations (Stretch Goals)

* **LiDAR + Photogrammetry Fusion**: merge point clouds with photos.
* **BIM Overlay**: align reconstructed model with Revit/DWG model.
* **GeoSync**: publish 3D Tiles to Cesium Ion for map‑based visualization.
* **ML Predictive Analytics**: forecast defect growth or structural stress.

---

## 🏗 Tech Stack Summary

| Layer      | Tech                                          |
| ---------- | --------------------------------------------- |
| Frontend   | React + Vite + Three.js + Zustand + shadcn/ui |
| Backend    | Node.js + Express + Prisma + Zod              |
| Worker     | Python + COLMAP + OpenMVS + PyTorch           |
| AI         | YOLOv8, SAM, 3DGS, LLMs                       |
| Storage    | MinIO/S3                                      |
| Database   | PostgreSQL + PostGIS                          |
| Queue      | RabbitMQ                                      |
| Auth       | Keycloak                                      |
| Deployment | Docker Compose / Azure Cloud                  |

---

## 📅 Development Plan (Hackathon Version)

| Day       | Milestone                             | Output                          |
| --------- | ------------------------------------- | ------------------------------- |
| **Day 0** | Setup Monorepo + Docker infra         | Working containers + DB + MinIO |
| **Day 1** | Upload → Reconstruction (GLB visible) | MVP 3D viewer                   |
| **Day 2** | Measurements + AI detection           | Functional viewer with AI pins  |
| **Day 3** | Report + iTwin integration            | Demo‑ready flow + presentation  |

---

## 🧾 Hackathon Deliverables

* 🌍 Web demo (React app + viewer)
* 🧠 AI‑powered 3D reconstruction + defect detection
* 📏 Live measurement & volume calculation
* 🗂 iTwin + Autodesk integration showcase
* 📘 PDF report generator with QR link
* 🧱 Poster + Pitch deck + Live demo

---

## 🏆 Differentiators (Judging Edge)

✅ Real‑time 3D from just photos (no LiDAR)
✅ Full integration with real Infra APIs (iTwin, Autodesk, ArcGIS)
✅ AI‑driven defect & progress insights
✅ Shareable digital twin viewer with metrics
✅ Ready for smart‑city / infra‑inspection deployments

---

## 🔮 Future Scope Beyond Hackathon

* Automated scheduling for periodic inspection.
* IoT/Drone sync for live progress updates.
* LLM‑based report chat: *“Summarize issues near pier 3.”*
* AR‑based mobile viewer for field validation.

---

**InfraVision AI — Building the bridge between reality and digital twins.**

---

# Starter Repo — UI/UX‑first Scaffold (copy‑paste ready)

> This section contains a complete, minimal but production‑grade scaffold for **client (React + Vite + Tailwind + shadcn/ui + R3F)**, **server (Express + Prisma + Zod)**, **worker (Python)**, and **Docker Compose**. Follow the Quickstart.

## 0) Folder Structure

```
infra-vision/
  apps/
    client/
    server/
    worker/
  packages/
    shared/            # shared types/schemas (optional now)
  docker/
    worker.Dockerfile
    server.Dockerfile
  .vscode/
  .env.example
  docker-compose.yml
  package.json         # pnpm workspaces
  pnpm-workspace.yaml
  tsconfig.base.json
  README.md
```

---

## 1) Root Workspace

**package.json**

```json
{
  "name": "infra-vision",
  "private": true,
  "packageManager": "pnpm@9.0.0",
  "scripts": {
    "dev": "pnpm -r --parallel dev",
    "build": "pnpm -r build",
    "lint": "pnpm -r lint",
    "format": "prettier -w .",
    "db:migrate": "pnpm --filter @infra/server prisma migrate dev",
    "db:studio": "pnpm --filter @infra/server prisma studio"
  },
  "devDependencies": {
    "prettier": "^3.3.3",
    "typescript": "^5.6.3"
  }
}
```

**pnpm-workspace.yaml**

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

**tsconfig.base.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "resolveJsonModule": true,
    "jsx": "react-jsx",
    "skipLibCheck": true,
    "types": ["node"]
  }
}
```

**.env.example**

```
# Shared
VITE_API_URL=http://localhost:8080

# Server
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/infra
MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_ACCESS_KEY=infra
MINIO_SECRET_KEY=infraSecret
MINIO_BUCKET=infra-vision
RABBITMQ_URL=amqp://guest:guest@localhost:5672
JWT_ISSUER=http://localhost:8080
PORT=8080
```

---

## 2) Docker Compose (DB + MinIO + MQ + server + client + worker)

**docker-compose.yml**

```yaml
version: "3.9"
services:
  db:
    image: postgis/postgis:16-3.4
    environment:
      POSTGRES_PASSWORD: postgres
    ports: ["5432:5432"]
    volumes: ["./.data/pg:/var/lib/postgresql/data"]

  minio:
    image: minio/minio:latest
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: infra
      MINIO_ROOT_PASSWORD: infraSecret
    ports: ["9000:9000","9001:9001"]
    volumes: ["./.data/minio:/data"]

  mq:
    image: rabbitmq:3-management
    ports: ["5672:5672","15672:15672"]

  server:
    build: ./apps/server
    depends_on: [db, minio, mq]
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/infra
      MINIO_ENDPOINT: minio
      MINIO_ACCESS_KEY: infra
      MINIO_SECRET_KEY: infraSecret
      MINIO_BUCKET: infra-vision
      RABBITMQ_URL: amqp://guest:guest@mq:5672
      PORT: 8080
    ports: ["8080:8080"]

  worker:
    build: ./apps/worker
    depends_on: [minio, mq]
    environment:
      S3_ENDPOINT: http://minio:9000
      S3_ACCESS_KEY: infra
      S3_SECRET_KEY: infraSecret
      S3_BUCKET: infra-vision
      RABBITMQ_URL: amqp://guest:guest@mq:5672

  client:
    build: ./apps/client
    environment:
      VITE_API_URL: http://localhost:8080
    ports: ["5173:5173"]
```

---

## 3) Server (Express + Prisma + Zod)

**apps/server/package.json**

```json
{
  "name": "@infra/server",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/index.js",
    "prisma": "prisma"
  },
  "dependencies": {
    "@prisma/client": "^5.18.0",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "minio": "^8.13.0",
    "zod": "^3.23.8",
    "amqplib": "^0.10.4"
  },
  "devDependencies": {
    "prisma": "^5.18.0",
    "tsx": "^4.19.1",
    "typescript": "^5.6.3"
  }
}
```

**apps/server/tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "outDir": "dist" },
  "include": ["src"]
}
```

**apps/server/prisma/schema.prisma**

```prisma
generator client { provider = "prisma-client-js" }
datasource db { provider = "postgresql" url = env("DATABASE_URL") }

enum JobType { RECON PREVIEW DEFECTS ORTHO DEM }
enum JobStatus { PENDING RUNNING DONE ERROR }

model Project {
  id          String   @id @default(cuid())
  name        String
  crs         String?
  createdAt   DateTime @default(now())
  datasets    Dataset[]
  annotations Annotation[]
}

model Dataset {
  id         String   @id @default(cuid())
  projectId  String
  status     JobStatus @default(PENDING)
  photosJson Json
  jobs       Job[]
  artifacts  Artifact[]
  Project    Project  @relation(fields: [projectId], references: [id])
}

model Job {
  id        String   @id @default(cuid())
  datasetId String
  type      JobType
  status    JobStatus @default(PENDING)
  logsUrl   String?
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  Dataset   Dataset   @relation(fields: [datasetId], references: [id])
}

model Artifact {
  id    String @id @default(cuid())
  jobId String
  kind  String
  url   String
  meta  Json?
  Job   Job    @relation(fields: [jobId], references: [id])
}

model Annotation {
  id         String   @id @default(cuid())
  projectId  String
  type       String
  geomGeoJSON Json
  properties Json
  createdAt  DateTime @default(now())
  Project    Project  @relation(fields: [projectId], references: [id])
}
```

**apps/server/src/index.ts**

```ts
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));

// Create project
app.post('/v1/projects', async (req, res) => {
  const body = z.object({ name: z.string().min(1), crs: z.string().optional() }).parse(req.body);
  const project = await prisma.project.create({ data: { name: body.name, crs: body.crs } });
  res.json(project);
});

// Create dataset & get presigned URLs (stub — replace with MinIO presign)
app.post('/v1/projects/:id/datasets', async (req, res) => {
  const params = z.object({ id: z.string() }).parse(req.params);
  const body = z.object({ count: z.number().int().positive() }).parse(req.body);
  const ds = await prisma.dataset.create({ data: { projectId: params.id, photosJson: [] } });
  // TODO: generate real presigned URLs
  const uploadUrls = Array.from({ length: body.count }).map((_, i) => ({
    key: `raw/${ds.id}/${i}.jpg`, url: `http://localhost:9000/infra-vision/raw/${ds.id}/${i}.jpg`
  }));
  res.json({ datasetId: ds.id, uploadUrls });
});

// Enqueue reconstruct (stub)
app.post('/v1/datasets/:id/reconstruct', async (req, res) => {
  const params = z.object({ id: z.string() }).parse(req.params);
  const job = await prisma.job.create({ data: { datasetId: params.id, type: 'RECON', status: 'PENDING' } });
  res.json({ jobId: job.id });
});

app.get('/v1/jobs/:id', async (req, res) => {
  const params = z.object({ id: z.string() }).parse(req.params);
  const job = await prisma.job.findUnique({ where: { id: params.id }, include: { Dataset: true } });
  res.json(job);
});

app.get('/v1/datasets/:id/artifacts', async (req, res) => {
  const params = z.object({ id: z.string() }).parse(req.params);
  const arts = await prisma.artifact.findMany({ where: { Job: { datasetId: params.id } } });
  res.json(arts);
});

const port = Number(process.env.PORT || 8080);
app.listen(port, () => console.log(`API on http://localhost:${port}`));
```

**apps/server/Dockerfile** (server)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm i --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 8080
CMD ["pnpm","start"]
```

---

## 4) Client (React + Vite + Tailwind + shadcn/ui + R3F)

**apps/client/package.json**

```json
{
  "name": "@infra/client",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.160.0",
    "@react-three/fiber": "^8.15.16",
    "@react-three/drei": "^9.114.5",
    "zustand": "^4.5.2",
    "axios": "^1.7.4",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.2"
  },
  "devDependencies": {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.45",
    "tailwindcss": "^3.4.13",
    "typescript": "^5.6.3",
    "vite": "^5.4.8"
  }
}
```

**apps/client/vite.config.ts**

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], server: { port: 5173 } });
```

**apps/client/tailwind.config.js**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: []
};
```

**apps/client/postcss.config.js**

```js
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
```

**apps/client/index.html**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>InfraVision</title>
  </head>
  <body class="bg-neutral-950 text-neutral-100">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**apps/client/src/main.tsx**

```tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './ui/App';
import './ui/styles.css';

createRoot(document.getElementById('root')!).render(<App />);
```

**apps/client/src/ui/styles.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: dark; }
```

**apps/client/src/ui/App.tsx**

```tsx
import { useState } from 'react';
import { Viewer } from '../viewer/Viewer';
import { Uploader } from '../uploader/Uploader';

export default function App() {
  const [artifactUrl, setArtifactUrl] = useState<string | null>(null);
  return (
    <div className="min-h-dvh grid grid-rows-[auto,1fr]">
      <header className="px-4 py-3 border-b border-neutral-800 flex items-center gap-3">
        <div className="font-semibold tracking-tight">InfraVision</div>
        <div className="text-xs opacity-70">Photo → 3D Digital Twin</div>
      </header>
      <main className="grid grid-cols-3">
        <section className="col-span-1 border-r border-neutral-800 p-4">
          <Uploader onReady={(url) => setArtifactUrl(url)} />
        </section>
        <section className="col-span-2">
          <Viewer glbUrl={artifactUrl ?? '/sample.glb'} />
        </section>
      </main>
    </div>
  );
}
```

**apps/client/src/uploader/Uploader.tsx**

```tsx
import { useState } from 'react';
import axios from 'axios';

export function Uploader({ onReady }: { onReady: (url: string) => void }) {
  const [count, setCount] = useState(20);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [datasetId, setDatasetId] = useState<string | null>(null);
  const api = import.meta.env.VITE_API_URL || 'http://localhost:8080';

  async function createProject() {
    const { data } = await axios.post(`${api}/v1/projects`, { name: 'Demo Project' });
    setProjectId(data.id);
  }

  async function createDataset(files: FileList | null) {
    if (!projectId || !files) return;
    const { data } = await axios.post(`${api}/v1/projects/${projectId}/datasets`, { count: files.length });
    setDatasetId(data.datasetId);
    // TODO: PUT to presigned URLs — stub upload
  }

  async function reconstruct() {
    if (!datasetId) return;
    await axios.post(`${api}/v1/datasets/${datasetId}/reconstruct`, { mode: 'RECON' });
    // For demo, point viewer to sample.glb
    onReady('/sample.glb');
  }

  return (
    <div className="space-y-3">
      <button className="px-3 py-2 rounded bg-neutral-800" onClick={createProject}>New Project</button>
      <input type="file" multiple onChange={(e) => createDataset(e.target.files)} />
      <div className="text-xs opacity-70">Files to upload: {count}</div>
      <button className="px-3 py-2 rounded bg-indigo-600" onClick={reconstruct}>Reconstruct ▶</button>
    </div>
  );
}
```

**apps/client/src/viewer/Viewer.tsx**

```tsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Suspense } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

function Model({ url }: { url: string }) {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  // Lazy loader to avoid extra deps
  useEffect(() => {
    const l = new GLTFLoader();
    l.load(url, (g) => setScene(g.scene));
  }, [url]);
  // Fallback cube
  if (!scene) return (
    <mesh>
      <boxGeometry args={[1,1,1]} />
      <meshStandardMaterial />
    </mesh>
  );
  return <primitive object={scene} />;
}

import { useEffect, useState } from 'react';
export function Viewer({ glbUrl }: { glbUrl: string }) {
  return (
    <Canvas camera={{ position: [3, 2, 3] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5,5,5]} />
      <Suspense fallback={null}>
        <Model url={glbUrl} />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls makeDefault />
    </Canvas>
  );
}
```

**apps/client/public/sample.glb**

```
# Put a small sample GLB here for first render (placeholder)
```

**apps/client/Dockerfile**

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm i --frozen-lockfile
COPY . .
EXPOSE 5173
CMD ["pnpm","dev","--","--host"]
```

---

## 5) Worker (Python) — stub pipeline

**apps/worker/requirements.txt**

```
boto3==1.35.23
pika==1.3.2
```

**apps/worker/main.py**

```py
import os, time
print("Worker online. Waiting for jobs…")
# TODO: connect to RabbitMQ and S3 (MinIO) and run COLMAP/OpenMVS
# For hackathon Day 0 we simulate job completion.
while True:
    time.sleep(5)
    print("tick")
```

**apps/worker/Dockerfile**

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install -r requirements.txt
COPY . .
CMD ["python","main.py"]
```

---

## 6) Quickstart

```bash
# 1) Clone & bootstrap
pnpm i

# 2) Database
pnpm --filter @infra/server prisma migrate dev --name init

# 3) Run everything
docker compose up -d db minio mq
pnpm -r dev

# Open client
# https://localhost:5173  (API at http://localhost:8080)
```

---

## 7) Next Steps (file-by-file)

* **Server**: replace dataset upload stub with **MinIO presigned PUT** endpoints; add `PUT /upload` verification.
* **Worker**: wire RabbitMQ; implement COLMAP→OpenMVS pipeline; upload `mesh.glb` artifact; mark job DONE.
* **Client**: add job timeline UI; presigned uploads with progress; replace sample.glb with real artifact URL; add measurement tool (distance) and annotations pane.
* **UI/UX polish**: shadcn buttons/cards, toasts, skeleton loaders, empty states, dark theme tokens.

> From here, we’ll go file‑by‑file enhancing each slice (upload flow, presigned URLs, job queue, real GLB render, measurement tools).

---

# Frontend — Hardcoded Mock UI (no backend needed)

> Drop these files into `apps/client/` to get a beautiful, fully-working demo with **hardcoded** data (sample GLB, mock annotations, mock timeline). No server required to start.

## A) New files

### `apps/client/src/mock/data.ts`

```ts
export const SAMPLE_MODEL_URL = "/sample.glb"; // put a small GLB into /public

export type Severity = "low" | "med" | "high";
export type Annotation = {
  id: string;
  label: string;
  position: [number, number, number];
  severity: Severity;
};

export const MOCK_ANNOTATIONS: Annotation[] = [
  { id: "a1", label: "Crack near joint", position: [0.6, 0.92, -0.4], severity: "med" },
  { id: "a2", label: "Exposed rebar", position: [-0.3, 0.85, 0.2], severity: "high" },
  { id: "a3", label: "Dust/Debris", position: [0.2, 0.02, 0.3], severity: "low" },
];

export type Step = { label: string; status: "done" | "running" | "pending"; subtitle?: string };
export const MOCK_TIMELINE: Step[] = [
  { label: "Upload", status: "done", subtitle: "40 photos" },
  { label: "Feature Match", status: "done" },
  { label: "SfM (Cameras)", status: "done" },
  { label: "Dense Cloud", status: "running" },
  { label: "Mesh & Texture", status: "pending" },
  { label: "AI Detections", status: "pending" },
  { label: "Report", status: "pending" },
];
```

### `apps/client/src/state/useAppStore.ts`

```ts
import { create } from "zustand";

export type AppState = {
  showPins: boolean;
  measureMode: boolean;
  envPreset: "city" | "sunset" | "warehouse" | "apartment";
  set: (p: Partial<AppState>) => void;
};

export const useAppStore = create<AppState>((set) => ({
  showPins: true,
  measureMode: false,
  envPreset: "city",
  set: (p) => set(p),
}));
```

### `apps/client/src/components/Sidebar.tsx`

```tsx
import { MOCK_TIMELINE } from "../mock/data";
import { useAppStore } from "../state/useAppStore";

export function Sidebar() {
  const { showPins, measureMode, envPreset, set } = useAppStore();
  return (
    <aside className="h-full overflow-y-auto p-4 space-y-6">
      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wider opacity-80 mb-2">Tools</h3>
        <div className="space-y-2">
          <label className="flex items-center justify-between gap-3 py-2 px-3 rounded bg-neutral-900/60 border border-neutral-800">
            <span>Measurement</span>
            <input type="checkbox" checked={measureMode} onChange={(e) => set({ measureMode: e.target.checked })} />
          </label>
          <label className="flex items-center justify-between gap-3 py-2 px-3 rounded bg-neutral-900/60 border border-neutral-800">
            <span>AI Pins</span>
            <input type="checkbox" checked={showPins} onChange={(e) => set({ showPins: e.target.checked })} />
          </label>
          <label className="flex items-center justify-between gap-3 py-2 px-3 rounded bg-neutral-900/60 border border-neutral-800">
            <span>Environment</span>
            <select
              className="bg-neutral-950 border border-neutral-700 rounded px-2 py-1 text-sm"
              value={envPreset}
              onChange={(e) => set({ envPreset: e.target.value as any })}
            >
              <option value="city">City</option>
              <option value="sunset">Sunset</option>
              <option value="warehouse">Warehouse</option>
              <option value="apartment">Apartment</option>
            </select>
          </label>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wider opacity-80 mb-2">Job Timeline</h3>
        <ol className="space-y-2">
          {MOCK_TIMELINE.map((s, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className={
                "inline-flex h-2.5 w-2.5 rounded-full " +
                (s.status === "done" ? "bg-emerald-500" : s.status === "running" ? "bg-amber-400 animate-pulse" : "bg-neutral-600")
              } />
              <div>
                <div className="text-sm">{s.label}</div>
                {s.subtitle && <div className="text-xs opacity-60">{s.subtitle}</div>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
```

### `apps/client/src/components/Topbar.tsx`

```tsx
export function Topbar() {
  return (
    <header className="px-4 py-3 border-b border-neutral-800 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="font-semibold tracking-tight">InfraVision</div>
        <div className="text-xs opacity-70">Photo → 3D Digital Twin</div>
      </div>
      <div className="text-xs opacity-60">Hardcoded demo • No backend needed</div>
    </header>
  );
}
```

### `apps/client/src/viewer/Annotations.tsx`

```tsx
import { Html } from "@react-three/drei";
import { Annotation } from "../mock/data";

export function Annotations({ items }: { items: Annotation[] }) {
  return (
    <group>
      {items.map((a) => (
        <group key={a.id} position={a.position as any}>
          <mesh>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshStandardMaterial emissive={a.severity === "high" ? "#ef4444" : a.severity === "med" ? "#f59e0b" : "#22c55e"} />
          </mesh>
          <Html distanceFactor={8} occlude className="select-none">
            <div className="px-2 py-1 rounded bg-black/70 border border-neutral-800 text-[10px] whitespace-nowrap">
              {a.label}
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}
```

### `apps/client/src/viewer/Measurement.tsx`

```tsx
import { ThreeEvent, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { useState } from "react";

export function useMeasurement(model: React.MutableRefObject<THREE.Object3D | null>) {
  const [pts, setPts] = useState<THREE.Vector3[]>([]);

  function reset() { setPts([]); }

  function onClick(e: ThreeEvent<MouseEvent>) {
    if (!model.current) return;
    const hits = e.raycaster.intersectObject(model.current, true);
    if (hits.length) {
      const p = hits[0].point.clone();
      setPts((prev) => (prev.length >= 2 ? [p] : [...prev, p]));
    }
  }

  const distance = pts.length === 2 ? pts[0].distanceTo(pts[1]) : null;
  return { pts, distance, onClick, reset };
}

export function MeasurementOverlay({ distance, onReset }: { distance: number | null; onReset: () => void }) {
  return (
    <Html position={[0, 0, 0]} fullscreen>
      <div className="absolute top-4 right-4 px-3 py-2 rounded bg-neutral-900/80 border border-neutral-800 text-sm">
        <div className="font-medium">Measurement</div>
        <div className="text-xs opacity-80">{distance ? `${distance.toFixed(3)} m` : "Click two points on the model"}</div>
        <button className="mt-2 px-2 py-1 text-xs rounded bg-neutral-800" onClick={onReset}>Reset</button>
      </div>
    </Html>
  );
}

export function MeasurementGizmos({ pts }: { pts: THREE.Vector3[] }) {
  if (pts.length === 0) return null;
  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.01, 12, 12]} />
          <meshStandardMaterial color="#60a5fa" />
        </mesh>
      ))}
      {pts.length === 2 && (
        <line>
          <bufferGeometry attach="geometry">
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([...pts[0].toArray(), ...pts[1].toArray()]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial linewidth={2} />
        </line>
      )}
    </group>
  );
}
```

### `apps/client/src/viewer/Viewer.tsx` (hardcoded-ready)

```tsx
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";
import { useAppStore } from "../state/useAppStore";
import { MOCK_ANNOTATIONS } from "../mock/data";
import { Annotations } from "./Annotations";
import { MeasurementGizmos, MeasurementOverlay, useMeasurement } from "./Measurement";

function Model({ url, modelRef }: { url: string; modelRef: React.MutableRefObject<THREE.Group | null> }) {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  useEffect(() => {
    const l = new GLTFLoader();
    l.load(url, (g) => setScene(g.scene));
  }, [url]);
  useEffect(() => { if (scene) modelRef.current = scene; }, [scene]);
  if (!scene) return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial />
    </mesh>
  );
  return <primitive object={scene} />;
}

export function Viewer({ glbUrl }: { glbUrl: string }) {
  const { showPins, measureMode, envPreset } = useAppStore();
  const modelRef = useRef<THREE.Group | null>(null);
  const { pts, distance, onClick, reset } = useMeasurement(modelRef);

  return (
    <Canvas camera={{ position: [2.5, 1.8, 2.5], fov: 50 }} onPointerDown={measureMode ? onClick : undefined}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <Suspense fallback={null}>
        <Model url={glbUrl} modelRef={modelRef as any} />
        {showPins && <Annotations items={MOCK_ANNOTATIONS} />}
        <Environment preset={envPreset} />
      </Suspense>
      <gridHelper args={[10, 20]} position={[0, -0.001, 0]} />
      <OrbitControls makeDefault enableDamping />
      {measureMode && <MeasurementGizmos pts={pts} />}
      {measureMode && <MeasurementOverlay distance={distance} onReset={reset} />}
    </Canvas>
  );
}
```

### `apps/client/src/ui/App.tsx` (replace with a clean hardcoded UI)

```tsx
import { Viewer } from "../viewer/Viewer";
import { Sidebar } from "../components/Sidebar";
import { Topbar } from "../components/Topbar";
import { SAMPLE_MODEL_URL } from "../mock/data";

export default function App() {
  return (
    <div className="min-h-dvh grid grid-rows-[auto,1fr] bg-neutral-950 text-neutral-100">
      <Topbar />
      <main className="grid grid-cols-3 gap-0">
        <div className="col-span-1 border-r border-neutral-800">
          <Sidebar />
        </div>
        <div className="col-span-2">
          <Viewer glbUrl={SAMPLE_MODEL_URL} />
        </div>
      </main>
    </div>
  );
}
```

## B) Keep/ensure these existing files

* `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.tsx`, `src/ui/styles.css` (already added earlier).
* Put a small `sample.glb` into `apps/client/public/` (e.g., any ~1–5 MB model).

## C) Run (frontend only)

```bash
# from repo root (or apps/client)
pnpm i
pnpm --filter @infra/client dev
# open http://localhost:5173
```

You now have a **polished viewer** with:

* Hardcoded 3D model
* Toggleable AI pins (annotations)
* Point‑to‑point measurement (two clicks)
* Environment presets
* Mock job timeline in sidebar

---

## Next frontend steps (still mock data)

* Add **area measurement** (polygon) and **reset** hotkey (e.g., `R`).
* Add a right-side **Inspector** panel that shows clicked pin details (severity, photo thumb placeholder).
* Add **screenshot** button to capture canvas and download PNG.
* Add **layer visibility** toggles (mesh, grid, annotations) and **section plane** (clip).

When you’re ready, we’ll switch the data sources from hardcoded to server APIs, one slice at a time.

```
```
