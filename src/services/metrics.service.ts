import { servers } from "../config/server.config.js";

interface GlobalMetrics {
  totalRequests: number;
  totalFailures: number;
}

const globalMetrics: GlobalMetrics = {
  totalRequests: 0,
  totalFailures: 0,
};

export const recordRequestStartService = (serverUrl: string) => {
  const server = servers.find((server) => server.url === serverUrl);
  if (server) {
    server.totalRequests += 1;
    server.activeConnections += 1;
  }
  globalMetrics.totalRequests += 1;
};

export const recordRequestEndService = (
  serverUrl: string,
  failed: boolean
) => {
  const server = servers.find((server) => server.url === serverUrl);
  if (server) {
    server.activeConnections = Math.max(0, server.activeConnections - 1);
    if (failed) {
      server.failedRequests += 1;
      globalMetrics.totalFailures += 1;
    }
  }
};

export const getMetricsService = () => {

  const serverMetrics = servers.map((server) => ({
    url: server.url,
    isHealthy: server.isHealthy,
    totalRequests: server.totalRequests,
    failedRequests: server.failedRequests,
    activeConnections: server.activeConnections,

  }));

  return {
    totalRequests: globalMetrics.totalRequests,
    totalFailures: globalMetrics.totalFailures,
    servers: serverMetrics,
  };
};