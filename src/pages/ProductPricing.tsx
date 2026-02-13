import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, FileEdit, Archive, Factory, Hammer, PackageCheck, Download, Loader2 } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TRANSPORT_MODES, LOAD_TYPES, SERVICE_SCOPES } from "@/lib/constants";
import { BasePricingFields, FinishedGoodsItem, ProcessingItem, RawMaterialItem } from "@/lib/pricingTypes";
import { pricingService } from "@/services/pricing";

// --- Mock Data Removed (Using service) ---

export default function ProductPricing() {
  const [activeTab, setActiveTab] = useState("finished-goods");

  // Filtering state (Default to empty to show all data)
  const [transportMode, setTransportMode] = useState("");
  const [loadType, setLoadType] = useState("");
  const [serviceScope, setServiceScope] = useState("");

  // Data State
  const [rawMaterialData, setRawMaterialData] = useState<RawMaterialItem[]>([]);
  const [processingData, setProcessingData] = useState<ProcessingItem[]>([]);
  const [finishedGoodsData, setFinishedGoodsData] = useState<FinishedGoodsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch Data Effect
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const data = await pricingService.getPricingData({
          transportMode,
          loadType,
          serviceScope
        });
        setRawMaterialData(data.rawMaterials);
        setProcessingData(data.processing);
        setFinishedGoodsData(data.finishedGoods);
      } catch (error) {
        console.error("Failed to load pricing data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [transportMode, loadType, serviceScope]);

  // Edit Dialog State
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProcessingItem | null>(null);
  const [editForm, setEditForm] = useState({
    adj20GP: "",
    adj40GP: "",
    adj40HQ: "",
    adjPriceOther: "",
  });

  const handleEditClick = (item: ProcessingItem) => {
    setEditingItem(item);
    setEditForm({
      adj20GP: item.adj20GP?.toString() || "0",
      adj40GP: item.adj40GP?.toString() || "0",
      adj40HQ: item.adj40HQ?.toString() || "0",
      adjPriceOther: item.adjPriceOther || "",
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;

    const updatedData = processingData.map(item => 
      item.id === editingItem.id 
        ? { 
            ...item, 
            adj20GP: Number(editForm.adj20GP),
            adj40GP: Number(editForm.adj40GP),
            adj40HQ: Number(editForm.adj40HQ),
            adjPriceOther: editForm.adjPriceOther
          }
        : item
    );
    
    setProcessingData(updatedData);
    setEditDialogOpen(false);
    setEditingItem(null);
  };

  const handleSaveInlineEdit = (id: string, field: keyof ProcessingItem, value: string) => {
    const updatedData = processingData.map(item => {
      if (item.id === id) {
        // Handle number conversions for adjustment fields
        if (field === 'adj20GP' || field === 'adj40GP' || field === 'adj40HQ') {
          return { ...item, [field]: Number(value) };
        }
        return { ...item, [field]: value };
      }
      return item;
    });
    setProcessingData(updatedData);
  };

  // Assign state data to the variables used in JSX
  const filteredFinishedGoodsData = finishedGoodsData;
  const filteredProcessingData = processingData;
  const filteredRawMaterialData = rawMaterialData;

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-8rem)] flex flex-col w-full max-w-full overflow-hidden">
      <div className="flex flex-col gap-2 flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">产品定价</h1>
        <p className="text-muted-foreground">
          三线价格体系：原材料车间（查看来源） → 加工车间（编辑调整） → 成品车间（最终发布）
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 flex flex-col overflow-hidden min-w-0 max-w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[800px] flex-shrink-0">
          <TabsTrigger value="raw-materials" className="flex items-center gap-2">
            <Factory className="h-4 w-4" />
            原材料车间
          </TabsTrigger>
          <TabsTrigger value="processing" className="flex items-center gap-2">
            <Hammer className="h-4 w-4" />
            加工车间
          </TabsTrigger>
          <TabsTrigger value="finished-goods" className="flex items-center gap-2">
            <PackageCheck className="h-4 w-4" />
            成品车间
          </TabsTrigger>
        </TabsList>

        {/* --- Raw Materials Workshop --- */}
        <TabsContent value="raw-materials" className="space-y-4 mt-6 flex-1 flex flex-col overflow-hidden data-[state=inactive]:hidden min-w-0">
          <div className="flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-4">
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索供应商或航线..." className="pl-8" />
              </div>
            </div>
            <Button variant="outline">
              <Plus className="mr-2 h-4 w-4" /> 导入原始报价
            </Button>
          </div>
          <Card className="flex-1 overflow-hidden flex flex-col min-w-0">
            <CardHeader className="flex-shrink-0">
              <CardTitle>原材料车间</CardTitle>
              <CardDescription>查看原始价格数据来源（供应商维度），用于追溯和核对。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2000px]">
                  <Table>
                    <TableHeader className="sticky top-0 z-20 bg-muted">
                      <TableRow className="bg-muted hover:bg-muted">
                        <TableHead className="w-[50px] fixed-left sticky left-0 top-0 z-30 bg-muted border-r border-border">操作</TableHead>
                        {/* 价格来源 */}
                        <TableHead className="min-w-[200px] border-r border-border">供应商信息</TableHead>
                        {/* 承运区间 */}
                        <TableHead>起运国</TableHead>
                        <TableHead>起运港</TableHead>
                        <TableHead>目的国</TableHead>
                        <TableHead className="border-r border-border">目的港</TableHead>
                        {/* 承运人信息 */}
                        <TableHead>联盟</TableHead>
                        <TableHead>船公司</TableHead>
                        <TableHead>航线代码</TableHead>
                        <TableHead className="border-r border-border">船名航次</TableHead>
                        {/* 价格信息 */}
                        <TableHead>20'GP</TableHead>
                        <TableHead>40'GP</TableHead>
                        <TableHead>40'HQ</TableHead>
                        <TableHead>其他</TableHead>
                        <TableHead>本地费用</TableHead>
                        <TableHead className="border-r border-border">价格备注</TableHead>
                        {/* 库存状态 */}
                        <TableHead>库存</TableHead>
                        <TableHead>推荐指数</TableHead>
                        <TableHead className="border-r border-border">库存备注</TableHead>
                        {/* 限制条件 */}
                        <TableHead>接货偏好</TableHead>
                        <TableHead>抬头限制</TableHead>
                        <TableHead>出单限制</TableHead>
                        <TableHead>接货限制</TableHead>
                        <TableHead className="border-r border-border">限制备注</TableHead>
                        {/* 时效性 */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">时效状态</TableHead>
                        <TableHead className="min-w-[80px] border-r border-border whitespace-nowrap">有效期</TableHead>
                        {/* 首选供应链 */}
                        <TableHead className="min-w-[100px] whitespace-nowrap">PK-Code</TableHead>
                        <TableHead className="min-w-[200px] border-r border-border whitespace-nowrap">供应商信息</TableHead>
                        {/* 发布状态 */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">状态</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">对内发布</TableHead>
                        <TableHead className="min-w-[120px] whitespace-nowrap">发布时间</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">对外发布</TableHead>
                        <TableHead className="min-w-[120px] whitespace-nowrap">发布时间</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
  {isLoading ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        <div className="flex items-center justify-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          正在加载数据...
        </div>
      </TableCell>
    </TableRow>
  ) : filteredRawMaterialData.length === 0 ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        暂无数据
      </TableCell>
    </TableRow>
  ) : filteredRawMaterialData.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="sticky left-0 z-10 bg-background border-r">
                            <Button size="sm" variant="secondary" className="h-7 text-xs">选用</Button>
                          </TableCell>
                          {/* 价格来源 */}
                          <TableCell className="border-r">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{item.sourceSupplierAbbr || "-"}</span>
                                {item.sourceSupplierLevel && (
                                  <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                                    {item.sourceSupplierLevel}
                                  </Badge>
                                )}
                              </div>
                              <div className="text-xs text-muted-foreground font-mono">{item.sourceSupplierCode || "-"}</div>
                              {item.sourceRemark && (
                                <div className="text-xs text-muted-foreground truncate max-w-[180px]" title={item.sourceRemark}>
                                  {item.sourceRemark}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          {/* 承运区间 */}
                          <TableCell>{item.originCountry}</TableCell>
                          <TableCell>{item.originPort}</TableCell>
                          <TableCell>{item.destCountry}</TableCell>
                          <TableCell className="border-r">{item.destPort}</TableCell>
                          {/* 承运人 */}
                          <TableCell>{item.alliance}</TableCell>
                          <TableCell>{item.carrier}</TableCell>
                          <TableCell>{item.routeCode}</TableCell>
                          <TableCell className="border-r">{item.vesselVoyage}</TableCell>
                          {/* 价格 */}
                          <TableCell className="font-mono">{item.price20GP}</TableCell>
                          <TableCell className="font-mono">{item.price40GP}</TableCell>
                          <TableCell className="font-mono">{item.price40HQ}</TableCell>
                          <TableCell>{item.priceOther}</TableCell>
                          <TableCell className="font-mono">{item.localCharge}</TableCell>
                          <TableCell className="border-r">{item.priceRemark}</TableCell>
                          {/* 库存 */}
                          <TableCell>{item.inventory}</TableCell>
                          <TableCell>{item.recommendIndex}</TableCell>
                          <TableCell className="border-r">{item.inventoryRemark}</TableCell>
                          {/* 限制 */}
                          <TableCell>{item.acceptancePreference}</TableCell>
                          <TableCell>{item.titleRestriction}</TableCell>
                          <TableCell>{item.issueRestriction}</TableCell>
                          <TableCell>{item.acceptanceRestriction}</TableCell>
                          <TableCell className="border-r">{item.restrictionRemark}</TableCell>
                          {/* 时效 */}
                          <TableCell>{item.timelinessStatus}</TableCell>
                          <TableCell className="border-r">{item.validity}</TableCell>
                          {/* 供应链 */}
                          <TableCell>{item.pkCode}</TableCell>
                          <TableCell className="border-r">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{item.supplierAbbr || "-"}</span>
                                {item.supplierLevel && (
                                  <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                                    {item.supplierLevel}
                                  </Badge>
                                )}
                              </div>
                              <div className="text-xs text-muted-foreground font-mono">{item.supplierCode || "-"}</div>
                              {item.supplyChainRemark && (
                                <div className="text-xs text-muted-foreground truncate max-w-[180px]" title={item.supplyChainRemark}>
                                  {item.supplyChainRemark}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          {/* 发布状态 */}
                          <TableCell>
                            <Badge variant={item.status === 'external_published' ? 'default' : item.status === 'internal_published' ? 'secondary' : 'outline'}>
                              {item.status === 'external_published' ? '已发布' : item.status === 'internal_published' ? '对内发布' : '草稿'}
                            </Badge>
                          </TableCell>
                          <TableCell>{item.status !== 'draft' ? '已发布' : '-'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{item.internalPublishTime}</TableCell>
                          <TableCell>{item.status === 'external_published' ? '已发布' : '-'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{item.externalPublishTime}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Processing Workshop --- */}
        <TabsContent value="processing" className="space-y-4 mt-6 flex-1 data-[state=active]:flex flex-col overflow-hidden hidden min-w-0">
          <div className="flex flex-col gap-4 flex-shrink-0">
             {/* Filter Row */}
             <div className="flex flex-wrap items-center gap-4 bg-muted/20 p-3 rounded-md border">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">干线运输:</span>
                   <Select value={transportMode} onValueChange={setTransportMode}>
                      <SelectTrigger className="w-[140px] bg-background">
                        <SelectValue placeholder="全部方式" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL_MODES">全部方式</SelectItem>
                        {TRANSPORT_MODES.map(mode => (
                          <SelectItem key={mode.code} value={mode.code}>{mode.name}</SelectItem>
                        ))}
                      </SelectContent>
                   </Select>
                </div>
                
                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">拼装类型:</span>
                   <Select value={loadType} onValueChange={setLoadType}>
                      <SelectTrigger className="w-[140px] bg-background">
                        <SelectValue placeholder="全部类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL_LOADS">全部类型</SelectItem>
                        {LOAD_TYPES.map(type => (
                          <SelectItem key={type.code} value={type.code}>{type.name}</SelectItem>
                        ))}
                      </SelectContent>
                   </Select>
                </div>

                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">服务范围:</span>
                   <Select value={serviceScope} onValueChange={setServiceScope}>
                      <SelectTrigger className="w-[180px] bg-background">
                        <SelectValue placeholder="全部范围" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL_SCOPES">全部范围</SelectItem>
                        <SelectGroup>
                          <SelectLabel>跨境服务</SelectLabel>
                          {SERVICE_SCOPES[0].items.map(scope => (
                            <SelectItem key={scope.code} value={scope.code}>{scope.name}</SelectItem>
                          ))}
                        </SelectGroup>
                        <SelectGroup>
                          <SelectLabel>本国服务</SelectLabel>
                          {SERVICE_SCOPES[1].items.map(scope => (
                            <SelectItem key={scope.code} value={scope.code}>{scope.name}</SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                   </Select>
                </div>
             </div>

             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="搜索草稿..." className="pl-8" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">对内发布</Button>
                  <Button>对外发布</Button>
                </div>
             </div>
          </div>
          <Card className="flex-1 overflow-hidden flex flex-col min-w-0">
            <CardHeader className="flex-shrink-0">
              <CardTitle>加工车间</CardTitle>
              <CardDescription>产品经理编辑工作区，支持价格调整（基础价+调整值）和供应链管理。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2400px]">
                  <Table>
                    <TableHeader className="sticky top-0 z-20 bg-muted">
                      <TableRow className="bg-muted hover:bg-muted">
                        {/* 承运区间 */}
                        <TableHead className="min-w-[70px] whitespace-nowrap">起运国</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">起运港</TableHead>
                        <TableHead className="min-w-[70px] whitespace-nowrap">目的国</TableHead>
                        <TableHead className="min-w-[80px] border-r border-border whitespace-nowrap">目的港</TableHead>
                        {/* 承运人信息 */}
                        <TableHead className="min-w-[70px] whitespace-nowrap">联盟</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">船公司</TableHead>
                        <TableHead className="min-w-[90px] whitespace-nowrap">航线代码</TableHead>
                        <TableHead className="min-w-[100px] border-r border-border whitespace-nowrap">船名航次</TableHead>
                        {/* 价格信息 (With Adjustments) */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">20'GP</TableHead>
                        <TableHead className="min-w-[60px] whitespace-nowrap text-orange-600 bg-orange-50/30">调整</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">40'GP</TableHead>
                        <TableHead className="min-w-[60px] whitespace-nowrap text-orange-600 bg-orange-50/30">调整</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">40'HQ</TableHead>
                        <TableHead className="min-w-[60px] whitespace-nowrap text-orange-600 bg-orange-50/30">调整</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">其他</TableHead>
                        <TableHead className="min-w-[60px] whitespace-nowrap text-orange-600 bg-orange-50/30">调整</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">本地费用</TableHead>
                        <TableHead className="min-w-[90px] border-r border-border whitespace-nowrap">价格备注</TableHead>
                        {/* 库存状态 */}
                        <TableHead className="min-w-[60px] whitespace-nowrap">库存</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">推荐指数</TableHead>
                        <TableHead className="min-w-[80px] border-r border-border whitespace-nowrap">库存备注</TableHead>
                        {/* 限制条件 */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">接货偏好</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">抬头限制</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">出单限制</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">接货限制</TableHead>
                        <TableHead className="min-w-[80px] border-r border-border whitespace-nowrap">限制备注</TableHead>
                        {/* 时效性 */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">时效状态</TableHead>
                        <TableHead className="min-w-[80px] border-r border-border whitespace-nowrap">有效期</TableHead>
                        {/* 首选供应链 */}
                        <TableHead className="min-w-[100px] whitespace-nowrap">PK-Code</TableHead>
                        <TableHead className="min-w-[200px] border-r border-border whitespace-nowrap">供应商信息</TableHead>
                        {/* 发布状态 */}
                        <TableHead className="min-w-[80px] whitespace-nowrap">状态</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">对内发布</TableHead>
                        <TableHead className="min-w-[120px] whitespace-nowrap">发布时间</TableHead>
                        <TableHead className="min-w-[80px] whitespace-nowrap">对外发布</TableHead>
                        <TableHead className="min-w-[120px] whitespace-nowrap">发布时间</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
  {isLoading ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        <div className="flex items-center justify-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          正在加载数据...
        </div>
      </TableCell>
    </TableRow>
  ) : filteredProcessingData.length === 0 ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        暂无数据
      </TableCell>
    </TableRow>
  ) : filteredProcessingData.map((item) => (
                        <TableRow key={item.id}>
                          {/* 承运区间 */}
                          <TableCell>{item.originCountry}</TableCell>
                          <TableCell>{item.originPort}</TableCell>
                          <TableCell>{item.destCountry}</TableCell>
                          <TableCell className="border-r">{item.destPort}</TableCell>
                          {/* 承运人 */}
                          <TableCell>{item.alliance}</TableCell>
                          <TableCell>{item.carrier}</TableCell>
                          <TableCell>{item.routeCode}</TableCell>
                          <TableCell className="border-r">{item.vesselVoyage}</TableCell>
                          {/* 价格调整 */}
                          <TableCell className="font-mono">{item.price20GP}</TableCell>
                          <TableCell className="font-mono bg-orange-50/30 p-0">
                            <Input 
                              type="number"
                              className="h-8 w-16 border-0 bg-transparent text-center text-orange-600 focus-visible:ring-1 focus-visible:ring-orange-500 p-0"
                              defaultValue={item.adj20GP || ""}
                              placeholder="-"
                              onBlur={(e) => handleSaveInlineEdit(item.id, 'adj20GP', e.target.value)}
                            />
                          </TableCell>
                          
                          <TableCell className="font-mono">{item.price40GP}</TableCell>
                          <TableCell className="font-mono bg-orange-50/30 p-0">
                            <Input 
                              type="number"
                              className="h-8 w-16 border-0 bg-transparent text-center text-orange-600 focus-visible:ring-1 focus-visible:ring-orange-500 p-0"
                              defaultValue={item.adj40GP || ""}
                              placeholder="-"
                              onBlur={(e) => handleSaveInlineEdit(item.id, 'adj40GP', e.target.value)}
                            />
                          </TableCell>
                          
                          <TableCell className="font-mono">{item.price40HQ}</TableCell>
                          <TableCell className="font-mono bg-orange-50/30 p-0">
                            <Input 
                              type="number"
                              className="h-8 w-16 border-0 bg-transparent text-center text-orange-600 focus-visible:ring-1 focus-visible:ring-orange-500 p-0"
                              defaultValue={item.adj40HQ || ""}
                              placeholder="-"
                              onBlur={(e) => handleSaveInlineEdit(item.id, 'adj40HQ', e.target.value)}
                            />
                          </TableCell>
                          
                          <TableCell>{item.priceOther}</TableCell>
                          <TableCell className="bg-orange-50/30 p-0">
                            <Input 
                              className="h-8 w-16 border-0 bg-transparent text-center text-orange-600 focus-visible:ring-1 focus-visible:ring-orange-500 p-0"
                              defaultValue={item.adjPriceOther || ""}
                              placeholder="-"
                              onBlur={(e) => handleSaveInlineEdit(item.id, 'adjPriceOther', e.target.value)}
                            />
                          </TableCell>
                          
                          <TableCell className="font-mono">{item.localCharge}</TableCell>
                          <TableCell className="border-r">{item.priceRemark}</TableCell>
                          {/* 库存 */}
                          <TableCell>{item.inventory}</TableCell>
                          <TableCell>{item.recommendIndex}</TableCell>
                          <TableCell className="border-r">{item.inventoryRemark}</TableCell>
                          {/* 限制 */}
                          <TableCell>{item.acceptancePreference}</TableCell>
                          <TableCell>{item.titleRestriction}</TableCell>
                          <TableCell>{item.issueRestriction}</TableCell>
                          <TableCell>{item.acceptanceRestriction}</TableCell>
                          <TableCell className="border-r">{item.restrictionRemark}</TableCell>
                          {/* 时效 */}
                          <TableCell>{item.timelinessStatus}</TableCell>
                          <TableCell className="border-r">{item.validity}</TableCell>
                          {/* 供应链 */}
                          <TableCell>{item.pkCode}</TableCell>
                          <TableCell className="border-r">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{item.supplierAbbr || "-"}</span>
                                {item.supplierLevel && (
                                  <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                                    {item.supplierLevel}
                                  </Badge>
                                )}
                              </div>
                              <div className="text-xs text-muted-foreground font-mono">{item.supplierCode || "-"}</div>
                              {item.supplyChainRemark && (
                                <div className="text-xs text-muted-foreground truncate max-w-[180px]" title={item.supplyChainRemark}>
                                  {item.supplyChainRemark}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          {/* 发布状态 */}
                          <TableCell>
                            <Badge variant={item.status === 'external_published' ? 'default' : item.status === 'internal_published' ? 'secondary' : 'outline'}>
                              {item.status === 'external_published' ? '已发布' : item.status === 'internal_published' ? '对内发布' : '草稿'}
                            </Badge>
                          </TableCell>
                          <TableCell>{item.status !== 'draft' ? '已发布' : '-'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{item.internalPublishTime}</TableCell>
                          <TableCell>{item.status === 'external_published' ? '已发布' : '-'}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{item.externalPublishTime}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Finished Goods Workshop --- */}
        <TabsContent value="finished-goods" className="space-y-4 mt-6 flex-1 data-[state=active]:flex flex-col overflow-hidden hidden min-w-0">
          <div className="flex flex-col gap-4 flex-shrink-0">
             {/* Filter Row */}
             <div className="flex flex-wrap items-center gap-4 bg-muted/20 p-3 rounded-md border">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">干线运输:</span>
                   <Select value={transportMode} onValueChange={setTransportMode}>
                      <SelectTrigger className="w-[140px] bg-background">
                        <SelectValue placeholder="全部方式" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL_MODES">全部方式</SelectItem>
                        {TRANSPORT_MODES.map(mode => (
                          <SelectItem key={mode.code} value={mode.code}>{mode.name}</SelectItem>
                        ))}
                      </SelectContent>
                   </Select>
                </div>
                
                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">拼装类型:</span>
                   <Select value={loadType} onValueChange={setLoadType}>
                      <SelectTrigger className="w-[140px] bg-background">
                        <SelectValue placeholder="全部类型" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="ALL_LOADS">全部类型</SelectItem>
                         {LOAD_TYPES.map(type => (
                           <SelectItem key={type.code} value={type.code}>{type.name}</SelectItem>
                         ))}
                      </SelectContent>
                   </Select>
                </div>

                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">服务区间:</span>
                   <Select value={serviceScope} onValueChange={setServiceScope}>
                      <SelectTrigger className="w-[160px] bg-background">
                        <SelectValue placeholder="全部区间" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="ALL_SCOPES">全部区间</SelectItem>
                         {SERVICE_SCOPES.map(category => (
                            <SelectGroup key={category.name}>
                              <SelectLabel>{category.name}</SelectLabel>
                              {category.items.map(item => (
                                <SelectItem key={item.code} value={item.code}>{item.name}</SelectItem>
                              ))}
                            </SelectGroup>
                         ))}
                      </SelectContent>
                   </Select>
                </div>
                
                <Button variant="ghost" size="sm" onClick={() => {
                  setTransportMode("");
                  setLoadType("");
                  setServiceScope("");
                }} className="ml-auto">
                  重置筛选
                </Button>
             </div>

             <div className="flex items-center justify-between">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="搜索生效价格..." className="pl-8" />
                </div>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" /> 导出价目表
                </Button>
             </div>
          </div>
          <Card className="flex-1 overflow-hidden flex flex-col min-w-0">
            <CardHeader className="flex-shrink-0">
              <CardTitle>成品车间</CardTitle>
              <CardDescription>面向业务人员的只读展示界面，呈现最终生效的价格产品。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2400px]">
                  <Table>
                    <TableHeader className="sticky top-0 z-20 bg-muted">
                      <TableRow className="bg-muted hover:bg-muted">
                        {/* 承运区间 */}
                        <TableHead className="w-[80px]">起运国</TableHead>
                        <TableHead className="w-[80px]">起运港</TableHead>
                        <TableHead className="w-[80px]">目的国</TableHead>
                        <TableHead className="w-[80px] border-r border-border">目的港</TableHead>
                        {/* 承运人信息 */}
                        <TableHead>联盟</TableHead>
                        <TableHead>船公司</TableHead>
                        <TableHead>航线代码</TableHead>
                        <TableHead className="border-r border-border">船名航次</TableHead>
                        {/* 价格信息 */}
                        <TableHead>20'GP</TableHead>
                        <TableHead>40'GP</TableHead>
                        <TableHead>40'HQ</TableHead>
                        <TableHead>其他</TableHead>
                        <TableHead>本地费用</TableHead>
                        <TableHead className="border-r border-border">价格备注</TableHead>
                        {/* 库存状态 */}
                        <TableHead>库存</TableHead>
                        <TableHead>推荐指数</TableHead>
                        <TableHead className="border-r border-border">库存备注</TableHead>
                        {/* 限制条件 */}
                        <TableHead>接货偏好</TableHead>
                        <TableHead>抬头限制</TableHead>
                        <TableHead>出单限制</TableHead>
                        <TableHead>接货限制</TableHead>
                        <TableHead className="border-r border-border">限制备注</TableHead>
                        {/* 时效性 */}
                        <TableHead>时效状态</TableHead>
                        <TableHead className="border-r border-border">有效期</TableHead>
                        {/* 产品归属 */}
                        <TableHead>运营Owner</TableHead>
                        <TableHead>产品Owner</TableHead>
                        <TableHead>更新时间</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
  {isLoading ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        <div className="flex items-center justify-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          正在加载数据...
        </div>
      </TableCell>
    </TableRow>
  ) : filteredFinishedGoodsData.length === 0 ? (
    <TableRow>
      <TableCell colSpan={24} className="h-24 text-center">
        暂无数据
      </TableCell>
    </TableRow>
  ) : filteredFinishedGoodsData.map((item) => (
                        <TableRow key={item.id}>
                          {/* 承运区间 */}
                          <TableCell>{item.originCountry}</TableCell>
                          <TableCell>{item.originPort}</TableCell>
                          <TableCell>{item.destCountry}</TableCell>
                          <TableCell className="border-r">{item.destPort}</TableCell>
                          {/* 承运人 */}
                          <TableCell>{item.alliance}</TableCell>
                          <TableCell>{item.carrier}</TableCell>
                          <TableCell>{item.routeCode}</TableCell>
                          <TableCell className="border-r">{item.vesselVoyage}</TableCell>
                          {/* 价格 */}
                          <TableCell className="font-mono font-bold">{item.price20GP}</TableCell>
                          <TableCell className="font-mono font-bold">{item.price40GP}</TableCell>
                          <TableCell className="font-mono font-bold">{item.price40HQ}</TableCell>
                          <TableCell>{item.priceOther}</TableCell>
                          <TableCell className="font-mono">{item.localCharge}</TableCell>
                          <TableCell className="border-r max-w-[150px] truncate" title={item.priceRemark}>{item.priceRemark}</TableCell>
                          {/* 库存 */}
                          <TableCell>
                            <Badge variant={item.inventory > 20 ? "secondary" : "destructive"}>{item.inventory}</Badge>
                          </TableCell>
                          <TableCell>{item.recommendIndex}</TableCell>
                          <TableCell className="border-r">{item.inventoryRemark}</TableCell>
                          {/* 限制 */}
                          <TableCell>{item.acceptancePreference}</TableCell>
                          <TableCell>{item.titleRestriction}</TableCell>
                          <TableCell>{item.issueRestriction}</TableCell>
                          <TableCell>{item.acceptanceRestriction}</TableCell>
                          <TableCell className="border-r max-w-[150px] truncate" title={item.restrictionRemark}>{item.restrictionRemark}</TableCell>
                          {/* 时效 */}
                          <TableCell>
                             <Badge variant="outline">{item.timelinessStatus}</Badge>
                          </TableCell>
                          <TableCell className="border-r">{item.validity}</TableCell>
                          {/* 归属 */}
                          <TableCell>{item.opsOwner}</TableCell>
                          <TableCell>{item.productOwner}</TableCell>
                          <TableCell className="text-muted-foreground text-xs">{item.updateTime}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>编辑价格调整</DialogTitle>
            <DialogDescription>
              对 {editingItem?.originPort} - {editingItem?.destPort} ({editingItem?.carrier}) 的价格进行调整。
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="adj20GP" className="text-right">
                20'GP 调整
              </Label>
              <Input
                id="adj20GP"
                type="number"
                value={editForm.adj20GP}
                onChange={(e) => setEditForm({ ...editForm, adj20GP: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="adj40GP" className="text-right">
                40'GP 调整
              </Label>
              <Input
                id="adj40GP"
                type="number"
                value={editForm.adj40GP}
                onChange={(e) => setEditForm({ ...editForm, adj40GP: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="adj40HQ" className="text-right">
                40'HQ 调整
              </Label>
              <Input
                id="adj40HQ"
                type="number"
                value={editForm.adj40HQ}
                onChange={(e) => setEditForm({ ...editForm, adj40HQ: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="adjPriceOther" className="text-right">
                其他调整
              </Label>
              <Input
                id="adjPriceOther"
                value={editForm.adjPriceOther}
                onChange={(e) => setEditForm({ ...editForm, adjPriceOther: e.target.value })}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>取消</Button>
            <Button onClick={handleSaveEdit}>保存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
