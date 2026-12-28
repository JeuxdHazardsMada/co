import { Router } from "express";
import { createClient } from "@supabase/supabase-js";

const router = Router();

router.get("/", async (req, res) => {
  const provider = String(req.query.provider ?? "").toUpperCase();
  if (!["SPRIBE", "STUDIO"].includes(provider)) {
    return res.status(400).json({ success: false, error: "provider must be SPRIBE or STUDIO" });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return res.status(503).json({ success: false, error: "Database service is not configured" });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("aviator_rounds")
    .select("multiplier")
    .eq("provider", provider)
    .eq("source_status", "verified")
    .order("played_at", { ascending: false })
    .limit(500);

  if (error) return res.status(500).json({ success: false, error: "Unable to calculate statistics" });
  if (!data.length) {
    return res.json({ success: true, provider, sampleSize: 0, statistics: null,
      message: "Tsy mbola misy données vérifiées." });
  }

  const values = data.map(row => Number(row.multiplier)).filter(Number.isFinite);
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const bands = {
    below2x: values.filter(v => v < 2).length,
    from2to5x: values.filter(v => v >= 2 && v < 5).length,
    from5to10x: values.filter(v => v >= 5 && v < 10).length,
    tenXOrMore: values.filter(v => v >= 10).length
  };
  const percentage = count => Number((count / values.length * 100).toFixed(2));

  return res.json({
    success: true,
    provider,
    sampleSize: values.length,
    statistics: {
      averageMultiplier: Number(average.toFixed(2)),
      bands: Object.fromEntries(Object.entries(bands).map(([name, count]) =>
        [name, { count, percentage: percentage(count) }]))
    },
    disclaimer: "Statistiques descriptives de rounds passés uniquement; tsy prédiction du round manaraka."
  });
});

export default router;
