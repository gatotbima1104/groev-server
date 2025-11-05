import { NextFunction, Request, Response } from "express";

export class AasaController {
  async signAasaApple(req: Request, res: Response, next: NextFunction) {
    try {
      const aasa = {
        applinks: {
          apps: [],
          details: [
            {
              appID: "28C9699HF6.com.gatot.MyQuickCook",
              paths: ["/*"]
            }
          ]
        },
        appclips: {
          apps: ["28C9699HF6.com.gatot.MyQuickCook.Clip"]
        }
      };

      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-store");
      res.status(200).send(JSON.stringify(aasa));
    } catch (error) {
      next(error);
    }
  }
}
