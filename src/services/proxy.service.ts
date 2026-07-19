import type { Request, Response } from "express";
import { getNextServerService, getServerByStrategyService } from "./load-balancer.service.js";
import {proxy} from '../config/proxy.config.js'


import { recordRequestStartService, recordRequestEndService} from "./metrics.service.js";

const MAX_RETRIES = 3;

const forwardRequest = (req: Request, res: Response, targetUrl: string ): Promise<void> => {
  return new Promise((resolve, reject) => {

    const onError = (err: Error) => {
      cleanup()
      reject(err)
    };

    const onFinish = () => {
      cleanup();
      resolve();
    };

    const cleanup = () => {
      proxy.removeListener("error", onError as any)
      res.removeListener("finish", onFinish)
    };

    proxy.once("error", onError );
    res.once("finish", onFinish);

    proxy.web(req, res, {
      target: targetUrl,
      changeOrigin: true,
    })
  })
};


export const proxyService = async (req: Request, res: Response) => {
  let attempts = 0;

  while (attempts < MAX_RETRIES) {
    const server = await getServerByStrategyService("round-robin"); 

    if(!server){
      throw new Error("No Healthy server")
    }

    recordRequestStartService(server.url)

    try {
      console.log(`Forwarding to ${server.url} (attempt ${attempts + 1})`);
      await forwardRequest(req, res, server.url);
      recordRequestEndService(server.url, false);
      return;

    } catch (err) {
      recordRequestEndService(server.url, true);
      console.log(`Error forwarding to ${server.url}:`, (err as Error).message);
      attempts += 1;

      if (res.headersSent) {
        return;
      }
    }
  }

  throw new Error(
    `All retry attempts failed`
  );
};