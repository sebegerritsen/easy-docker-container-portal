# Easy Docker Container Portal

A modern, sleek web portal for managing Docker containers with automatic discovery and quick access to your self-hosted applications.

## Features

- **Auto-Discovery** - Automatically detects and lists all running Docker containers
- **Quick Access Links** - One-click access to container web interfaces
- **Container Management** - Start, stop, and restart containers directly from the portal
- **Friendly Names** - Customize container display names
- **Hide/Show Containers** - Filter out containers without web frontends
- **Logo Recognition** - Automatic logo display for 40+ popular self-hosted apps
- **Responsive Design** - Clean table view that works on desktop and mobile
- **Settings** - Configure base URL for your environment

## Supported Logos

Automatically displays logos for popular services including:
- Media: Plex, Radarr, Sonarr, SABnzbd, Jellyfin, Emby
- Home Automation: Home Assistant, Zigbee2MQTT, Node-RED, n8n
- Infrastructure: Portainer, Nginx, Traefik, Caddy
- Databases: PostgreSQL, MySQL, MongoDB, Redis, InfluxDB
- Development: Gitea, GitLab, Jenkins, Grafana, Prometheus
- And many more...

## Tech Stack

- **Next.js 15** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Dockerode** for Docker integration
- **Lucide React** for icons

## Quick Start

### Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

Access the portal at `http://localhost:5555/design2`

### Manual Docker Build

```bash
docker build -t easy-docker-portal .
docker run -d \
  -p 5555:5555 \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  --name easy-docker-portal \
  easy-docker-portal
```

## Development

### Prerequisites

- Node.js 20 or higher
- Docker installed and running

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000/design2`

### Building for Production

```bash
npm run build
npm start
```

## Configuration

1. Navigate to Settings (gear icon in top right)
2. Set your base URL (e.g., `192.168.1.100` or `portal.yourdomain.com`)
3. Save settings

The portal will use this base URL with container ports to generate access links.

## Container Management

- **Friendly Names**: Click on any container name to edit it
- **Hide Containers**: Use the eye icon to hide containers you don't need
- **View Hidden**: Click the "Hidden (X)" button to manage hidden containers
- **Search**: Use the search box to quickly find containers
- **Control**: Use the power buttons to start/stop/restart containers

## Security Notes

This portal requires access to the Docker socket to function. Current implementation:
- Mounts Docker socket as read-only where possible
- Runs container as root (required for socket access)
- Intended for trusted internal networks only

**For production use, consider:**
- Adding authentication (recommended: Nginx Proxy Manager with HTTP Basic Auth)
- Using a Docker socket proxy (Tecnativa/docker-socket-proxy)
- Running behind a reverse proxy with SSL
- Restricting network access with firewall rules

## Development Workflow

When making code changes:

```bash
# Stop and remove old container
docker-compose down
docker rmi link-portal_link-portal

# Rebuild without cache
docker-compose build --no-cache

# Start container
docker-compose up -d

# View logs
docker-compose logs -f
```

**Browser Cache**: After rebuilding, do a hard refresh (`Ctrl+Shift+R` or `Cmd+Shift+R`) to see changes.

## License

MIT

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.
