import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Ship, 
  Plane, 
  Train, 
  Truck, 
  Package, 
  FileText, 
  Link2, 
  History,
  AlertCircle,
  CheckCircle2,
  Clock,
  X,
  Plus,
} from "lucide-react";

export interface ProductData {
  id?: string;
  productCode: string;
  productName: string;
  productType: "Transport" | "Node" | "Document";
  ownerTenant: string;
  ownerDept: string;
  version: string;
  status: "draft" | "active" | "deprecated" | "frozen";
  transportMode: "Sea" | "Air" | "Rail" | "Truck" | "Multi";
  incoterms: "DDP" | "DDU" | "FOB" | "CIF";
  unit: "CBM" | "KG" | "Pallet" | "Truck";
  originRegion: string[];
  destRegion: string[];
  cargoType: string[];
  estTransitTime: string;
  timeBenchmark: "ETD" | "EntryDate";
  cutOffTime: string;
  minMarginRate: string;
  salesChannel: string[];
  assemblyRules: {
    stage: string;
    poolType: string;
    poolKeyRef: string;
    costAllocation: string;
    mustUseInternal: boolean;
  }[];
  linkedSOP: string;
}

interface ProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit" | "view";
  product?: ProductData;
  onSave?: (product: ProductData) => void;
}

const transportModeIcons = {
  Sea: Ship,
  Air: Plane,
  Rail: Train,
  Truck: Truck,
  Multi: Package,
};

const initialProduct: ProductData = {
  productCode: "",
  productName: "",
  productType: "Transport",
  ownerTenant: "Didadi",
  ownerDept: "B2B_Center",
  version: "V1.0",
  status: "draft",
  transportMode: "Sea",
  incoterms: "DDP",
  unit: "CBM",
  originRegion: ["CN-South", "CN-East"],
  destRegion: ["EU-Zone1"],
  cargoType: ["General"],
  estTransitTime: "35-40天",
  timeBenchmark: "ETD",
  cutOffTime: "每周五 18:00",
  minMarginRate: "15%",
  salesChannel: ["Direct"],
  assemblyRules: [
    { stage: "PickUp", poolType: "Trucking", poolKeyRef: "Pool-Trailer-CN-LTL", costAllocation: "15%", mustUseInternal: false },
    { stage: "MainLine", poolType: "SeaFreight", poolKeyRef: "Pool-DIDADI-Sea-EU", costAllocation: "60%", mustUseInternal: true },
    { stage: "Clearance", poolType: "Customs", poolKeyRef: "Pool-Customs-NL", costAllocation: "10%", mustUseInternal: false },
    { stage: "LastMile", poolType: "Delivery", poolKeyRef: "Pool-Delivery-EU", costAllocation: "15%", mustUseInternal: false },
  ],
  linkedSOP: "SOP-EU-SEA-LCL-001",
};

const statusConfig = {
  draft: { label: "草稿", className: "bg-muted text-muted-foreground", icon: Clock },
  active: { label: "生效中", className: "bg-success/10 text-success", icon: CheckCircle2 },
  deprecated: { label: "已废止", className: "bg-destructive/10 text-destructive", icon: X },
  frozen: { label: "已冻结", className: "bg-warning/10 text-warning", icon: AlertCircle },
};

