import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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

// --- Types based on "Three-Line Pricing System" ---

// Base fields shared across all workshops
interface BasePricingFields {
  id: string;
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
interface FinishedGoodsItem extends BasePricingFields {}

// 2. Processing Workshop (Draft Box)
interface ProcessingItem extends BasePricingFields {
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
interface RawMaterialItem extends BasePricingFields {
  // 价钱来源
  sourceSupplierCode: string;
  sourceSupplierAbbr: string;
  sourceSupplierLevel: string;
  sourceRemark: string;
}

// --- Mock Data ---

const finishedGoodsData: FinishedGoodsItem[] = [
  {
    id: "FG-001",
    originCountry: "CN", originPort: "SHA", destCountry: "US", destPort: "LAX",
    alliance: "OA", carrier: "COSCO", routeCode: "AAC2", vesselVoyage: "V.001W",
    price20GP: 1500, price40GP: 2200, price40HQ: 2250, priceOther: "-", localCharge: 150, priceRemark: "含LSS",
    inventory: 50, recommendIndex: 5, inventoryRemark: "舱位充足",
    acceptancePreference: "普货优先", titleRestriction: "无", issueRestriction: "无", acceptanceRestriction: "限重20T", restrictionRemark: "",
    timelinessStatus: "正常", validity: "2024-03-31",
    opsOwner: "张三", productOwner: "李四", updateTime: "2024-02-10 10:00",
  },
  {
    id: "FG-002",
    originCountry: "CN", originPort: "NGB", destCountry: "DE", destPort: "HAM",
    alliance: "THE", carrier: "Hapag", routeCode: "FE2", vesselVoyage: "V.003E",
    price20GP: 1200, price40GP: 1800, price40HQ: 1850, priceOther: "-", localCharge: 120, priceRemark: "特价",
    inventory: 10, recommendIndex: 3, inventoryRemark: "爆舱",
    acceptancePreference: "拒接危险品", titleRestriction: "需提供保函", issueRestriction: "SWB", acceptanceRestriction: "无", restrictionRemark: "需提前订舱",
    timelinessStatus: "延误", validity: "2024-03-15",
    opsOwner: "王五", productOwner: "赵六", updateTime: "2024-02-09 15:30",
  }
];

const processingData: ProcessingItem[] = [
  {
    id: "PR-001",
    originCountry: "CN", originPort: "SZX", destCountry: "US", destPort: "LGB",
    alliance: "2M", carrier: "MSC", routeCode: "Lion", vesselVoyage: "V.005W",
    price20GP: 1400, price40GP: 2100, price40HQ: 2150, priceOther: "-", localCharge: 150, priceRemark: "",
    inventory: 30, recommendIndex: 4, inventoryRemark: "",
    acceptancePreference: "一般", titleRestriction: "无", issueRestriction: "无", acceptanceRestriction: "无", restrictionRemark: "",
    timelinessStatus: "正常", validity: "2024-04-15",
    opsOwner: "张三", productOwner: "李四", updateTime: "2024-02-10 11:00",
    // Adjustments
    adj20GP: 50, adj40GP: 100, adj40HQ: 100, adjPriceOther: "", adjLocalCharge: 0,
    // Supply Chain
    pkCode: "PK-001", supplierCode: "SUP-001", supplierAbbr: "MSC-SZX", supplierLevel: "A", supplyChainRemark: "核心代理",
    // Status
    status: "draft",
  }
];

const rawMaterialData: RawMaterialItem[] = [
  {
    id: "RM-001",
    originCountry: "CN", originPort: "SHA", destCountry: "US", destPort: "LAX",
    alliance: "OA", carrier: "COSCO", routeCode: "AAC2", vesselVoyage: "V.001W",
    price20GP: 1400, price40GP: 2000, price40HQ: 2050, priceOther: "-", localCharge: 150, priceRemark: "原始报价",
    inventory: 100, recommendIndex: 0, inventoryRemark: "",
    acceptancePreference: "无", titleRestriction: "无", issueRestriction: "无", acceptanceRestriction: "无", restrictionRemark: "",
    timelinessStatus: "正常", validity: "2024-03-31",
    opsOwner: "-", productOwner: "-", updateTime: "2024-02-08 09:00",
    // Source
    sourceSupplierCode: "SUP-COSCO", sourceSupplierAbbr: "COSCO", sourceSupplierLevel: "Strategic", sourceRemark: "API直连",
  }
];

export default function ProductPricing() {
  const [activeTab, setActiveTab] = useState("finished-goods");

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
                      {rawMaterialData.map((item) => (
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
                      {processingData.map((item) => (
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
          <div className="flex items-center justify-between flex-shrink-0">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索生效价格..." className="pl-8" />
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> 导出价目表
            </Button>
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
                      {finishedGoodsData.map((item) => (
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
