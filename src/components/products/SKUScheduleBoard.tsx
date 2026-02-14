import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Package, 
  Ship, 
  Lock, 
  Unlock, 
  DollarSign, 
  AlertCircle,
  MoreHorizontal,
  Plus,
  ArrowRightLeft,
  Settings,
  History,
  RotateCcw
} from "lucide-react";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Progress } from "@/components/ui/progress";

// --- Types ---

type SKUStatus = "selling" | "closing" | "sold_out" | "closed";

interface SKUInstance {
  id: string;
  productId: string;
  poolKeyId?: string; // Source Pool Key
  cutOffDate: Date;
  price: number;
  currency: string;
  totalQuota: number; // 总配额
  availableQuota: number; // 可售
  lockedQuota: number; // 已锁
  soldQuota: number; // 已售
  status: SKUStatus;
}

interface ProductRow {
  id: string;
  name: string;
  code: string;
  transportMode: string;
}

interface PoolKey {
  id: string;
  poolKey: string;
  supplier: string;
  cost: string;
  remaining: number;
}

// --- Mock Data Generators ---

const mockPoolKeys: PoolKey[] = [
  { id: "PK-001", poolKey: "PK-EU-SEA-LCL-WH-B2B-STD-GEN", supplier: "COSCO直营", cost: "$2,800/CBM", remaining: 500 },
  { id: "PK-002", poolKey: "PK-NA-SEA-LCL-WH-B2B-STD-GEN", supplier: "马士基代理", cost: "$3,500/CBM", remaining: 320 },
  { id: "PK-003", poolKey: "PK-FCL-COSCO-CNEAST-EUNORTH-2405W", supplier: "中远海运", cost: "$4,500/20GP", remaining: 50 },
];

const generateDates = (startDate: Date, days: number) => {
  return Array.from({ length: days }, (_, i) => addDays(startDate, i));
};

const mockProducts: ProductRow[] = [
  { id: "P001", name: "中美海运拼箱-美西快船", code: "CN-US-LCL-SEA-LAX-F", transportMode: "SEA" },
  { id: "P002", name: "中美海运整柜-盐田直航", code: "CN-US-FCL-SEA-YTN-D", transportMode: "SEA" },
  { id: "P003", name: "中欧班列-蓉欧快线", code: "CN-EU-RAIL-CDU-F", transportMode: "RAIL" },
  { id: "P004", name: "中美空运-浦东直飞", code: "CN-US-AIR-PVG-D", transportMode: "AIR" },
];

// Helper to generate random SKU data
const generateMockSKUs = (products: ProductRow[], dates: Date[]): Record<string, SKUInstance> => {
  const skuMap: Record<string, SKUInstance> = {};
  
  products.forEach(product => {
    dates.forEach(date => {
      // Only generate SKUs for specific days (e.g., Wed/Fri for Sea, Daily for Air)
      const dayOfWeek = date.getDay();
      const shouldGenerate = 
        product.transportMode === 'AIR' ? true : 
        product.transportMode === 'RAIL' ? [2, 5].includes(dayOfWeek) : // Tue, Fri
        [3, 5].includes(dayOfWeek); // Wed, Fri for Sea

      if (shouldGenerate) {
        const key = `${product.id}-${format(date, 'yyyy-MM-dd')}`;
        const total = product.transportMode === 'FCL' ? 50 : 200;
        const sold = Math.floor(Math.random() * (total * 0.8));
        const locked = Math.floor(Math.random() * (total * 0.1));
        const available = total - sold - locked;
        
        let status: SKUStatus = "selling";
        if (available <= 0) status = "sold_out";
        else if (available < total * 0.2) status = "closing";

        skuMap[key] = {
          id: `SKU-${Math.random().toString(36).substr(2, 9)}`,
          productId: product.id,
          poolKeyId: "PK-001",
          cutOffDate: date,
          price: product.transportMode === 'AIR' ? 35 + Math.floor(Math.random() * 5) : 1500 + Math.floor(Math.random() * 500),
          currency: product.transportMode === 'AIR' ? "CNY/KG" : "USD",
          totalQuota: total,
          availableQuota: available,
          lockedQuota: locked,
          soldQuota: sold,
          status: status
        };
      }
    });
  });
  return skuMap;
};

// --- Components ---

const StatusBadge = ({ status }: { status: SKUStatus }) => {
  const styles = {
    selling: "bg-green-100 text-green-700 hover:bg-green-200 border-green-200",
    closing: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-yellow-200",
    sold_out: "bg-red-100 text-red-700 hover:bg-red-200 border-red-200",
    closed: "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200",
  };
  
  const labels = {
    selling: "热卖中",
    closing: "余位紧张",
    sold_out: "已售罄",
    closed: "已截关",
  };

  return <Badge variant="outline" className={`text-xs px-1 py-0 h-5 ${styles[status]}`}>{labels[status]}</Badge>;
};

