import { Router } from "express";
import { createClient } from "@supabase/supabase-js";

const router = Router();

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

router.get("/", async (req, res) => {
  const provider = String(req.query.provider ?? "").toUpperCase();
  if (!["SPRIBE", "STUDIO"].includes(provider)) {
    return res.status(400).json({ success: false, error: "provider must be SPRIBE or STUDIO" });
  }

  const limit = Math.min(Math.max(Number(req.query.limit) || 30, 1), 100);
  const supabase = getSupabase();
  if (!supabase) {
    return res.status(503).json({
      success: false,
      error: "Database service is not configured",
      data: []
    });
  }

  const { data, error } = await supabase
    .from("aviator_rounds")
    .select("provider, external_id, multiplier, played_at, source_status")
    .eq("provider", provider)
    .order("played_at", { ascending: false })
    .limit(limit);

  if (error) return res.status(500).json({ success: false, error: "Unable to read rounds" });
  return res.json({ success: true, provider, count: data.length, data });
});

export default router;
