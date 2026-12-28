import { Router } from "express";
import { listProviders } from "../connectors/providerRegistry.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    success: true,
    providers: listProviders(),
    note: "Live data requires an authorized provider API connection."
  });
});

export default router;
