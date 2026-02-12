// 基础字典类型定义
export interface DictionaryItem {
  name: string;
  englishName?: string;
  code: string;
  description?: string;
}

export interface ServiceItem {
  code: string;
  name: string;
  description?: string;
}

export interface ServiceCategory {
  name: string;
  items: ServiceItem[];
}

export interface ProductType {
  code: string;
  name: string;
  description: string;
  categories?: ServiceCategory[];
}

// 干线运输方式
export const TRANSPORT_MODES: DictionaryItem[] = [
  { name: "海运", code: "SEA" },
  { name: "铁路", code: "RAIL" },
  { name: "空运", code: "AIR" },
  { name: "卡车", code: "TRUCK" },
  { name: "多式联运", code: "MULTIMODEL" },
];

// 拼装方式
export const LOAD_TYPES: DictionaryItem[] = [
  { name: "整柜", englishName: "FULL CONTAINER LOAD", code: "FCL" },
  { name: "整车", englishName: "FULL TRUCK LOAD", code: "FTL" },
  { name: "散货", englishName: "LESS THAN CONTAINER LOAD", code: "LCL" },
  { name: "零担", englishName: "LESS THAN TRUCK LOAD", code: "LTL" },
  { name: "包裹", englishName: "PARCEL", code: "PARCEL" },
];

// 服务范围（从 RuleConfiguration 迁移）
export const SERVICE_SCOPES: ServiceCategory[] = [
  {
    name: "服务范围（跨境）",
    items: [
      { code: "DOOR-PORT", name: "门到港" },
      { code: "DOOR-CFS", name: "门到仓" },
      { code: "DOOR-DOOR", name: "门到门" },
      { code: "CFS-PORT", name: "仓到港" },
      { code: "CFS-CFS", name: "仓到仓" },
      { code: "CFS-DOOR", name: "仓到门" },
      { code: "PORT-PORT", name: "港到港" },
      { code: "PORT-CFS", name: "港到仓" },
      { code: "PORT-DOOR", name: "港到门" },
    ],
  },
  {
    name: "服务范围（本国）",
    items: [
      { code: "DOOR-CFS-LOCAL", name: "门到仓" },
      { code: "DOOR-DOOR-LOCAL", name: "门到门" },
      { code: "CFS-CFS-LOCAL", name: "仓到仓" },
      { code: "CFS-DOOR-LOCAL", name: "仓到门" },
      { code: "DOOR-POL", name: "门到起运港", description: "出口集装箱拖车专用" },
      { code: "POD-DOOR", name: "目的港到门", description: "进口集装箱拖车专用" },
    ],
  },
];

// 产品类型定义
export const PRODUCT_TYPES: ProductType[] = [
  {
    code: "TRANSPORT",
    name: "运输类产品",
    description: "A到B点的位移",
    categories: SERVICE_SCOPES,
  },
  {
    code: "NODE",
    name: "节点类产品",
    description: "固定的物理地点对货物进行处置",
  },
  {
    code: "DOCUMENTATION",
    name: "文件类产品",
    description: "单证，信息，资质的处理，不碰货物",
  },
];

// 区域定义
export const REGIONS: DictionaryItem[] = [
  { name: "中国", code: "CN" },
  { name: "欧洲", code: "EU" },
  { name: "北美", code: "NA" },
  { name: "亚太", code: "APAC" },
  { name: "拉美", code: "LATAM" },
];

// 派送方式
export const DELIVERY_MODES: DictionaryItem[] = [
  { name: "卡派", code: "TRUCK" },
  { name: "快递", code: "EXPRESS" },
  { name: "自提", code: "PICKUP" },
];

// 贸易条款
export const INCOTERMS: DictionaryItem[] = [
  { name: "双清包税", code: "DDP", description: "Delivered Duty Paid" },
  { name: "未完税交货", code: "DDU", description: "Delivered Duty Unpaid" }, // Note: DDU is deprecated in Incoterms 2020, replaced by DAP, but keeping for legacy compatibility if needed.
  { name: "离岸价", code: "FOB", description: "Free on Board" },
  { name: "到岸价", code: "CIF", description: "Cost, Insurance and Freight" },
  { name: "工厂交货", code: "EXW", description: "Ex Works" },
  { name: "目的地交货", code: "DAP", description: "Delivered at Place" },
];

// 服务等级
export const SERVICE_LEVELS: DictionaryItem[] = [
  { name: "标准", code: "STD", description: "Standard" },
  { name: "快速", code: "EXP", description: "Express" },
  { name: "经济", code: "ECO", description: "Economy" },
  { name: "优先", code: "VIP", description: "Priority" },
];

// 货物类型/危险品等级
export const HAZ_TYPES: DictionaryItem[] = [
  { name: "普货", code: "GEN", description: "General Cargo" },
  { name: "电池", code: "BAT", description: "Batteries" },
  { name: "敏感品", code: "SEN", description: "Sensitive Goods" },
  { name: "危险品", code: "HAZ", description: "Hazardous Materials" },
];

// 交付节点类型 (用于PoolKey)
export const DELIVERY_NODES: DictionaryItem[] = [
  { name: "港口", code: "PORT" },
  { name: "仓库", code: "WH" }, // Often maps to CFS
  { name: "门点", code: "DOOR" },
];

// PoolKey类型
export const POOL_KEY_TYPES: DictionaryItem[] = [
  { name: "LCL动态池", code: "LCL_POOL" },
  { name: "FCL固定批次", code: "FCL_BATCH" },
];
