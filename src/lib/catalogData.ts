export interface ProductCatalogItem {
  id: string;
  // 承运区间
  origin_country: string;
  pickup_city?: string; // 提货城市
  origin_port: string; // 出境口岸
  dest_country: string;
  dest_port: string;
  dest_region: string; // 目的送仓区域
  
  // 承运人信息
  alliance: string;
  carrier: string;
  route_code: string;
  voyage: string;
  
  // 价格信息
  delivery_mode: string;
  price_cbm: number;
  price_unit: string;
  currency: string;
  customs_fee: number;
  
  // 运输时效
  transit_time: string;
  compensation_time: string;
  etd: string;
  
  // 库存状态
  inventory_kg: number;
  inventory_cbm: number;
  recommendation_index: number;
  remarks: string;
  
  // 操作限制条件
  cargo_preference: string;
  cutoff_order_time: string;
  cutoff_warehouse_time: string;
  loading_time: string | number;
  issue_limit: string;
  
  // 时效性
  time_status: string;
  status: string;
  validity: string;
  
  // 产品归属
  ops_owner: string;
  product_owner: string;
  update_time: string;
  product_code: string;
  whitepaper: string;
  
  // System Fields
  transport_mode?: string; // SEA or TRUCK
}

// Product Code Generation Helper
const generateProductCode = (type: 'TRANSPORT' | 'NODE' | 'DOC', params: any) => {
  if (type === 'TRANSPORT') {
    // [Origin]-[Dest]-[LoadType]-[TransportMode]-[Service]-[Special]
    const { origin, dest, loadType, transportMode, service, special } = params;
    return `[${origin}]-[${dest}]-[${loadType}]-[${transportMode}]-[${service}]-[${special}]`;
  }
  if (type === 'NODE') {
    // [Country]-[NodeCode]-[Operation]-[Type]
    const { country, nodeCode, operation, type: opType } = params;
    return `[${country}]-[${nodeCode}]-[${operation}]-[${opType}]`;
  }
  if (type === 'DOC') {
    // [Country]-[Port]-[Type]-[Goods]
    const { country, port, type: docType, goods } = params;
    return `[${country}]-[${port}]-[${docType}]-[${goods}]`;
  }
  return "UNKNOWN-CODE";
};

