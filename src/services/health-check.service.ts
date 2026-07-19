import { servers } from "../config/server.config.js"

export const healthCheckService = async()=>{

    setInterval(async()=>{
        for (let server of servers){
            try {
                const response = await fetch(server.url+"/health", {
                    signal:AbortSignal.timeout(2000)
                })
            
                server.isHealthy = response.ok;
                 console.log(
                    `[Health Check] ${server.url} -> ${response.ok ? "Healthy" : "Down"}`
                );
            } catch (error) {
                server.isHealthy = false;
                 console.log(`[Health Check] ${server.url} -> Down`);
            }
        }
    },5000)
}