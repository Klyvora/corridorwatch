/**
 * Known Stellar Anchor Registry
 *
 * Seed list of active anchors. In production this would be
 * populated from the Stellar Anchor Directory API. For V1
 * we use a curated list covering major corridors.
 *
 * Each entry: { name, homeDomain, regions, assets }
 */

export interface AnchorSeed {
  name: string;
  homeDomain: string;
  regions: string[];
  assets: string[];
  type: "remittance" | "exchange" | "bank" | "wallet";
}

export const ANCHOR_SEEDS: AnchorSeed[] = [
  {
    name: "MoneyGram",
    homeDomain: "stellar.moneygram.com",
    regions: ["US", "NG", "GH", "KE", "PH", "MX", "IN", "GB"],
    assets: ["USDC", "XLM"],
    type: "remittance",
  },
  {
    name: "Bitso",
    homeDomain: "bitso.com",
    regions: ["MX", "BR", "AR"],
    assets: ["USDC", "MXN", "BRL", "XLM"],
    type: "exchange",
  },
  {
    name: "Tempo",
    homeDomain: "tempo.eu.com",
    regions: ["EU", "PH", "SN", "ML"],
    assets: ["EURT", "USDC", "XLM"],
    type: "remittance",
  },
  {
    name: "AnchorUSD",
    homeDomain: "anchorusd.com",
    regions: ["US"],
    assets: ["USD", "USDC"],
    type: "bank",
  },
  {
    name: "Cowrie",
    homeDomain: "cowrie.exchange",
    regions: ["NG", "GH"],
    assets: ["NGN", "USDC", "XLM"],
    type: "remittance",
  },
  {
    name: "Stablex",
    homeDomain: "stablex.io",
    regions: ["NG", "GH", "KE", "ZA"],
    assets: ["NGN", "GHS", "KES", "ZAR", "USDC"],
    type: "exchange",
  },
  {
    name: "Settle Network",
    homeDomain: "settle.network",
    regions: ["CO", "PE", "CL", "AR", "MX"],
    assets: ["COP", "PEN", "CLP", "ARS", "MXN", "USDC"],
    type: "remittance",
  },
  {
    name: "LOBSTR",
    homeDomain: "lobstr.co",
    regions: ["Global"],
    assets: ["XLM", "USDC", "BTC", "ETH"],
    type: "wallet",
  },
  {
    name: "StellarX",
    homeDomain: "stellarx.com",
    regions: ["Global"],
    assets: ["XLM", "USDC", "BTC"],
    type: "exchange",
  },
  {
    name: "Apay",
    homeDomain: "apay.io",
    regions: ["Global"],
    assets: ["BTC", "ETH", "USDC", "XLM"],
    type: "exchange",
  },
];

export const ALL_REGIONS = [
  "Global", "US", "EU", "GB", "NG", "GH", "KE", "ZA",
  "PH", "IN", "MX", "BR", "AR", "CO", "PE", "CL",
  "SN", "ML",
];

export const ALL_ASSETS = [
  "USDC", "XLM", "USD", "EUR", "NGN", "GHS", "KES",
  "MXN", "BRL", "COP", "PEN", "CLP", "PHP", "INR",
  "GBP", "EURT", "BTC", "ETH",
];