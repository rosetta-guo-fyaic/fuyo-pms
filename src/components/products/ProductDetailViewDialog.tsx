import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { ProductCatalogItem, catalogData } from "@/lib/catalogData";
import { whitepapers } from "@/lib/productData";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreatableCombobox } from "@/components/ui/creatable-combobox";
import { Truck, Box, DollarSign, Clock, Package, AlertCircle, FileText, Calendar, Link2, Ship, ExternalLink, Edit, Save, X } from "lucide-react";

interface ProductDetailViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: ProductCatalogItem | null;
  marketingName?: string;
  onSave?: (updatedProduct: ProductCatalogItem) => void;
  initialEditing?: boolean;
}

export function ProductDetailViewDialog({
  open,
  onOpenChange,
  product,
  marketingName,
  onSave,
  initialEditing = false,
}: ProductDetailViewDialogProps) {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(initialEditing);
  const [formData, setFormData] = useState<ProductCatalogItem | null>(null);

  useEffect(() => {
    if (open) {
      setIsEditing(initialEditing);
    }
  }, [open, initialEditing]);

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  if (!product || !formData) return null;

  const handleSave = () => {
    if (onSave && formData) {
      onSave(formData);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(product);
    setIsEditing(false);
  };

  const updateField = (field: keyof ProductCatalogItem, value: any) => {
    setFormData(prev => prev ? ({ ...prev, [field]: value }) : null);
  };

  // Derive options from catalogData
  const getOptions = (field: keyof ProductCatalogItem) => {
    const values = new Set<string>();
    catalogData.forEach(item => {
      const val = item[field];
      if (typeof val === 'string' && val) {
        values.add(val);
      }
    });
    return Array.from(values).sort();
  };

  const isUS = formData.dest_country === "USA";
  const displayMarketingName = marketingName || (isUS 
    ? `${formData.origin_country}-${formData.dest_country} 海运拼箱 (${formData.transit_time})`
    : `${formData.origin_country}-${formData.dest_country} 卡航快运 (LTL)`);

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!val) setIsEditing(false);
      onOpenChange(val);
    }}>
      <DialogContent className="max-w-5xl w-full h-[85vh] overflow-hidden flex flex-col p-0">
        <div className="px-6 py-4 border-b flex items-center justify-between">
           <DialogHeader className="flex-1">
              <DialogTitle className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Box className="h-5 w-5 text-primary" />
                </div>
                {displayMarketingName}
              </DialogTitle>
              <DialogDescription className="font-mono flex items-center gap-2">
                 <span>{formData.product_code}</span>
                 <Badge variant={formData.status === "生效中" || formData.status === "有效" ? "default" : "secondary"}>
                    {formData.status}
                 </Badge>
              </DialogDescription>
           </DialogHeader>
           <div className="flex items-center gap-2">
             {isEditing ? (
               <>
                 <Button variant="outline" size="sm" onClick={handleCancel}>
                   <X className="h-4 w-4 mr-1" /> 取消
                 </Button>
                 <Button size="sm" onClick={handleSave}>
                   <Save className="h-4 w-4 mr-1" /> 保存
                 </Button>
               </>
             ) : (
               <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                 <Edit className="h-4 w-4 mr-1" /> 编辑
               </Button>
             )}
           </div>
        </div>
        
        <Tabs defaultValue="overview" className="flex-1 overflow-hidden flex flex-col">
          <div className="px-6 pt-2">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview">概览</TabsTrigger>
              <TabsTrigger value="transport">承运信息</TabsTrigger>
              <TabsTrigger value="service">价格与服务</TabsTrigger>
              <TabsTrigger value="inventory">库存与限制</TabsTrigger>
              <TabsTrigger value="relations">关联归属</TabsTrigger>
            </TabsList>
          </div>
          
          <ScrollArea className="flex-1 w-full">
            <div className="p-6">
              <TabsContent value="overview" className="space-y-4 m-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">基本信息</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">状态</Label>
                      <div className="mt-1 flex items-center gap-2">
                        {isEditing ? (
                          <Select 
                            value={formData.status} 
                            onValueChange={(val) => updateField("status", val)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="选择状态" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="生效中">生效中</SelectItem>
                              <SelectItem value="有效">有效</SelectItem>
                              <SelectItem value="已售罄">已售罄</SelectItem>
                              <SelectItem value="草稿">草稿</SelectItem>
                              <SelectItem value="已失效">已失效</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Badge variant={formData.status === "生效中" || formData.status === "有效" ? "default" : "secondary"}>
                             {formData.status}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">更新时间</Label>
                      <p className="mt-1 font-medium">{formData.update_time}</p>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-muted-foreground">备注</Label>
                      {isEditing ? (
                        <Textarea 
                          value={formData.remarks || ""} 
                          onChange={(e) => updateField("remarks", e.target.value)}
                          className="mt-1"
                        />
                      ) : (
                        <p className="mt-1 text-sm">{formData.remarks || "无"}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="transport" className="space-y-4 m-0">
                <Card>
                  <CardHeader>
                     <CardTitle className="text-base flex items-center gap-2">
                        <Truck className="h-4 w-4" /> 承运区间
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Origin Section */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-muted-foreground">起运信息</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label className="text-muted-foreground text-xs">起运国</Label>
                          {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("origin_country")}
                              value={formData.origin_country || ""}
                              onChange={(val) => updateField("origin_country", val)}
                              placeholder="起运国"
                              className="mt-1"
                            />
                          ) : (
                            <p className="mt-1 font-medium text-sm">{formData.origin_country || "-"}</p>
                          )}
                        </div>
                        <div>
                          <Label className="text-muted-foreground text-xs">提货城市</Label>
                          {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("pickup_city")}
                              value={formData.pickup_city || ""}
                              onChange={(val) => updateField("pickup_city", val)}
                              placeholder="提货城市"
                              className="mt-1"
                            />
                          ) : (
                            <p className="mt-1 font-medium text-sm">{formData.pickup_city || "-"}</p>
                          )}
                        </div>
                        <div>
                          <Label className="text-muted-foreground text-xs">出境口岸</Label>
                          {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("origin_port")}
                              value={formData.origin_port || ""}
                              onChange={(val) => updateField("origin_port", val)}
                              placeholder="出境口岸"
                              className="mt-1"
                            />
                          ) : (
                            <p className="mt-1 font-medium text-sm">{formData.origin_port || "-"}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Destination Section */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                         <Badge variant="outline" className="text-muted-foreground">目的信息</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label className="text-muted-foreground text-xs">目的国</Label>
                          {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("dest_country")}
                              value={formData.dest_country || ""}
                              onChange={(val) => updateField("dest_country", val)}
                              placeholder="目的国"
                              className="mt-1"
                            />
                          ) : (
                            <p className="mt-1 font-medium text-sm">{formData.dest_country || "-"}</p>
                          )}
                        </div>
                        <div className="row-span-2">
                           <Label className="text-muted-foreground text-xs">
                             目的港 ({(formData.dest_port?.split(/[,，]/).filter(Boolean) || []).length})
                           </Label>
                           {isEditing ? (
                              <Textarea 
                                 value={formData.dest_port || ""}
                                 onChange={(e) => updateField("dest_port", e.target.value)}
                                 placeholder="输入目的港，用逗号分隔"
                                 className="mt-1 h-[82px] resize-none"
                              />
                           ) : (
                              <div className="mt-1 flex flex-wrap gap-1 max-h-[82px] overflow-y-auto">
                                {(formData.dest_port?.split(/[,，]/).filter(Boolean) || []).length > 0 ? (
                                  formData.dest_port?.split(/[,，]/).filter(Boolean).map((port, i) => (
                                    <Badge key={i} variant="outline" className="font-normal bg-muted/50 text-xs px-1 py-0 h-5">
                                      {port.trim()}
                                    </Badge>
                                  ))
                                ) : (
                                  <span className="text-muted-foreground text-sm">-</span>
                                )}
                              </div>
                           )}
                        </div>
                        <div>
                          <Label className="text-muted-foreground text-xs">目的送仓区域</Label>
                          {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("dest_region")}
                              value={formData.dest_region || ""}
                              onChange={(val) => updateField("dest_region", val)}
                              placeholder="目的送仓区域"
                              className="mt-1"
                            />
                          ) : (
                            <p className="mt-1 font-medium text-sm">{formData.dest_region || "-"}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                     <CardTitle className="text-base flex items-center gap-2">
                        <Box className="h-4 w-4" /> 承运人与航次
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                         <Label className="text-muted-foreground">联盟</Label>
                         {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("alliance")}
                              value={formData.alliance || ""}
                              onChange={(val) => updateField("alliance", val)}
                              className="mt-1"
                            />
                         ) : (
                            <p className="mt-1 font-medium">{formData.alliance || "-"}</p>
                         )}
                      </div>
                      <div>
                         <Label className="text-muted-foreground">船公司</Label>
                         {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("carrier")}
                              value={formData.carrier || ""}
                              onChange={(val) => updateField("carrier", val)}
                              className="mt-1"
                            />
                         ) : (
                            <p className="mt-1 font-medium">{formData.carrier || "-"}</p>
                         )}
                      </div>
                      <div>
                         <Label className="text-muted-foreground">航线代码</Label>
                         {isEditing ? (
                            <CreatableCombobox 
                              options={getOptions("route_code")}
                              value={formData.route_code || ""}
                              onChange={(val) => updateField("route_code", val)}
                              className="mt-1"
                            />
                         ) : (
                            <p className="mt-1 font-medium">{formData.route_code || "-"}</p>
                         )}
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                       <Label className="text-muted-foreground mb-2 block">可选航次</Label>
                       {isEditing ? (
                          <Textarea 
                             value={formData.voyage || ""}
                             onChange={(e) => updateField("voyage", e.target.value)}
                             placeholder="输入航次，每行一个"
                             rows={5}
                          />
                       ) : (
                         <div className="bg-muted/30 rounded-md border p-3">
                           {formData.voyage ? (
                             <div className="space-y-2">
                               {formData.voyage.split('\n').filter(Boolean).map((v, i) => (
                                 <div key={i} className="flex items-center gap-2 text-sm border-b border-dashed last:border-0 pb-1 last:pb-0">
                                   <Ship className="h-3 w-3 text-blue-500 shrink-0" />
                                   <span>{v.trim()}</span>
                                 </div>
                               ))}
                             </div>
                           ) : (
                             <span className="text-muted-foreground text-sm">未指定航次</span>
                           )}
                         </div>
                       )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="service" className="space-y-4 m-0">
                <Card>
                  <CardHeader>
                     <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" /> 价格与时效
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                       <Label className="text-muted-foreground">运输费用</Label>
                       {isEditing ? (
                          <div className="flex gap-2 mt-1">
                             <Input 
                                type="number"
                                value={formData.price_cbm || ""}
                                onChange={(e) => updateField("price_cbm", parseFloat(e.target.value))}
                                placeholder="金额"
                             />
                              <Input 
                                value={formData.price_unit || ""}
                                onChange={(e) => updateField("price_unit", e.target.value)}
                                placeholder="单位"
                                className="w-20"
                             />
                          </div>
                       ) : (
                          <p className="mt-1 font-medium text-accent">{formData.price_cbm} {formData.price_unit}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">报关费用</Label>
                       {isEditing ? (
                          <div className="flex items-center gap-2 mt-1">
                             <Input 
                                type="number"
                                value={formData.customs_fee || ""}
                                onChange={(e) => updateField("customs_fee", parseFloat(e.target.value))}
                             />
                             <span className="text-sm text-muted-foreground whitespace-nowrap">CNY/票</span>
                          </div>
                       ) : (
                          <p className="mt-1 font-medium">{formData.customs_fee} CNY/票</p>
                       )}
                    </div>
                     <div>
                       <Label className="text-muted-foreground">派送方式</Label>
                       {isEditing ? (
                          <CreatableCombobox 
                             options={getOptions("delivery_mode")}
                             value={formData.delivery_mode || ""}
                             onChange={(val) => updateField("delivery_mode", val)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.delivery_mode}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">参考时效</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.transit_time || ""}
                             onChange={(e) => updateField("transit_time", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.transit_time}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">赔付时效</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.compensation_time || ""}
                             onChange={(e) => updateField("compensation_time", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.compensation_time}</p>
                       )}
                    </div>
                     <div>
                       <Label className="text-muted-foreground">预计开船</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.etd || ""}
                             onChange={(e) => updateField("etd", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.etd}</p>
                       )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="inventory" className="space-y-4 m-0">
                 <Card>
                  <CardHeader>
                     <CardTitle className="text-base flex items-center gap-2">
                        <Package className="h-4 w-4" /> 库存状态
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                       <Label className="text-muted-foreground">库存 (KG)</Label>
                       {isEditing ? (
                          <Input 
                             type="number"
                             value={formData.inventory_kg || 0}
                             onChange={(e) => updateField("inventory_kg", parseFloat(e.target.value))}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.inventory_kg?.toString()}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">库存 (CBM)</Label>
                       {isEditing ? (
                          <Input 
                             type="number"
                             value={formData.inventory_cbm || 0}
                             onChange={(e) => updateField("inventory_cbm", parseFloat(e.target.value))}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.inventory_cbm?.toString()}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">推荐指数</Label>
                       {isEditing ? (
                          <Input 
                             type="number"
                             value={formData.recommendation_index || 0}
                             onChange={(e) => updateField("recommendation_index", parseFloat(e.target.value))}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.recommendation_index?.toString()}</p>
                       )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                     <CardTitle className="text-base flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" /> 操作限制
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                       <Label className="text-muted-foreground">接货偏好</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.cargo_preference || ""}
                             onChange={(e) => updateField("cargo_preference", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.cargo_preference}</p>
                       )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                           <Label className="text-muted-foreground">截系统下单时间</Label>
                           {isEditing ? (
                              <Input 
                                 value={formData.cutoff_order_time || ""}
                                 onChange={(e) => updateField("cutoff_order_time", e.target.value)}
                                 className="mt-1"
                              />
                           ) : (
                              <p className="mt-1 font-medium">{formData.cutoff_order_time}</p>
                           )}
                        </div>
                        <div>
                           <Label className="text-muted-foreground">截仓时间</Label>
                           {isEditing ? (
                              <Input 
                                 value={formData.cutoff_warehouse_time || ""}
                                 onChange={(e) => updateField("cutoff_warehouse_time", e.target.value)}
                                 className="mt-1"
                              />
                           ) : (
                              <p className="mt-1 font-medium">{formData.cutoff_warehouse_time}</p>
                           )}
                        </div>
                         <div>
                           <Label className="text-muted-foreground">装柜时间</Label>
                           {isEditing ? (
                              <Input 
                                 value={formData.loading_time?.toString() || ""}
                                 onChange={(e) => updateField("loading_time", e.target.value)}
                                 className="mt-1"
                              />
                           ) : (
                              <p className="mt-1 font-medium">{formData.loading_time}</p>
                           )}
                        </div>
                        <div>
                           <Label className="text-muted-foreground">出单限制</Label>
                           {isEditing ? (
                              <Input 
                                 value={formData.issue_limit || ""}
                                 onChange={(e) => updateField("issue_limit", e.target.value)}
                                 className="mt-1"
                              />
                           ) : (
                              <p className="mt-1 font-medium">{formData.issue_limit}</p>
                           )}
                        </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="relations" className="space-y-4 m-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <FileText className="h-4 w-4" /> 归属信息
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div>
                       <Label className="text-muted-foreground">运营 Owner</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.ops_owner || ""}
                             onChange={(e) => updateField("ops_owner", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.ops_owner}</p>
                       )}
                    </div>
                    <div>
                       <Label className="text-muted-foreground">产品 Owner</Label>
                       {isEditing ? (
                          <Input 
                             value={formData.product_owner || ""}
                             onChange={(e) => updateField("product_owner", e.target.value)}
                             className="mt-1"
                          />
                       ) : (
                          <p className="mt-1 font-medium">{formData.product_owner}</p>
                       )}
                    </div>
                     <div className="col-span-2">
                       <Label className="text-muted-foreground">白皮书引用</Label>
                       {isEditing ? (
                          <Select 
                             value={formData.whitepaper || "none"} 
                             onValueChange={(val) => updateField("whitepaper", val === "none" ? "" : val)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="选择关联白皮书" />
                            </SelectTrigger>
                            <SelectContent>
                              {whitepapers.map((wp) => (
                                <SelectItem key={wp.code} value={wp.code}>
                                  {wp.name} ({wp.code})
                                </SelectItem>
                              ))}
                              <SelectItem value="none">无关联白皮书</SelectItem>
                            </SelectContent>
                          </Select>
                       ) : (
                           <div className="mt-1 flex flex-col gap-1 p-2 border rounded-md bg-muted/30">
                             <div className="flex items-center gap-2">
                                <Link2 className="h-4 w-4 text-primary" />
                                <span className="font-mono font-medium">
                                    {whitepapers.find(w => w.code === formData.whitepaper)?.name || formData.whitepaper || "无关联白皮书"}
                                </span>
                                {formData.whitepaper && (
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-6 px-2 ml-auto text-muted-foreground hover:text-primary"
                                    onClick={() => {
                                      onOpenChange(false); // Close dialog
                                      navigate(`/products/specs?tab=whitepaper&code=${formData.whitepaper}`); // Navigate to whitepaper page
                                    }}
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    跳转查看
                                  </Button>
                                )}
                             </div>
                             {formData.whitepaper && (
                                 <span className="text-xs text-muted-foreground ml-6 font-mono">{formData.whitepaper}</span>
                             )}
                           </div>
                       )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
