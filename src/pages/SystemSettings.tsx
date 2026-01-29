import { useState } from "react";
import { 
  Settings2, 
  Building2, 
  Users, 
  Shield, 
  Database, 
  Globe, 
  Bell,
  Palette,
  Code2,
  Save,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const tenants = [
  { id: "didadi", name: "嘀嗒嘀 (Didadi)", status: "active", users: 45 },
  { id: "wanma", name: "万马 (Wanma)", status: "active", users: 28 },
  { id: "hengyang", name: "恒洋 (Hengyang)", status: "active", users: 15 },
  { id: "space", name: "斯贝斯 (Space)", status: "active", users: 22 },
  { id: "kaopu", name: "靠谱物流 (Kaopu)", status: "active", users: 18 },
  { id: "ccc", name: "CCC", status: "active", users: 8 },
];

const ports = [
  { code: "CNSHA", name: "上海", country: "CN", type: "Sea" },
  { code: "CNNGB", name: "宁波", country: "CN", type: "Sea" },
  { code: "CNSZU", name: "深圳", country: "CN", type: "Sea" },
  { code: "DEHAM", name: "汉堡", country: "DE", type: "Sea" },
  { code: "NLRTM", name: "鹿特丹", country: "NL", type: "Sea" },
  { code: "USLAX", name: "洛杉矶", country: "US", type: "Sea" },
];

export default function SystemSettings() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">系统设置</h1>
          <p className="page-description">
            管理系统配置、多租户组织、基础数据和编码规则
          </p>
        </div>
        <Button className="gap-2">
          <Save className="h-4 w-4" />
          保存更改
        </Button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Navigation */}
        <Card className="w-64 shrink-0">
          <CardContent className="p-2">
            <nav className="space-y-1">
              {[
                { id: "general", icon: Settings2, label: "通用设置" },
                { id: "tenants", icon: Building2, label: "多租户管理" },
                { id: "users", icon: Users, label: "用户权限" },
                { id: "data", icon: Database, label: "基础数据" },
                { id: "codes", icon: Code2, label: "编码规则" },
                { id: "notifications", icon: Bell, label: "通知设置" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    activeTab === item.id
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {activeTab === "general" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings2 className="h-5 w-5" />
                  通用设置
                </CardTitle>
                <CardDescription>系统全局配置项</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>系统名称</Label>
                    <Input defaultValue="产品运营管理系统" />
                  </div>
                  <div className="space-y-2">
                    <Label>默认时区</Label>
                    <Select defaultValue="Asia/Shanghai">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Shanghai">Asia/Shanghai (UTC+8)</SelectItem>
                        <SelectItem value="Europe/Berlin">Europe/Berlin (UTC+1)</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (UTC-5)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>默认货币</Label>
                    <Select defaultValue="USD">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD (美元)</SelectItem>
                        <SelectItem value="CNY">CNY (人民币)</SelectItem>
                        <SelectItem value="EUR">EUR (欧元)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>计量单位</Label>
                    <Select defaultValue="metric">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="metric">公制 (KG/CBM)</SelectItem>
                        <SelectItem value="imperial">英制 (LB/CFT)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-sm font-medium">功能开关</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">库存预警</p>
                        <p className="text-sm text-muted-foreground">库存低于阈值时发送告警</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">自动异常检测</p>
                        <p className="text-sm text-muted-foreground">自动检测SLA超期和成本超支</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">跨主体视角</p>
                        <p className="text-sm text-muted-foreground">允许切换到弗忧联盟平台视角</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "tenants" && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      多租户管理
                    </CardTitle>
                    <CardDescription>联邦式架构：各主体独立运营，通过系统逻辑互联</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">添加主体</Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>主体ID</TableHead>
                      <TableHead>主体名称</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>用户数</TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tenants.map((tenant) => (
                      <TableRow key={tenant.id}>
                        <TableCell className="font-mono">{tenant.id}</TableCell>
                        <TableCell className="font-medium">{tenant.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-success/10 text-success">
                            活跃
                          </Badge>
                        </TableCell>
                        <TableCell>{tenant.users}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">配置</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {activeTab === "users" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  用户权限
                </CardTitle>
                <CardDescription>管理用户角色和权限配置</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">系统角色</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: "区域产品总监", desc: "产品组合规划、资源链接、重大商务", count: 3 },
                      { name: "高级产品经理", desc: "供应链管理、产品规划、标准产品设计", count: 8 },
                      { name: "产品经理", desc: "产品定义、价格维护、SOP管理", count: 15 },
                      { name: "操作主管", desc: "订单执行、异常处理、成本回填", count: 22 },
                      { name: "关务专员", desc: "报关操作、单证管理", count: 18 },
                      { name: "客服专员", desc: "客户对接、订单跟踪", count: 28 },
                    ].map((role) => (
                      <Card key={role.name} className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">{role.name}</p>
                            <p className="text-sm text-muted-foreground">{role.desc}</p>
                          </div>
                          <Badge variant="secondary">{role.count}人</Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "data" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  基础数据
                </CardTitle>
                <CardDescription>港口、币种、计量单位等元数据管理</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="ports">
                  <TabsList>
                    <TabsTrigger value="ports">港口代码</TabsTrigger>
                    <TabsTrigger value="currencies">币种</TabsTrigger>
                    <TabsTrigger value="units">计量单位</TabsTrigger>
                    <TabsTrigger value="regions">区域</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="ports" className="mt-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>代码</TableHead>
                          <TableHead>名称</TableHead>
                          <TableHead>国家</TableHead>
                          <TableHead>类型</TableHead>
                          <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ports.map((port) => (
                          <TableRow key={port.code}>
                            <TableCell className="font-mono">{port.code}</TableCell>
                            <TableCell>{port.name}</TableCell>
                            <TableCell>{port.country}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{port.type}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">编辑</Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}

          {activeTab === "codes" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5" />
                  编码规则配置
                </CardTitle>
                <CardDescription>ProductCode、PoolKey、订单号等编码规则</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">ProductCode 编码规则</h4>
                    <code className="text-accent text-sm">
                      TR-{"{起运}"}-{"{目的}"}-{"{装载}"}-{"{干线}"}-{"{条款}"}-{"{等级}"}
                    </code>
                    <p className="text-sm text-muted-foreground mt-2">
                      示例: TR-CN-DE-LCL-SEA-DDP-STD
                    </p>
                  </div>
                  
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">PoolKey 编码规则</h4>
                    <code className="text-accent text-sm">
                      PK-{"{区域}"}-{"{干线}"}-{"{装载}"}-{"{交付}"}-{"{客群}"}-{"{等级}"}-{"{货型}"}
                    </code>
                    <p className="text-sm text-muted-foreground mt-2">
                      示例: PK-EU-SEA-LCL-WH-B2B-STD-GEN
                    </p>
                  </div>
                  
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">订单号编码规则</h4>
                    <code className="text-accent text-sm">
                      ORD-{"{年份}"}-{"{序号(4位)}"}
                    </code>
                    <p className="text-sm text-muted-foreground mt-2">
                      示例: ORD-2024-0135
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  通知设置
                </CardTitle>
                <CardDescription>配置系统通知和告警规则</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "SLA超期告警", desc: "订单接近或超过SLA时效时通知", enabled: true },
                  { title: "成本超支告警", desc: "实际成本超过预算阈值时通知", enabled: true },
                  { title: "库存预警", desc: "Pool Key可用库存低于阈值时通知", enabled: true },
                  { title: "签核待办提醒", desc: "有待处理的SOP签核任务时通知", enabled: false },
                  { title: "供应商绩效告警", desc: "供应商OTD低于阈值时通知", enabled: true },
                ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch defaultChecked={item.enabled} />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
