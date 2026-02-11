import { useState } from "react";
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  History, 
  FileText, 
  Lock, 
  Unlock,
  Copy,
  Archive,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface WhitepaperStructure {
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

interface Whitepaper {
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

const defaultContent: WhitepaperStructure = {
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

const whitepapers: Whitepaper[] = [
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
    ownerDept: "B2C产品中心",
    linkedProducts: 12,
    lastUpdated: "2024-01-05",
    description: "欧洲空运标准服务产品定义（已冻结，不可修改）",
    content: {
      ...defaultContent,
      productPositioning: {
        ...defaultContent.productPositioning,
        transportMode: "空运",
        assemblyMode: "包裹",
        customerSegment: "B2C",
      }
    },
    versions: [
      { version: "V2.1", status: "frozen", date: "2024-01-05", author: "赵经理", changes: "冻结版本" },
    ],
  },
];

const statusConfig = {
  draft: { label: "草稿", className: "bg-muted text-muted-foreground" },
  active: { label: "生效中", className: "bg-success/10 text-success" },
  deprecated: { label: "已废止", className: "bg-destructive/10 text-destructive" },
  frozen: { label: "已冻结", className: "bg-warning/10 text-warning" },
};

export default function Whitepaper() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedWhitepaper, setSelectedWhitepaper] = useState<Whitepaper | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingWhitepaper, setEditingWhitepaper] = useState<Whitepaper | null>(null);

  const filteredWhitepapers = whitepapers.filter((wp) => {
    const matchesSearch =
      wp.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wp.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || wp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetail = (wp: Whitepaper) => {
    setSelectedWhitepaper(wp);
    setDetailDialogOpen(true);
  };

  const handleEdit = (wp: Whitepaper) => {
    setEditingWhitepaper(wp);
    setEditDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">产品白皮书</h1>
          <p className="page-description">
            产品白皮书是系统的"宪法"，定义产品的服务边界、组装规则、SLA和定价逻辑
          </p>
        </div>
        <Button className="gap-2" onClick={() => setCreateDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          新建白皮书
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">总白皮书</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">生效中</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">18</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">草稿</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">已冻结</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索白皮书编码或名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="状态筛选" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="active">生效中</SelectItem>
                <SelectItem value="draft">草稿</SelectItem>
                <SelectItem value="frozen">已冻结</SelectItem>
                <SelectItem value="deprecated">已废止</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Whitepaper Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredWhitepapers.map((wp) => (
          <Card key={wp.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleViewDetail(wp)}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{wp.name}</CardTitle>
                    <CardDescription className="font-mono">{wp.code}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem className="gap-2" onClick={(e) => { e.stopPropagation(); handleViewDetail(wp); }}>
                      <Eye className="h-4 w-4" />
                      查看详情
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2" onClick={(e) => { e.stopPropagation(); handleEdit(wp); }}>
                      <Edit className="h-4 w-4" />
                      编辑
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <History className="h-4 w-4" />
                      版本历史
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2">
                      <Copy className="h-4 w-4" />
                      复制新版本
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {wp.status === "frozen" ? (
                      <DropdownMenuItem className="gap-2 text-warning">
                        <Unlock className="h-4 w-4" />
                        解冻
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="gap-2 text-warning">
                        <Lock className="h-4 w-4" />
                        冻结
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="gap-2 text-destructive">
                      <Archive className="h-4 w-4" />
                      废止
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{wp.description}</p>
              
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge variant="outline" className={statusConfig[wp.status].className}>
                  {statusConfig[wp.status].label}
                </Badge>
                <Badge variant="secondary">{wp.version}</Badge>
                
                {wp.content && (
                  <>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {wp.content.productPositioning.transportMode}
                    </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      {wp.content.productPositioning.assemblyMode}
                    </Badge>
                  </>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t">
                <span>关联 {wp.linkedProducts} 个产品</span>
                <span>{wp.lastUpdated}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedWhitepaper?.name}
            </DialogTitle>
            <DialogDescription className="font-mono">
              {selectedWhitepaper?.code} - {selectedWhitepaper?.version}
            </DialogDescription>
          </DialogHeader>
          
          {selectedWhitepaper && (
            <Tabs key={selectedWhitepaper.id} defaultValue="content" className="flex-1 overflow-hidden flex flex-col">
              <TabsList>
                <TabsTrigger value="content">正文</TabsTrigger>
                <TabsTrigger value="overview">概览</TabsTrigger>
                <TabsTrigger value="versions">版本历史</TabsTrigger>
                <TabsTrigger value="links">关联产品</TabsTrigger>
              </TabsList>
              
              <ScrollArea className="flex-1 mt-4 pr-4">
                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardContent className="pt-4 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">状态</Label>
                          <div className="mt-1">
                            <Badge variant="outline" className={statusConfig[selectedWhitepaper.status].className}>
                              {statusConfig[selectedWhitepaper.status].label}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">归属部门</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.ownerDept}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">负责人</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.owner}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">关联产品数</Label>
                          <p className="mt-1 font-medium">{selectedWhitepaper.linkedProducts} 个</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">描述</Label>
                        <p className="mt-1">{selectedWhitepaper.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="content" className="space-y-4 pb-6">
                  {!selectedWhitepaper.content ? (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                      <p>暂无详细内容</p>
                      <Button variant="link" onClick={() => {
                        setDetailDialogOpen(false);
                        handleEdit(selectedWhitepaper);
                      }}>
                        点击编辑补充信息
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">产品定位</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">服务类别：</span>
                              {selectedWhitepaper.content.productPositioning.serviceCategory}
                            </div>
                            <div>
                              <span className="text-muted-foreground">适用客群：</span>
                              {selectedWhitepaper.content.productPositioning.customerSegment}
                            </div>
                            <div>
                              <span className="text-muted-foreground">适用货品：</span>
                              {selectedWhitepaper.content.productPositioning.goodsType}
                            </div>
                            <div>
                              <span className="text-muted-foreground">运输方式：</span>
                              {selectedWhitepaper.content.productPositioning.transportMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">拼装方式：</span>
                              {selectedWhitepaper.content.productPositioning.assemblyMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">交付方式：</span>
                              {selectedWhitepaper.content.productPositioning.deliveryMode}
                            </div>
                            <div>
                              <span className="text-muted-foreground">清关方式：</span>
                              {selectedWhitepaper.content.productPositioning.customsClearance}
                            </div>
                            <div className="col-span-2 border-t pt-2 mt-2">
                              <div className="font-medium mb-1">服务范围</div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <span className="text-muted-foreground">起运地：</span>
                                  {selectedWhitepaper.content.productPositioning.serviceScope.origin}
                                </div>
                                <div>
                                  <span className="text-muted-foreground">目的地：</span>
                                  {selectedWhitepaper.content.productPositioning.serviceScope.destination}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">计费规则</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">计费单位：</span>
                              {selectedWhitepaper.content.billingRules.unit}
                            </div>
                            <div>
                              <span className="text-muted-foreground">计费标准：</span>
                              {selectedWhitepaper.content.billingRules.standard}
                            </div>
                            <div>
                              <span className="text-muted-foreground">体积重换算：</span>
                              {selectedWhitepaper.content.billingRules.volumetricWeight}
                            </div>
                            <div>
                              <span className="text-muted-foreground">最低计费：</span>
                              {selectedWhitepaper.content.billingRules.minCharge}
                            </div>
                            <div className="col-span-2">
                              <span className="text-muted-foreground">费用结构：</span>
                              <div className="grid grid-cols-2 gap-2 mt-1 pl-2 border-l-2">
                                <div>基础：{selectedWhitepaper.content.billingRules.feeStructure.basic}</div>
                                <div>附加：{selectedWhitepaper.content.billingRules.feeStructure.surcharges}</div>
                                <div>异常：{selectedWhitepaper.content.billingRules.feeStructure.abnormal}</div>
                                <div>税费：{selectedWhitepaper.content.billingRules.feeStructure.tax}</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">服务承诺</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">关键指标：</span>
                              {selectedWhitepaper.content.serviceCommitment.keyMetrics}
                            </div>
                            <div>
                              <span className="text-muted-foreground">承诺标准：</span>
                              {selectedWhitepaper.content.serviceCommitment.standard}
                            </div>
                            <div>
                              <span className="text-muted-foreground">赔偿标准：</span>
                              <span className="text-destructive">{selectedWhitepaper.content.serviceCommitment.penalty}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">豁免情况：</span>
                              {selectedWhitepaper.content.serviceCommitment.exemption}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">客户协作</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">货物交付：</span>
                              {selectedWhitepaper.content.customerCollaboration.cargoDelivery}
                            </div>
                            <div>
                              <span className="text-muted-foreground">资料交付：</span>
                              {selectedWhitepaper.content.customerCollaboration.docDelivery}
                            </div>
                            <div>
                              <span className="text-muted-foreground">操作配合：</span>
                              {selectedWhitepaper.content.customerCollaboration.operation}
                            </div>
                            <div>
                              <span className="text-muted-foreground">异常处理：</span>
                              {selectedWhitepaper.content.customerCollaboration.exceptionHandling}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">除外责任与专项</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4 text-sm">
                            <div>
                              <div className="font-medium mb-1">除外责任</div>
                              <div className="text-muted-foreground bg-muted/30 p-2 rounded">{selectedWhitepaper.content.exclusions}</div>
                            </div>
                            <div>
                              <div className="font-medium mb-1">尾端到门专项</div>
                              <div className="text-muted-foreground bg-muted/30 p-2 rounded">{selectedWhitepaper.content.lastMile.selectionRule}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">会签信息</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">产品负责人</span>
                              <Badge variant="secondary">{selectedWhitepaper.content.countersign.productOwner}</Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">运营负责人</span>
                              <Badge variant="secondary">{selectedWhitepaper.content.countersign.operationOwner}</Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">业务负责人</span>
                              <Badge variant="secondary">{selectedWhitepaper.content.countersign.businessOwner}</Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">财务负责人</span>
                              <Badge variant="secondary">{selectedWhitepaper.content.countersign.financeOwner}</Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">审计负责人</span>
                              <Badge variant="secondary">{selectedWhitepaper.content.countersign.auditOwner}</Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground block mb-1 text-xs">发布范围</span>
                              <span className="font-medium">{selectedWhitepaper.content.countersign.publishScope}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">附录</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">地址分区：</span>
                              {selectedWhitepaper.content.appendix.zones}
                            </div>
                            <div>
                              <span className="text-muted-foreground">常见问题：</span>
                              {selectedWhitepaper.content.appendix.faq}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="versions">
                  <div className="space-y-3">
                    {selectedWhitepaper.versions.map((v, index) => (
                      <Card key={v.version}>
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{v.version}</span>
                                {index === 0 && (
                                  <Badge className="bg-success/10 text-success">
                                    <CheckCircle className="mr-1 h-3 w-3" />
                                    当前版本
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{v.changes}</p>
                              <p className="text-xs text-muted-foreground">
                                {v.date} · {v.author}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              查看
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="links">
                  <Card>
                    <CardContent className="pt-4">
                      {selectedWhitepaper.linkedProducts > 0 ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                            <span className="font-mono text-sm">PC-CN-DE-SEA-LCL-DOOR</span>
                            <Badge variant="outline">生效中</Badge>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                            <span className="font-mono text-sm">PC-CN-FR-SEA-LCL-WH</span>
                            <Badge variant="outline">生效中</Badge>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-4">暂无关联产品</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>新建产品白皮书</DialogTitle>
            <DialogDescription>
              请按照标准格式填写产品白皮书定义
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="flex-1 overflow-hidden flex flex-col">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="basic">基础信息</TabsTrigger>
              <TabsTrigger value="position">产品定位</TabsTrigger>
              <TabsTrigger value="billing">计费规则</TabsTrigger>
              <TabsTrigger value="sla">服务承诺</TabsTrigger>
              <TabsTrigger value="other">其他信息</TabsTrigger>
            </TabsList>

            <ScrollArea className="flex-1 mt-4 pr-4">
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>白皮书编码</Label>
                    <Input placeholder="如：WP-EU-SEA-LCL-DDP" />
                  </div>
                  <div className="space-y-2">
                    <Label>版本号</Label>
                    <Input value="V1.0" disabled />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>白皮书名称</Label>
                  <Input placeholder="如：欧洲海运拼箱双清包税产品白皮书" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>归属部门</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="选择部门" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b2b">B2B产品中心</SelectItem>
                        <SelectItem value="b2c">B2C产品中心</SelectItem>
                        <SelectItem value="proc">商务部</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>负责人</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="选择负责人" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="zhang">张经理</SelectItem>
                        <SelectItem value="li">李经理</SelectItem>
                        <SelectItem value="wang">王经理</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>描述</Label>
                  <Textarea placeholder="简要描述该产品白皮书的定义范围..." />
                </div>
              </TabsContent>

              <TabsContent value="position" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>服务类别</Label>
                    <Input placeholder="如：运输服务类" />
                  </div>
                  <div className="space-y-2">
                    <Label>适用客群</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="选择客群" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b2b">B2B</SelectItem>
                        <SelectItem value="b2c">B2C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>适用货品</Label>
                    <Input placeholder="如：普货" />
                  </div>
                  <div className="space-y-2">
                    <Label>运输方式</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="选择方式" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sea">海运</SelectItem>
                        <SelectItem value="air">空运</SelectItem>
                        <SelectItem value="rail">铁运</SelectItem>
                        <SelectItem value="truck">卡航</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>拼装方式</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="选择方式" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lcl">拼箱 (LCL)</SelectItem>
                        <SelectItem value="fcl">整柜 (FCL)</SelectItem>
                        <SelectItem value="parcel">包裹</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>交付方式</Label>
                    <Input placeholder="如：门到门" />
                  </div>
                  <div className="space-y-2">
                    <Label>清关方式</Label>
                    <Input placeholder="如：双清包税" />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">服务范围</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">起运地</Label>
                      <Input placeholder="如：华南集货仓" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">目的地</Label>
                      <Input placeholder="如：欧盟27国" />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="billing" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>计费单位</Label>
                    <Input placeholder="如：CBM/KG" />
                  </div>
                  <div className="space-y-2">
                    <Label>计费标准</Label>
                    <Input placeholder="如：1CBM=300KG" />
                  </div>
                  <div className="space-y-2">
                    <Label>体积重换算</Label>
                    <Input placeholder="如：1:300" />
                  </div>
                  <div className="space-y-2">
                    <Label>最低计费</Label>
                    <Input placeholder="如：1CBM" />
                  </div>
                  <div className="space-y-2">
                    <Label>进位规则</Label>
                    <Input placeholder="如：进位取整" />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">费用结构</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">基础费用</Label>
                      <Input placeholder="运费、报关费" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">附加费</Label>
                      <Input placeholder="超长超重费" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">异常费用</Label>
                      <Input placeholder="查验费" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">税费模式</Label>
                      <Input placeholder="包税/不包税" />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="sla" className="space-y-4">
                <div className="space-y-2">
                  <Label>关键指标</Label>
                  <Input placeholder="如：提取时效、航程时效" />
                </div>
                <div className="space-y-2">
                  <Label>承诺标准</Label>
                  <Textarea placeholder="详细的时效承诺标准..." />
                </div>
                <div className="space-y-2">
                  <Label>赔偿标准 (Penalty)</Label>
                  <Textarea placeholder="延误或丢损的赔付规则..." />
                </div>
                <div className="space-y-2">
                  <Label>豁免情况</Label>
                  <Input placeholder="如：不可抗力、海关查验" />
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-4">
                 <div className="space-y-2">
                  <Label>客户协作</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="货物交付要求" />
                    <Input placeholder="资料交付要求" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>除外责任</Label>
                  <Input placeholder="如：易燃易爆品" />
                </div>
                <div className="space-y-2">
                  <Label>尾端派送规则</Label>
                  <Input placeholder="如：根据重量自动路由" />
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">会签人员</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <Input placeholder="产品负责人" />
                    <Input placeholder="运营负责人" />
                    <Input placeholder="财务负责人" />
                  </div>
                </div>
              </TabsContent>
            </ScrollArea>
          </Tabs>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>取消</Button>
            <Button onClick={() => setCreateDialogOpen(false)}>创建草稿</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-4xl h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>编辑产品白皮书</DialogTitle>
            <DialogDescription>
              {editingWhitepaper?.code} - {editingWhitepaper?.name}
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="flex-1 overflow-hidden flex flex-col">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="basic">基础信息</TabsTrigger>
              <TabsTrigger value="position">产品定位</TabsTrigger>
              <TabsTrigger value="billing">计费规则</TabsTrigger>
              <TabsTrigger value="sla">服务承诺</TabsTrigger>
              <TabsTrigger value="other">其他信息</TabsTrigger>
            </TabsList>

            <ScrollArea className="flex-1 mt-4 pr-4">
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>白皮书编码</Label>
                    <Input defaultValue={editingWhitepaper?.code} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>版本号</Label>
                    <Input defaultValue={editingWhitepaper?.version} disabled />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>白皮书名称</Label>
                  <Input defaultValue={editingWhitepaper?.name} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>归属部门</Label>
                    <Select defaultValue={editingWhitepaper?.ownerDept === "B2B产品中心" ? "b2b" : "b2c"}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择部门" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b2b">B2B产品中心</SelectItem>
                        <SelectItem value="b2c">B2C产品中心</SelectItem>
                        <SelectItem value="proc">商务部</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>负责人</Label>
                    <Select defaultValue={editingWhitepaper?.owner === "张经理" ? "zhang" : "li"}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择负责人" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="zhang">张经理</SelectItem>
                        <SelectItem value="li">李经理</SelectItem>
                        <SelectItem value="wang">王经理</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>描述</Label>
                  <Textarea defaultValue={editingWhitepaper?.description} />
                </div>
              </TabsContent>

              <TabsContent value="position" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>服务类别</Label>
                    <Input defaultValue={editingWhitepaper?.content?.productPositioning.serviceCategory} />
                  </div>
                  <div className="space-y-2">
                    <Label>适用客群</Label>
                    <Select defaultValue={editingWhitepaper?.content?.productPositioning.customerSegment}>
                      <SelectTrigger><SelectValue placeholder="选择客群" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="B2B">B2B</SelectItem>
                        <SelectItem value="B2C">B2C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>适用货品</Label>
                    <Input defaultValue={editingWhitepaper?.content?.productPositioning.goodsType} />
                  </div>
                  <div className="space-y-2">
                    <Label>运输方式</Label>
                    <Select defaultValue={editingWhitepaper?.content?.productPositioning.transportMode}>
                      <SelectTrigger><SelectValue placeholder="选择方式" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="海运">海运</SelectItem>
                        <SelectItem value="空运">空运</SelectItem>
                        <SelectItem value="铁运">铁运</SelectItem>
                        <SelectItem value="卡航">卡航</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>拼装方式</Label>
                    <Select defaultValue={editingWhitepaper?.content?.productPositioning.assemblyMode}>
                      <SelectTrigger><SelectValue placeholder="选择方式" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="拼箱">拼箱 (LCL)</SelectItem>
                        <SelectItem value="整柜">整柜 (FCL)</SelectItem>
                        <SelectItem value="包裹">包裹</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>交付方式</Label>
                    <Input defaultValue={editingWhitepaper?.content?.productPositioning.deliveryMode} />
                  </div>
                  <div className="space-y-2">
                    <Label>清关方式</Label>
                    <Input defaultValue={editingWhitepaper?.content?.productPositioning.customsClearance} />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">服务范围</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">起运地</Label>
                      <Input defaultValue={editingWhitepaper?.content?.productPositioning.serviceScope.origin} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">目的地</Label>
                      <Input defaultValue={editingWhitepaper?.content?.productPositioning.serviceScope.destination} />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="billing" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>计费单位</Label>
                    <Input defaultValue={editingWhitepaper?.content?.billingRules.unit} />
                  </div>
                  <div className="space-y-2">
                    <Label>计费标准</Label>
                    <Input defaultValue={editingWhitepaper?.content?.billingRules.standard} />
                  </div>
                  <div className="space-y-2">
                    <Label>体积重换算</Label>
                    <Input defaultValue={editingWhitepaper?.content?.billingRules.volumetricWeight} />
                  </div>
                  <div className="space-y-2">
                    <Label>最低计费</Label>
                    <Input defaultValue={editingWhitepaper?.content?.billingRules.minCharge} />
                  </div>
                  <div className="space-y-2">
                    <Label>进位规则</Label>
                    <Input defaultValue={editingWhitepaper?.content?.billingRules.roundingRule} />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">费用结构</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">基础费用</Label>
                      <Input defaultValue={editingWhitepaper?.content?.billingRules.feeStructure.basic} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">附加费</Label>
                      <Input defaultValue={editingWhitepaper?.content?.billingRules.feeStructure.surcharges} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">异常费用</Label>
                      <Input defaultValue={editingWhitepaper?.content?.billingRules.feeStructure.abnormal} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">税费模式</Label>
                      <Input defaultValue={editingWhitepaper?.content?.billingRules.feeStructure.tax} />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="sla" className="space-y-4">
                <div className="space-y-2">
                  <Label>关键指标</Label>
                  <Input defaultValue={editingWhitepaper?.content?.serviceCommitment.keyMetrics} />
                </div>
                <div className="space-y-2">
                  <Label>承诺标准</Label>
                  <Textarea defaultValue={editingWhitepaper?.content?.serviceCommitment.standard} />
                </div>
                <div className="space-y-2">
                  <Label>赔偿标准 (Penalty)</Label>
                  <Textarea defaultValue={editingWhitepaper?.content?.serviceCommitment.penalty} />
                </div>
                <div className="space-y-2">
                  <Label>豁免情况</Label>
                  <Input defaultValue={editingWhitepaper?.content?.serviceCommitment.exemption} />
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-4">
                 <div className="space-y-2">
                  <Label>客户协作</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input defaultValue={editingWhitepaper?.content?.customerCollaboration.cargoDelivery} />
                    <Input defaultValue={editingWhitepaper?.content?.customerCollaboration.docDelivery} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>除外责任</Label>
                  <Input defaultValue={editingWhitepaper?.content?.exclusions} />
                </div>
                <div className="space-y-2">
                  <Label>尾端派送规则</Label>
                  <Input defaultValue={editingWhitepaper?.content?.lastMile.selectionRule} />
                </div>
                <div className="border-t pt-4">
                  <Label className="mb-2 block">会签人员</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <Input defaultValue={editingWhitepaper?.content?.countersign.productOwner} />
                    <Input defaultValue={editingWhitepaper?.content?.countersign.operationOwner} />
                    <Input defaultValue={editingWhitepaper?.content?.countersign.financeOwner} />
                  </div>
                </div>
              </TabsContent>
            </ScrollArea>
          </Tabs>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>取消</Button>
            <Button onClick={() => setEditDialogOpen(false)}>保存修改</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
