import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function SystemConfiguration() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">系统配置</h1>
      </div>
      
      <Tabs defaultValue="tenant" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tenant">租户信息</TabsTrigger>
          <TabsTrigger value="permissions">权限管理</TabsTrigger>
          <TabsTrigger value="organization">组织架构</TabsTrigger>
        </TabsList>
        
        <TabsContent value="tenant" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>租户基本信息</CardTitle>
              <CardDescription>
                管理当前租户的基本信息和自定义设置。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="tenant-name">租户名称</Label>
                <Input id="tenant-name" defaultValue="默认企业租户" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tenant-code">租户代码</Label>
                <Input id="tenant-code" defaultValue="TENANT-001" disabled />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">描述</Label>
                <Textarea id="description" placeholder="输入租户描述信息..." />
              </div>
              <div className="flex justify-end">
                <Button>保存更改</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>角色与权限</CardTitle>
              <CardDescription>
                配置系统角色及其对应的操作权限。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">权限管理模块开发中...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="organization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>组织架构</CardTitle>
              <CardDescription>
                管理部门结构和人员归属。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">组织架构图表开发中...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
