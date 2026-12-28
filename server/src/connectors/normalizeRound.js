/**
 * Normalize a provider round into the shared internal format.
 * Provider adapters must map documented API fields before calling this.
 */
export function normalizeRound(input, provider) {
  if (!["SPRIBE", "STUDIO"].includes(provider)) {
    throw new Error("Unsupported provider");
  }
  if (!input || typeof input !== "object") {
    throw new Error("Round payload must be an object");
  }

  const externalId = String(input.externalId ?? "").trim();
  const multiplier = Number(input.multiplier);
  const playedAt = input.playedAt ? new Date(input.playedAt) : null;

  if (!externalId) throw new Error("Missing externalId");
  if (!Number.isFinite(multiplier) || multiplier < 1) {
    throw new Error("Invalid multiplier");
  }
  if (!playedAt || Number.isNaN(playedAt.getTime())) {
    throw new Error("Invalid playedAt");
  }

  return {
    provider,
    external_id: externalId,
    multiplier: Number(multiplier.toFixed(2)),
    played_at: playedAt.toISOString(),
    source_status: "verified"
  };
}
