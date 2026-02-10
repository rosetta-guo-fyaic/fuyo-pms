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
import { Search, DollarSign, FileSpreadsheet, ArrowUpRight, ArrowDownLeft } from "lucide-react";

// Mock Data for Financial Records
const financeData = [
  {
    id: "FIN-2024-001",
    orderNo: "ORD-2024-001",
    type: "Payable",
    category: "Sea Freight",
    amount: 1250.00,
    currency: "USD",
    vendor: "COSCO SHIPPING",
    status: "Pending Approval",
    dueDate: "2024-03-01",
  },
  {
    id: "FIN-2024-002",
    orderNo: "ORD-2024-001",
    type: "Payable",
    category: "Trucking Fee",
    amount: 800.00,
    currency: "CNY",
    vendor: "Shanghai Logistics Co.",
    status: "Paid",
    dueDate: "2024-02-15",
  },
  {
    id: "FIN-2024-003",
    orderNo: "ORD-2024-002",
    type: "Cost Write-back",
    category: "Customs Fee",
    amount: 150.00,
    currency: "USD",
    vendor: "Internal Transfer",
    status: "Posted",
    dueDate: "2024-02-14",
  },
];

export default function FinancialOperations() {
  const [activeTab, setActiveTab] = useState("payables");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">账务操作</h1>
        <p className="text-muted-foreground">
          应付账单管理与成本反写，确保订单利润准确性
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
         <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">本月待付总额</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">$12,450.00</div>
                <p className="text-xs text-muted-foreground mt-1">+2.5% from last month</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">已反写成本单量</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">145</div>
                <p className="text-xs text-muted-foreground mt-1">98% coverage</p>
            </CardContent>
         </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="payables">应付账单</TabsTrigger>
          <TabsTrigger value="cost-writeback">成本反写</TabsTrigger>
        </TabsList>

        <div className="mt-4 flex justify-between items-center">
           <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索账单或订单..." className="pl-8" />
            </div>
             <Button variant="outline">
                <FileSpreadsheet className="mr-2 h-4 w-4" /> 导出报表
              </Button>
        </div>

        <TabsContent value="payables" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>账单编号</TableHead>
                    <TableHead>关联订单</TableHead>
                    <TableHead>费用科目</TableHead>
                    <TableHead>供应商</TableHead>
                    <TableHead>金额</TableHead>
                    <TableHead>应付日期</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {financeData.filter(f => f.type === "Payable").map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.vendor}</TableCell>
                      <TableCell className="font-bold">
                        {item.currency} {item.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>{item.dueDate}</TableCell>
                      <TableCell>
                         <Badge variant={item.status === "Paid" ? "default" : "outline"} className={item.status === "Paid" ? "bg-green-600" : "text-yellow-600 border-yellow-200 bg-yellow-50"}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">审核</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost-writeback" className="mt-4">
           <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>流水号</TableHead>
                    <TableHead>关联订单</TableHead>
                    <TableHead>费用科目</TableHead>
                    <TableHead>来源</TableHead>
                    <TableHead>金额</TableHead>
                    <TableHead>反写状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {financeData.filter(f => f.type === "Cost Write-back").map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.orderNo}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.vendor}</TableCell>
                      <TableCell className="font-bold">
                        {item.currency} {item.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                         <Badge variant="secondary" className="bg-purple-50 text-purple-700">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">详情</Button>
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
