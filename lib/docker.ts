import Docker from 'dockerode';

const docker = new Docker({ socketPath: '/var/run/docker.sock' });

export interface Container {
  id: string;
  name: string;
  status: string;
  image: string;
  ports: string[];
  url: string | null;
  health: 'healthy' | 'unhealthy' | 'unknown' | 'stopped';
  created: string;
  state: string;
}

export async function getContainers(): Promise<Container[]> {
  try {
    const containers = await docker.listContainers({ all: true });

    return containers.map(container => {
      const ports = container.Ports.map(p => p.PublicPort?.toString()).filter(Boolean) as string[];
      const url = getContainerUrl(container.Ports);
      const health = container.State === 'running' ? 'healthy' : 'stopped';

      return {
        id: container.Id.substring(0, 12),
        name: container.Names[0]?.replace('/', '') || 'unknown',
        status: container.State,
        image: container.Image,
        ports,
        url,
        health,
        created: new Date(container.Created * 1000).toISOString(),
        state: container.State,
      };
    });
  } catch (error) {
    console.error('Error fetching containers:', error);
    return [];
  }
}

function getContainerUrl(ports: any[]): string | null {
  for (const port of ports) {
    if (port.PublicPort && port.PublicPort > 3000) {
      const protocol = [443, 8443, 9443].includes(port.PublicPort) ? 'https' : 'http';
      return `${protocol}://localhost:${port.PublicPort}`;
    }
  }
  return null;
}

export async function startContainer(id: string) {
  try {
    const container = docker.getContainer(id);
    await container.start();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function stopContainer(id: string) {
  try {
    const container = docker.getContainer(id);
    await container.stop();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function restartContainer(id: string) {
  try {
    const container = docker.getContainer(id);
    await container.restart();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
