
import { ProductData } from "@/components/products/ProductDialog";

/**
 * Extracts the country code from a region string (e.g., "CN-South" -> "CN")
 */
const getCountryFromRegion = (region: string): string => {
  if (!region) return "XX";
  const parts = region.split("-");
  return parts[0] || "XX";
};

/**
 * Maps transport mode to code
 */
const mapTransportMode = (mode: string): string => {
  const map: Record<string, string> = {
    "Sea": "SEA",
    "Air": "AIR",
    "Rail": "RAIL",
    "Truck": "TRUCK",
    "Multi": "MULTI"
  };
  return map[mode] || "UNK";
};

/**
 * Maps cargo type to special code
 */
const mapCargoType = (type: string): string => {
  const map: Record<string, string> = {
    "General": "GEN",
    "Battery": "BAT",
    "Perishable": "PER",
    "Dangerous": "DG",
    "Oversized": "OOG"
  };
  return map[type] || "GEN";
};

/**
 * Generates a product code based on the product data
 */
export const generateProductCode = (data: ProductData): string => {
  const { productType } = data;

  if (productType === "Transport") {
    // [Origin]-[Dest]-[LoadType]-[TransportMode]-[Service]-[Special]
    // Example: [CN]-[US]-[LCL]-[SEA]-[DDP]-[BAT]
    
    const origin = getCountryFromRegion(data.originRegion[0]);
    const dest = getCountryFromRegion(data.destRegion[0]);
    
    // Infer LoadType from Unit
    let loadType = "LCL";
    if (data.unit === "Truck" || data.unit === "Pallet") { // Simplified logic
       loadType = "FTL"; 
    }
    // Note: In a real app, loadType should probably be a distinct field
    
    const transportMode = mapTransportMode(data.transportMode);
    const service = data.incoterms; // DDP, DDU, etc.
    const special = mapCargoType(data.cargoType[0]);

    return `[${origin}]-[${dest}]-[${loadType}]-[${transportMode}]-[${service}]-[${special}]`;
  }

  if (productType === "Node") {
    // [Country]-[NodeCode]-[Operation]-[Type]
    // Example: [US]-[LAX01]-[WH_OP]-[PALLET_IN]
    
    // For Node products, we assume:
    // - Origin Region contains the Country/Location info
    // - TransportMode might be reused for Operation Type or we rely on name parsing
    // Since ProductData is generic, we'll try to map existing fields or use placeholders
    
    const country = getCountryFromRegion(data.originRegion[0]);
    // Mocking NodeCode extraction from a hypothetical field or convention
    const nodeCode = "NODE"; 
    const operation = "OP";
    const type = "TYPE";
    
    // Since the current ProductData interface is heavily Transport-focused, 
    // we might produce a partial code or require specific naming conventions.
    // For this task, I'll generate a best-effort code.
    
    return `[${country}]-[${nodeCode}]-[${operation}]-[${type}]`;
  }

  if (productType === "Document") {
    // [Country]-[Port]-[Type]-[Goods]
    // Example: [CN]-[SZX]-[CUS_DEC]-[GENERAL]
    
    const country = getCountryFromRegion(data.originRegion[0]);
    const port = "PORT"; // Placeholder
    const type = "DOC";
    const goods = mapCargoType(data.cargoType[0]);
    
    return `[${country}]-[${port}]-[${type}]-[${goods}]`;
  }

  return "UNKNOWN";
};
