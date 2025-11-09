# Link Portal

A Docker container management portal with auto-discovery, health monitoring, and multiple UI designs.

## Features

- 🐳 **Auto-discovery** - Automatically detects all running Docker containers
- 🎛️ **Container Control** - Start, stop, and restart containers directly from the UI
- 💚 **Health Monitoring** - Real-time health status indicators
- 🎨 **Multiple UI Designs** - Three different designs to choose from
- 🔄 **Auto-refresh** - Updates every 30 seconds
- 🔗 **Quick Links** - One-click access to container web interfaces

## Quick Start

### Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

Then visit: http://localhost:5555

### Using Docker Build

```bash
docker build -t link-portal .
docker run -d -p 5555:5555 -v /var/run/docker.sock:/var/run/docker.sock:ro link-portal
```

### Local Development

```bash
pip install -r requirements.txt
python app.py
```

## UI Designs

The portal includes three different UI designs:

1. **Design 1** (Default) - Modern card-based layout with gradients
   - Visit: http://localhost:5555/

2. **Design 2** - Minimal terminal-style list view
   - Visit: http://localhost:5555/design/2

3. **Design 3** - Compact grid with status badges and statistics
   - Visit: http://localhost:5555/design/3

## Security Considerations

### Important Notes:

⚠️ **This portal has full access to your Docker daemon** - It can start, stop, and manage all containers.

For production/external access:

1. **Add Authentication** - Use Nginx Proxy Manager with basic auth or OAuth
2. **Use Docker Socket Proxy** - Don't expose the raw Docker socket
3. **Enable HTTPS** - Use SSL/TLS encryption
4. **Network Isolation** - Run on a separate Docker network

### Recommended Production Setup

```yaml
# Use Tecnativa's Docker Socket Proxy
services:
  docker-proxy:
    image: tecnativa/docker-socket-proxy
    container_name: docker-proxy
    environment:
      - CONTAINERS=1
      - POST=1
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
    networks:
      - portal-network

  link-portal:
    build: .
    container_name: link-portal
    ports:
      - "5555:5555"
    environment:
      - DOCKER_HOST=tcp://docker-proxy:2375
    networks:
      - portal-network
    depends_on:
      - docker-proxy
```

Then add authentication via Nginx Proxy Manager or Authelia.

## API Endpoints

- `GET /api/containers` - List all containers
- `POST /api/container/<id>/start` - Start a container
- `POST /api/container/<id>/stop` - Stop a container
- `POST /api/container/<id>/restart` - Restart a container

## Configuration

The portal automatically discovers containers and attempts to:
- Detect web interface URLs from exposed ports
- Check health status via HTTP requests
- Extract port mappings and container metadata

## Home Assistant Integration (Coming Soon)

Custom Lovelace card for displaying containers in Home Assistant.

## Technology Stack

- **Backend**: Python Flask + Docker SDK
- **Frontend**: Vanilla JavaScript (no framework dependencies)
- **Container**: Single Docker container
- **Auto-refresh**: 30-second interval

## License

MIT
