import { useEffect, useState } from "react";
import { Search, Plus, MoreHorizontal, Eye, Edit, RotateCcw, CheckCircle, FileText, Settings, ShieldAlert, Clock, Database, Users, CheckSquare, RefreshCw, X, ArrowRight, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { DEFAULT_SOP_NODES, SOPNode, SOP_NODE_TYPES, DATA_SOURCES, NO_EVIDENCE_HANDLING } from "@/lib/sop-node-data";
import { whitepapers, Whitepaper } from "@/lib/productData";

interface SOP {
  id: string;
  sopId: string;
  version: string;
  name: string;
  status: "draft" | "pending" | "active" | "deprecated" | "rollback";
  applicableProducts: string[];
  nodeCount: number;
  otdThreshold: string;
  owner: string;
  effectiveDate: string;
  signoffs: {
    ops: boolean;
    cs: boolean;
    fin: boolean;
  };
}

const sops: SOP[] = [
  {
    id: "1",
    sopId: "SOP-EU-SEA-LCL-001",
    version: "V2.0",
    name: "欧洲海运拼箱标准流程",
    status: "active",
    applicableProducts: ["PC-CN-DE-SEA-LCL-*", "PC-CN-FR-SEA-LCL-*"],
    nodeCount: 9,
    otdThreshold: "99%",
    owner: "张经理",
    effectiveDate: "2024-01-15",
    signoffs: { ops: true, cs: true, fin: true },
  },
  {
    id: "2",
    sopId: "SOP-EU-SEA-FCL-001",
    version: "V1.5",
    name: "欧洲海运整柜标准流程",
    status: "active",
    applicableProducts: ["PC-CN-*-SEA-FCL-*"],
    nodeCount: 11,
    otdThreshold: "98%",
    owner: "李经理",
    effectiveDate: "2024-01-10",
    signoffs: { ops: true, cs: true, fin: true },
  },
  {
    id: "3",
    sopId: "SOP-NA-SEA-LCL-001",
    version: "V1.0",
    name: "北美海运拼箱标准流程",
    status: "pending",
    applicableProducts: ["PC-CN-US-SEA-LCL-*"],
    nodeCount: 9,
    otdThreshold: "97%",
    owner: "王经理",
    effectiveDate: "2024-02-01",
    signoffs: { ops: true, cs: false, fin: false },
  },
  {
    id: "4",
    sopId: "SOP-EU-SEA-LCL-001",
    version: "V2.1",
    name: "欧洲海运拼箱标准流程 (新版)",
    status: "draft",
    applicableProducts: ["PC-CN-DE-SEA-LCL-*"],
    nodeCount: 10,
    otdThreshold: "99.5%",
    owner: "张经理",
    effectiveDate: "2024-02-15",
    signoffs: { ops: false, cs: false, fin: false },
  },
  {
    id: "5",
    sopId: "SOP-EU-RAIL-FCL-001",
    version: "V1.0",
    name: "欧洲铁运整柜标准流程",
    status: "deprecated",
    applicableProducts: ["PC-CN-*-RAIL-FCL-*"],
    nodeCount: 8,
    otdThreshold: "95%",
    owner: "李经理",
    effectiveDate: "2023-06-01",
    signoffs: { ops: true, cs: true, fin: true },
  },
];

const statusConfig = {
  draft: {
    label: "草稿",
    className: "bg-muted text-muted-foreground border-border",
  },
  pending: {
    label: "待签核",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  active: {
    label: "生效中",
    className: "bg-success/10 text-success border-success/20",
  },
  deprecated: {
    label: "已废止",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  rollback: {
    label: "已回滚",
    className: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  },
};

// SOP 节点流程展示组件
const sopNodes = [
  { code: "OrderCreated", name: "订单创建", color: "bg-accent" },
  { code: "DocsReady", name: "文件就绪", color: "bg-warning" },
  { code: "BatteryPrecheckPass", name: "电池预检", color: "bg-chart-4" },
  { code: "WarehouseReceived", name: "仓库收货", color: "bg-success" },
  { code: "CutoffConfirmed", name: "截单确认", color: "bg-accent" },
  { code: "ETDConfirmed", name: "ETD确认", color: "bg-chart-4" },
  { code: "ArrivalConfirmed", name: "到货确认", color: "bg-accent" },
  { code: "CustomsReleased", name: "海关放行", color: "bg-success" },
  { code: "POD", name: "签收", color: "bg-success" },
];

function SOPNodeFlow() {
  return (
    <div className="flex items-center gap-1 overflow-x-auto py-2">
      {sopNodes.map((node, index) => (
        <div key={node.code} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium text-white",
                node.color
              )}
            >
              {index + 1}
            </div>
            <span className="mt-1 text-[10px] text-muted-foreground whitespace-nowrap">
              {node.name}
            </span>
          </div>
          {index < sopNodes.length - 1 && (
            <div className="mx-1 h-0.5 w-4 bg-border" />
          )}
        </div>
      ))}
    </div>
  );
}

function NodeDetailSheet({ node, onSave }: { node: SOPNode; onSave?: (node: SOPNode) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedNode, setEditedNode] = useState<SOPNode>(node);

  // Sync state when prop changes, but only if not editing to avoid overwriting user input
  useEffect(() => {
    if (!isEditing) {
      setEditedNode(node);
    }
  }, [node, isEditing]);

  const handleSave = () => {
    onSave?.(editedNode);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedNode(node);
    setIsEditing(false);
  };

  const updateField = (field: keyof SOPNode, value: any) => {
    setEditedNode(prev => ({ ...prev, [field]: value }));
  };

  return (
    <ScrollArea className="h-full pr-6">
      <div className="space-y-8 pb-10 relative">
        {onSave && (
          <div className="sticky top-0 z-10 bg-background/95 backdrop-blur py-3 mb-6 border-b flex justify-between items-center -mx-1 px-1">
            <div className="flex items-center gap-2">
              <span className={cn("text-sm font-medium transition-colors", isEditing ? "text-primary" : "text-muted-foreground")}>
                {isEditing ? "正在编辑节点配置" : "预览模式"}
              </span>
              {isEditing && <Badge variant="outline" className="text-xs font-normal">未保存</Badge>}
            </div>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button size="sm" variant="ghost" onClick={handleCancel}>取消</Button>
                  <Button size="sm" onClick={handleSave} className="gap-2">
                    <Save className="h-4 w-4" />
                    保存更改
                  </Button>
                </>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="gap-2">
                  <Edit className="h-4 w-4" />
                  编辑节点
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Basic Info */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              基本信息
            </h3>
            <Badge variant="outline" className="px-3 py-1 text-sm">{SOP_NODE_TYPES[node.node_type]}</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-muted/20 p-3 rounded-md border">
              <span className="text-muted-foreground block mb-2 text-xs font-medium uppercase tracking-wider">节点编码</span>
              <code className="bg-muted px-2 py-1 rounded text-sm font-mono">{node.node_code}</code>
            </div>
            <div className="bg-muted/20 p-3 rounded-md border md:col-span-2">
              <span className="text-muted-foreground block mb-2 text-xs font-medium uppercase tracking-wider">适用PoolKey</span>
              <div className="flex flex-wrap gap-2">
                {node.applicable_poolkeys.map(k => (
                  <Badge key={k} variant="secondary" className="font-mono">{k}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* RACI & SLA - Moved up for importance */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            RACI与时限
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="md:col-span-2 p-4 border rounded-md shadow-sm">
              <div className="font-semibold mb-4 border-b pb-2 flex items-center justify-between">
                <span>RACI矩阵</span>
                <Badge variant="outline" className="text-xs font-normal">责任分配</Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-muted-foreground text-xs font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    R (执行)
                  </span>
                  {isEditing ? (
                    <Input value={editedNode.r_role} onChange={e => updateField('r_role', e.target.value)} className="h-8" />
                  ) : (
                    <span className="font-medium bg-blue-50/50 p-2 rounded text-center border border-blue-100">{node.r_role}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-muted-foreground text-xs font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    A (决策)
                  </span>
                  {isEditing ? (
                    <Input value={editedNode.a_role} onChange={e => updateField('a_role', e.target.value)} className="h-8" />
                  ) : (
                    <span className="font-medium bg-purple-50/50 p-2 rounded text-center border border-purple-100">{node.a_role}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-muted-foreground text-xs font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                    C (协作)
                  </span>
                  {isEditing ? (
                    <Input value={editedNode.c_role} onChange={e => updateField('c_role', e.target.value)} className="h-8" />
                  ) : (
                    <span className="font-medium bg-orange-50/50 p-2 rounded text-center border border-orange-100">{node.c_role || "-"}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-muted-foreground text-xs font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    I (通知)
                  </span>
                  {isEditing ? (
                    <Input value={editedNode.i_role} onChange={e => updateField('i_role', e.target.value)} className="h-8" />
                  ) : (
                    <span className="font-medium bg-green-50/50 p-2 rounded text-center border border-green-100">{node.i_role || "-"}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center p-4 border rounded-md items-center bg-primary/5 border-primary/20 shadow-sm relative">
              <Clock className="h-8 w-8 text-primary/20 mb-2" />
              <span className="text-muted-foreground mb-2 font-medium">服务标准 (SLA)</span>
              {isEditing ? (
                <div className="w-full text-center">
                  <Input 
                    value={editedNode.sla_limit} 
                    onChange={e => updateField('sla_limit', e.target.value)} 
                    className="text-center font-bold text-lg h-10 border-primary/30" 
                  />
                </div>
              ) : (
                <div className="text-4xl font-bold text-primary tracking-tight">{node.sla_limit}</div>
              )}
              <span className="text-xs text-muted-foreground mt-2 bg-background px-2 py-0.5 rounded border">标准作业时限</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Flow Conditions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-primary" />
            流转条件
          </h3>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-muted/30 rounded-md border">
                <span className="text-muted-foreground font-medium mb-2 block">进入条件 (Entry Criteria)</span>
                {isEditing ? (
                  <Textarea 
                    value={editedNode.enter_criteria} 
                    onChange={e => updateField('enter_criteria', e.target.value)}
                    className="bg-background min-h-[80px]"
                  />
                ) : (
                  <p className="p-3 bg-background rounded border shadow-sm">{node.enter_criteria}</p>
                )}
              </div>
              <div className="p-4 bg-muted/30 rounded-md border">
                <span className="text-muted-foreground font-medium mb-2 block">退出条件 (Exit Criteria)</span>
                {isEditing ? (
                  <Textarea 
                    value={editedNode.exit_criteria} 
                    onChange={e => updateField('exit_criteria', e.target.value)}
                    className="bg-background min-h-[80px]"
                  />
                ) : (
                  <p className="p-3 bg-background rounded border shadow-sm">{node.exit_criteria}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-md">
                <span className="text-muted-foreground">关键时间字段</span>
                <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{node.time_field}</code>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-md">
                <span className="text-muted-foreground">数据来源</span>
                <Badge variant="outline">{DATA_SOURCES[node.data_source]}</Badge>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Audit & Evidence */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-primary" />
            审计与证据
          </h3>
          <div className="space-y-4 text-sm">
            <div className="p-3 bg-muted/20 rounded-md border">
              <span className="text-muted-foreground block mb-2 text-xs font-medium uppercase">必填字段</span>
              {isEditing ? (
                <Input value={editedNode.required_fields} onChange={e => updateField('required_fields', e.target.value)} />
              ) : (
                <p className="font-mono text-sm break-all">{node.required_fields}</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 p-4 border rounded-md">
                <span className="text-muted-foreground block mb-3 text-xs font-medium uppercase">所需证据</span>
                <div className="flex flex-wrap gap-2">
                  {node.evidence_required.length > 0 ? (
                    node.evidence_required.map(e => (
                      <Badge key={e} variant="outline" className="py-1 px-3">{e}</Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-sm italic">无需特定证据文件</span>
                  )}
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-3 border rounded-md">
                  <span className="text-muted-foreground block mb-1 text-xs">证据时限</span>
                  <span className="font-medium">{node.evidence_deadline}</span>
                </div>
                <div className="p-3 border rounded-md">
                  <span className="text-muted-foreground block mb-1 text-xs">无证据处理</span>
                  <Badge variant={node.no_evidence_handling === "block" ? "destructive" : "secondary"}>
                    {NO_EVIDENCE_HANDLING[node.no_evidence_handling]}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Backfill & Exemption & Triggers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-primary" />
              补录与豁免
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 border rounded-md bg-muted/10">
                <span className="text-muted-foreground block mb-2 text-xs">允许补录</span>
                <div className="flex flex-col gap-1">
                  <Badge variant={node.backfill_allowed ? "default" : "secondary"} className="w-fit">
                    {node.backfill_allowed ? "是" : "否"}
                  </Badge>
                  {node.backfill_allowed && (
                    <span className="text-xs text-muted-foreground mt-1">限期: {node.backfill_deadline}</span>
                  )}
                </div>
              </div>
              <div className="p-3 border rounded-md bg-muted/10">
                <span className="text-muted-foreground block mb-2 text-xs">允许豁免</span>
                <Badge variant={node.exempt_code_allowed ? "default" : "secondary"} className="w-fit">
                  {node.exempt_code_allowed ? "是" : "否"}
                </Badge>
              </div>
            </div>
          </div>

          {(node.trigger_actions || node.escalation_path || isEditing) && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-destructive" />
                触发与升级
              </h3>
              <div className="space-y-3 text-sm">
                {(node.trigger_actions || isEditing) && (
                  <div className="p-3 bg-destructive/5 rounded-md border border-destructive/20">
                    <span className="font-semibold text-destructive block mb-1 text-xs uppercase">触发动作</span>
                    {isEditing ? (
                      <Input value={editedNode.trigger_actions} onChange={e => updateField('trigger_actions', e.target.value)} />
                    ) : (
                      <p className="text-destructive/90">{node.trigger_actions}</p>
                    )}
                  </div>
                )}
                {(node.escalation_path || isEditing) && (
                  <div className="p-3 bg-orange-50 rounded-md border border-orange-200">
                    <span className="font-semibold text-orange-800 block mb-1 text-xs uppercase">升级路径</span>
                    {isEditing ? (
                      <Input value={editedNode.escalation_path} onChange={e => updateField('escalation_path', e.target.value)} />
                    ) : (
                      <p className="text-orange-700">{node.escalation_path}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </ScrollArea>
  );
}

function CreateSOPDialog({ 
  open, 
  onOpenChange, 
  onSave,
  targetProduct
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onSave: (sop: any) => void;
  targetProduct?: Whitepaper | null;
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    sopId: "",
    applicableProduct: "",
    owner: "",
  });
  // Change to store full node objects instead of just codes
  const [selectedNodes, setSelectedNodes] = useState<SOPNode[]>([]);
  const [searchNodeQuery, setSearchNodeQuery] = useState("");
  const [editingNodeIndex, setEditingNodeIndex] = useState<number | null>(null);

  // Initialize form data when targetProduct changes or dialog opens
  useEffect(() => {
    if (open && targetProduct) {
      setFormData({
        name: `${targetProduct.name}标准流程`,
        sopId: `SOP-${targetProduct.code.replace('WP-', '')}-001`,
        applicableProduct: targetProduct.code,
        owner: targetProduct.owner,
      });
      setStep(2); // Skip to step 2 directly
    } else if (open && !targetProduct) {
      // Reset for manual creation
      setStep(1);
      setFormData({ name: "", sopId: "", applicableProduct: "", owner: "" });
    }
    // Reset selection on open
    if (open) {
      setSelectedNodes([]);
      setEditingNodeIndex(null);
    }
  }, [open, targetProduct]);

  const filteredNodes = DEFAULT_SOP_NODES.filter(node => 
    node.node_name.includes(searchNodeQuery) || 
    node.node_code.toLowerCase().includes(searchNodeQuery.toLowerCase())
  );

  const handleNodeToggle = (node: SOPNode) => {
    const isSelected = selectedNodes.some(n => n.node_code === node.node_code);
    if (isSelected) {
      setSelectedNodes(prev => prev.filter(n => n.node_code !== node.node_code));
    } else {
      // Clone the node so edits don't affect the library
      setSelectedNodes(prev => [...prev, { ...node }]);
    }
  };

  const handleNodeUpdate = (updatedNode: SOPNode) => {
    if (editingNodeIndex !== null) {
      const newNodes = [...selectedNodes];
      newNodes[editingNodeIndex] = updatedNode;
      setSelectedNodes(newNodes);
      // Removed auto-exit: setEditingNodeIndex(null); 
    }
  };

  const handleSave = () => {
    onSave({
      ...formData,
      nodes: selectedNodes.map(n => n.node_code), // Just save codes for now, but ideally save full objects
      // In a real app, we'd save the customized nodes separately or as part of the SOP definition
      customizedNodes: selectedNodes, 
      nodeCount: selectedNodes.length,
      status: "draft",
      version: "V1.0",
      effectiveDate: new Date().toISOString().split('T')[0],
      signoffs: { ops: false, cs: false, fin: false },
    });
    setSelectedNodes([]);
    setEditingNodeIndex(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[85vh] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b shrink-0">
          <DialogTitle>
            {targetProduct ? `配置SOP流程 - ${targetProduct.name}` : "新建标准作业流程 (SOP)"}
          </DialogTitle>
          <DialogDescription>
            {targetProduct ? "请从右侧节点库选择节点以构建流程，点击已选节点可进行个性化配置" : (step === 1 ? "第一步：填写基本信息" : "第二步：配置流程节点")}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden p-6">
          {step === 1 ? (
            <div className="space-y-4 max-w-lg mx-auto mt-8">
              <div className="grid gap-2">
                <Label htmlFor="sopId">SOP编号</Label>
                <Input 
                  id="sopId" 
                  placeholder="例如：SOP-EU-SEA-LCL-002" 
                  value={formData.sopId}
                  onChange={e => setFormData({...formData, sopId: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">SOP名称</Label>
                <Input 
                  id="name" 
                  placeholder="例如：欧洲海运拼箱新流程" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="product">适用产品</Label>
                <Input 
                  id="product" 
                  placeholder="例如：PC-CN-DE-SEA-LCL-*" 
                  value={formData.applicableProduct}
                  onChange={e => setFormData({...formData, applicableProduct: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="owner">负责人</Label>
                <Input 
                  id="owner" 
                  placeholder="输入负责人姓名" 
                  value={formData.owner}
                  onChange={e => setFormData({...formData, owner: e.target.value})}
                />
              </div>
            </div>
          ) : (
            <div className="flex gap-6 h-full relative">
              {/* If editing a node, show Detail View overlaid or replacing the list */}
              {editingNodeIndex !== null ? (
                <div className="w-full h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Button variant="ghost" size="sm" onClick={() => setEditingNodeIndex(null)}>
                      <ArrowRight className="h-4 w-4 rotate-180 mr-1" /> 返回流程视图
                    </Button>
                    <Separator orientation="vertical" className="h-4" />
                    <span className="font-semibold">配置节点: {selectedNodes[editingNodeIndex].node_name}</span>
                  </div>
                  <div className="flex-1 border rounded-md bg-background overflow-hidden p-1">
                     <NodeDetailSheet 
                        node={selectedNodes[editingNodeIndex]} 
                        onSave={handleNodeUpdate} 
                      />
                  </div>
                </div>
              ) : (
                <>
                  {/* Node Library Selection */}
                  <div className="w-1/3 flex flex-col gap-4 border rounded-md p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Database className="h-4 w-4" />
                        标准节点库
                      </h4>
                      <span className="text-xs text-muted-foreground">已选: {selectedNodes.length}</span>
                    </div>
                    <Input 
                      placeholder="搜索节点..." 
                      value={searchNodeQuery}
                      onChange={e => setSearchNodeQuery(e.target.value)}
                      className="h-8"
                    />
                    <ScrollArea className="flex-1 -mr-3 pr-3">
                      <div className="space-y-2">
                        {filteredNodes.map(node => {
                          const isSelected = selectedNodes.some(n => n.node_code === node.node_code);
                          return (
                            <div 
                              key={node.node_code} 
                              className={cn(
                                "flex items-center justify-between p-2 rounded-md border cursor-pointer hover:bg-accent transition-colors",
                                isSelected ? "border-primary bg-primary/5" : "border-border"
                              )}
                              onClick={() => handleNodeToggle(node)}
                            >
                              <div className="flex flex-col">
                                <span className="font-medium text-sm">{node.node_name}</span>
                                <span className="text-xs text-muted-foreground">{node.node_code}</span>
                              </div>
                              {isSelected ? (
                                <CheckCircle className="h-4 w-4 text-primary" />
                              ) : (
                                <Plus className="h-4 w-4 text-muted-foreground opacity-50" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </div>

                  {/* Selected Flow Preview */}
                  <div className="flex-1 flex flex-col gap-4 border rounded-md p-4 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold flex items-center gap-2">
                        <RotateCcw className="h-4 w-4" />
                        已选流程配置
                      </h4>
                      <Button variant="ghost" size="xs" onClick={() => setSelectedNodes([])} className="h-6 text-xs text-muted-foreground">
                        清空
                      </Button>
                    </div>
                    <ScrollArea className="flex-1 -mr-3 pr-3">
                      {selectedNodes.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                          <Plus className="h-8 w-8 mb-2 opacity-20" />
                          <p className="text-sm">从左侧选择节点加入流程</p>
                          <p className="text-xs mt-1 opacity-70">添加后可点击节点进行详细参数配置</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {selectedNodes.map((node, index) => (
                            <div key={`${node.node_code}-${index}`} className="flex items-start gap-3 group">
                              <div className="flex flex-col items-center gap-1 mt-3">
                                <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center shrink-0 bg-background z-10">
                                  {index + 1}
                                </Badge>
                                {index < selectedNodes.length - 1 && (
                                  <div className="w-px h-full bg-border min-h-[20px]" />
                                )}
                              </div>
                              
                              <div className="flex-1 p-3 bg-background rounded-md border text-sm shadow-sm hover:shadow-md transition-all relative">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold">{node.node_name}</span>
                                    <Badge variant="secondary" className="text-[10px] h-5">{SOP_NODE_TYPES[node.node_type]}</Badge>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Button 
                                      variant="ghost" 
                                      size="icon" 
                                      className="h-7 w-7 text-muted-foreground hover:text-primary"
                                      onClick={() => setEditingNodeIndex(index)}
                                    >
                                      <Settings className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="icon" 
                                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                      onClick={() => handleNodeToggle(node)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-muted-foreground bg-muted/20 p-2 rounded">
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    <span>SLA: {node.sla_limit}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    <span>R: {node.r_role}</span>
                                  </div>
                                  <div className="col-span-2 truncate flex items-center gap-1" title={node.enter_criteria}>
                                    <RotateCcw className="h-3 w-3 shrink-0" />
                                    <span className="truncate">{node.enter_criteria}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </ScrollArea>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <DialogFooter className="px-6 py-4 border-t shrink-0 bg-background z-10">
          {step === 2 && editingNodeIndex === null && (
            <Button variant="outline" onClick={() => setStep(1)}>
              上一步
            </Button>
          )}
          {step === 1 ? (
            <Button onClick={() => setStep(2)} disabled={!formData.name || !formData.sopId}>
              下一步
            </Button>
          ) : (
            // Hide main actions when editing a node to avoid confusion
            editingNodeIndex === null && (
              <Button onClick={handleSave} disabled={selectedNodes.length === 0}>
                完成创建 ({selectedNodes.length}节点)
              </Button>
            )
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function SOPManagement() {
  const [activeTab, setActiveTab] = useState("library");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedNode, setSelectedNode] = useState<SOPNode | null>(null);
  const [sopList, setSopList] = useState<SOP[]>(sops);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [targetWhitepaper, setTargetWhitepaper] = useState<Whitepaper | null>(null);

  const filteredNodes = DEFAULT_SOP_NODES.filter((node) => 
    node.node_name.includes(searchQuery) || node.node_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSOPs = sopList.filter((sop) => {
    const matchesSearch =
      sop.sopId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sop.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || sop.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingWhitepapers = whitepapers.filter(wp => {
    const hasSop = sopList.some(sop => 
      sop.applicableProducts.some(p => {
        const pattern = p.replace(/\*/g, '.*');
        try {
            const regex = new RegExp(`^${pattern}$`);
            return regex.test(wp.code) || wp.code.includes(p.replace('*', ''));
        } catch (e) {
            return false;
        }
      })
    );
    return !hasSop && (wp.status === 'active' || wp.code === 'SPS-TRUCK-LTL-RUS');
  });

  const handleCreateSOP = (newSop: any) => {
    const sop: SOP = {
      id: String(sopList.length + 1),
      sopId: newSop.sopId,
      version: newSop.version,
      name: newSop.name,
      status: newSop.status,
      applicableProducts: newSop.applicableProduct.split(',').map((p: string) => p.trim()),
      nodeCount: newSop.nodeCount,
      otdThreshold: "98%", // Default
      owner: newSop.owner,
      effectiveDate: newSop.effectiveDate,
      signoffs: newSop.signoffs,
    };
    setSopList([sop, ...sopList]);
    setIsCreateDialogOpen(false);
    setTargetWhitepaper(null); // Reset target product
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">SOP节点库</h1>
          <p className="page-description">
            管理标准作业节点定义、规则与执行标准
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-[400px] grid-cols-2">
          <TabsTrigger value="library">节点定义库</TabsTrigger>
          <TabsTrigger value="flows">SOP流程管理</TabsTrigger>
        </TabsList>

        <TabsContent value="library" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>标准节点列表</CardTitle>
                  <CardDescription>
                    定义系统中所有可用的标准作业节点及其属性
                  </CardDescription>
                </div>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索节点名称或编码..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>节点名称</TableHead>
                    <TableHead>节点编码</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>数据来源</TableHead>
                    <TableHead>SLA</TableHead>
                    <TableHead>执行人(R)</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredNodes.map((node) => (
                    <TableRow key={node.node_code}>
                      <TableCell className="font-medium">{node.node_name}</TableCell>
                      <TableCell>
                        <code className="bg-muted px-1.5 py-0.5 rounded text-xs">{node.node_code}</code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{SOP_NODE_TYPES[node.node_type]}</Badge>
                      </TableCell>
                      <TableCell>{DATA_SOURCES[node.data_source]}</TableCell>
                      <TableCell>{node.sla_limit}</TableCell>
                      <TableCell>{node.r_role}</TableCell>
                      <TableCell className="text-right">
                        <Sheet>
                          <SheetTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedNode(node)}>
                              <Eye className="h-4 w-4 mr-1" /> 详情
                            </Button>
                          </SheetTrigger>
                          <SheetContent className="w-[800px] sm:w-[900px] sm:max-w-[90vw]">
                            <SheetHeader className="mb-6">
                              <SheetTitle>{node.node_name}</SheetTitle>
                              <SheetDescription>
                                {node.node_code} - 节点详细配置规则
                              </SheetDescription>
                            </SheetHeader>
                            {selectedNode && <NodeDetailSheet node={selectedNode} />}
                          </SheetContent>
                        </Sheet>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flows" className="mt-6 space-y-6">
          {/* Pending SOP Configurations */}
          {pendingWhitepapers.length > 0 && (
            <div className="mb-6 animate-slide-in-from-top">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-warning" />
                待配置SOP的产品
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pendingWhitepapers.map(wp => (
                  <Card key={wp.id} className="border-l-4 border-l-warning bg-warning/5 hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-base">{wp.name}</CardTitle>
                        <Badge variant="outline" className="bg-white/50">{wp.version}</Badge>
                      </div>
                      <CardDescription className="font-mono text-xs mt-1">{wp.code}</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-3">
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {wp.description}
                      </p>
                      <Button 
                        size="sm" 
                        className="w-full bg-warning text-warning-foreground hover:bg-warning/90 shadow-sm"
                        onClick={() => {
                          setTargetWhitepaper(wp);
                          setIsCreateDialogOpen(true);
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        立即配置SOP
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Node Flow Preview */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">V1标准9节点流程</CardTitle>
            </CardHeader>
            <CardContent>
              <SOPNodeFlow />
            </CardContent>
          </Card>

          {/* Statistics Cards */}
          <div className="grid gap-4 md:grid-cols-5">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  总SOP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  生效中
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">18</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  待签核
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-warning">3</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  草稿
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-muted-foreground">2</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  已废止
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">1</div>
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
                      placeholder="搜索SOP ID或名称..."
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
                      <SelectItem value="pending">待签核</SelectItem>
                      <SelectItem value="draft">草稿</SelectItem>
                      <SelectItem value="deprecated">已废止</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="gap-2" onClick={() => {
                  setTargetWhitepaper(null);
                  setIsCreateDialogOpen(true);
                }}>
                  <Plus className="h-4 w-4" />
                  新建SOP
                </Button>
              </div>
            </CardContent>
          </Card>

          <CreateSOPDialog 
            open={isCreateDialogOpen} 
            onOpenChange={(open) => {
              setIsCreateDialogOpen(open);
              if (!open) setTargetWhitepaper(null);
            }} 
            onSave={handleCreateSOP}
            targetProduct={targetWhitepaper}
          />

          {/* SOP Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredSOPs.map((sop) => (
              <Card key={sop.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-base">{sop.name}</CardTitle>
                        <span className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                          {sop.version}
                        </span>
                      </div>
                      <p className="text-sm font-mono text-muted-foreground">
                        {sop.sopId}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold",
                        statusConfig[sop.status].className
                      )}
                    >
                      {statusConfig[sop.status].label}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">节点数</span>
                      <p className="font-medium">{sop.nodeCount}个</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">OTD阈值</span>
                      <p className="font-medium text-success">{sop.otdThreshold}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">负责人</span>
                      <p className="font-medium">{sop.owner}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-muted-foreground">适用产品</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {sop.applicableProducts.map((product) => (
                        <span 
                          key={product} 
                          className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-mono"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-muted-foreground">签核状态:</span>
                      <div className="flex items-center gap-2">
                        <span className={sop.signoffs.ops ? "text-success" : "text-muted-foreground"}>
                          运营 {sop.signoffs.ops ? "✓" : "○"}
                        </span>
                        <span className={sop.signoffs.cs ? "text-success" : "text-muted-foreground"}>
                          客服 {sop.signoffs.cs ? "✓" : "○"}
                        </span>
                        <span className={sop.signoffs.fin ? "text-success" : "text-muted-foreground"}>
                          财务 {sop.signoffs.fin ? "✓" : "○"}
                        </span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          查看详情
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          编辑
                        </DropdownMenuItem>
                        {sop.status === "pending" && (
                          <DropdownMenuItem className="text-success">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            签核
                          </DropdownMenuItem>
                        )}
                        {sop.status === "active" && (
                          <DropdownMenuItem className="text-warning">
                            <RotateCcw className="mr-2 h-4 w-4" />
                            回滚
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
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
