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
import { Search, RefreshCw, Package, AlertTriangle, CheckCircle, Lock } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const inventorySnapshot = [
  {
    id: "INV-001",
    poolKey: "POOL-SHA-LAX-FCL-202402",
    route: "上海 → 洛杉矶",
    totalCapacity: 200,
    reserved: 150,
    available: 50,
    utilizationRate: 75,
    status: "正常",
  },
  {
    id: "INV-002",
    poolKey: "POOL-NGB-HKG-LCL-202402",
    route: "宁波 → 香港",
    totalCapacity: 100,
    reserved: 95,
    available: 5,
    utilizationRate: 95,
    status: "紧张",
  },
  {
    id: "INV-003",
    poolKey: "POOL-SZX-SIN-AIR-202402",
    route: "深圳 → 新加坡",
    totalCapacity: 50,
    reserved: 30,
    available: 20,
    utilizationRate: 60,
    status: "充足",
  },
];

const quotaData = [
  {
    id: "QTA-001",
    poolKey: "POOL-SHA-LAX-FCL-202402",
    team: "销售团队A",
    allocatedQuota: 80,
    usedQuota: 65,
    remainingQuota: 15,
    utilizationRate: 81.25,
  },
  {
    id: "QTA-002",
    poolKey: "POOL-SHA-LAX-FCL-202402",
    team: "销售团队B",
    allocatedQuota: 50,
    usedQuota: 48,
    remainingQuota: 2,
    utilizationRate: 96,
  },
  {
    id: "QTA-003",
    poolKey: "POOL-NGB-HKG-LCL-202402",
    team: "销售团队C",
    allocatedQuota: 40,
    usedQuota: 35,
    remainingQuota: 5,
    utilizationRate: 87.5,
  },
];

export default function InventoryPlanning() {
  const [activeTab, setActiveTab] = useState("snapshot");
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "充足":
        return <Badge className="bg-success text-success-foreground">充足</Badge>;
      case "正常":
        return <Badge className="bg-accent text-accent-foreground">正常</Badge>;
      case "紧张":
        return <Badge className="bg-warning text-warning-foreground">紧张</Badge>;
      default:
        return <Badge variant="destructive">售罄</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">库存计划</h1>
          <p className="page-description">库存快照查看与配额分配管理</p>
        </div>
        <Button>
          <RefreshCw className="mr-2 h-4 w-4" />
          刷新快照
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">总库存容量</p>
                <p className="text-2xl font-bold">350</p>
                <p className="text-xs text-muted-foreground mt-1">TEU</p>
              </div>
              <Package className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">已预留</p>
                <p className="text-2xl font-bold">275</p>
                <p className="text-xs text-muted-foreground mt-1">78.6%</p>
              </div>
              <Lock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">可用库存</p>
                <p className="text-2xl font-bold">75</p>
                <p className="text-xs text-muted-foreground mt-1">21.4%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">库存预警</p>
                <p className="text-2xl font-bold">1</p>
                <p className="text-xs text-muted-foreground mt-1">紧张航线</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="snapshot">库存快照</TabsTrigger>
          <TabsTrigger value="quota">配额管理</TabsTrigger>
        </TabsList>

        <TabsContent value="snapshot" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>库存快照</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索航线..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PoolKey</TableHead>
                    <TableHead>航线</TableHead>
                    <TableHead>总容量</TableHead>
                    <TableHead>已预留</TableHead>
                    <TableHead>可用</TableHead>
                    <TableHead>使用率</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventorySnapshot.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-xs">{item.poolKey}</TableCell>
                      <TableCell>{item.route}</TableCell>
                      <TableCell>{item.totalCapacity}</TableCell>
                      <TableCell>{item.reserved}</TableCell>
                      <TableCell className="font-semibold">{item.available}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={item.utilizationRate} className="w-20 h-2" />
                          <span className="text-xs">{item.utilizationRate}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="ghost">详情</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quota" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>配额分配台账</CardTitle>
                <Button size="sm">
                  调整配额
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>编号</TableHead>
                    <TableHead>PoolKey</TableHead>
                    <TableHead>团队</TableHead>
                    <TableHead>分配配额</TableHead>
                    <TableHead>已使用</TableHead>
                    <TableHead>剩余</TableHead>
                    <TableHead>使用率</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotaData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell className="font-mono text-xs">{item.poolKey}</TableCell>
                      <TableCell>{item.team}</TableCell>
                      <TableCell>{item.allocatedQuota}</TableCell>
                      <TableCell>{item.usedQuota}</TableCell>
                      <TableCell className={item.remainingQuota <= 5 ? "text-destructive font-semibold" : ""}>
                        {item.remainingQuota}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={item.utilizationRate} 
                            className="w-20 h-2" 
                          />
                          <span className="text-xs">{item.utilizationRate}%</span>
                        </div>
                      </TableCell>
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
