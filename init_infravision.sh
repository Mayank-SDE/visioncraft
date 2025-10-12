#!/usr/bin/env bash
set -euo pipefail

APP_NAME="infra-vision"
ROOT_DIR="${PWD}/${APP_NAME}"

echo "Scaffolding ${APP_NAME}…"

mkdir -p "${ROOT_DIR}"
cd "${ROOT_DIR}"

# --- helpers ---
wfile () { # wfile <path> <content>
  mkdir -p "$(dirname "$1")"
  cat > "$1" <<'EOF'
'"$2"'
EOF
}

wjson () { mkdir -p "$(dirname "$1")"; cat > "$1" <<EOF
$2
EOF
}

# --- .gitignore ---
cat > .gitignore <<'EOF'
node_modules
pnpm-lock.yaml
.env
.env.*
*.log
.vscode
.DS_Store
.data
dist
build
coverage
apps/client/.vite
EOF

# --- root package.json (pnpm workspaces) ---
wjson package.json '{
  "name": "infra-vision",
  "private": true,
  "packageManager": "pnpm@9.0.0",
  "scripts": {
    "dev": "pnpm -r --parallel dev",
    "build": "pnpm -r build",
    "lint": "echo \"(add eslint later)\"",
    "format": "prettier -w .",
    "db:migrate": "pnpm --filter @infra/server prisma migrate dev",
    "db:studio": "pnpm --filter @infra/server prisma studio"
  },
  "devDependencies": {
    "prettier": "^3.3.3",
    "typescript": "^5.6.3"
  }
}'

# --- workspace map ---
cat > pnpm-workspace.yaml <<'EOF'
packages:
  - "apps/*"
  - "packages/*"
EOF

# --- tsconfig base ---
cat > tsconfig.base.json <<'EOF'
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
EOF

# --- env example ---
cat > .env.example <<'EOF'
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
EOF

# --- docker-compose ---
cat > docker-compose.yml <<'EOF'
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
EOF

# =========================
# CLIENT (React + Vite + Tailwind + Three)
# =========================
mkdir -p apps/client
cat > apps/client/package.json <<'EOF'
{
  "name": "@infra/client",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.7.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.160.0",
    "@react-three/fiber": "^8.15.16",
    "@react-three/drei": "^9.114.5",
    "zustand": "^4.5.2",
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
EOF

cat > apps/client/vite.config.ts <<'EOF'
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], server: { port: 5173, host: true } });
EOF

cat > apps/client/tailwind.config.js <<'EOF'
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: []
}
EOF

cat > apps/client/postcss.config.js <<'EOF'
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
EOF

cat > apps/client/index.html <<'EOF'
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
EOF

mkdir -p apps/client/public
# placeholder small GLB note
echo "(add a small sample.glb here, ~1–5 MB)" > apps/client/public/sample.glb.txt

mkdir -p apps/client/src/{ui,viewer,components,mock,state}
cat > apps/client/src/ui/styles.css <<'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;
:root { color-scheme: dark; }
EOF

cat > apps/client/src/main.tsx <<'EOF'
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './ui/App';
import './ui/styles.css';
createRoot(document.getElementById('root')!).render(<App />);
EOF

cat > apps/client/src/mock/data.ts <<'EOF'
export const SAMPLE_MODEL_URL = "/sample.glb";
export type Severity = "low" | "med" | "high";
export type Annotation = {
  id: string; label: string; position: [number,number,number]; severity: Severity;
};
export const MOCK_ANNOTATIONS: Annotation[] = [
  { id: "a1", label: "Crack near joint", position: [0.6, 0.92, -0.4], severity: "med" },
  { id: "a2", label: "Exposed rebar", position: [-0.3, 0.85, 0.2], severity: "high" },
  { id: "a3", label: "Debris", position: [0.2, 0.02, 0.3], severity: "low" }
];
export type Step = { label: string; status: "done" | "running" | "pending"; subtitle?: string };
export const MOCK_TIMELINE: Step[] = [
  { label: "Upload", status: "done", subtitle: "40 photos" },
  { label: "Feature Match", status: "done" },
  { label: "SfM (Cameras)", status: "done" },
  { label: "Dense Cloud", status: "running" },
  { label: "Mesh & Texture", status: "pending" },
  { label: "AI Detections", status: "pending" },
  { label: "Report", status: "pending" }
];
EOF

