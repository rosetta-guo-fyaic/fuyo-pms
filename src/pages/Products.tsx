import { useState } from "react";
import { Search, Filter, Plus, MoreHorizontal, Eye, Edit, Trash2, FileText, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ProductDialog, ProductData } from "@/components/products/ProductDialog";
import { ScenarioSelectorDialog, ScenarioData } from "@/components/products/ScenarioSelectorDialog";
import { TRANSPORT_MODES, LOAD_TYPES, SERVICE_SCOPES } from "@/lib/constants";
import { useNavigate } from "react-router-dom";

// Interface for Product List
interface ProductListItem {
  id: string;
  marketingName: string; // 产品的营销名
  whitepaper: string;    // 产品的白皮书
  productCode: string;   // 产品编码
  productType: "TRANSPORT" | "NODE" | "DOCUMENTATION"; // 产品类型
  status: "active" | "draft" | "deprecated";
  
  // Transport Segment
  originCountry: string;
  originPort: string;
  destCountry: string;
  destPort: string;

  // Carrier Info
  carrier: string;
  alliance: string;
  serviceLoop: string;
  
  // Price Info (Reference)
  price20GP?: number;
  price40GP?: number;
  price40HQ?: number;
  localCharge: string;
  
  // Inventory & Ops
  inventoryStatus: "ample" | "tight" | "shortage";
  restrictions: string;
  
  // Timeliness
  transitTime: string;
  validity: string;
  
  // Owner
  owner: string;
  updateTime: string;
}

// Interface for SKU List
interface SkuListItem {
  id: string;
  productName: string;
  specification: string; // 规格 (3D elements: e.g. 20GP, 40HQ, LCL-CBM)
  price: number;         // 价钱
  inventoryStatus: "in_stock" | "low_stock" | "out_of_stock"; // 库存状态
  unit: string;
}

const productList: ProductListItem[] = [
  {
    id: "1",
    marketingName: "中德海运拼箱门到门标准",
    whitepaper: "WP-CN-DE-SEA-LCL-V2.0",
    productCode: "PC-CN-DE-SEA-LCL-DOOR-B2B-STD",
    productType: "TRANSPORT",
    status: "active",
  },
  {
    id: "2",
    marketingName: "中美海运整柜港到港标准",
    whitepaper: "WP-CN-US-SEA-FCL-V1.5",
    productCode: "PC-CN-US-SEA-FCL-PORT-B2B-STD",
    productType: "TRANSPORT",
    status: "active",
  },
  {
    id: "3",
    marketingName: "中英海运拼箱仓到仓快速",
    whitepaper: "WP-CN-UK-SEA-LCL-V1.0",
    productCode: "PC-CN-UK-SEA-LCL-WH-B2B-EXP",
    productType: "TRANSPORT",
    status: "draft",
  },
  {
    id: "4",
    marketingName: "中法海运拼箱门到门B2C",
    whitepaper: "WP-CN-FR-SEA-LCL-V1.2",
    productCode: "PC-CN-FR-SEA-LCL-DOOR-B2C-STD",
    productType: "TRANSPORT",
    status: "active",
  },
];