const SKUCell = ({ sku, onClick, onInject }: { sku?: SKUInstance, onClick: () => void, onInject: () => void }) => {
  if (!sku) {
    return (
      <div 
        className="h-24 w-32 bg-slate-50/50 border border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center text-slate-400 gap-1 hover:bg-blue-50 hover:text-blue-500 hover:border-blue-200 cursor-pointer transition-all group" 
        onClick={onInject}
        title="点击从组装池注入库存"
      >
        <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">注入库存</span>
      </div>
    );
  }

  const percent = Math.round(((sku.totalQuota - sku.availableQuota) / sku.totalQuota) * 100);

  return (
    <div 
      className="h-24 w-32 bg-white border border-slate-200 rounded-md p-2 flex flex-col justify-between hover:shadow-md hover:border-blue-300 cursor-pointer transition-all group relative"
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <span className="font-bold text-sm text-slate-700">
           {sku.currency === 'USD' ? '$' : '¥'}{sku.price}
        </span>
        <StatusBadge status={sku.status} />
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>余 {sku.availableQuota}</span>
          <span>总 {sku.totalQuota}</span>
        </div>
        <Progress value={percent} className={`h-1.5 ${sku.status === 'closing' ? '[&>div]:bg-yellow-500' : sku.status === 'sold_out' ? '[&>div]:bg-red-500' : '[&>div]:bg-green-500'}`} />
      </div>

      {sku.lockedQuota > 0 && (
        <div className="absolute top-8 right-1">
          <Badge variant="secondary" className="text-[10px] h-4 px-1 bg-purple-50 text-purple-600 border-purple-100 flex gap-0.5">
            <Lock className="w-2 h-2" /> {sku.lockedQuota}
          </Badge>
        </div>
      )}
    </div>
  );
};

