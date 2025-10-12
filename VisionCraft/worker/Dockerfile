# worker/Dockerfile (CPU-only)
FROM python:3.11-slim

ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y \
    curl wget git unzip ca-certificates libgl1 libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# (Optional) obj2gltf + gltf-pipeline for OBJ->GLB if you run photogrammetry
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get update && apt-get install -y nodejs \
    && npm i -g @google/obj2gltf gltf-pipeline \
    && rm -rf /var/lib/apt/lists/*

COPY . .

CMD ["python","worker.py"]
