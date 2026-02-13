import { FinishedGoodsItem, ProcessingItem, RawMaterialItem } from "@/lib/pricingTypes";

// Define the shape of our mock data response
interface PricingDataResponse {
  raw: RawMaterialItem[];
  processing: ProcessingItem[];
  finished: FinishedGoodsItem[];
}

export interface PricingFilters {
  transportMode?: string;
  loadType?: string;
  serviceScope?: string;
}

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const pricingService = {
  async getPricingData(filters: PricingFilters = {}) {
    // Simulate network request
    await delay(300); // 300ms delay to feel responsive but async

    try {
      const response = await fetch(`/mock/data.json?t=${new Date().getTime()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch pricing data');
      }
      const data: PricingDataResponse = await response.json();

      // Apply filters on the "server side" (simulated)
      // This logic would typically happen in the backend database query
      const filterFn = (item: any) => {
        // Transport Mode
        if (filters.transportMode && filters.transportMode !== "ALL_MODES" && item.transportMode !== filters.transportMode) {
          return false;
        }
        
        // Load Type
        if (filters.loadType && filters.loadType !== "ALL_LOADS" && item.loadType !== filters.loadType) {
          return false;
        }
        
        // Service Scope
        if (filters.serviceScope && filters.serviceScope !== "ALL_SCOPES" && item.serviceScope !== filters.serviceScope) {
          return false;
        }
        
        return true;
      };

      // In a real API, we might return only the data for the requested page/tab
      // Here we return all three sets filtered
      return {
        rawMaterials: (data.raw || []).filter(filterFn),
        processing: (data.processing || []).filter(filterFn),
        finishedGoods: (data.finished || []).filter(filterFn)
      };
    } catch (error) {
      console.error("Error fetching pricing data:", error);
      throw error;
    }
  }
};
