import { useState, useMemo } from "react";
import { Search, Filter, Plus, MoreHorizontal, Eye, Edit, Trash2, FileText, Box, Settings, Sliders, Truck, Package, Clock, AlertCircle, ArrowRight, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ProductDialog, ProductData } from "@/components/products/ProductDialog";
import { ScenarioSelectorDialog, ScenarioData } from "@/components/products/ScenarioSelectorDialog";
import { ProductDetailViewDialog } from "@/components/products/ProductDetailViewDialog";
import { TRANSPORT_MODES, LOAD_TYPES, SERVICE_SCOPES, DELIVERY_MODES } from "@/lib/constants";
import { catalogData, ProductCatalogItem } from "@/lib/catalogData";
import { useNavigate } from "react-router-dom";
import { SKUScheduleBoard } from "@/components/products/SKUScheduleBoard";

// Use the exact interface from catalogData as the source of truth
type ProductListItem = ProductCatalogItem & {
  // Derived fields for UI logic
  transportMode: string;
  loadType: string;
  serviceScope: string;
  statusTag: "active" | "draft" | "deprecated";
  marketingName: string; // Add marketing name to the type
};


// 运营限制定义 (Operational Constraints)
interface OperationalConstraint {
  id: string;
  name: string;
  type: "time" | "location" | "cargo" | "packaging";
  description: string;
  defaultValue: boolean;
  impactDescription: string;
}

// 可售库存单元 (Sellable SKU)
interface OperationalSKU {
  id: string;
  skuCode: string;
  baseProduct: string;
  constraintsApplied: string[]; // List of constraint names
  specification: string;
  inventory: number;
  status: "available" | "restricted";
}



const INITIAL_CONSTRAINTS: OperationalConstraint[] = [
  { id: "c1", name: "带电货物限制", type: "cargo", description: "仅接受内置锂电池，不接受纯电池", defaultValue: true, impactDescription: "需加收特殊处理费" },
  { id: "c2", name: "偏远地区派送", type: "location", description: "目的地属于偏远地区列表", defaultValue: false, impactDescription: "时效增加3-5天，加收偏远附加费" },
  { id: "c3", name: "超长超重件", type: "packaging", description: "单件长度>120cm或重量>30kg", defaultValue: false, impactDescription: "需确认叉车服务" },
  { id: "c4", name: "周末收货", type: "time", description: "需要在周末或节假日进行收货操作", defaultValue: false, impactDescription: "需预约加班服务" },
];

const getCountryName = (code: string) => {
  const map: Record<string, string> = {
    "CN": "中",
    "CHN": "中",
    "USA": "美",
    "US": "美",
    "GBR": "英",
    "UK": "英",
    "DEU": "德",
    "RUS": "俄",
    "VNM": "越",
    "EU": "欧"
  };
  return map[code] || code;
};

const getTransportModeName = (mode: string) => {
  const map: Record<string, string> = {
    "SEA": "海运",
    "AIR": "空运",
    "RAIL": "铁路",
    "TRUCK": "卡航",
    "MULTI": "联运"
  };
  return map[mode] || mode;
};

