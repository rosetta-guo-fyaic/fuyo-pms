
export interface WhitepaperStructure {
  productPositioning: {
    serviceCategory: string;
    customerSegment: string;
    goodsType: string;
    transportMode: string;
    assemblyMode: string;
    deliveryMode: string;
    customsClearance: string;
    serviceScope: {
      origin: string;
      destination: string;
      hasZone: boolean;
    };
  };
  billingRules: {
    unit: string;
    standard: string;
    volumetricWeight: string;
    minCharge: string;
    roundingRule: string;
    feeStructure: {
      basic: string;
      surcharges: string;
      abnormal: string;
      tax: string;
    };
  };
  serviceCommitment: {
    keyMetrics: string;
    standard: string;
    penalty: string;
    exemption: string;
  };
  customerCollaboration: {
    cargoDelivery: string;
    docDelivery: string;
    operation: string;
    exceptionHandling: string;
  };
  exclusions: string;
  lastMile: {
    selectionRule: string;
  };
  countersign: {
    productOwner: string;
    operationOwner: string;
    businessOwner: string;
    financeOwner: string;
    auditOwner: string;
    publishScope: string;
  };
  appendix: {
    zones: string;
    faq: string;
  };
}

export interface Whitepaper {
  id: string;
  code: string;
  name: string;
  version: string;
  status: "draft" | "active" | "deprecated" | "frozen";
  owner: string;
  ownerDept: string;
  linkedProducts: number;
  lastUpdated: string;
  description: string;
  content: WhitepaperStructure;
  versions: {
    version: string;
    status: string;
    date: string;
    author: string;
    changes: string;
  }[];
}

export const defaultContent: WhitepaperStructure = {
  productPositioning: {
    serviceCategory: "运输服务类",
    customerSegment: "B2B",
    goodsType: "普货",
    transportMode: "海运",
    assemblyMode: "拼箱",
    deliveryMode: "门到门",
    customsClearance: "双清包税",
    serviceScope: {
      origin: "华南、华东集货仓",
      destination: "欧盟27国",
      hasZone: true,
    },
  },
  billingRules: {
    unit: "CBM/KG",
    standard: "1CBM=300KG",
    volumetricWeight: "1:300",
    minCharge: "1CBM",
    roundingRule: "进位取整",
    feeStructure: {
      basic: "海运费、报关费",
      surcharges: "超长超重费",
      abnormal: "查验费、仓储费",
      tax: "包税模式",
    },
  },
  serviceCommitment: {
    keyMetrics: "提取时效、航程时效、派送时效",
    standard: "提取48h，航程35天，派送5天",
    penalty: "延误赔付 50RMB/CBM/天",
    exemption: "不可抗力、海关查验",
  },
  customerCollaboration: {
    cargoDelivery: "送货至指定仓库",
    docDelivery: "电子装箱单、发票",
    operation: "需提前预约",
    exceptionHandling: "24h内响应",
  },
  exclusions: "易燃易爆、液体粉末等违禁品",
  lastMile: {
    selectionRule: "DPD/UPS/卡派根据重量自动路由",
  },
  countersign: {
    productOwner: "张经理",
    operationOwner: "王主管",
    businessOwner: "李总监",
    financeOwner: "赵经理",
    auditOwner: "孙经理",
    publishScope: "全公司",
  },
  appendix: {
    zones: "见附件1",
    faq: "见附件2",
  },
};

