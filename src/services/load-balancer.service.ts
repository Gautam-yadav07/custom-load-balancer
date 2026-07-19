import { servers } from "../config/server.config.js";
import type { Server } from "../types/server.type.js";


export type LoadBalancingStrategy = "round-robin" | "least-connections";

let currentServer = 0;
export const getNextServerService = async()=>{
  
  const healthyServer = servers.filter(server=> server.isHealthy)

  if(healthyServer.length ===0){
    throw new Error("Server is not running");
  }
  currentServer = currentServer % healthyServer.length;
  const server = healthyServer[currentServer];

   currentServer = (currentServer+1) % healthyServer.length;

  return server;

}

export const addServerService = (url: string) => {
  const exists = servers.find((server) => server.url === url);
  if (exists) {
    throw new Error("Server already registered");
  }

  const newServer: Server = {
    id: `server-${url}`,
    url,
    isHealthy: true, 
    totalRequests: 0,
    failedRequests: 0,
    activeConnections: 0,
  };

  servers.push(newServer);
  return newServer;
};

export const removeServerService = (url: string) => {
  const index = servers.findIndex((server) => server.url === url);
  if (index === -1) {
    throw new Error("Server not found");
  }
  servers.splice(index, 1);
};

export const listServersService = () => {
  return servers;
};




export const getLeastConnectionServerService = async () => {
  const healthyServers = servers.filter((server) => server.isHealthy);

  if (healthyServers.length === 0) {
    throw new Error("Server is not running");
  }

  let selected = healthyServers[0]

  if(!selected){
    throw new Error("No healthy server")
  }

  for (const server of healthyServers) {
    if (server.activeConnections < selected.activeConnections) {
      selected = server;
    }
  }

  return selected;
};




export const getServerByStrategyService = async (
  strategy: LoadBalancingStrategy
) => {
  if (strategy === "least-connections") {
    return getLeastConnectionServerService();
  }
  return getNextServerService();
};