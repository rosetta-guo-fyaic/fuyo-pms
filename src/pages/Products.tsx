import { useState } from "react";
import { Search, Filter, Plus, MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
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
import { ProductDialog, ProductData } from "@/components/products/ProductDialog";

interface Product {
  id: string;
  productCode: string;
  productName: string;
  origin: string;
  destination: string;
  mainLeg: string;
  loadForm: string;
  deliveryMode: string;
  status: "active" | "draft" | "deprecated";
  owner: string;
  version: string;
  effectiveDate: string;
}

const products: Product[] = [
  {
    id: "1",
    productCode: "PC-CN-DE-SEA-LCL-DOOR-B2B-STD",
    productName: "中德海运拼箱门到门标准",
    origin: "CN",
    destination: "DE",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "DOOR",
    status: "active",
    owner: "张经理",
    version: "V2.0",
    effectiveDate: "2024-01-15",
  },
  {
    id: "2",
    productCode: "PC-CN-US-SEA-FCL-PORT-B2B-STD",
    productName: "中美海运整柜港到港标准",
    origin: "CN",
    destination: "US",
    mainLeg: "SEA",
    loadForm: "FCL",
    deliveryMode: "PORT",
    status: "active",
    owner: "李经理",
    version: "V1.5",
    effectiveDate: "2024-01-10",
  },
  {
    id: "3",
    productCode: "PC-CN-UK-SEA-LCL-WH-B2B-EXP",
    productName: "中英海运拼箱仓到仓快速",
    origin: "CN",
    destination: "UK",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "WH",
    status: "draft",
    owner: "王经理",
    version: "V1.0",
    effectiveDate: "2024-02-01",
  },
  {
    id: "4",
    productCode: "PC-CN-FR-SEA-LCL-DOOR-B2C-STD",
    productName: "中法海运拼箱门到门B2C",
    origin: "CN",
    destination: "FR",
    mainLeg: "SEA",
    loadForm: "LCL",
    deliveryMode: "DOOR",
    status: "active",
    owner: "张经理",
    version: "V1.2",
    effectiveDate: "2024-01-08",
  },
  {
    id: "5",
    productCode: "PC-CN-NL-RAIL-FCL-PORT-B2B-ECO",
    productName: "中荷铁运整柜港到港经济",
    origin: "CN",
    destination: "NL",
    mainLeg: "RAIL",
    loadForm: "FCL",
    deliveryMode: "PORT",
    status: "deprecated",
    owner: "李经理",
    version: "V1.0",
    effectiveDate: "2023-06-01",
  },
];

const statusConfig = {
  active: {
    label: "生效中",
    className: "bg-success/10 text-success border-success/20",
  },
  draft: {
    label: "草稿",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  deprecated: {
    label: "已废止",
    className: "bg-muted text-muted-foreground border-border",
  },
};

const mainLegLabels: Record<string, string> = {
  SEA: "海运",
  AIR: "空运",
  RAIL: "铁路",
  TRUCK: "陆运",
};

const loadFormLabels: Record<string, string> = {
  LCL: "拼箱",
  FCL: "整柜",
  LTL: "零担",
  FTL: "整车",
};

export default function Products() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create");
  const [selectedProduct, setSelectedProduct] = useState<ProductData | undefined>();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.productCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreate = () => {
    setSelectedProduct(undefined);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleView = (product: Product) => {
    setSelectedProduct({
      productCode: product.productCode,
      productName: product.productName,
      productType: "Transport",
      ownerTenant: "Didadi",
      ownerDept: "B2B_Center",
      version: product.version,
      status: product.status,
      transportMode: product.mainLeg as any,
      incoterms: "DDP",
      unit: "CBM",
      originRegion: [product.origin],
      destRegion: [product.destination],
      cargoType: ["General"],
      estTransitTime: "35-40天",
      timeBenchmark: "ETD",
      cutOffTime: "每周五 18:00",
      minMarginRate: "15%",
      salesChannel: ["Direct"],
      assemblyRules: [],
      linkedSOP: "SOP-EU-SEA-LCL-001",
    });
    setDialogMode("view");
    setDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    handleView(product);
    setDialogMode("edit");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">产品目录</h1>
          <p className="page-description">
            管理所有ProductCode产品编码，支持搜索、筛选和编辑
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

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              总产品数
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              生效中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">38</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              草稿
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              已废止
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="搜索产品编码或名称..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="状态筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="active">生效中</SelectItem>
                  <SelectItem value="draft">草稿</SelectItem>
                  <SelectItem value="deprecated">已废止</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                更多筛选
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[280px]">产品编码</TableHead>
                <TableHead>产品名称</TableHead>
                <TableHead>干线方式</TableHead>
                <TableHead>装载形态</TableHead>
                <TableHead>交付方式</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead>版本</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-mono text-sm">
                    {product.productCode}
                  </TableCell>
                  <TableCell>{product.productName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {mainLegLabels[product.mainLeg]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {loadFormLabels[product.loadForm]}
                    </Badge>
                  </TableCell>
                  <TableCell>{product.deliveryMode}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusConfig[product.status].className}
                    >
                      {statusConfig[product.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{product.owner}</TableCell>
                  <TableCell>{product.version}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2" onClick={() => handleView(product)}>
                          <Eye className="h-4 w-4" />
                          查看详情
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2" onClick={() => handleEdit(product)}>
                          <Edit className="h-4 w-4" />
                          编辑
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <Trash2 className="h-4 w-4" />
                          删除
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
    </div>
  );
}
