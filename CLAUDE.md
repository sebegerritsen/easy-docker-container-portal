# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Docker container management portal built with Next.js 15, featuring a clean table-based UI for managing Docker containers with auto-discovery, friendly naming, filtering, and container control.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS with custom glassmorphism effects
- **Animations**: Framer Motion
- **Docker Integration**: Dockerode (Node.js Docker API)
- **Icons**: Lucide React
- **Deployment**: Single Docker container

## Architecture

### Container Approach
The application runs **inside a Docker container** and manages other Docker containers on the same host by mounting the Docker socket (`/var/run/docker.sock`).

**Important**: The app container needs root access to the Docker socket, so it runs as root (not the nextjs user).

### Key Design Decisions

1. **Table-Only View**: Design 2 is the primary interface - a clean, professional table view
2. **LocalStorage Settings**: All user settings (base URL, friendly names, hidden containers) stored in browser localStorage
3. **Auto-Discovery**: Automatically detects all Docker containers via the Docker API
4. **Server-Side Rendering**: Uses Next.js App Router with API routes for Docker operations

## Project Structure

```
/home/sebe/link-portal/
├── app/
│   ├── api/containers/          # Docker API routes
│   │   ├── route.ts             # GET all containers
│   │   └── [id]/
│   │       ├── start/route.ts   # POST start container
│   │       ├── stop/route.ts    # POST stop container
│   │       └── restart/route.ts # POST restart container
│   ├── design2/page.tsx         # Main table view (PRIMARY INTERFACE)
│   ├── settings/page.tsx        # Settings page for base URL config
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles + custom animations
├── lib/
│   ├── docker.ts                # Docker API integration (Dockerode)
│   └── utils.ts                 # Utility functions (cn helper)
├── components/                  # Reusable components (currently minimal)
├── Dockerfile                   # Production container build
├── docker-compose.yml           # Deployment configuration
└── package.json                 # Dependencies and scripts
```

## Development Workflow

### Building and Running

**Initial Build:**
```bash
docker-compose up -d --build
```

**After Code Changes (IMPORTANT):**
```bash
# Stop and remove the old container and image
docker-compose down
docker rmi link-portal_link-portal

# Rebuild without cache (ensures fresh build)
docker-compose build --no-cache

# Start the new container
docker-compose up -d
```

**Quick rebuild (if no dependency changes):**
```bash
docker-compose up -d --build
```

**View Logs:**
```bash
docker logs link-portal
docker logs -f link-portal  # Follow logs
```

**Check Status:**
```bash
docker ps | grep link-portal
docker-compose ps
```

### Seeing Updates in Browser

After rebuilding the container, users MUST do a hard refresh to clear browser cache:
- **Chrome/Edge**: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
- **Firefox**: `Ctrl + F5` or `Cmd + Shift + R` (Mac)
- **Alternative**: Open in Incognito/Private mode

## Key Features

### 1. Container Management
- **Auto-Discovery**: Automatically finds all Docker containers
- **Start/Stop/Restart**: Control containers via UI buttons
- **Health Status**: Real-time health monitoring
- **Quick Links**: One-click access to container web UIs

### 2. Friendly Names
- Users can rename containers by clicking the edit icon (✏️)
- Names stored in localStorage (`portalSettings.containerNames`)
- Persists across sessions

### 3. Hide/Show Containers
- Eye icon (👁️) to hide containers
- Hidden containers tracked in localStorage (`portalSettings.hiddenContainers`)
- "Hidden (X)" button appears when containers are hidden
- Toggle to view only hidden containers for unhiding

### 4. Base URL Configuration
- Settings page at `/settings`
- Configure base URL for container links
- Defaults to `192.168.178.2`
- Supports both IP addresses and domain names
- Stored in localStorage (`portalSettings.baseUrl`)

### 5. Search/Filter
- Search bar filters containers by name
- Works with both original and friendly names

## Important URLs

- **Main Portal**: http://localhost:5555/design2
- **Settings**: http://localhost:5555/settings
- **Other Designs**: http://localhost:5555/ (Design 1), http://localhost:5555/design3 (Design 3)

## API Endpoints

All Docker operations go through Next.js API routes:

- `GET /api/containers` - List all containers
- `POST /api/containers/[id]/start` - Start a container
- `POST /api/containers/[id]/stop` - Stop a container
- `POST /api/containers/[id]/restart` - Restart a container

## Common Issues and Solutions

### Issue: Browser shows old version after rebuild
**Solution**: Hard refresh (Ctrl+Shift+R) or use Incognito mode

### Issue: "Error fetching containers: EACCES /var/run/docker.sock"
**Solution**: Container runs as root (see Dockerfile line 41: `# USER nextjs` is commented out)

### Issue: ESLint errors about apostrophes
**Solution**: Use HTML entities or rephrase. Example: `don't` → `do not`

### Issue: Next.js params are async (Next.js 15)
**Solution**: API routes use `Promise<{ id: string }>` for params and await them

## Docker Socket Access

The container mounts the Docker socket at `/var/run/docker.sock:ro` (read-only for security).

**Security Note**: This gives the container full access to the Docker daemon. In production:
1. Use a Docker socket proxy (e.g., Tecnativa's docker-socket-proxy)
2. Add authentication (Nginx Proxy Manager with OAuth or basic auth)
3. Enable HTTPS
4. Restrict network access

## Settings Storage (localStorage)

Settings are stored in the browser's localStorage under the key `portalSettings`:

```typescript
interface PortalSettings {
  baseUrl: string;                        // Default: "192.168.178.2"
  containerNames: { [id: string]: string }; // Container ID → Friendly name
  hiddenContainers: string[];             // Array of hidden container IDs
}
```

## Making Code Changes

### Adding a New Feature
1. Edit the relevant files in `app/` or `lib/`
2. Rebuild container: `docker-compose down && docker rmi link-portal_link-portal && docker-compose build --no-cache`
3. Start: `docker-compose up -d`
4. Test with hard refresh in browser

### Modifying Docker Integration
- Edit `lib/docker.ts` for Docker API changes
- Edit `app/api/containers/` for API route changes

### Changing UI
- Edit `app/design2/page.tsx` for main table view
- Edit `app/globals.css` for global styles
- Edit `tailwind.config.ts` for Tailwind customization

## Port Configuration

The application runs on **port 5555** (configurable in `package.json` scripts and `docker-compose.yml`).

## Environment Variables

- `NODE_ENV`: Set to `production` in container
- `NEXT_TELEMETRY_DISABLED`: Set to `1` to disable Next.js telemetry
- `PORT`: Set to `5555`
- `HOSTNAME`: Set to `"0.0.0.0"` for Docker networking

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Edge, Safari)
- Mobile responsive design (breakpoint at 768px)
- LocalStorage required for settings persistence
