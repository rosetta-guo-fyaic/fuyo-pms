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
import { Search, Plus, FileEdit, Archive, CheckCircle2, AlertCircle, Coins, Scale } from "lucide-react";

// Mock Data for Standard Prices
const standardPrices = [
  {
    id: "SP-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    currency: "USD",
    unit: "CBM",
    publicRate: 150.00,
    floorPrice: 135.00,
    status: "active",
    validFrom: "2024-01-01",
    validTo: "2024-03-31",
  },
  {
    id: "SP-002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    currency: "CNY",
    unit: "KGS",
    publicRate: 12.50,
    floorPrice: 10.00,
    status: "active",
    validFrom: "2024-01-01",
    validTo: "2024-06-30",
  },
];

const draftPrices = [
  {
    id: "DP-001",
    productCode: "TR-SZX-SIN-AIR-EXP-DDU-S",
    currency: "USD",
    unit: "KG",
    publicRate: 4.50,
    floorPrice: 4.00,
    status: "draft",
    type: "New Release", // 新发布
    updatedAt: "2024-02-10",
  },
  {
    id: "DP-002",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    currency: "USD",
    unit: "CBM",
    publicRate: 155.00,
    floorPrice: 140.00,
    status: "pending_approval",
    type: "Adjustment", // 调价
    updatedAt: "2024-02-09",
  },
];

// Mock Data for Cost Prices
const costPrices = [
  {
    id: "CP-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    source: "External Carrier (COSCO)",
    type: "Contract Rate",
    price: 100.00,
    currency: "USD",
    unit: "CBM",
    validPeriod: "2024 Q1",
  },
  {
    id: "CP-002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    source: "Internal (East China Logistics)",
    type: "Transfer Price",
    price: 8.00,
    currency: "CNY",
    unit: "KGS",
    validPeriod: "2024 H1",
  },
];

// Mock Data for Surcharges
const surcharges = [
  {
    id: "SC-001",
    name: "Fuel Surcharge (BAF)",
    code: "BAF",
    amount: 15.00,
    unit: "CBM",
    currency: "USD",
    mode: "Plus", // 额外加收
    status: "active",
  },
  {
    id: "SC-002",
    name: "Peak Season Surcharge (PSS)",
    code: "PSS",
    amount: 50.00,
    unit: "TEU",
    currency: "USD",
    mode: "All-in", // 包含在运费中
    status: "active",
  },
];

export default function ProductPricing() {
  const [activeTab, setActiveTab] = useState("standard");
  const [standardSubTab, setStandardSubTab] = useState("active");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">产品定价</h1>
        <p className="text-muted-foreground">
          PM 价格工作台：管理标准价、成本价及附加费策略
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[600px]">
          <TabsTrigger value="standard">标准价管理</TabsTrigger>
          <TabsTrigger value="cost">成本价管理</TabsTrigger>
          <TabsTrigger value="surcharges">附加费管理</TabsTrigger>
        </TabsList>

        {/* Standard Price Tab */}
        <TabsContent value="standard" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="flex bg-muted rounded-lg p-1">
                <Button 
                  variant={standardSubTab === "active" ? "secondary" : "ghost"} 
                  size="sm" 
                  onClick={() => setStandardSubTab("active")}
                >
                  生效价格
                </Button>
                <Button 
                  variant={standardSubTab === "draft" ? "secondary" : "ghost"} 
                  size="sm" 
                  onClick={() => setStandardSubTab("draft")}
                >
                  运价草稿箱
                  <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-[10px]">2</Badge>
                </Button>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索产品编码..." className="pl-8" />
              </div>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> 发布新价格
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              {standardSubTab === "active" ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>产品编码</TableHead>
                      <TableHead>币种</TableHead>
                      <TableHead>单位</TableHead>
                      <TableHead>刊例价 (Public Rate)</TableHead>
                      <TableHead>底价 (Floor Price)</TableHead>
                      <TableHead>有效期</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {standardPrices.map((price) => (
                      <TableRow key={price.id}>
                        <TableCell className="font-medium">{price.productCode}</TableCell>
                        <TableCell>{price.currency}</TableCell>
                        <TableCell>{price.unit}</TableCell>
                        <TableCell className="font-bold text-lg">{price.publicRate.toFixed(2)}</TableCell>
                        <TableCell className="text-muted-foreground">{price.floorPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{price.validFrom} ~ {price.validTo}</TableCell>
                        <TableCell>
                          <Badge variant="default" className="bg-success/10 text-success hover:bg-success/20">
                            生效中
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">调整</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>产品编码</TableHead>
                      <TableHead>类型</TableHead>
                      <TableHead>拟定刊例价</TableHead>
                      <TableHead>拟定底价</TableHead>
                      <TableHead>更新时间</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {draftPrices.map((draft) => (
                      <TableRow key={draft.id}>
                        <TableCell className="font-medium">{draft.productCode}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{draft.type}</Badge>
                        </TableCell>
                        <TableCell>{draft.currency} {draft.publicRate.toFixed(2)} / {draft.unit}</TableCell>
                        <TableCell className="text-muted-foreground">{draft.floorPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{draft.updatedAt}</TableCell>
                        <TableCell>
                          {draft.status === "draft" ? (
                             <Badge variant="secondary" className="bg-slate-100 text-slate-600"><FileEdit className="w-3 h-3 mr-1"/> 草稿</Badge>
                          ) : (
                             <Badge variant="secondary" className="bg-orange-100 text-orange-600"><Archive className="w-3 h-3 mr-1"/> 待审批</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">编辑</Button>
                          <Button variant="ghost" size="sm" className="text-destructive">删除</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cost Price Tab */}
        <TabsContent value="cost" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索供应商或产品..." className="pl-8" />
            </div>
            <Button variant="outline">
              <Coins className="mr-2 h-4 w-4" /> 导入成本表
            </Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>成本价维护</CardTitle>
              <CardDescription>维护外部船司合约价及内部兄弟公司转移价，作为计算毛利的基础。</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>产品编码</TableHead>
                    <TableHead>来源 (供应商/内部)</TableHead>
                    <TableHead>成本类型</TableHead>
                    <TableHead>成本价格</TableHead>
                    <TableHead>有效期</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costPrices.map((cost) => (
                    <TableRow key={cost.id}>
                      <TableCell className="font-medium">{cost.productCode}</TableCell>
                      <TableCell>{cost.source}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{cost.type}</Badge>
                      </TableCell>
                      <TableCell className="font-mono">{cost.currency} {cost.price.toFixed(2)} / {cost.unit}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{cost.validPeriod}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">更新</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Surcharges Tab */}
        <TabsContent value="surcharges" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
             <h3 className="text-lg font-medium">附加费规则库</h3>
             <Button>
              <Plus className="mr-2 h-4 w-4" /> 新增附加费
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {surcharges.map((surcharge) => (
              <Card key={surcharge.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base font-semibold">{surcharge.name}</CardTitle>
                    <Badge variant={surcharge.mode === "All-in" ? "secondary" : "default"}>
                      {surcharge.mode}
                    </Badge>
                  </div>
                  <CardDescription>Code: {surcharge.code}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-2xl font-bold">
                        {surcharge.currency} {surcharge.amount.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted-foreground">Per {surcharge.unit}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">编辑</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
