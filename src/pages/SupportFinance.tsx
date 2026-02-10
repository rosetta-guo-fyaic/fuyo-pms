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
import { Search, Calculator, Building2, Wallet, ArrowRightLeft, CheckCircle2 } from "lucide-react";

// Mock Data
const settlementData = [
  {
    id: "SET-2024-03-001",
    period: "2024-02",
    vendor: "COSCO SHIPPING",
    type: "Supplier",
    amount: 54000.00,
    currency: "USD",
    status: "Reconciled",
    paymentStatus: "Pending Payment",
  },
  {
    id: "SET-2024-03-002",
    period: "2024-02",
    vendor: "Shanghai Logistics Co.",
    type: "Supplier",
    amount: 125000.00,
    currency: "CNY",
    status: "Pending Reconciliation",
    paymentStatus: "Unpaid",
  },
];

const internalData = [
  {
    id: "INT-2024-03-001",
    entityFrom: "Shanghai Op Center",
    entityTo: "Singapore HQ",
    type: "Profit Sharing",
    amount: 15000.00,
    currency: "USD",
    status: "Cleared",
    date: "2024-03-01",
  },
  {
    id: "INT-2024-03-002",
    entityFrom: "Ningbo Branch",
    entityTo: "Shanghai Op Center",
    type: "Cost Allocation",
    amount: 4500.00,
    currency: "CNY",
    status: "Processing",
    date: "2024-03-02",
  },
];

export default function SupportFinance() {
  const [activeTab, setActiveTab] = useState("payables");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">财务清算</h1>
        <p className="text-muted-foreground">
          统一管理供应商对账、支付归集及内部结算体系
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card className="bg-blue-50 border-blue-100">
           <CardContent className="p-4 flex items-center gap-4">
             <div className="bg-blue-100 p-2 rounded-full"><Wallet className="text-blue-600 h-5 w-5"/></div>
             <div>
               <div className="text-sm text-blue-800 font-medium">本期应付总额</div>
               <div className="text-2xl font-bold text-blue-900">$54,000.00</div>
             </div>
           </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
           <CardContent className="p-4 flex items-center gap-4">
             <div className="bg-purple-100 p-2 rounded-full"><ArrowRightLeft className="text-purple-600 h-5 w-5"/></div>
             <div>
               <div className="text-sm text-purple-800 font-medium">内部结算待清算</div>
               <div className="text-2xl font-bold text-purple-900">¥125,000.00</div>
             </div>
           </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="payables">应付对账</TabsTrigger>
          <TabsTrigger value="internal">内部结算</TabsTrigger>
        </TabsList>

        <div className="mt-4 flex justify-between items-center">
           <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索供应商或单据..." className="pl-8" />
            </div>
             <div className="flex gap-2">
              <Button variant="outline">
                <Calculator className="mr-2 h-4 w-4" /> 生成对账单
              </Button>
              <Button>
                <CheckCircle2 className="mr-2 h-4 w-4" /> 批量确认
              </Button>
            </div>
        </div>

        <TabsContent value="payables" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>结算单号</TableHead>
                    <TableHead>账期</TableHead>
                    <TableHead>供应商</TableHead>
                    <TableHead>金额</TableHead>
                    <TableHead>对账状态</TableHead>
                    <TableHead>支付状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {settlementData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.period}</TableCell>
                      <TableCell>
                          <div className="flex items-center gap-2">
                              <Building2 className="h-4 w-4 text-muted-foreground"/>
                              {item.vendor}
                          </div>
                      </TableCell>
                      <TableCell className="font-bold">
                        {item.currency} {item.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                         <Badge variant={item.status === "Reconciled" ? "outline" : "secondary"} className={item.status === "Reconciled" ? "text-green-600 border-green-200 bg-green-50" : ""}>
                          {item.status}
                        </Badge>
                      </TableCell>
                       <TableCell>
                         <Badge variant="outline">
                          {item.paymentStatus}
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

        <TabsContent value="internal" className="mt-4">
           <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>交易编号</TableHead>
                    <TableHead>日期</TableHead>
                    <TableHead>付款方</TableHead>
                    <TableHead>收款方</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>金额</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {internalData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.entityFrom}</TableCell>
                      <TableCell>{item.entityTo}</TableCell>
                      <TableCell>{item.type}</TableCell>
                      <TableCell className="font-bold">
                        {item.currency} {item.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                         <Badge variant={item.status === "Cleared" ? "default" : "secondary"} className="bg-indigo-500 hover:bg-indigo-600">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">凭证</Button>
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