const rawCatalogData: ProductCatalogItem[] = [
  // New Generated Products based on rules
  {
    "id": "GEN-TRANS-001",
    "origin_country": "CN",
    "origin_port": "中国各港",
    "dest_country": "US",
    "dest_port": "全美",
    "dest_region": "全美",
    "alliance": "-",
    "carrier": "多船司",
    "route_code": "-",
    "voyage": "-",
    "delivery_mode": "DDP",
    "price_cbm": 0,
    "price_unit": "CBM",
    "currency": "USD",
    "customs_fee": 0,
    "transit_time": "15-20天",
    "compensation_time": "-",
    "etd": "Daily",
    "inventory_kg": 9999,
    "inventory_cbm": 9999,
    "recommendation_index": 10,
    "remarks": "带电专线",
    "cargo_preference": "带电产品",
    "cutoff_order_time": "-",
    "cutoff_warehouse_time": "-",
    "loading_time": "-",
    "issue_limit": "-",
    "time_status": "有效",
    "status": "有效",
    "validity": "长期有效",
    "ops_owner": "System",
    "product_owner": "System",
    "update_time": new Date().toISOString().split('T')[0],
    "product_code": generateProductCode('TRANSPORT', {
      origin: 'CN',
      dest: 'US',
      loadType: 'LCL',
      transportMode: 'SEA',
      service: 'DDP',
      special: 'BAT'
    }),
    "whitepaper": "WP-US-BAT-SPECIAL",
    "transport_mode": "SEA"
  },
  {
    "id": "GEN-NODE-001",
    "origin_country": "US",
    "origin_port": "-",
    "dest_country": "US",
    "dest_port": "LAX01",
    "dest_region": "美西",
    "alliance": "-",
    "carrier": "-",
    "route_code": "-",
    "voyage": "-",
    "delivery_mode": "-",
    "price_cbm": 0,
    "price_unit": "Pallet",
    "currency": "USD",
    "customs_fee": 0,
    "transit_time": "-",
    "compensation_time": "-",
    "etd": "-",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": 0,
    "remarks": "库内托盘操作",
    "cargo_preference": "-",
    "cutoff_order_time": "-",
    "cutoff_warehouse_time": "-",
    "loading_time": "-",
    "issue_limit": "-",
    "time_status": "有效",
    "status": "有效",
    "validity": "长期有效",
    "ops_owner": "Warehouse",
    "product_owner": "Product",
    "update_time": new Date().toISOString().split('T')[0],
    "product_code": generateProductCode('NODE', {
      country: 'US',
      nodeCode: 'LAX01',
      operation: 'WH_OP',
      type: 'PALLET_IN'
    }),
    "whitepaper": "WP-US-WH-OPS",
    "transport_mode": "WAREHOUSE"
  },
  {
    "id": "GEN-DOC-001",
    "origin_country": "CN",
    "origin_port": "深圳",
    "dest_country": "-",
    "dest_port": "-",
    "dest_region": "-",
    "alliance": "-",
    "carrier": "-",
    "route_code": "-",
    "voyage": "-",
    "delivery_mode": "-",
    "price_cbm": 0,
    "price_unit": "Ticket",
    "currency": "CNY",
    "customs_fee": 350,
    "transit_time": "1天",
    "compensation_time": "-",
    "etd": "-",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": 0,
    "remarks": "普货报关",
    "cargo_preference": "普货",
    "cutoff_order_time": "-",
    "cutoff_warehouse_time": "-",
    "loading_time": "-",
    "issue_limit": "-",
    "time_status": "有效",
    "status": "有效",
    "validity": "长期有效",
    "ops_owner": "Customs",
    "product_owner": "Product",
    "update_time": new Date().toISOString().split('T')[0],
    "product_code": generateProductCode('DOC', {
      country: 'CN',
      port: 'SZX',
      type: 'CUS_DEC',
      goods: 'GENERAL'
    }),
    "whitepaper": "WP-CN-CUS-GEN",
    "transport_mode": "CUSTOMS"
  },
  {
    "id": "US-0",
    "origin_country": "CN",
    "origin_port": "东莞",
    "dest_country": "USA",
    "dest_region": "美西王牌仓库",
    "dest_port": "（嘀仓美西仓）",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1485.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "12-15天",
    "compensation_time": "18天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": "WP-US-LINE-SPECIAL",
    "transport_mode": "SEA"
  },
  {
    "id": "US-1",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": null,
    "dest_port": "LAS6,PHX5,PHX7",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1720.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "15-20天",
    "compensation_time": "26天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-2",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": "美东美中王牌仓库",
    "dest_port": "ABQ2,PDX6",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1880.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "20-25天",
    "compensation_time": "30天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-3",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": "沃尔玛",
    "dest_port": "LAX1,LAX2T",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1720.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "17-22天",
    "compensation_time": "28天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-4",
    "origin_country": "CN",
    "origin_port": "上海/宁波",
    "dest_country": "USA",
    "dest_region": "美西王牌仓库",
    "dest_port": "（嘀仓美西仓）",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1405.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "12-15天",
    "compensation_time": "18天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060.875,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-5",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": null,
    "dest_port": "ONT8,LGB8,SBD1",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1520.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "13-18天",
    "compensation_time": "24天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060.875,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-6",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": "美东美中王牌仓库",
    "dest_port": "ABQ2,PDX6,PDX7",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1800.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "20-25天",
    "compensation_time": "30天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060.875,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "US-7",
    "origin_country": "CN",
    "origin_port": null,
    "dest_country": "USA",
    "dest_region": "沃尔玛",
    "dest_port": "LAX1,LAX2T",
    "alliance": "OA",
    "carrier": "美森",
    "route_code": "CLX",
    "voyage": "LURLINE / 097E",
    "delivery_mode": "卡派",
    "price_cbm": 1640.0,
    "price_unit": "CBM",
    "currency": "CNY",
    "customs_fee": 350.0,
    "transit_time": "17-22天",
    "compensation_time": "28天",
    "etd": "2026-02-11 00:00:00",
    "inventory_kg": 0,
    "inventory_cbm": 0,
    "recommendation_index": null,
    "remarks": "已售罄",
    "cargo_preference": "重货优惠",
    "cutoff_order_time": "2026-02-07 15:00:00",
    "cutoff_warehouse_time": "2026-02-07 21:00:00",
    "loading_time": 46060.875,
    "issue_limit": "散拼默认仅出H\\L",
    "time_status": "有效",
    "status": "有效",
    "validity": "2026/02/09-2026/03/01",
    "ops_owner": "Jessy",
    "product_owner": "Jason",
    "update_time": "自动抓取录入时间",
    "product_code": "自动生成",
    "whitepaper": null,
    "transport_mode": "SEA"
  },
  {
    "id": "EU-TRUCK-0",
    "origin_country": "CHN",
    "origin_port": "全国",
    "dest_country": "满洲里",
    "dest_region": "RUA",
    "dest_port": "莫斯科",
    "alliance": "TIR",
    "carrier": "2月4日/3月4日/3月11日",
    "voyage": "2月4日/3月4日/3月11日",
    "route_code": "LTL",
    "delivery_mode": "卡派",
    "price_cbm": "CBM",
    "price_unit": 180,
    "currency": "USD",
    "customs_fee": 190,
    "transit_time": "ETD",
    "compensation_time": "21天",
    "etd": "一截三开",
    "inventory_kg": "0304-02",
    "inventory_cbm": 0,
    "recommendation_index": 0,
    "remarks": "CBM",
    "cargo_preference": "2026-03-02 00:00:00",
    "cutoff_order_time": "一截三开",
    "cutoff_warehouse_time": "一截三开",
    "loading_time": null,
    "issue_limit": null,
    "time_status": "生效中",
    "status": "生效中",
    "validity": "2026/01-2026/02",
    "ops_owner": "Layla",
    "product_owner": "Kama",
    "update_time": "2026-02-12",
    "product_code": null,
    "whitepaper": "SPS-TRUCK-LTL-RUS",
    "transport_mode": "TRUCK"
  }
];