export default function Products() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("product-list");
  
  const [products, setProducts] = useState<ProductListItem[]>(() => 
    catalogData.map((item, index) => {
      const isUS = item.dest_country === "USA" || item.dest_country === "US";
      // Infer attributes based on data characteristics
      // Priority: use item.transport_mode if available
      const transportModeMap: Record<string, string> = { '美森': 'SEA', 'Sea': 'SEA', 'TRUCK': 'TRUCK' };
      const transportMode = item.transport_mode || transportModeMap[item.carrier] || (isUS ? "SEA" : "TRUCK");
      const loadType = transportMode === "SEA" ? "LCL" : "LTL";
      const serviceScope = "DOOR-DOOR"; // Simplified for demo as per user request
      
      // Generate Marketing Name
      // Logic: [OriginCountry][DestCountry][TransportModeName][ServiceType]
      // Example: 中美海运拼箱, 中欧卡航快运
      const originName = getCountryName(item.origin_country);
      const destName = getCountryName(item.dest_country);
      const modeName = getTransportModeName(transportMode);
      
      let serviceType = "专线";
      if (transportMode === "SEA") serviceType = "拼箱";
      if (transportMode === "TRUCK") serviceType = "快运";
      if (item.id.startsWith("GEN-NODE")) serviceType = "节点服务";
      if (item.id.startsWith("GEN-DOC")) serviceType = "单证服务";

      const marketingName = (item.id.startsWith("GEN-NODE") || item.id.startsWith("GEN-DOC"))
        ? item.remarks // Use remarks for non-transport products as they are more descriptive
        : `${originName}${destName}${modeName}${serviceType}`;

      return {
        id: `catalog-${index}`, // Ensure ID is consistent
        marketingName: marketingName,
        productCode: item.product_code || `PC-${item.origin_country}-${item.dest_country}-${transportMode}`,
        productType: "TRANSPORT" as const,
        statusTag: (item.status === "生效中" || item.status === "有效") ? "active" : "draft" as "active" | "draft",
        transportMode,
        loadType,
        serviceScope,
        ...item, // Spread original catalog item
        // Override whitepaper if null/empty in item
        whitepaper: item.whitepaper || (transportMode === "SEA" ? "WP-CN-US-SEA-LCL-V1.0" : "SPS-TRUCK-LTL-RUS"),
      };
    })
  );
  const [activeConstraints, setActiveConstraints] = useState<Set<string>>(new Set(["c1"]));
  const [selectedProduct, setSelectedProduct] = useState<ProductListItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filter States
  const [transportMode, setTransportMode] = useState("all");
  const [loadType, setLoadType] = useState("all");
  const [serviceScope, setServiceScope] = useState("all");
  const [deliveryMode, setDeliveryMode] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleConstraint = (id: string) => {
    const newConstraints = new Set(activeConstraints);
    if (newConstraints.has(id)) {
      newConstraints.delete(id);
    } else {
      newConstraints.add(id);
    }
    setActiveConstraints(newConstraints);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // 1. Filter by Transport Mode
      if (transportMode !== "all" && product.transportMode !== transportMode) return false;
      
      // 2. Filter by Load Type
      if (loadType !== "all" && product.loadType !== loadType) return false;

      // 3. Filter by Service Scope
      if (serviceScope !== "all" && product.serviceScope !== serviceScope) return false;

      // 4. Search Query (Name or Code)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          product.marketingName.toLowerCase().includes(query) ||
          product.productCode.toLowerCase().includes(query) ||
          product.origin_country.toLowerCase().includes(query) ||
          product.dest_country.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [transportMode, loadType, serviceScope, searchQuery, products]);

  // Handle row click
  const handleRowClick = (product: ProductListItem) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleCreateClick = () => {
    const newProduct: ProductListItem = {
      id: "new_product",
      marketingName: "新建产品",
      productCode: "",
      productType: "TRANSPORT",
      statusTag: "draft",
      transportMode: "SEA",
      loadType: "LCL",
      serviceScope: "DOOR-DOOR",
      status: "草稿",
      origin_country: "",
      origin_port: "",
      dest_country: "",
      dest_region: "",
      dest_port: "",
      whitepaper: "",
    };
    setSelectedProduct(newProduct);
    setIsDetailOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">产品中心</h2>
          <p className="text-muted-foreground mt-2">
            管理所有核心物流产品及其SKU衍生策略
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate("/products/specs")}>
            <Settings className="mr-2 h-4 w-4" />
            规格模板
          </Button>
          <Button onClick={handleCreateClick}>
            <Plus className="mr-2 h-4 w-4" />
            新建产品
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="product-list" className="gap-2">
            <Box className="h-4 w-4" />
            产品清单
          </TabsTrigger>
          <TabsTrigger value="sku-list" className="gap-2">
            <Package className="h-4 w-4" />
            SKU 视图
          </TabsTrigger>
          <TabsTrigger value="sku-schedule" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            SKU 调度台
          </TabsTrigger>
        </TabsList>

        <TabsContent value="product-list" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>产品目录 ({filteredProducts.length})</CardTitle>
                <div className="flex items-center gap-2">
                  {/* Transport Mode Filter */}
                  <Select value={transportMode} onValueChange={setTransportMode}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="干线运输方式" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部运输方式</SelectItem>
                      {TRANSPORT_MODES.map(mode => (
                        <SelectItem key={mode.code} value={mode.code}>{mode.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Load Type Filter - Only show if Transport Mode is selected or relevant */}
                  <Select value={loadType} onValueChange={setLoadType}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="拼装类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部类型</SelectItem>
                      {LOAD_TYPES.map(type => (
                        <SelectItem key={type.code} value={type.code}>{type.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Service Scope Filter */}
                  <Select value={serviceScope} onValueChange={setServiceScope}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="服务区间" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部区间</SelectItem>
                      {SERVICE_SCOPES.map(group => (
                        <SelectGroup key={group.name}>
                          <SelectLabel>{group.name}</SelectLabel>
                          {group.items.map(item => (
                            <SelectItem key={item.code} value={item.code}>{item.name}</SelectItem>
                          ))}
                        </SelectGroup>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="搜索产品名称或编码..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-[300px]"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">产品名称</TableHead>
                    <TableHead className="w-[350px]">产品编码</TableHead>
                    <TableHead>起运地</TableHead>
                    <TableHead>目的地</TableHead>
                    <TableHead>参考时效</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow 
                      key={product.id} 
                      className="hover:bg-muted/50 cursor-pointer"
                      onClick={() => handleRowClick(product)}
                    >
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{product.marketingName}</span>
                          <span className="text-xs text-muted-foreground">{product.whitepaper}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{product.productCode}</TableCell>
                      <TableCell>{product.origin_country} ({product.origin_port})</TableCell>
                      <TableCell>{product.dest_country} ({product.dest_region})</TableCell>
                      <TableCell>{product.transit_time}</TableCell>
                      <TableCell>
                        <Badge variant={product.statusTag === "active" ? "default" : "secondary"}>
                          {product.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={(e) => {
                          e.stopPropagation();
                          handleRowClick(product);
                        }}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SKU List Tab */}
        <TabsContent value="sku-list" className="mt-4">
          <Card className="bg-blue-50/50 border-blue-100 mb-6">
            <CardContent className="flex items-center justify-between p-6">
              <div className="space-y-1">
                <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  SKU 调度与库存管理
                </h3>
                <p className="text-sm text-blue-700">
                  需要进行 <b>排期管理</b>、<b>库存注入</b> 或 <b>滚单规则配置</b>？请前往独立的库存调度台。
                </p>
              </div>
              <Button onClick={() => navigate("/products/inventory")} className="bg-blue-600 hover:bg-blue-700">
                前往 SKU 调度台
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Left: Operational Constraints Selector */}
            <div className="md:col-span-1 space-y-4">
              <Card className="h-full border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sliders className="h-4 w-4" />
                    运营环境限制
                  </CardTitle>
                  <CardDescription className="text-xs">
                    定义物流履约过程中的实际操作限制，这些限制将动态生成SKU。
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {INITIAL_CONSTRAINTS.map((constraint) => (
                    <div key={constraint.id} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor={constraint.id} className="text-sm font-medium flex items-center gap-2">
                          {constraint.type === "location" && <Truck className="h-3 w-3 text-blue-500" />}
                          {constraint.type === "cargo" && <Package className="h-3 w-3 text-orange-500" />}
                          {constraint.type === "packaging" && <Box className="h-3 w-3 text-purple-500" />}
                          {constraint.type === "time" && <Clock className="h-3 w-3 text-red-500" />}
                          {constraint.name}
                        </Label>
                        <Switch
                          id={constraint.id}
                          checked={activeConstraints.has(constraint.id)}
                          onCheckedChange={() => toggleConstraint(constraint.id)}
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground pl-5">
                        {constraint.description}
                      </p>
                      {activeConstraints.has(constraint.id) && (
                        <div className="ml-5 bg-accent/10 text-accent text-[10px] px-2 py-1 rounded border border-accent/20 flex items-start gap-1">
                          <AlertCircle className="h-3 w-3 mt-0.5 shrink-0" />
                          {constraint.impactDescription}
                        </div>
                      )}
                      <Separator className="mt-2" />
                    </div>
                  ))}
                  <Button variant="outline" className="w-full text-xs gap-1" size="sm">
                    <Settings className="h-3 w-3" />
                    配置更多限制条件
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right: Generated SKUs Table */}
            <div className="md:col-span-3">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>生成的 SKU 列表</CardTitle>
                      <CardDescription className="mt-1">
                        基于当前选择的 {activeConstraints.size} 个限制条件，系统生成了以下可售单元
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <FileText className="mr-2 h-4 w-4" />
                      导出 SKU 清单
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>SKU 编码</TableHead>
                        <TableHead>基础产品</TableHead>
                        <TableHead>包含限制</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead className="text-right">库存</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.slice(0, 5).map((product, idx) => (
                        <TableRow key={`sku-${idx}`}>
                          <TableCell className="font-mono text-xs">
                            {product.productCode}-S{idx+1}
                          </TableCell>
                          <TableCell className="font-medium text-sm">
                            {product.marketingName}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1 flex-wrap">
                              {Array.from(activeConstraints).map(cid => {
                                const c = INITIAL_CONSTRAINTS.find(ic => ic.id === cid);
                                return c ? (
                                  <Badge key={cid} variant="outline" className="text-[10px] px-1 py-0 h-5">
                                    {c.name}
                                  </Badge>
                                ) : null;
                              })}
                              {activeConstraints.size === 0 && <span className="text-xs text-muted-foreground">标准服务</span>}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Available</Badge>
                          </TableCell>
                          <TableCell className="text-right text-sm">
                            {product.inventory_kg || 1000} KG
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sku-schedule" className="mt-4">
           <SKUScheduleBoard />
        </TabsContent>
      </Tabs>

      {/* Product Detail View Dialog */}
      <ProductDetailViewDialog 
        open={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
        product={selectedProduct}
        marketingName={selectedProduct?.marketingName}
        initialEditing={selectedProduct?.id === "new_product"}
        onSave={(updatedProduct) => {
          if (selectedProduct?.id === "new_product") {
            // Create new product
            const newId = `catalog-${Date.now()}`;
            const newProduct = { ...updatedProduct, id: newId } as ProductListItem;
            setProducts(prev => [newProduct, ...prev]);
            setIsDetailOpen(false);
          } else {
            // Update existing product
            setProducts(prev => prev.map(p => 
              p.id === selectedProduct?.id ? { ...p, ...updatedProduct } : p
            ));
            setSelectedProduct(prev => prev ? { ...prev, ...updatedProduct } : null);
          }
        }}
      />
    </div>
  );
}
