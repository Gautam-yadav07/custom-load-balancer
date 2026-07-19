import type { Server } from "../types/server.type.js";


export const servers: Server[] = [
  {
    id: "server-1",
    url: "http://localhost:3001",
    isHealthy: true,
    totalRequests: 0,
    failedRequests: 0,
    activeConnections: 0,
  },
  {
    id: "server-2",
    url: "http://localhost:3002",
    isHealthy: true,
    totalRequests: 0,
    failedRequests: 0,
    activeConnections: 0,
  },
];