cat > apps/client/src/state/useAppStore.ts <<'EOF'
import { create } from "zustand";
export type AppState = {
  showPins: boolean; measureMode: boolean;
  envPreset: "city" | "sunset" | "warehouse" | "apartment";
  set: (p: Partial<AppState>) => void;
};
export const useAppStore = create<AppState>((set) => ({
  showPins: true, measureMode: false, envPreset: "city", set: (p) => set(p),
}));
EOF

cat > apps/client/src/components/Topbar.tsx <<'EOF'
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
EOF

cat > apps/client/src/components/Sidebar.tsx <<'EOF'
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
            <input type="checkbox" checked={measureMode} onChange={(e)=>set({measureMode:e.target.checked})}/>
          </label>
          <label className="flex items-center justify-between gap-3 py-2 px-3 rounded bg-neutral-900/60 border border-neutral-800">
            <span>AI Pins</span>
            <input type="checkbox" checked={showPins} onChange={(e)=>set({showPins:e.target.checked})}/>
          </label>
          <label className="flex items-center justify-between gap-3 py-2 px-3 rounded bg-neutral-900/60 border border-neutral-800">
            <span>Environment</span>
            <select
              className="bg-neutral-950 border border-neutral-700 rounded px-2 py-1 text-sm"
              value={envPreset}
              onChange={(e)=>set({envPreset:e.target.value as any})}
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
          {MOCK_TIMELINE.map((s,i)=>(
            <li key={i} className="flex items-center gap-3">
              <span className={"inline-flex h-2.5 w-2.5 rounded-full " + (s.status==="done"?"bg-emerald-500":s.status==="running"?"bg-amber-400 animate-pulse":"bg-neutral-600")} />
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
EOF

cat > apps/client/src/viewer/Annotations.tsx <<'EOF'
import { Html } from "@react-three/drei";
import { Annotation } from "../mock/data";
export function Annotations({ items }: { items: Annotation[] }) {
  return (
    <group>
      {items.map((a)=>(
        <group key={a.id} position={a.position as any}>
          <mesh>
            <sphereGeometry args={[0.02,16,16]} />
            <meshStandardMaterial emissive={a.severity==="high"?"#ef4444":a.severity==="med"?"#f59e0b":"#22c55e"} />
          </mesh>
          <Html distanceFactor={8} occlude className="select-none">
            <div className="px-2 py-1 rounded bg-black/70 border border-neutral-800 text-[10px] whitespace-nowrap">{a.label}</div>
          </Html>
        </group>
      ))}
    </group>
  );
}
EOF

cat > apps/client/src/viewer/Measurement.tsx <<'EOF'
import { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { useState } from "react";

export function useMeasurement(model: React.MutableRefObject<THREE.Object3D | null>) {
  const [pts, setPts] = useState<THREE.Vector3[]>([]);
  function reset(){ setPts([]); }
  function onClick(e: ThreeEvent<MouseEvent>) {
    if (!model.current) return;
    const hits = e.raycaster.intersectObject(model.current, true);
    if (hits.length) {
      const p = hits[0].point.clone();
      setPts(prev => (prev.length >= 2 ? [p] : [...prev, p]));
    }
  }
  const distance = pts.length === 2 ? pts[0].distanceTo(pts[1]) : null;
  return { pts, distance, onClick, reset };
}

export function MeasurementOverlay({ distance, onReset }: { distance: number | null; onReset: () => void }) {
  return (
    <Html position={[0,0,0]} fullscreen>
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
      {pts.map((p,i)=>(
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.01,12,12]} />
          <meshStandardMaterial color="#60a5fa" />
        </mesh>
      ))}
      {pts.length===2 && (
        <line>
          <bufferGeometry attach="geometry">
            <bufferAttribute attach="attributes-position" args={[new Float32Array([...pts[0].toArray(),...pts[1].toArray()]),3]} />
          </bufferGeometry>
          <lineBasicMaterial linewidth={2} />
        </line>
      )}
    </group>
  );
}
EOF

cat > apps/client/src/viewer/Viewer.tsx <<'EOF'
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
  useEffect(()=>{ new GLTFLoader().load(url, (g)=> setScene(g.scene)); }, [url]);
  useEffect(()=>{ if (scene) modelRef.current = scene; }, [scene]);
  if (!scene) return (
    <mesh>
      <boxGeometry args={[1,1,1]} />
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
    <Canvas camera={{ position: [2.5,1.8,2.5], fov: 50 }} onPointerDown={measureMode ? onClick : undefined}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5,5,5]} intensity={0.8} />
      <Suspense fallback={null}>
        <Model url={glbUrl} modelRef={modelRef as any} />
        {showPins && <Annotations items={MOCK_ANNOTATIONS} />}
        <Environment preset={envPreset} />
      </Suspense>
      <gridHelper args={[10,20]} position={[0,-0.001,0]} />
      <OrbitControls makeDefault enableDamping />
      {measureMode && <MeasurementGizmos pts={pts} />}
      {measureMode && <MeasurementOverlay distance={distance} onReset={reset} />}
    </Canvas>
  );
}
EOF