const skuList: SkuListItem[] = [
  {
    id: "SKU-001",
    productName: "中德海运拼箱门到门标准",
    specification: "标准箱 (CBM)",
    price: 850,
    unit: "USD",
    inventoryStatus: "in_stock",
  },
  {
    id: "SKU-002",
    productName: "中美海运整柜港到港标准",
    specification: "20GP",
    price: 3200,
    unit: "USD",
    inventoryStatus: "low_stock",
  },
  {
    id: "SKU-003",
    productName: "中美海运整柜港到港标准",
    specification: "40HQ",
    price: 4500,
    unit: "USD",
    inventoryStatus: "in_stock",
  },
  {
    id: "SKU-004",
    productName: "中英海运拼箱仓到仓快速",
    specification: "托盘 (Pallet)",
    price: 1200,
    unit: "USD",
    inventoryStatus: "out_of_stock",
  },
  {
    id: "SKU-005",
    productName: "中法海运拼箱门到门B2C",
    specification: "小包 (Kg)",
    price: 12.5,
    unit: "USD",
    inventoryStatus: "in_stock",
  },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState("product-list");
  const [searchQuery, setSearchQuery] = useState("");
  const [productTypeFilter, setProductTypeFilter] = useState<string>("all");
  const [transportModeFilter, setTransportModeFilter] = useState<string>("all");
  const [loadTypeFilter, setLoadTypeFilter] = useState<string>("all");
  const [serviceScopeFilter, setServiceScopeFilter] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [scenarioSelectorOpen, setScenarioSelectorOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "view" | "edit">("create");
  const [selectedProduct, setSelectedProduct] = useState<ProductData | undefined>(undefined);
  const navigate = useNavigate();

  const filteredProducts = productList.filter((product) => {
    const matchesSearch = 
      product.marketingName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.productCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = productTypeFilter === "all" || product.productType === productTypeFilter;
    const matchesTransportMode = transportModeFilter === "all" || 
      product.productCode.includes(transportModeFilter);
    const matchesLoadType = loadTypeFilter === "all" || 
      product.productCode.includes(loadTypeFilter);
    const matchesServiceScope = serviceScopeFilter === "all" || 
      product.productCode.includes(serviceScopeFilter);
    return matchesSearch && matchesType && matchesTransportMode && matchesLoadType && matchesServiceScope;
  });

  const handleCreate = () => {
    setScenarioSelectorOpen(true);
  };

  const handleScenarioConfirm = (data: ScenarioData) => {
    setScenarioSelectorOpen(false);
    
    // Construct query parameters
    const params = new URLSearchParams();
    params.append("category", data.category);
    
    if (data.subScenario) {
      params.append("orgType", data.subScenario.orgType);
      params.append("mode", data.subScenario.transportMode);
      params.append("crossBorder", data.subScenario.crossBorder);
    }
    
    navigate(`/products/create?${params.toString()}`);
  };

  const getInventoryStatusBadge = (status: string) => {
    switch (status) {
      case "in_stock":
        return <Badge className="bg-success/10 text-success border-success/20">充足</Badge>;
      case "low_stock":
        return <Badge className="bg-warning/10 text-warning border-warning/20">紧张</Badge>;
      case "out_of_stock":
        return <Badge variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20">缺货</Badge>;
      default:
        return <Badge variant="outline">未知</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">产品目录</h1>
          <p className="page-description">
            管理产品清单及SKU定义
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          新建产品
        </Button>
      </div>

      <ProductDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        product={selectedProduct}
      />

      <ScenarioSelectorDialog
        open={scenarioSelectorOpen}
        onOpenChange={setScenarioSelectorOpen}
        onConfirm={handleScenarioConfirm}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="product-list">产品清单</TabsTrigger>
          <TabsTrigger value="sku-list">SKU清单</TabsTrigger>
        </TabsList>

        {/* Product List Tab */}
        <TabsContent value="product-list" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">产品列表</CardTitle>
                <div className="flex items-center gap-2">
                  <Select value={productTypeFilter} onValueChange={setProductTypeFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="选择产品类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部类型</SelectItem>
                      <SelectItem value="TRANSPORT">运输类产品</SelectItem>
                      <SelectItem value="NODE">节点类产品</SelectItem>
                      <SelectItem value="DOCUMENTATION">文件类产品</SelectItem>
                    </SelectContent>
                  </Select>

                  {productTypeFilter === "TRANSPORT" && (
                    <>
                      <Select value={transportModeFilter} onValueChange={setTransportModeFilter}>
                        <SelectTrigger className="w-[130px]">
                          <SelectValue placeholder="运输方式" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">全部方式</SelectItem>
                          {TRANSPORT_MODES.map((mode) => (
                            <SelectItem key={mode.code} value={mode.code}>
                              {mode.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={loadTypeFilter} onValueChange={setLoadTypeFilter}>
                        <SelectTrigger className="w-[130px]">
                          <SelectValue placeholder="拼装类型" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">全部类型</SelectItem>
                          {LOAD_TYPES.map((type) => (
                            <SelectItem key={type.code} value={type.code}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={serviceScopeFilter} onValueChange={setServiceScopeFilter}>
                        <SelectTrigger className="w-[130px]">
                          <SelectValue placeholder="服务区间" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">全部区间</SelectItem>
                          {SERVICE_SCOPES.map((scope) => (
                            <SelectItem key={scope.code} value={scope.code}>
                              {scope.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </>
                  )}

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
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>产品的营销名</TableHead>
                    <TableHead>产品类型</TableHead>
                    <TableHead>产品的白皮书</TableHead>
                    <TableHead>产品编码</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Box className="h-4 w-4 text-accent" />
                          {product.marketingName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{
                          product.productType === "TRANSPORT" ? "运输类" :
                          product.productType === "NODE" ? "节点类" : "文件类"
                        }</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <FileText className="h-4 w-4" />
                          {product.whitepaper}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{product.productCode}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2">
                              <Eye className="h-4 w-4" />
                              查看详情
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" />
                              编辑产品
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">SKU 列表</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="搜索SKU..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-[300px]"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>所属产品</TableHead>
                    <TableHead>规格</TableHead>
                    <TableHead>价钱</TableHead>
                    <TableHead>库存状态</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {skuList.map((sku) => (
                    <TableRow key={sku.id}>
                      <TableCell className="font-medium">{sku.productName}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{sku.specification}</Badge>
                      </TableCell>
                      <TableCell className="font-mono font-medium text-accent">
                        {sku.price} {sku.unit}
                      </TableCell>
                      <TableCell>
                        {getInventoryStatusBadge(sku.inventoryStatus)}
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