const InjectSKUDialog = ({ open, onOpenChange, date, product }: { open: boolean, onOpenChange: (open: boolean) => void, date: Date | null, product: ProductRow | null }) => {
  if (!date || !product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>注入库存 (Inject Inventory)</DialogTitle>
          <DialogDescription>
            从组装池中划拨配额，生成新的 SKU 实例
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-slate-50 p-2 rounded">
             <CalendarIcon className="w-4 h-4" /> {format(date, "yyyy-MM-dd")}
             <span className="text-slate-300">|</span>
             <Ship className="w-4 h-4" /> {product.name}
          </div>

          <div className="space-y-2">
            <Label>选择来源 (Source Pool Key)</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择 Pool Key" />
              </SelectTrigger>
              <SelectContent>
                {mockPoolKeys.map(pk => (
                  <SelectItem key={pk.id} value={pk.id}>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{pk.poolKey}</span>
                      <span className="text-xs text-muted-foreground">{pk.supplier} | 余: {pk.remaining}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>注入数量 (Quota)</Label>
              <Input type="number" placeholder="TEU/CBM" />
            </div>
            <div className="space-y-2">
              <Label>设定售价 (Price)</Label>
              <div className="relative">
                <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input className="pl-8" placeholder="0.00" />
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>取消</Button>
          <Button onClick={() => onOpenChange(false)}>确认注入</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const AutoRollingRulesDialog = ({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>自动滚单规则 (Auto-Rolling Rules)</DialogTitle>
          <DialogDescription>
            配置系统自动从组装池生成 SKU 的周期性任务
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
           <div className="border rounded-md p-4 space-y-4">
             <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium">中美海运拼箱-周三班期</div>
                  <div className="text-sm text-muted-foreground">每周一自动生成下周三的SKU，配额50CBM</div>
                </div>
                <Switch defaultChecked />
             </div>
             <Separator />
             <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">源 Pool Key:</span>
                  <div className="font-mono">PK-EU-SEA-LCL...</div>
                </div>
                <div>
                  <span className="text-muted-foreground">定价策略:</span>
                  <div>基础运价表 + 10%</div>
                </div>
             </div>
           </div>

           <div className="border rounded-md p-4 space-y-4 bg-slate-50 opacity-70">
             <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium">美西整柜-COCSO专线</div>
                  <div className="text-sm text-muted-foreground">每月1号生成当月所有航次</div>
                </div>
                <Switch />
             </div>
           </div>
           
           <Button variant="outline" className="w-full border-dashed"><Plus className="w-4 h-4 mr-2"/> 添加新规则</Button>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>保存配置</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const SKUDetailDialog = ({ sku, open, onOpenChange }: { sku: SKUInstance | null, open: boolean, onOpenChange: (open: boolean) => void }) => {
  if (!sku) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            SKU库存调控
            <Badge variant="outline">{format(sku.cutOffDate, "MM月dd日")}</Badge>
          </DialogTitle>
          <DialogDescription>
            {sku.id} | 源自: <span className="font-mono text-xs bg-slate-100 px-1 rounded">{sku.poolKeyId || 'Unknown'}</span>
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">当前售价</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-center gap-1">
                  {sku.currency === 'USD' ? '$' : '¥'}
                  <Input 
                    defaultValue={sku.price} 
                    className="w-20 h-8 text-lg font-bold border-none bg-transparent focus-visible:ring-0 p-0" 
                  />
                  <Button variant="ghost" size="icon" className="h-6 w-6"><MoreHorizontal className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">剩余可用</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{sku.availableQuota}</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="allocate" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="allocate">分配</TabsTrigger>
              <TabsTrigger value="inject">注入</TabsTrigger>
              <TabsTrigger value="return">退回</TabsTrigger>
            </TabsList>
            
            <TabsContent value="allocate" className="space-y-4 pt-4">
               <div className="grid grid-cols-3 gap-2 text-center text-sm mb-4">
                  <div className="p-2 bg-slate-50 rounded border">
                    <div className="text-muted-foreground text-xs">总配额</div>
                    <div className="font-medium text-lg">{sku.totalQuota}</div>
                  </div>
                  <div className="p-2 bg-blue-50 rounded border border-blue-100">
                    <div className="text-blue-600 text-xs">已售</div>
                    <div className="font-medium text-lg text-blue-700">{sku.soldQuota}</div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded border border-purple-100">
                    <div className="text-purple-600 text-xs">锁定</div>
                    <div className="font-medium text-lg text-purple-700">{sku.lockedQuota}</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">锁舱操作 (Lock)</Label>
                    <span className="text-xs text-muted-foreground">预留给特定客户</span>
                  </div>
                  <div className="flex gap-2">
                    <Input type="number" placeholder="数量" className="w-24" />
                    <Input placeholder="客户名称/备注" className="flex-1" />
                    <Button size="sm" variant="secondary"><Lock className="w-3 h-3 mr-1" /> 锁定</Button>
                  </div>
                </div>
            </TabsContent>

            <TabsContent value="inject" className="space-y-4 pt-4">
                <div className="space-y-3">
                   <div className="flex items-center justify-between">
                    <Label className="text-xs">追加配额 (Inject)</Label>
                    <span className="text-xs text-muted-foreground">从源 Pool Key 追加</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded text-xs text-muted-foreground mb-2">
                    当前关联 Pool: {sku.poolKeyId} (余: 320)
                  </div>
                  <div className="flex gap-2">
                    <Input type="number" placeholder="数量" className="w-24" />
                    <Button size="sm" variant="outline"><Plus className="w-3 h-3 mr-1" /> 追加</Button>
                  </div>
                </div>
            </TabsContent>

            <TabsContent value="return" className="space-y-4 pt-4">
                <div className="space-y-3">
                   <div className="flex items-center justify-between">
                    <Label className="text-xs">退回组装池 (Return)</Label>
                    <span className="text-xs text-muted-foreground">释放未售配额</span>
                  </div>
                  <div className="p-3 border border-red-100 bg-red-50 rounded text-sm text-red-600 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5" />
                    <div>
                      <p className="font-medium">注意</p>
                      <p className="text-xs opacity-90">退回操作不可逆，配额将立即释放回源 Pool Key。</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Input type="number" placeholder="数量" className="w-24" max={sku.availableQuota} />
                    <Button size="sm" variant="destructive"><RotateCcw className="w-3 h-3 mr-1" /> 确认退回</Button>
                  </div>
                </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>取消</Button>
          <Button onClick={() => onOpenChange(false)}>保存变更</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// --- Main Page Component ---

export function SKUScheduleBoard() {
  const [startDate, setStartDate] = useState<Date>(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [dates, setDates] = useState<Date[]>(generateDates(startDate, 14));
  const [selectedSKU, setSelectedSKU] = useState<SKUInstance | null>(null);
  
  const [detailOpen, setDetailOpen] = useState(false);
  const [injectOpen, setInjectOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  
  const [injectTarget, setInjectTarget] = useState<{date: Date, product: ProductRow} | null>(null);
  
  // Mock State
  const [skuData] = useState<Record<string, SKUInstance>>(() => generateMockSKUs(mockProducts, dates));

  const handlePrevWeek = () => {
    const newStart = addDays(startDate, -7);
    setStartDate(newStart);
    setDates(generateDates(newStart, 14));
  };

  const handleNextWeek = () => {
    const newStart = addDays(startDate, 7);
    setStartDate(newStart);
    setDates(generateDates(newStart, 14));
  };

  const handleSKUClick = (sku: SKUInstance) => {
    setSelectedSKU(sku);
    setDetailOpen(true);
  };

  const handleInjectClick = (date: Date, product: ProductRow) => {
    setInjectTarget({ date, product });
    setInjectOpen(true);
  };

  return (
    <div className="flex flex-col space-y-4 animate-fade-in p-2 h-[800px]">
      {/* Header Section */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SKU 调度台 (Schedule Board)</h1>
            <p className="text-sm text-muted-foreground">
              基于滚动日历的库存注入与调控中心
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setRulesOpen(true)}>
              <Settings className="mr-2 h-4 w-4" /> 滚单规则
            </Button>
            <Button size="sm" onClick={() => {
              // Default inject action (e.g., today)
              const today = new Date();
              handleInjectClick(today, mockProducts[0]);
            }}>
              <Plus className="mr-2 h-4 w-4" /> 手动注入SKU
            </Button>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex items-center justify-between bg-white p-2 rounded-md border shadow-sm flex-shrink-0">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={handlePrevWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 px-2 font-medium">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            {format(startDate, "yyyy年MM月dd日")} - {format(addDays(startDate, 13), "MM月dd日")}
          </div>
          <Button variant="ghost" size="icon" onClick={handleNextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-100 border border-green-200 rounded-sm"></div>
            <span className="text-muted-foreground">热卖</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-100 border border-yellow-200 rounded-sm"></div>
            <span className="text-muted-foreground">紧张</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-100 border border-red-200 rounded-sm"></div>
            <span className="text-muted-foreground">售罄</span>
          </div>
        </div>
      </div>

      {/* Main Matrix Area */}
      <Card className="flex-1 flex flex-col overflow-hidden shadow-md border-slate-200">
        <ScrollArea className="flex-1 w-full" orientation="horizontal">
          <div className="min-w-max p-4">
            <div className="flex">
              {/* Sticky Product Column Placeholder */}
              <div className="w-[280px] flex-shrink-0 pt-12 border-r border-slate-100 bg-white z-10 sticky left-0 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.05)]">
                 {mockProducts.map(product => (
                  <div key={product.id} className="h-28 flex flex-col justify-center px-4 border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                    <div className="font-medium text-sm text-slate-800 group-hover:text-blue-600 transition-colors">{product.name}</div>
                    <div className="text-xs text-slate-400 font-mono mt-1">{product.code}</div>
                    <Badge variant="secondary" className="w-fit mt-2 text-[10px] h-4 px-1">{product.transportMode}</Badge>
                  </div>
                 ))}
              </div>

              {/* Date Columns */}
              <div className="flex flex-col">
                {/* Header Row */}
                <div className="flex border-b">
                  {dates.map((date, i) => (
                    <div key={i} className={`w-36 px-2 py-3 text-center border-r border-slate-50 ${[0,6,7,13].includes(date.getDay()) ? 'bg-slate-50/50' : ''}`}>
                      <div className="text-xs text-muted-foreground mb-1">{format(date, "EEE", { locale: zhCN })}</div>
                      <div className={`text-sm font-bold ${isSameDay(date, new Date()) ? 'text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full inline-block' : ''}`}>
                        {format(date, "MM/dd")}
                      </div>
                    </div>
                  ))}
                </div>

                {/* SKU Grid */}
                <div>
                  {mockProducts.map(product => (
                    <div key={product.id} className="flex h-28 border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                      {dates.map((date, i) => {
                        const skuKey = `${product.id}-${format(date, 'yyyy-MM-dd')}`;
                        const sku = skuData[skuKey];
                        return (
                          <div key={i} className="w-36 p-2 flex items-center justify-center border-r border-slate-50 border-dashed">
                            <SKUCell 
                              sku={sku} 
                              onClick={() => sku && handleSKUClick(sku)} 
                              onInject={() => handleInjectClick(date, product)}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Card>

      <SKUDetailDialog 
        sku={selectedSKU} 
        open={detailOpen} 
        onOpenChange={setDetailOpen} 
      />
      
      <InjectSKUDialog 
        open={injectOpen} 
        onOpenChange={setInjectOpen}
        date={injectTarget?.date || null}
        product={injectTarget?.product || null}
      />
      
      <AutoRollingRulesDialog
        open={rulesOpen}
        onOpenChange={setRulesOpen}
      />
    </div>
  );
}
