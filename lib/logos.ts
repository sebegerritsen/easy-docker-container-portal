// Logo/icon mapping for known container images
// Using simple-icons.org CDN for logos

export interface ContainerLogo {
  name: string;
  iconUrl?: string;
  bgColor?: string;
  textColor?: string;
  emoji?: string;
}

const LOGO_MAP: { [key: string]: ContainerLogo } = {
  // Media Management
  'plex': {
    name: 'Plex',
    iconUrl: 'https://cdn.simpleicons.org/plex/EBAF00',
  },
  'plexinc/pms-docker': {
    name: 'Plex',
    iconUrl: 'https://cdn.simpleicons.org/plex/EBAF00',
  },
  'radarr': {
    name: 'Radarr',
    iconUrl: 'https://cdn.simpleicons.org/radarr/FFC230',
  },
  'linuxserver/radarr': {
    name: 'Radarr',
    iconUrl: 'https://cdn.simpleicons.org/radarr/FFC230',
  },
  'sonarr': {
    name: 'Sonarr',
    iconUrl: 'https://cdn.simpleicons.org/sonarr/35C5F4',
  },
  'linuxserver/sonarr': {
    name: 'Sonarr',
    iconUrl: 'https://cdn.simpleicons.org/sonarr/35C5F4',
  },
  'sabnzbd': {
    name: 'SABnzbd',
    iconUrl: 'https://cdn.simpleicons.org/sabnzbd/F7931E',
  },
  'linuxserver/sabnzbd': {
    name: 'SABnzbd',
    iconUrl: 'https://cdn.simpleicons.org/sabnzbd/F7931E',
  },
  'jellyfin': {
    name: 'Jellyfin',
    iconUrl: 'https://cdn.simpleicons.org/jellyfin/00A4DC',
  },
  'emby': {
    name: 'Emby',
    iconUrl: 'https://cdn.simpleicons.org/emby/52B54B',
  },

  // Home Automation
  'homeassistant': {
    name: 'Home Assistant',
    iconUrl: 'https://cdn.simpleicons.org/homeassistant/18BCF2',
  },
  'home-assistant': {
    name: 'Home Assistant',
    iconUrl: 'https://cdn.simpleicons.org/homeassistant/18BCF2',
  },
  'zigbee2mqtt': {
    name: 'Zigbee2MQTT',
    iconUrl: 'https://cdn.simpleicons.org/zigbee/EB0443',
  },
  'koenkk/zigbee2mqtt': {
    name: 'Zigbee2MQTT',
    iconUrl: 'https://cdn.simpleicons.org/zigbee/EB0443',
  },
  'mosquitto': {
    name: 'Mosquitto',
    iconUrl: 'https://cdn.simpleicons.org/eclipsemosquitto/3C5280',
  },
  'eclipse-mosquitto': {
    name: 'Mosquitto',
    iconUrl: 'https://cdn.simpleicons.org/eclipsemosquitto/3C5280',
  },

  // Automation & Tools
  'n8n': {
    name: 'n8n',
    iconUrl: 'https://cdn.simpleicons.org/n8n/EA4B71',
  },
  'n8nio/n8n': {
    name: 'n8n',
    iconUrl: 'https://cdn.simpleicons.org/n8n/EA4B71',
  },
  'nodered': {
    name: 'Node-RED',
    iconUrl: 'https://cdn.simpleicons.org/nodered/8F0000',
  },
  'node-red': {
    name: 'Node-RED',
    iconUrl: 'https://cdn.simpleicons.org/nodered/8F0000',
  },

  // Surveillance & Security
  'frigate': {
    name: 'Frigate',
    emoji: '🎥',
    bgColor: '#1E40AF',
  },
  'blakeblackshear/frigate': {
    name: 'Frigate',
    emoji: '🎥',
    bgColor: '#1E40AF',
  },
  'openvpn': {
    name: 'OpenVPN',
    iconUrl: 'https://cdn.simpleicons.org/openvpn/EA7E20',
  },
  'kylemanna/openvpn': {
    name: 'OpenVPN',
    iconUrl: 'https://cdn.simpleicons.org/openvpn/EA7E20',
  },
  'wireguard': {
    name: 'WireGuard',
    iconUrl: 'https://cdn.simpleicons.org/wireguard/88171A',
  },

  // System Management
  'portainer': {
    name: 'Portainer',
    iconUrl: 'https://cdn.simpleicons.org/portainer/13BEF9',
  },
  'portainer/portainer-ce': {
    name: 'Portainer',
    iconUrl: 'https://cdn.simpleicons.org/portainer/13BEF9',
  },
  'nginx': {
    name: 'Nginx',
    iconUrl: 'https://cdn.simpleicons.org/nginx/009639',
  },
  'nginx-proxy-manager': {
    name: 'Nginx Proxy Manager',
    iconUrl: 'https://cdn.simpleicons.org/nginx/009639',
  },
  'jc21/nginx-proxy-manager': {
    name: 'Nginx Proxy Manager',
    iconUrl: 'https://cdn.simpleicons.org/nginx/009639',
  },
  'traefik': {
    name: 'Traefik',
    iconUrl: 'https://cdn.simpleicons.org/traefikproxy/24A1C1',
  },

  // Databases
  'postgres': {
    name: 'PostgreSQL',
    iconUrl: 'https://cdn.simpleicons.org/postgresql/4169E1',
  },
  'postgresql': {
    name: 'PostgreSQL',
    iconUrl: 'https://cdn.simpleicons.org/postgresql/4169E1',
  },
  'mysql': {
    name: 'MySQL',
    iconUrl: 'https://cdn.simpleicons.org/mysql/4479A1',
  },
  'mariadb': {
    name: 'MariaDB',
    iconUrl: 'https://cdn.simpleicons.org/mariadb/003545',
  },
  'mongodb': {
    name: 'MongoDB',
    iconUrl: 'https://cdn.simpleicons.org/mongodb/47A248',
  },
  'redis': {
    name: 'Redis',
    iconUrl: 'https://cdn.simpleicons.org/redis/DC382D',
  },
  'influxdb': {
    name: 'InfluxDB',
    iconUrl: 'https://cdn.simpleicons.org/influxdb/22ADF6',
  },

  // Development
  'gitea': {
    name: 'Gitea',
    iconUrl: 'https://cdn.simpleicons.org/gitea/609926',
  },
  'gitlab': {
    name: 'GitLab',
    iconUrl: 'https://cdn.simpleicons.org/gitlab/FC6D26',
  },
  'jenkins': {
    name: 'Jenkins',
    iconUrl: 'https://cdn.simpleicons.org/jenkins/D24939',
  },
  'grafana': {
    name: 'Grafana',
    iconUrl: 'https://cdn.simpleicons.org/grafana/F46800',
  },
  'prometheus': {
    name: 'Prometheus',
    iconUrl: 'https://cdn.simpleicons.org/prometheus/E6522C',
  },

  // Communication
  'nextcloud': {
    name: 'Nextcloud',
    iconUrl: 'https://cdn.simpleicons.org/nextcloud/0082C9',
  },
  'vaultwarden': {
    name: 'Vaultwarden',
    iconUrl: 'https://cdn.simpleicons.org/bitwarden/175DDC',
  },
  'bitwarden': {
    name: 'Bitwarden',
    iconUrl: 'https://cdn.simpleicons.org/bitwarden/175DDC',
  },

  // AI / Voice
  'whisper': {
    name: 'Whisper',
    emoji: '🎤',
    bgColor: '#10B981',
  },
  'piper': {
    name: 'Piper',
    emoji: '🔊',
    bgColor: '#3B82F6',
  },
  'openwakeword': {
    name: 'OpenWakeWord',
    emoji: '👂',
    bgColor: '#8B5CF6',
  },

  // Web Servers & Proxies
  'caddy': {
    name: 'Caddy',
    iconUrl: 'https://cdn.simpleicons.org/caddy/1F88C0',
  },
  'apache': {
    name: 'Apache',
    iconUrl: 'https://cdn.simpleicons.org/apache/D22128',
  },

  // Docker
  'docker': {
    name: 'Docker',
    iconUrl: 'https://cdn.simpleicons.org/docker/2496ED',
  },
  'registry': {
    name: 'Docker Registry',
    iconUrl: 'https://cdn.simpleicons.org/docker/2496ED',
  },
};

export function getContainerLogo(imageName: string): ContainerLogo | null {
  if (!imageName) return null;

  // Clean the image name
  const cleanImage = imageName.toLowerCase().split(':')[0];

  // Try exact match first
  if (LOGO_MAP[cleanImage]) {
    return LOGO_MAP[cleanImage];
  }

  // Try to match by checking if the image contains any known package name
  for (const [key, logo] of Object.entries(LOGO_MAP)) {
    if (cleanImage.includes(key.toLowerCase())) {
      return logo;
    }
  }

  return null;
}

export function getDefaultIcon(name: string): string {
  // Return first letter as fallback
  return name.charAt(0).toUpperCase();
}