export const whitepapers: Whitepaper[] = [
  {
    id: "SPS-TRUCK-RUS",
    code: "SPS-TRUCK-LTL-RUS",
    name: "SPS俄罗斯卡航拼车产品白皮书",
    version: "V1.0",
    status: "active",
    owner: "产品负责人",
    ownerDept: "跨境运输部",
    linkedProducts: 3,
    lastUpdated: "2026-02-12",
    description: "航程快、发车频次高、派送范围广、双清包税、价格优",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "卡车",
        assemblyMode: "零担",
        deliveryMode: "门到仓、门到门",
        serviceScope: {
          origin: "广东、广西、湖南、江西、福建、浙江、江苏、上海、安徽、湖北、山东、重庆、四川、山西、河南、河北、北京、天津、陕西",
          destination: "车里雅宾斯克、叶卡捷琳堡、喀山、萨马拉、新西伯利亚、伊尔库茨克、克拉斯诺亚尔斯克、鄂木斯克、莫斯科、圣彼得堡",
          hasZone: true,
        },
        goodsType: "普货（不接裸装/危险品/带电/液体等）",
      },
      exclusions: "重量超过叉车无法作业(约3t以上)；货物超5m；高度超过2.6m；危险品、含油、含液压、含气压、强磁性、X放射性、食品药品、液体、危险化工品、液体化妆品、仿牌等",
    },
    versions: [
      { version: "V1.0", status: "active", date: "2026-02-12", author: "产品负责人", changes: "初始版本" },
    ],
  },
  {
    id: "1",
    code: "WP-EU-SEA-LCL-DDP",
    name: "欧洲海运拼箱双清包税产品白皮书",
    version: "V2.0",
    status: "active",
    owner: "张经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 8,
    lastUpdated: "2024-01-15",
    description: "定义欧洲海运拼箱双清包税产品的服务边界、SLA、组装规则和定价逻辑",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "海运",
        assemblyMode: "拼箱",
      }
    },
    versions: [
      { version: "V2.0", status: "active", date: "2024-01-15", author: "张经理", changes: "优化时效承诺，更新赔付规则" },
      { version: "V1.5", status: "deprecated", date: "2023-12-01", author: "张经理", changes: "新增带电货物服务" },
      { version: "V1.0", status: "deprecated", date: "2023-06-01", author: "李经理", changes: "初始版本" },
    ],
  },
  {
    id: "2",
    code: "WP-NA-SEA-FCL-DDU",
    name: "北美海运整柜DDU产品白皮书",
    version: "V1.2",
    status: "active",
    owner: "李经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 5,
    lastUpdated: "2024-01-10",
    description: "定义北美海运整柜DDU产品的服务边界和操作标准",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "海运",
        assemblyMode: "整柜",
        customsClearance: "DDU",
        serviceScope: {
          origin: "中国主要港口",
          destination: "北美主要港口",
          hasZone: false,
        }
      }
    },
    versions: [
      { version: "V1.2", status: "active", date: "2024-01-10", author: "李经理", changes: "更新美西港口覆盖范围" },
      { version: "V1.0", status: "deprecated", date: "2023-08-01", author: "李经理", changes: "初始版本" },
    ],
  },
  {
    id: "3",
    code: "WP-EU-RAIL-FCL-DDP",
    name: "欧洲铁运整柜产品白皮书",
    version: "V1.0",
    status: "draft",
    owner: "王经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 0,
    lastUpdated: "2024-01-25",
    description: "欧洲中欧班列整柜产品定义（草稿中）",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "铁运",
        assemblyMode: "整柜",
      }
    },
    versions: [
      { version: "V1.0", status: "draft", date: "2024-01-25", author: "王经理", changes: "初始草稿" },
    ],
  },
  {
    id: "4",
    code: "WP-EU-AIR-STD",
    name: "欧洲空运标准产品白皮书",
    version: "V2.1",
    status: "frozen",
    owner: "赵经理",
    ownerDept: "B2B产品中心",
    linkedProducts: 2,
    lastUpdated: "2023-11-20",
    description: "欧洲空运标准服务产品",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "空运",
        assemblyMode: "散货",
      }
    },
    versions: [
      { version: "V2.1", status: "frozen", date: "2023-11-20", author: "赵经理", changes: "年终封版" },
      { version: "V2.0", status: "active", date: "2023-09-01", author: "赵经理", changes: "更新航线" },
    ],
  },
];
