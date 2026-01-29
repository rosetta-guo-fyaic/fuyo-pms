import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, DollarSign, TrendingUp, Calculator, FileSpreadsheet } from "lucide-react";

// 四层洋葱模型价格数据
const costPrices = [
  {
    id: "COST-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    supplier: "东方海运",
    basePrice: 2500,
    surcharges: 300,
    totalCost: 2800,
    validFrom: "2024-01-01",
    validTo: "2024-03-31",
    status: "生效中",
  },
  {
    id: "COST-002",
    productCode: "TR-NGB-HKG-LCL-SEA-FOB-A",
    supplier: "环球物流",
    basePrice: 1200,
    surcharges: 150,
    totalCost: 1350,
    validFrom: "2024-01-01",
    validTo: "2024-06-30",
    status: "生效中",
  },
];

const internalPrices = [
  {
    id: "INT-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    costPrice: 2800,
    markup: 15,
    internalPrice: 3220,
    margin: 420,
    validFrom: "2024-01-01",
    status: "生效中",
  },
];

const listPrices = [
  {
    id: "LIST-001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    internalPrice: 3220,
    listPrice: 3800,
    discount: 0,
    finalList: 3800,
    validFrom: "2024-01-01",
    status: "已发布",
  },
];

const dealPrices = [
  {
    id: "DEAL-001",
    orderId: "ORD-2024-1001",
    productCode: "TR-SHA-LAX-FCL-SEA-CIF-S",
    listPrice: 3800,
    discount: 5,
    dealPrice: 3610,
    customer: "客户A",
    createdAt: "2024-01-28",
  },
];

export default function PriceManagement() {
  const [activeTab, setActiveTab] = useState("cost");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">价格管理</h1>
          <p className="page-description">四层洋葱定价模型：核心成本 → 内部结算 → 刊例价 → 成交价</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建价格
        </Button>
      </div>

      {/* 价格概览 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">核心成本价</p>
                <p className="text-2xl font-bold">¥2,800</p>
                <p className="text-xs text-muted-foreground mt-1">第一层 · 供应商成本</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">内部结算价</p>
                <p className="text-2xl font-bold">¥3,220</p>
                <p className="text-xs text-muted-foreground mt-1">第二层 · +15%加成</p>
              </div>
              <Calculator className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">刊例价格</p>
                <p className="text-2xl font-bold">¥3,800</p>
                <p className="text-xs text-muted-foreground mt-1">第三层 · 公开报价</p>
              </div>
              <FileSpreadsheet className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">成交均价</p>
                <p className="text-2xl font-bold">¥3,610</p>
                <p className="text-xs text-muted-foreground mt-1">第四层 · 实际成交</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="cost">核心成本价</TabsTrigger>
          <TabsTrigger value="internal">内部结算价</TabsTrigger>
          <TabsTrigger value="list">刊例价格</TabsTrigger>
          <TabsTrigger value="deal">成交价格</TabsTrigger>
        </TabsList>

        <TabsContent value="cost" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>核心成本价格表</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="搜索产品..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>编号</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>供应商</TableHead>
                    <TableHead>基础价格</TableHead>
                    <TableHead>附加费</TableHead>
                    <TableHead>总成本</TableHead>
                    <TableHead>有效期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costPrices.map((price) => (
                    <TableRow key={price.id}>
                      <TableCell className="font-medium">{price.id}</TableCell>
                      <TableCell className="font-mono text-xs">{price.productCode}</TableCell>
                      <TableCell>{price.supplier}</TableCell>
                      <TableCell>¥{price.basePrice.toLocaleString()}</TableCell>
                      <TableCell>¥{price.surcharges.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">¥{price.totalCost.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">{price.validFrom} ~ {price.validTo}</TableCell>
                      <TableCell>
                        <Badge className="bg-success text-success-foreground">{price.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="ghost">编辑</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="internal" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>内部结算价格表</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>编号</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>成本价</TableHead>
                    <TableHead>加成比例</TableHead>
                    <TableHead>内部结算价</TableHead>
                    <TableHead>毛利</TableHead>
                    <TableHead>状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {internalPrices.map((price) => (
                    <TableRow key={price.id}>
                      <TableCell className="font-medium">{price.id}</TableCell>
                      <TableCell className="font-mono text-xs">{price.productCode}</TableCell>
                      <TableCell>¥{price.costPrice.toLocaleString()}</TableCell>
                      <TableCell>{price.markup}%</TableCell>
                      <TableCell className="font-semibold">¥{price.internalPrice.toLocaleString()}</TableCell>
                      <TableCell className="text-success">+¥{price.margin.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className="bg-success text-success-foreground">{price.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>刊例价格表</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>编号</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>内部结算价</TableHead>
                    <TableHead>刊例价</TableHead>
                    <TableHead>折扣</TableHead>
                    <TableHead>最终刊例</TableHead>
                    <TableHead>状态</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listPrices.map((price) => (
                    <TableRow key={price.id}>
                      <TableCell className="font-medium">{price.id}</TableCell>
                      <TableCell className="font-mono text-xs">{price.productCode}</TableCell>
                      <TableCell>¥{price.internalPrice.toLocaleString()}</TableCell>
                      <TableCell>¥{price.listPrice.toLocaleString()}</TableCell>
                      <TableCell>{price.discount}%</TableCell>
                      <TableCell className="font-semibold">¥{price.finalList.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className="bg-accent text-accent-foreground">{price.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deal" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>成交价格记录</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>编号</TableHead>
                    <TableHead>订单号</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead>刊例价</TableHead>
                    <TableHead>折扣</TableHead>
                    <TableHead>成交价</TableHead>
                    <TableHead>客户</TableHead>
                    <TableHead>成交日期</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dealPrices.map((price) => (
                    <TableRow key={price.id}>
                      <TableCell className="font-medium">{price.id}</TableCell>
                      <TableCell>{price.orderId}</TableCell>
                      <TableCell className="font-mono text-xs">{price.productCode}</TableCell>
                      <TableCell>¥{price.listPrice.toLocaleString()}</TableCell>
                      <TableCell>{price.discount}%</TableCell>
                      <TableCell className="font-semibold">¥{price.dealPrice.toLocaleString()}</TableCell>
                      <TableCell>{price.customer}</TableCell>
                      <TableCell>{price.createdAt}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
