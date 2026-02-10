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
      { code: "DOOR-CFS", name: "门到仓" },
      { code: "DOOR-DOOR", name: "门到门" },
      { code: "CFS-CFS", name: "仓到仓" },
      { code: "CFS-DOOR", name: "仓到门" },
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
