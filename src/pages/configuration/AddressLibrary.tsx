import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// 模拟数据类型
type AddressType = "seaport" | "airport" | "railway" | "warehouse" | "address";

interface Address {
  id: string;
  type: AddressType;
  name: string;
  code?: string; // 港口代码/站点代码
  details: string;
  zipCode?: string;
  group?: string;
  status: "active" | "inactive";
}

const initialAddresses: Address[] = [
  { id: "1", type: "seaport", name: "上海港", code: "CNSHA", details: "中国上海", group: "华东区", status: "active" },
  { id: "2", type: "airport", name: "浦东国际机场", code: "PVG", details: "中国上海浦东新区", group: "华东区", status: "active" },
  { id: "3", type: "warehouse", name: "洛杉矶一号仓", details: "1234 Warehouse St, Los Angeles, CA", zipCode: "90001", group: "美西", status: "active" },
];

const typeLabels: Record<AddressType, string> = {
  seaport: "海运港口",
  airport: "航空港口",
  railway: "铁路站点",
  warehouse: "网点仓库",
  address: "具体地址",
};

export default function AddressLibrary() {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // 新增地址表单状态
  const [newAddress, setNewAddress] = useState<Partial<Address>>({
    type: "address",
    status: "active",
  });

  const handleAdd = () => {
    if (!newAddress.name || !newAddress.type) return;
    
    const address: Address = {
      id: Math.random().toString(36).substr(2, 9),
      type: newAddress.type as AddressType,
      name: newAddress.name,
      details: newAddress.details || "",
      code: newAddress.code,
      zipCode: newAddress.zipCode,
      group: newAddress.group,
      status: "active",
    };

    setAddresses([...addresses, address]);
    setIsAddOpen(false);
    setNewAddress({ type: "address", status: "active" });
  };

  const filteredAddresses = addresses.filter(addr => {
    const matchesType = filterType === "all" || addr.type === filterType;
    const matchesSearch = addr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          addr.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (addr.code && addr.code.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">地址库</h1>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              新增地址
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>新增地址</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">类型</Label>
                <Select
                  value={newAddress.type}
                  onValueChange={(val) => setNewAddress({ ...newAddress, type: val as AddressType })}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="选择类型" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(typeLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">名称</Label>
                <Input
                  id="name"
                  value={newAddress.name || ""}
                  onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                  className="col-span-3"
                  placeholder="如：上海港"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="code" className="text-right">代码</Label>
                <Input
                  id="code"
                  value={newAddress.code || ""}
                  onChange={(e) => setNewAddress({ ...newAddress, code: e.target.value })}
                  className="col-span-3"
                  placeholder="港口/站点代码 (选填)"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="group" className="text-right">分组</Label>
                <Input
                  id="group"
                  value={newAddress.group || ""}
                  onChange={(e) => setNewAddress({ ...newAddress, group: e.target.value })}
                  className="col-span-3"
                  placeholder="如：华东区"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="zipCode" className="text-right">邮编</Label>
                <Input
                  id="zipCode"
                  value={newAddress.zipCode || ""}
                  onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                  className="col-span-3"
                  placeholder="选填"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="details" className="text-right">详细地址</Label>
                <Input
                  id="details"
                  value={newAddress.details || ""}
                  onChange={(e) => setNewAddress({ ...newAddress, details: e.target.value })}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleAdd}>保存</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>地址列表</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索名称、代码或地址"
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="所有类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">所有类型</SelectItem>
                  {Object.entries(typeLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>代码</TableHead>
                <TableHead>分组</TableHead>
                <TableHead>详细地址</TableHead>
                <TableHead>邮编</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAddresses.map((addr) => (
                <TableRow key={addr.id}>
                  <TableCell className="font-medium">{addr.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{typeLabels[addr.type]}</Badge>
                  </TableCell>
                  <TableCell>{addr.code || "-"}</TableCell>
                  <TableCell>{addr.group || "-"}</TableCell>
                  <TableCell>{addr.details}</TableCell>
                  <TableCell>{addr.zipCode || "-"}</TableCell>
                  <TableCell>
                    <Badge variant={addr.status === "active" ? "default" : "secondary"}>
                      {addr.status === "active" ? "启用" : "停用"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredAddresses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    暂无数据
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
