/**
 * Provider registry. No undocumented endpoints or fabricated data are used.
 * Add an adapter only after receiving the provider's official API contract.
 */
const providers = {
  SPRIBE: {
    id: "SPRIBE",
    displayName: "Aviator SPRIBE",
    configured: false,
    status: "awaiting_official_api"
  },
  STUDIO: {
    id: "STUDIO",
    displayName: "Aviator Studio",
    configured: false,
    status: "awaiting_official_api"
  }
};

export function listProviders() {
  return Object.values(providers);
}

export function getProvider(id) {
  return providers[id] ?? null;
}
