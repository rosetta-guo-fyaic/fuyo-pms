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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, Ship, Plane, Train, Warehouse, Bell, Rss, Star, MapPin } from "lucide-react";

// Mock Data for Suppliers
const suppliersData = [
  {
    id: "1",
    name: "中远海运 (COSCO)",
    category: "船公司直营",
    region: "全球",
    rating: 4.8,
    status: "active",
    contact: "ops@cosco.com",
  },
  {
    id: "2",
    name: "德迅物流 (DHL)",
    category: "国际货代",
    region: "欧洲",
    rating: 4.5,
    status: "active",
    contact: "booking@dhl.com",
  },
  {
    id: "3",
    name: "洛杉矶海外仓 A",
    category: "海外仓",
    region: "北美",
    rating: 4.2,
    status: "active",
    contact: "lax-wh@example.com",
  },
];

// Mock Data for Resource Pool (Schedules/Digital Assets)
const resourcePoolData = [
  {
    id: "RES-SEA-001",
    type: "Sea",
    name: "COSCO SHIPPING TAURUS",
    identifier: "028W", // Voyage
    route: "CN-SHA -> US-LAX",
    etd: "2024-02-15",
    eta: "2024-03-02",
    status: "Scheduled",
  },
  {
    id: "RES-AIR-001",
    type: "Air",
    name: "CZ431",
    identifier: "Daily", // Frequency
    route: "CN-CAN -> US-JFK",
    etd: "20:00",
    eta: "23:30",
    status: "Active",
  },
  {
    id: "RES-WH-001",
    type: "Warehouse",
    name: "US-LAX-01 Digital Twin",
    identifier: "WH-LAX-001",
    route: "Los Angeles, CA",
    capacity: "5000 Pallets",
    utilization: "78%",
    status: "Online",
  },
];

// Mock Data for Subscriptions
const subscriptionsData = [
  {
    id: "SUB-001",
    resource: "美西快船舱位",
    type: "Inventory Alert",
    condition: "Capacity < 10 TEU",
    channel: "Email + DingTalk",
    status: "Active",
  },
  {
    id: "SUB-002",
    resource: "US-LAX-01 Warehouse",
    type: "Exception Alert",
    condition: "Delay > 24h",
    channel: "DingTalk",
    status: "Active",
  },
];

export default function ResourceManagement() {
  const [activeTab, setActiveTab] = useState("suppliers");

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Sea": return <Ship className="h-4 w-4" />;
      case "Air": return <Plane className="h-4 w-4" />;
      case "Rail": return <Train className="h-4 w-4" />;
      case "Warehouse": return <Warehouse className="h-4 w-4" />;
      default: return <MapPin className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">资源管理</h1>
        <p className="text-muted-foreground">
          统一管理供应商、基础运力资源及仓库数字化资产
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[600px]">
          <TabsTrigger value="suppliers">供应商库</TabsTrigger>
          <TabsTrigger value="pool">基础资源池</TabsTrigger>
          <TabsTrigger value="subscription">资源订阅</TabsTrigger>
        </TabsList>

        {/* Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索供应商..." className="pl-8" />
            </div>
            {/* <Button>
              <Plus className="mr-2 h-4 w-4" /> 新增供应商
            </Button> */}
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>供应商名称</TableHead>
                    <TableHead>类别</TableHead>
                    <TableHead>区域</TableHead>
                    <TableHead>评分</TableHead>
                    <TableHead>联系方式</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliersData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell><Badge variant="outline">{item.category}</Badge></TableCell>
                      <TableCell>{item.region}</TableCell>
                      <TableCell>
                        <div className="flex items-center text-yellow-500">
                          <Star className="h-3 w-3 fill-current mr-1" />
                          {item.rating}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{item.contact}</TableCell>
                      <TableCell>
                         <Badge variant="secondary" className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200">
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

        {/* Resource Pool Tab */}
        <TabsContent value="pool" className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">基础运力与仓库资产</h3>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Warehouse className="mr-2 h-4 w-4" /> 仓库数字化注册
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>仓库数字化资产注册</DialogTitle>
                    <DialogDescription>
                      针对自营或无国际编码的私有仓库，手动创建数字化资产副本。
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="wh-name">仓库名称</Label>
                        <Input id="wh-name" placeholder="例如：洛杉矶自营一号仓" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="wh-code">内部编码 (自动生成)</Label>
                        <Input id="wh-code" value="WH-INT-20240215-01" disabled className="bg-muted" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="wh-type">仓库类型</Label>
                       <Select defaultValue="self">
                        <SelectTrigger>
                          <SelectValue placeholder="选择类型" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="self">自营海外仓 (Self-Owned)</SelectItem>
                          <SelectItem value="rent">租赁仓 (Leased)</SelectItem>
                          <SelectItem value="virtual">虚拟中转仓 (Virtual Hub)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="wh-address">详细地址</Label>
                      <Input id="wh-address" placeholder="街道地址, 城市, 州/省, 国家" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="wh-cap">设计容量 (托盘/CBM)</Label>
                        <Input id="wh-cap" placeholder="5000" type="number" />
                      </div>
                       <div className="space-y-2">
                        <Label htmlFor="wh-contact">负责人联系方式</Label>
                        <Input id="wh-contact" placeholder="+1 (555) 000-0000" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="wh-desc">备注说明</Label>
                      <Textarea id="wh-desc" placeholder="关于该仓库的运营限制、作业时间等补充说明..." />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">创建资产副本</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> 录入船期/航班
              </Button>
            </div>
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>类型</TableHead>
                    <TableHead>资源名称</TableHead>
                    <TableHead>标识 (航次/航班/ID)</TableHead>
                    <TableHead>路线/位置</TableHead>
                    <TableHead>时间/容量</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resourcePoolData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                           <div className="bg-slate-100 p-1.5 rounded-md">
                            {getTypeIcon(item.type)}
                           </div>
                           <span className="text-sm font-medium">{item.type}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="font-mono text-xs">{item.identifier}</TableCell>
                      <TableCell>{item.route}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {item.type === "Warehouse" ? (
                          <span>Cap: {item.capacity} | Util: {item.utilization}</span>
                        ) : (
                          <span>ETD: {item.etd}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">管理</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Subscription Tab */}
        <TabsContent value="subscription" className="space-y-4 mt-6">
           <div className="flex items-center justify-between">
             <div className="space-y-1">
               <h3 className="text-lg font-medium">资源动态订阅</h3>
               <p className="text-sm text-muted-foreground">订阅关键资源的变动通知（价格、库存、异常）</p>
             </div>
             <Button variant="default">
              <Rss className="mr-2 h-4 w-4" /> 新增订阅
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subscriptionsData.map((sub) => (
              <Card key={sub.id}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-blue-500" />
                      <CardTitle className="text-base">{sub.resource}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                      {sub.status}
                    </Badge>
                  </div>
                  <CardDescription>Type: {sub.type}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">Trigger Condition:</span>
                      <span className="font-medium">{sub.condition}</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-muted-foreground">Notification Channel:</span>
                      <span>{sub.channel}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end gap-2">
                    <Button variant="outline" size="sm">配置</Button>
                    <Button variant="ghost" size="sm" className="text-destructive">取消订阅</Button>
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
