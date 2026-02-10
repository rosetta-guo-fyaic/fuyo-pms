import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// 类型定义
import {
  PRODUCT_TYPES,
  TRANSPORT_MODES,
  LOAD_TYPES,
} from "@/lib/constants";

export default function RuleConfiguration() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">规则配置</h1>
      </div>

      <Tabs defaultValue="product-types" className="space-y-4">
        <TabsList>
          <TabsTrigger value="product-types">产品类型定义</TabsTrigger>
          <TabsTrigger value="business-rules">业务规则配置</TabsTrigger>
        </TabsList>

        <TabsContent value="product-types" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
            {PRODUCT_TYPES.map((type) => (
              <Card key={type.code} className={type.code === "TRANSPORT" ? "lg:col-span-3" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold">
                      {type.name}
                    </CardTitle>
                    <Badge variant="secondary">{type.code}</Badge>
                  </div>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Service Scopes */}
                    {type.categories && (
                      <div className="grid gap-6 md:grid-cols-2">
                        {type.categories.map((category, index) => (
                          <div key={index} className="space-y-4">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                                {category.name}
                              </h4>
                              <Separator className="flex-1" />
                            </div>
                            <div className="rounded-md border">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="w-[120px]">名称</TableHead>
                                    <TableHead className="w-[120px]">代码</TableHead>
                                    <TableHead>说明</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {category.items.map((item) => (
                                    <TableRow key={item.code}>
                                      <TableCell className="font-medium">{item.name}</TableCell>
                                      <TableCell className="font-mono text-xs text-muted-foreground">
                                        {item.code}
                                      </TableCell>
                                      <TableCell className="text-muted-foreground text-sm">
                                        {item.description || "-"}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Transport Modes and Load Types (Only for TRANSPORT) */}
                    {type.code === "TRANSPORT" && (
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                              干线运输方式
                            </h4>
                            <Separator className="flex-1" />
                          </div>
                          <div className="rounded-md border">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>名称</TableHead>
                                  <TableHead>代码</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {TRANSPORT_MODES.map((mode) => (
                                  <TableRow key={mode.code}>
                                    <TableCell className="font-medium">{mode.name}</TableCell>
                                    <TableCell>
                                      <Badge variant="outline">{mode.code}</Badge>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                              拼装方式
                            </h4>
                            <Separator className="flex-1" />
                          </div>
                          <div className="rounded-md border">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>名称</TableHead>
                                  <TableHead>英文名称</TableHead>
                                  <TableHead>代码</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {LOAD_TYPES.map((type) => (
                                  <TableRow key={type.code}>
                                    <TableCell className="font-medium">{type.name}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                      {type.englishName}
                                    </TableCell>
                                    <TableCell>
                                      <Badge variant="outline">{type.code}</Badge>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="business-rules">
          <Card>
            <CardHeader>
              <CardTitle>通用业务规则</CardTitle>
              <CardDescription>
                在此配置系统的通用业务逻辑和限制条件。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
                <p className="text-muted-foreground">更多业务规则配置开发中...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
