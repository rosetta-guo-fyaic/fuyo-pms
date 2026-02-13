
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
  costStructure?: {
    head: string;
    trunk: string;
    tail: string;
    exchangeRate: number;
    remarks: string;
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
  linkedProductCodes?: string[]; // 新增：挂载的产品编码
  lastUpdated: string;
  effectiveDate?: string; // 新增：生效日期
  previousVersion?: { // 新增：上一版本信息
    version: string;
    summary: string;
  };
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
    id: "WP-US-LINE-SPECIAL",
    code: "WP-US-LINE-SPECIAL",
    name: "美线专线产品白皮书",
    version: "V20260209-01",
    status: "draft", // 对应“待审计”
    owner: "美线产品组",
    ownerDept: "跨境运输部",
    linkedProducts: 2,
    linkedProductCodes: ["①美国-海-钻龙特运™ 编码", "②美中海铁快线卡派 编码"],
    lastUpdated: "2026-02-09",
    effectiveDate: "2026/02/09-2026/03/01",
    previousVersion: { 
      version: "20260202-01", 
      summary: "钻龙——包税下调0.5/KG，自税下调80/CBM；" 
    },
    description: "美线专线服务定义与定价逻辑，涵盖普货/敏感货，双清包税",
    content: {
      ...defaultContent,
      productPositioning: {
        serviceCategory: "专线服务",
        customerSegment: "B2B/B2C",
        goodsType: "普货/敏感货",
        transportMode: "空运/海运",
        assemblyMode: "拼箱/整柜",
        deliveryMode: "门到门",
        customsClearance: "双清包税",
        serviceScope: {
          origin: "中国主要口岸 (SH/NB/SZ/HK)",
          destination: "美国全境（分8个区）",
          hasZone: true,
        },
      },
      billingRules: {
        unit: "KG/CBM",
        standard: "1CBM=167KG (空运) / 1CBM=300KG (海运)",
        volumetricWeight: "1:167 / 1:300",
        minCharge: "10KG",
        roundingRule: "进位取整",
        feeStructure: {
          basic: "基本运费（按分区计费，详见附表）",
          surcharges: "燃油附加费, 旺季附加费, 敏感品溢价",
          abnormal: "超长超重费, 偏远附加费, 拦截费, 仓储费",
          tax: "包税/不包税",
        },
      },
      serviceCommitment: {
        keyMetrics: "提取时效、航班时效、派送时效",
        standard: "提取48h，航班3-5天，派送3-7天",
        penalty: "延误赔付",
        exemption: "不可抗力、海关查验",
      },
      exclusions: "易燃易爆、液体粉末等违禁品",
      lastMile: {
        selectionRule: "根据货物重量和目的地邮编，自动匹配最优派送方式（卡派/UPS/FedEx）",
      },
      countersign: {
        productOwner: "Sarah (美线产品经理)",
        operationOwner: "Mike (美线运营主管)",
        businessOwner: "John (销售总监)",
        financeOwner: "Lisa (财务经理)",
        auditOwner: "Tom (合规审计)",
        publishScope: "全公司可见，销售团队可引用",
      },
      appendix: {
        zones: "分区1: 9.01 RMB/KG; 分区2: 9.06 RMB/KG; 分区3: 9.18 RMB/KG; 分区4: 9.40 RMB/KG; 分区5: 9.57 RMB/KG; 分区6: 9.69 RMB/KG; 分区7: 10.03 RMB/KG; 分区8: 10.31 RMB/KG",
        faq: "见附件文档",
      },
      costStructure: {
        head: "国内提货 (2000RMB), 国内拖车 (1000RMB), 国内仓库装箱 (2000RMB), 报关费 (600RMB)",
        trunk: "海运费 (10700USD), Local费 (2300RMB), AMS (30USD), 换单费 (70USD), 电放费 (450RMB)",
        tail: "清关费 (120USD), 税金 (2000USD), 提柜+拆柜+打托+派送 (分区1-8: 1800-4100USD)",
        exchangeRate: 7.1,
        remarks: "分区价格（RMB/KG）基于40HQ (12523KG) 计算：分区1 (9.01), 分区2 (9.06), 分区3 (9.18), 分区4 (9.40), 分区5 (9.57), 分区6 (9.69), 分区7 (10.03), 分区8 (10.31)",
      },
    },
    versions: [
      { version: "V1.0", status: "active", date: "2024-02-13", author: "美线产品组", changes: "初始版本" },
    ],
  },
  {
    id: "SPS-TRUCK-RUS",
    code: "SPS-TRUCK-LTL-RUS",
    name: "SPS俄罗斯卡航拼车产品白皮书",
    version: "V20260212-01",
    status: "active",
    owner: "产品负责人",
    ownerDept: "跨境运输部",
    linkedProducts: 1,
    linkedProductCodes: ["SPS-TRUCK-LTL-RUS-001"],
    lastUpdated: "2026-02-12",
    effectiveDate: "2026-02-12",
    previousVersion: { version: "-", summary: "初始版本" },
    description: "航程快、发车频次高、派送范围广、双清包税、价格优",
    content: {
      ...defaultContent,
      productPositioning: {
        serviceCategory: "运输服务类",
        customerSegment: "B2B",
        goodsType: "普货（不接裸装/危险品/带电/液体等）",
        transportMode: "卡车",
        assemblyMode: "零担",
        deliveryMode: "门到仓、门到门",
        customsClearance: "双清包税 / DDU",
        serviceScope: {
          origin: "广东、广西、湖南、江西、福建、浙江、江苏、上海、安徽、湖北、山东、重庆、四川、山西、河南、河北、北京、天津、陕西",
          destination: "莫斯科、圣彼得堡、新西伯利亚、叶卡捷琳堡等俄罗斯全境监管仓",
          hasZone: true,
        },
      },
      billingRules: {
        unit: "USD/CBM",
        standard: "材积比1:300",
        volumetricWeight: "1:300",
        minCharge: "门到仓2CBM起收，仓到仓1CBM起收",
        roundingRule: "重量、长度每超出1T/1M按整数计费",
        feeStructure: {
          basic: "运费、操作费",
          surcharges: "超尺寸附加费、押车费、封条费、多地提货费",
          abnormal: "查验押车费 (前5天200USD/天，后5天250USD/天)",
          tax: "按HS编码区分",
        },
      },
      serviceCommitment: {
        keyMetrics: "时效、丢损、信息可视",
        standard: "山口：ETD+19天；满洲里：ETD+21天",
        penalty: "未及时通知产生亏舱费与运费同价",
        exemption: "不可抗力",
      },
      customerCollaboration: {
        cargoDelivery: "货物入仓每件必须贴有进仓编号+品名",
        docDelivery: "箱单、发票、合同、报关单及申报要素，需根据HS提供相应文件",
        operation: "配合确认进仓数据",
        exceptionHandling: "退单/数据增减务必在发往口岸前通知",
      },
      exclusions: "易燃易爆、液体粉末、危险化工品、仿牌等",
      lastMile: {
        selectionRule: "不同的尾程监管仓。目前没有做统一报价，是单独的价格表",
      },
      countersign: {
        productOwner: "产品负责人",
        operationOwner: "运营负责人",
        businessOwner: "业务负责人",
        financeOwner: "财务负责人",
        auditOwner: "审计负责人",
        publishScope: "全公司",
      },
      appendix: {
        zones: "详见监管仓列表",
        faq: "",
      },
    },
    versions: [
      { version: "V20260212-01", status: "active", date: "2026-02-12", author: "产品负责人", changes: "初始版本" },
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