export const catalogData: ProductCatalogItem[] = rawCatalogData.map(item => {
  // If it's already a generated item (starts with GEN-), keep it as is
  if (item.id.startsWith("GEN-")) return item;

  // For legacy items, generate the code dynamically
  // Normalize fields for generation
  const origin = item.origin_country === 'CHN' ? 'CN' : item.origin_country;
  const dest = item.dest_country === 'USA' ? 'US' : (item.dest_country === '满洲里' ? 'RU' : item.dest_country);
  
  const transportModeMap: Record<string, string> = { '美森': 'SEA', 'Sea': 'SEA', 'TRUCK': 'TRUCK' };
  const transportMode = item.transport_mode || transportModeMap[item.carrier] || 'UNK';
  
  const generatedCode = generateProductCode('TRANSPORT', {
    origin,
    dest,
    loadType: (item.price_unit === 'Truck' || item.price_unit === 'Pallet') ? 'FTL' : 'LCL',
    transportMode,
    service: item.delivery_mode?.includes('卡派') ? 'DDP' : 'DDU',
    special: item.cargo_preference?.includes('重货') ? 'HEAVY' : (item.cargo_preference?.includes('带电') ? 'BAT' : 'GEN')
  });

  return {
    ...item,
    product_code: generatedCode
  };
});