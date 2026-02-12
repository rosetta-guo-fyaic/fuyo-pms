export interface BasePricingFields {
  id: string;
  // 筛选条件 (Common to all items in this view)
  transportMode: string; // 干线运输方式
  loadType: string; // 拼装类型
  serviceScope: string; // 服务区间
  // 承运区间
  originCountry: string;
  originPort: string;
  destCountry: string;
  destPort: string;
  // 承运人信息
  alliance: string;
  carrier: string;
  routeCode: string;
  vesselVoyage: string;
  // 价格信息 (Base)
  price20GP: number;
  price40GP: number;
  price40HQ: number;
  priceOther: string; // 其他
  localCharge: number;
  priceRemark: string; // 备注
  // 库存状态
  inventory: number; // 库存
  recommendIndex: number; // 推荐指数
  inventoryRemark: string; // 备注
  // 限制条件
  acceptancePreference: string; // 接货偏好
  titleRestriction: string; // 抬头限制
  issueRestriction: string; // 出单限制
  acceptanceRestriction: string; // 接货限制
  restrictionRemark: string; // 备注
  // 时效性
  timelinessStatus: string; // 时效状态
  validity: string; // 有效期
  // 产品归属
  opsOwner: string; // 运营Owner
  productOwner: string; // 产品Owner
  updateTime: string; // 更新时间
}

// 1. Finished Goods (Standard Price)
export interface FinishedGoodsItem extends BasePricingFields {
}

// 2. Processing Workshop (Draft Box)
export interface ProcessingItem extends BasePricingFields {
  // Price Adjustments (Adjustment columns for each price field)
  adj20GP: number;
  adj40GP: number;
  adj40HQ: number;
  adjPriceOther: string;
  adjLocalCharge: number;
  
  // 首选供应链
  pkCode: string;
  supplierCode: string; // Shared with Raw Material but distinct usage
  supplierAbbr: string;
  supplierLevel: string;
  supplyChainRemark: string;

  // 发布状态
  status: "draft" | "internal_published" | "external_published";
  internalPublishTime?: string; // 对内发布时间
  externalPublishTime?: string; // 对外发布时间
}

// 3. Raw Materials Workshop (Actual Status)
export interface RawMaterialItem extends BasePricingFields {
  // 价钱来源
  sourceSupplierCode: string;
  sourceSupplierAbbr: string;
  sourceSupplierLevel: string;
  sourceRemark: string;
}
