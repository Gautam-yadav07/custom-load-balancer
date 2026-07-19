export interface Server {
  id: string;
  url: string;
  isHealthy: boolean;
  totalRequests: number;
  failedRequests: number;
  activeConnections: number;
}