export function ProductDialog({ open, onOpenChange, mode, product, onSave }: ProductDialogProps) {
  const [formData, setFormData] = useState<ProductData>(product || initialProduct);
  const [activeTab, setActiveTab] = useState("basic");

  const isViewMode = mode === "view";
  const title = mode === "create" ? "新建产品" : mode === "edit" ? "编辑产品" : "产品详情";
  const Icon = transportModeIcons[formData.transportMode];
  const StatusIcon = statusConfig[formData.status].icon;

  const handleSave = () => {
    onSave?.(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <DialogTitle className="flex items-center gap-2">
                {title}
                {mode !== "create" && (
                  <Badge variant="outline" className={statusConfig[formData.status].className}>
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {statusConfig[formData.status].label}
                  </Badge>
                )}
              </DialogTitle>
              <DialogDescription>
                {mode === "create" ? "创建新的产品编码和白皮书定义" : `${formData.productCode} - ${formData.version}`}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="basic">基础信息</TabsTrigger>
            <TabsTrigger value="specs">物理规格</TabsTrigger>
            <TabsTrigger value="assembly">组装规则</TabsTrigger>
            <TabsTrigger value="sla">履约标准</TabsTrigger>
            <TabsTrigger value="commercial">商业控制</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="basic" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productCode">产品代码</Label>
                  <div className="flex gap-2">
                    <Input
                      id="productCode"
                      value={formData.productCode}
                      onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                      placeholder="如：P-EU-SEA-DDP-LCL"
                      disabled={isViewMode}
                    />
                    {!isViewMode && (
                      <Button variant="outline" size="icon" onClick={handleGenerateCode} title="自动生成编码">
                        <History className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productName">产品名称</Label>
                  <Input
                    id="productName"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    placeholder="如：欧洲海运拼箱双清包税"
                    disabled={isViewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>产品类型</Label>
                  <Select
                    value={formData.productType}
                    onValueChange={(v: any) => setFormData({ ...formData, productType: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Transport">运输产品</SelectItem>
                      <SelectItem value="Node">节点服务</SelectItem>
                      <SelectItem value="Document">单证服务</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>版本号</Label>
                  <Input
                    value={formData.version}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    disabled={isViewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>归属主体</Label>
                  <Select
                    value={formData.ownerTenant}
                    onValueChange={(v) => setFormData({ ...formData, ownerTenant: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Didadi">嘀嗒嘀</SelectItem>
                      <SelectItem value="Wanma">万马</SelectItem>
                      <SelectItem value="Hengyang">恒洋</SelectItem>
                      <SelectItem value="Space">斯贝斯</SelectItem>
                      <SelectItem value="Kaopu">靠谱物流</SelectItem>
                      <SelectItem value="CCC">CCC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>归属部门</Label>
                  <Select
                    value={formData.ownerDept}
                    onValueChange={(v) => setFormData({ ...formData, ownerDept: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="B2B_Center">B2B产品运营中心</SelectItem>
                      <SelectItem value="B2C_Center">B2C产品运营中心</SelectItem>
                      <SelectItem value="Procurement">商务部</SelectItem>
                      <SelectItem value="CS">客服部</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {mode !== "create" && (
                <Card className="mt-4">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <History className="h-4 w-4" />
                      版本历史
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded">
                      <span className="font-medium">V2.0</span>
                      <span className="text-muted-foreground">2024-01-15 张经理发布</span>
                      <Badge className="bg-success/10 text-success">当前版本</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm p-2 rounded">
                      <span className="font-medium">V1.5</span>
                      <span className="text-muted-foreground">2024-01-01 李经理发布</span>
                      <Badge variant="outline">历史版本</Badge>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="specs" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>运输方式</Label>
                  <Select
                    value={formData.transportMode}
                    onValueChange={(v: any) => setFormData({ ...formData, transportMode: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sea">海运</SelectItem>
                      <SelectItem value="Air">空运</SelectItem>
                      <SelectItem value="Rail">铁路</SelectItem>
                      <SelectItem value="Truck">陆运</SelectItem>
                      <SelectItem value="Multi">多式联运</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>贸易条款</Label>
                  <Select
                    value={formData.incoterms}
                    onValueChange={(v: any) => setFormData({ ...formData, incoterms: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DDP">DDP (完税交货)</SelectItem>
                      <SelectItem value="DDU">DDU (未完税交货)</SelectItem>
                      <SelectItem value="FOB">FOB (离岸价)</SelectItem>
                      <SelectItem value="CIF">CIF (到岸价)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>计费单位</Label>
                  <Select
                    value={formData.unit}
                    onValueChange={(v: any) => setFormData({ ...formData, unit: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CBM">CBM (立方米)</SelectItem>
                      <SelectItem value="KG">KG (公斤)</SelectItem>
                      <SelectItem value="Pallet">托盘</SelectItem>
                      <SelectItem value="Truck">整车</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>起运区域</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.originRegion.map((region) => (
                      <Badge key={region} variant="secondary" className="gap-1">
                        {region}
                        {!isViewMode && (
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => setFormData({
                              ...formData,
                              originRegion: formData.originRegion.filter((r) => r !== region),
                            })}
                          />
                        )}
                      </Badge>
                    ))}
                    {!isViewMode && (
                      <Button variant="outline" size="sm" className="h-6 gap-1">
                        <Plus className="h-3 w-3" />
                        添加
                      </Button>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>目的区域</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.destRegion.map((region) => (
                      <Badge key={region} variant="secondary" className="gap-1">
                        {region}
                        {!isViewMode && (
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => setFormData({
                              ...formData,
                              destRegion: formData.destRegion.filter((r) => r !== region),
                            })}
                          />
                        )}
                      </Badge>
                    ))}
                    {!isViewMode && (
                      <Button variant="outline" size="sm" className="h-6 gap-1">
                        <Plus className="h-3 w-3" />
                        添加
                      </Button>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>货物类型</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.cargoType.map((type) => (
                      <Badge key={type} variant="outline" className="gap-1">
                        {type === "General" ? "普货" : type === "Battery" ? "电池" : type}
                        {!isViewMode && (
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => setFormData({
                              ...formData,
                              cargoType: formData.cargoType.filter((t) => t !== type),
                            })}
                          />
                        )}
                      </Badge>
                    ))}
                    {!isViewMode && (
                      <Button variant="outline" size="sm" className="h-6 gap-1">
                        <Plus className="h-3 w-3" />
                        添加
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="assembly" className="mt-0 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Link2 className="h-4 w-4" />
                    组装规则 (产品配方)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {formData.assemblyRules.map((rule, index) => (
                    <div key={index} className="grid grid-cols-5 gap-2 p-3 bg-muted/50 rounded-lg">
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">阶段</span>
                        <p className="text-sm font-medium">{rule.stage}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">资源类型</span>
                        <p className="text-sm font-medium">{rule.poolType}</p>
                      </div>
                      <div className="space-y-1 col-span-2">
                        <span className="text-xs text-muted-foreground">资源池引用</span>
                        <p className="text-sm font-mono text-accent">{rule.poolKeyRef}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">成本分摊</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{rule.costAllocation}</span>
                          {rule.mustUseInternal && (
                            <Badge className="text-[10px] bg-accent/10 text-accent">内部强制</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {!isViewMode && (
                    <Button variant="outline" className="w-full gap-2">
                      <Plus className="h-4 w-4" />
                      添加组装阶段
                    </Button>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    关联SOP
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    {formData.linkedSOP ? (
                      <>
                        <Badge variant="secondary" className="font-mono">
                          {formData.linkedSOP}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {/* Placeholder for SOP name lookup */}
                          标准作业流程
                        </span>
                      </>
                    ) : (
                      <span className="text-sm text-muted-foreground italic">
                        暂未关联SOP
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sla" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>预计时效</Label>
                  <Input
                    value={formData.estTransitTime}
                    onChange={(e) => setFormData({ ...formData, estTransitTime: e.target.value })}
                    placeholder="如：35-40天"
                    disabled={isViewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>时效基准</Label>
                  <Select
                    value={formData.timeBenchmark}
                    onValueChange={(v: any) => setFormData({ ...formData, timeBenchmark: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ETD">ETD (开船日起算)</SelectItem>
                      <SelectItem value="EntryDate">入仓日起算</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>截单时间</Label>
                  <Input
                    value={formData.cutOffTime}
                    onChange={(e) => setFormData({ ...formData, cutOffTime: e.target.value })}
                    placeholder="如：每周五 18:00"
                    disabled={isViewMode}
                  />
                </div>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    赔付规则
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="定义超期赔付标准，如：超过承诺时效每天赔付1元/KG..."
                    disabled={isViewMode}
                    rows={4}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="commercial" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>定价逻辑</Label>
                  <Select disabled={isViewMode}>
                    <SelectTrigger>
                      <SelectValue placeholder="成本加成" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cost_plus">成本加成</SelectItem>
                      <SelectItem value="market_price">市场一口价</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>最低毛利</Label>
                  <Input
                    value={formData.minMarginRate}
                    onChange={(e) => setFormData({ ...formData, minMarginRate: e.target.value })}
                    placeholder="如：15%"
                    disabled={isViewMode}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>销售渠道</Label>
                <div className="flex flex-wrap gap-2">
                  {formData.salesChannel.map((channel) => (
                    <Badge key={channel} variant="secondary" className="gap-1">
                      {channel === "Direct" ? "直客" : channel === "Agent" ? "代理" : channel}
                      {!isViewMode && (
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => setFormData({
                            ...formData,
                            salesChannel: formData.salesChannel.filter((c) => c !== channel),
                          })}
                        />
                      )}
                    </Badge>
                  ))}
                  {!isViewMode && (
                    <Button variant="outline" size="sm" className="h-6 gap-1">
                      <Plus className="h-3 w-3" />
                      添加
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>黑名单</Label>
                <Textarea
                  placeholder="禁止销售给特定客户..."
                  disabled={isViewMode}
                  rows={2}
                />
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {isViewMode ? "关闭" : "取消"}
          </Button>
          {!isViewMode && (
            <>
              <Button variant="secondary" onClick={handleSave}>
                保存草稿
              </Button>
              <Button onClick={handleSave}>
                {mode === "create" ? "创建产品" : "保存修改"}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
