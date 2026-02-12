import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Search, Plus, FileEdit, Archive, Factory, Hammer, PackageCheck, Download } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TRANSPORT_MODES, LOAD_TYPES, SERVICE_SCOPES } from "@/lib/constants";
import { BasePricingFields, FinishedGoodsItem, ProcessingItem, RawMaterialItem } from "@/lib/pricingTypes";
import { processingData, rawMaterialData, finishedGoodsData } from "@/lib/extractedData";

// --- Mock Data Removed (Using imported data) ---

export default function ProductPricing() {
  const [activeTab, setActiveTab] = useState("finished-goods");

  // Filtering state (Default to TRUCK, LTL, DOOR-WAREHOUSE as requested)
  const [transportMode, setTransportMode] = useState("TRUCK");
  const [loadType, setLoadType] = useState("LTL");
  const [serviceScope, setServiceScope] = useState("DOOR-CFS");

  // Filter logic
  const filteredFinishedGoodsData = useMemo(() => {
    return finishedGoodsData.filter(item => 
      (!transportMode || item.transportMode === transportMode) &&
      (!loadType || item.loadType === loadType) &&
      (!serviceScope || item.serviceScope === serviceScope)
    );
  }, [transportMode, loadType, serviceScope]);

  const filteredProcessingData = useMemo(() => {
    return processingData.filter(item => 
      (!transportMode || item.transportMode === transportMode) &&
      (!loadType || item.loadType === loadType) &&
      (!serviceScope || item.serviceScope === serviceScope)
    );
  }, [transportMode, loadType, serviceScope]);

  const filteredRawMaterialData = useMemo(() => {
    return rawMaterialData.filter(item => 
      (!transportMode || item.transportMode === transportMode) &&
      (!loadType || item.loadType === loadType) &&
      (!serviceScope || item.serviceScope === serviceScope)
    );
  }, [transportMode, loadType, serviceScope]);

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col gap-2 flex-shrink-0">
        <h1 className="text-3xl font-bold tracking-tight">产品定价</h1>
        <p className="text-muted-foreground">
          三线价格体系：原材料车间（查看来源） → 加工车间（编辑调整） → 成品车间（最终发布）
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 flex flex-col overflow-hidden">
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
        <TabsContent value="raw-materials" className="space-y-4 mt-6 flex-1 flex flex-col overflow-hidden data-[state=inactive]:hidden">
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
          <Card className="flex-1 overflow-hidden flex flex-col">
            <CardHeader className="flex-shrink-0">
              <CardTitle>原材料车间</CardTitle>
              <CardDescription>查看原始价格数据来源（供应商维度），用于追溯和核对。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2000px]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="w-[50px] fixed-left sticky left-0 z-10 bg-muted/50">操作</TableHead>
                        {/* 价格来源 */}
                        <TableHead className="border-r border-border">供应商代码</TableHead>
                        <TableHead className="border-r border-border">供应商简称</TableHead>
                        <TableHead className="border-r border-border">供应商级别</TableHead>
                        <TableHead className="border-r border-border">来源备注</TableHead>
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
                        <TableHead>时效状态</TableHead>
                        <TableHead>有效期</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRawMaterialData.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="sticky left-0 z-10 bg-background border-r">
                            <Button size="sm" variant="secondary" className="h-7 text-xs">选用</Button>
                          </TableCell>
                          {/* 价格来源 */}
                          <TableCell>{item.sourceSupplierCode}</TableCell>
                          <TableCell>{item.sourceSupplierAbbr}</TableCell>
                          <TableCell>{item.sourceSupplierLevel}</TableCell>
                          <TableCell className="border-r">{item.sourceRemark}</TableCell>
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
                          <TableCell>{item.validity}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Processing Workshop --- */}
        <TabsContent value="processing" className="space-y-4 mt-6 flex-1 data-[state=active]:flex flex-col overflow-hidden hidden">
          <div className="flex items-center justify-between flex-shrink-0">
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
          <Card className="flex-1 overflow-hidden flex flex-col">
            <CardHeader className="flex-shrink-0">
              <CardTitle>加工车间</CardTitle>
              <CardDescription>产品经理编辑工作区，支持价格调整（基础价+调整值）和供应链管理。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2800px]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                         <TableHead className="w-[80px] fixed-left sticky left-0 z-10 bg-muted/50 border-r border-border">操作</TableHead>
                        {/* 发布状态 */}
                        <TableHead>状态</TableHead>
                        <TableHead>对内发布</TableHead>
                        <TableHead>对外发布</TableHead>
                        <TableHead className="border-r border-border">发布时间</TableHead>
                        {/* 首选供应链 */}
                        <TableHead>PK-Code</TableHead>
                        <TableHead>供应商代码</TableHead>
                        <TableHead>供应商简称</TableHead>
                        <TableHead>供应商级别</TableHead>
                        <TableHead className="border-r border-border">供应链备注</TableHead>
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
                        {/* 价格信息 (With Adjustments) */}
                        <TableHead className="min-w-[120px]">20'GP (基+调)</TableHead>
                        <TableHead className="min-w-[120px]">40'GP (基+调)</TableHead>
                        <TableHead className="min-w-[120px]">40'HQ (基+调)</TableHead>
                        <TableHead>其他 (基+调)</TableHead>
                        <TableHead>本地费用 (基+调)</TableHead>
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
                        <TableHead>有效期</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProcessingData.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="sticky left-0 z-10 bg-background border-r">
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-6 w-6"><FileEdit className="h-3 w-3" /></Button>
                            </div>
                          </TableCell>
                          {/* 状态 */}
                          <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
                          <TableCell>{item.internalPublishTime || "-"}</TableCell>
                          <TableCell>{item.externalPublishTime || "-"}</TableCell>
                          <TableCell className="border-r">-</TableCell>
                          {/* 供应链 */}
                          <TableCell>{item.pkCode}</TableCell>
                          <TableCell>{item.supplierCode}</TableCell>
                          <TableCell>{item.supplierAbbr}</TableCell>
                          <TableCell>{item.supplierLevel}</TableCell>
                          <TableCell className="border-r">{item.supplyChainRemark}</TableCell>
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
                          <TableCell className="font-mono bg-muted/20">
                            {item.price20GP} <span className="text-orange-600">({item.adj20GP > 0 ? "+" : ""}{item.adj20GP})</span>
                          </TableCell>
                          <TableCell className="font-mono bg-muted/20">
                            {item.price40GP} <span className="text-orange-600">({item.adj40GP > 0 ? "+" : ""}{item.adj40GP})</span>
                          </TableCell>
                          <TableCell className="font-mono bg-muted/20">
                            {item.price40HQ} <span className="text-orange-600">({item.adj40HQ > 0 ? "+" : ""}{item.adj40HQ})</span>
                          </TableCell>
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
                          <TableCell>{item.validity}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- Finished Goods Workshop --- */}
        <TabsContent value="finished-goods" className="space-y-4 mt-6 flex-1 data-[state=active]:flex flex-col overflow-hidden hidden">
          <div className="flex flex-col gap-4 flex-shrink-0">
             {/* Filter Row */}
             <div className="flex flex-wrap items-center gap-4 bg-muted/20 p-3 rounded-md border">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-medium">干线运输:</span>
                   <Select value={transportMode} onValueChange={setTransportMode}>
                      <SelectTrigger className="w-[140px] bg-background">
                        <SelectValue placeholder="选择方式" />
                      </SelectTrigger>
                      <SelectContent>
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
                        <SelectValue placeholder="选择类型" />
                      </SelectTrigger>
                      <SelectContent>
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
                        <SelectValue placeholder="选择区间" />
                      </SelectTrigger>
                      <SelectContent>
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
                  setTransportMode("TRUCK");
                  setLoadType("LTL");
                  setServiceScope("DOOR-WAREHOUSE");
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
          <Card className="flex-1 overflow-hidden flex flex-col">
            <CardHeader className="flex-shrink-0">
              <CardTitle>成品车间</CardTitle>
              <CardDescription>面向业务人员的只读展示界面，呈现最终生效的价格产品。</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full w-full">
                <div className="min-w-[2400px]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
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
                      {filteredFinishedGoodsData.map((item) => (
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
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
