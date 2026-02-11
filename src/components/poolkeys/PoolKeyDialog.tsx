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
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Layers, 
  Users, 
  Package, 
  DollarSign,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  REGIONS,
  TRANSPORT_MODES,
  LOAD_TYPES,
  DELIVERY_NODES,
  HAZ_TYPES,
  POOL_KEY_TYPES,
} from "@/lib/constants";

export interface VendorAllocation {
  vendorId: string;
  vendorName: string;
  allocation: number;
  baseCost: string;
  status: "active" | "backup" | "suspended";
  performance: {
    otd: number;
    errorRate: number;
  };
}

export interface PoolKeyData {
  id?: string;
  poolKey: string;
  poolKeyType: "LCL_POOL" | "FCL_BATCH";
  region: string;
  mainLeg: string;
  loadForm: string;
  deliveryMode: string;
  hazType: string;
  status: "active" | "inactive";
  effectiveDate: string;
  expiryDate?: string;
  standardCost: string;
  capacity: {
    total: number;
    allocated: number;
    available: number;
    unit: string;
  };
  vendors: VendorAllocation[];
  linkedProducts: string[];
}

interface PoolKeyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit" | "view";
  poolKey?: PoolKeyData;
  onSave?: (poolKey: PoolKeyData) => void;
}

const initialPoolKey: PoolKeyData = {
  poolKey: "",
  poolKeyType: "LCL_POOL",
  region: "EU",
  mainLeg: "SEA",
  loadForm: "LCL",
  deliveryMode: "WH",
  hazType: "GEN",
  status: "active",
  effectiveDate: "2024-01-15",
  standardCost: "$2,800/CBM",
  capacity: {
    total: 500,
    allocated: 320,
    available: 180,
    unit: "CBM",
  },
  vendors: [
    {
      vendorId: "V001",
      vendorName: "COSCO直营",
      allocation: 50,
      baseCost: "$2,700/CBM",
      status: "active",
      performance: { otd: 98.5, errorRate: 0.5 },
    },
    {
      vendorId: "V002",
      vendorName: "EMC代理",
      allocation: 30,
      baseCost: "$2,800/CBM",
      status: "active",
      performance: { otd: 96.2, errorRate: 1.2 },
    },
    {
      vendorId: "V003",
      vendorName: "CMA备选",
      allocation: 20,
      baseCost: "$2,900/CBM",
      status: "backup",
      performance: { otd: 95.0, errorRate: 1.5 },
    },
  ],
  linkedProducts: ["PC-CN-DE-SEA-LCL-DOOR", "PC-CN-FR-SEA-LCL-WH"],
};

const statusConfig = {
  active: { label: "活跃", className: "bg-success/10 text-success", icon: CheckCircle2 },
  inactive: { label: "停用", className: "bg-muted text-muted-foreground", icon: Clock },
};

const vendorStatusConfig = {
  active: { label: "主供", className: "bg-success/10 text-success" },
  backup: { label: "备选", className: "bg-warning/10 text-warning" },
  suspended: { label: "暂停", className: "bg-destructive/10 text-destructive" },
};

const typeLabels = {
  LCL_POOL: "LCL动态池",
  FCL_BATCH: "FCL固定批次",
};