cat > apps/client/src/ui/App.tsx <<'EOF'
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
EOF

cat > apps/client/Dockerfile <<'EOF'
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm i --frozen-lockfile
COPY . .
EXPOSE 5173
CMD ["pnpm","dev","--","--host"]
EOF

# =========================
# SERVER (Express + Prisma)
# =========================
mkdir -p apps/server/{src,prisma}
cat > apps/server/package.json <<'EOF'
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
EOF

cat > apps/server/tsconfig.json <<'EOF'
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "outDir": "dist" },
  "include": ["src"]
}
EOF

cat > apps/server/prisma/schema.prisma <<'EOF'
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
EOF

cat > apps/server/src/index.ts <<'EOF'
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

// Create dataset (stub presigned URLs)
app.post('/v1/projects/:id/datasets', async (req, res) => {
  const params = z.object({ id: z.string() }).parse(req.params);
  const body = z.object({ count: z.number().int().positive() }).parse(req.body);
  const ds = await prisma.dataset.create({ data: { projectId: params.id, photosJson: [] } });
  const uploadUrls = Array.from({ length: body.count }).map((_, i) => ({
    key: `raw/${ds.id}/${i}.jpg`,
    url: `http://localhost:9000/infra-vision/raw/${ds.id}/${i}.jpg`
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
EOF

cat > apps/server/Dockerfile <<'EOF'
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm i --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 8080
CMD ["pnpm","start"]
EOF

# =========================
# WORKER (Python stub)
# =========================
mkdir -p apps/worker
cat > apps/worker/requirements.txt <<'EOF'
boto3==1.35.23
pika==1.3.2
EOF

cat > apps/worker/main.py <<'EOF'
import time
print("Worker online. (stub) Replace with COLMAP/OpenMVS pipeline.")
while True:
    time.sleep(5)
    print("tick")
EOF

cat > apps/worker/Dockerfile <<'EOF'
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install -r requirements.txt
COPY . .
CMD ["python","main.py"]
EOF

# Final message
cat > README.md <<'EOF'
# InfraVision AI (Scaffold)
Monorepo: React + Three.js client, Express + Prisma server, Python worker, Docker infra.

## Quickstart
```bash
# 1) Install deps
pnpm i

# 2) (Optional) start infra
docker compose up -d db minio mq

# 3) Init DB
pnpm --filter @infra/server prisma migrate dev --name init

# 4) Dev (client + server)
pnpm -r dev
# client: http://localhost:5173  •  server: http://localhost:8080


echo "Done!"
echo
echo "Next:"
echo " 1) cd ${APP_NAME}"
echo " 2) pnpm i"
echo " 3) docker compose up -d db minio mq"
echo " 4) pnpm --filter @infra/server prisma migrate dev --name init"
echo " 5) pnpm -r dev # client http://localhost:5173
"