export function PoolKeyDialog({ open, onOpenChange, mode, poolKey, onSave }: PoolKeyDialogProps) {
  const [formData, setFormData] = useState<PoolKeyData>(poolKey || initialPoolKey);
  const [activeTab, setActiveTab] = useState("basic");

  const isViewMode = mode === "view";
  const title = mode === "create" ? "新建PoolKey" : mode === "edit" ? "编辑PoolKey" : "PoolKey详情";
  const StatusIcon = statusConfig[formData.status].icon;

  const capacityUsagePercent = (formData.capacity.allocated / formData.capacity.total) * 100;

  const handleSave = () => {
    onSave?.(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Layers className="h-5 w-5 text-accent" />
            </div>
            <div className="flex-1">
              <DialogTitle className="flex items-center gap-2">
                {title}
                {mode !== "create" && (
                  <>
                    <Badge variant="outline" className={statusConfig[formData.status].className}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusConfig[formData.status].label}
                    </Badge>
                    <Badge variant="secondary">
                      {typeLabels[formData.poolKeyType]}
                    </Badge>
                  </>
                )}
              </DialogTitle>
              <DialogDescription>
                {mode === "create" ? "创建新的资源池编码" : formData.poolKey}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">基础信息</TabsTrigger>
            <TabsTrigger value="vendors">供应商配置</TabsTrigger>
            <TabsTrigger value="capacity">库存与配额</TabsTrigger>
            <TabsTrigger value="links">关联关系</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="basic" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="poolKey">PoolKey编码</Label>
                  <Input
                    id="poolKey"
                    value={formData.poolKey}
                    onChange={(e) => setFormData({ ...formData, poolKey: e.target.value })}
                    placeholder="如：PK-EU-SEA-LCL-WH-B2B-STD-GEN"
                    disabled={isViewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>PoolKey类型</Label>
                  <Select
                    value={formData.poolKeyType}
                    onValueChange={(v: any) => setFormData({ ...formData, poolKeyType: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LCL_POOL">LCL动态池</SelectItem>
                      <SelectItem value="FCL_BATCH">FCL固定批次</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>区域</Label>
                  <Select
                    value={formData.region}
                    onValueChange={(v) => setFormData({ ...formData, region: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {REGIONS.map((region) => (
                        <SelectItem key={region.code} value={region.code}>
                          {region.name} ({region.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>干线方式</Label>
                  <Select
                    value={formData.mainLeg}
                    onValueChange={(v) => setFormData({ ...formData, mainLeg: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TRANSPORT_MODES.map((mode) => (
                        <SelectItem key={mode.code} value={mode.code}>
                          {mode.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>装载形态</Label>
                  <Select
                    value={formData.loadForm}
                    onValueChange={(v) => setFormData({ ...formData, loadForm: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {LOAD_TYPES.map((type) => (
                        <SelectItem key={type.code} value={type.code}>
                          {type.name} ({type.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>交付方式</Label>
                  <Select
                    value={formData.deliveryMode}
                    onValueChange={(v) => setFormData({ ...formData, deliveryMode: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DELIVERY_NODES.map((node) => (
                        <SelectItem key={node.code} value={node.code}>
                          {node.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>货物类型</Label>
                  <Select
                    value={formData.hazType}
                    onValueChange={(v) => setFormData({ ...formData, hazType: v })}
                    disabled={isViewMode}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HAZ_TYPES.map((haz) => (
                        <SelectItem key={haz.code} value={haz.code}>
                          {haz.name} ({haz.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>标准成本</Label>
                  <Input
                    value={formData.standardCost}
                    onChange={(e) => setFormData({ ...formData, standardCost: e.target.value })}
                    placeholder="如：$2,800/CBM"
                    disabled={isViewMode}
                  />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>生效日期</Label>
                  <Input
                    type="date"
                    value={formData.effectiveDate}
                    onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                    disabled={isViewMode}
                  />
                </div>
                <div className="space-y-2">
                  <Label>失效日期 (FCL批次必填)</Label>
                  <Input
                    type="date"
                    value={formData.expiryDate || ""}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    disabled={isViewMode}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="vendors" className="mt-0 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      供应商列表 (Vendor List)
                    </CardTitle>
                    {!isViewMode && (
                      <Button variant="outline" size="sm" className="gap-1">
                        <Plus className="h-4 w-4" />
                        添加供应商
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>供应商</TableHead>
                        <TableHead>配额</TableHead>
                        <TableHead>底价</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead>OTD</TableHead>
                        <TableHead>差错率</TableHead>
                        {!isViewMode && <TableHead className="text-right">操作</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {formData.vendors.map((vendor) => (
                        <TableRow key={vendor.vendorId}>
                          <TableCell className="font-medium">{vendor.vendorName}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={vendor.allocation} className="w-16 h-2" />
                              <span className="text-sm">{vendor.allocation}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-accent font-medium">{vendor.baseCost}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={vendorStatusConfig[vendor.status].className}>
                              {vendorStatusConfig[vendor.status].label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className={cn(
                              "font-medium",
                              vendor.performance.otd >= 98 ? "text-success" : 
                              vendor.performance.otd >= 95 ? "text-warning" : "text-destructive"
                            )}>
                              {vendor.performance.otd}%
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className={cn(
                              "font-medium",
                              vendor.performance.errorRate <= 1 ? "text-success" : 
                              vendor.performance.errorRate <= 2 ? "text-warning" : "text-destructive"
                            )}>
                              {vendor.performance.errorRate}%
                            </span>
                          </TableCell>
                          {!isViewMode && (
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                <Button variant="ghost" size="icon">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    主备切换规则
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="list-disc list-inside space-y-1">
                    <li>主供OTD低于95%时，自动启用备选供应商</li>
                    <li>旺季期间可手动调整配额比例</li>
                    <li>供应商暂停后，配额自动分配给其他活跃供应商</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="capacity" className="mt-0 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">总库存</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formData.capacity.total} {formData.capacity.unit}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">已分配</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-warning">
                      {formData.capacity.allocated} {formData.capacity.unit}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">可用库存</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-success">
                      {formData.capacity.available} {formData.capacity.unit}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    库存使用情况
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>使用率</span>
                      <span className={cn(
                        "font-medium",
                        capacityUsagePercent > 90 ? "text-destructive" :
                        capacityUsagePercent > 70 ? "text-warning" : "text-success"
                      )}>
                        {capacityUsagePercent.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={capacityUsagePercent} className="h-3" />
                  </div>
                  
                  <Separator />

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">配额分配明细</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span>B2B产品中心</span>
                        <span className="font-medium">200 CBM</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span>B2C产品中心</span>
                        <span className="font-medium">100 CBM</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted/50 rounded">
                        <span>公共池</span>
                        <span className="font-medium">20 CBM</span>
                      </div>
                      <div className="flex justify-between p-2 bg-accent/10 rounded">
                        <span className="text-accent">可用</span>
                        <span className="font-medium text-accent">180 CBM</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="links" className="mt-0 space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    关联产品 (Linked Products)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {formData.linkedProducts.map((product) => (
                    <div key={product} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span className="font-mono text-sm">{product}</span>
                      <Badge variant="outline">引用中</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    价格层级引用
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span>L1 核心成本</span>
                      <span className="font-medium text-accent">$2,700/CBM</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span>L2 内部结算价</span>
                      <span className="font-medium text-accent">$2,900/CBM</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                      <span>L3 刊例价</span>
                      <span className="font-medium text-accent">$3,200/CBM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                {mode === "create" ? "创建PoolKey" : "保存修改"}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
