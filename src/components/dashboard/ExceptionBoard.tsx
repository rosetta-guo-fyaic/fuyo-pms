
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock, TrendingUp, Shield, FileWarning, DollarSign, Activity } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const exceptions = [
  {
    id: "EXC-001",
    type: "sla",
    title: "SLA超时预警",
    relatedId: "ORD-2024-0128",
    level: "high",
    time: "10m",
  },
  {
    id: "EXC-002",
    type: "cost",
    title: "成本超支15%",
    relatedId: "ORD-2024-0125",
    level: "medium",
    time: "30m",
  },
  {
    id: "EXC-003",
    type: "doc",
    title: "提单缺失",
    relatedId: "ORD-2024-0130",
    level: "high",
    time: "1h",
  },
  {
    id: "EXC-004",
    type: "process",
    title: "入库延迟",
    relatedId: "ORD-2024-0127",
    level: "low",
    time: "2h",
  },
  {
    id: "EXC-005",
    type: "sla",
    title: "报关响应慢",
    relatedId: "ORD-2024-0129",
    level: "medium",
    time: "3h",
  },
];

const typeConfig: Record<string, { icon: any, color: string }> = {
  sla: { icon: Clock, color: "text-destructive" },
  cost: { icon: DollarSign, color: "text-warning" },
  doc: { icon: FileWarning, color: "text-accent" },
  process: { icon: Activity, color: "text-muted-foreground" },
};

export function ExceptionBoard() {
  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          异常看板
        </h2>
        <div className="flex gap-2">
            <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive border-destructive/20">3 严重</Badge>
            <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/20">2 警告</Badge>
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="p-3 pb-2 border-b">
          <div className="flex items-center justify-between">
             <CardTitle className="text-sm font-medium">实时异常监控</CardTitle>
             <Button variant="ghost" size="icon" className="h-6 w-6">
               <Activity className="h-3 w-3" />
             </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0 flex-1 overflow-auto">
           <Table>
             <TableHeader>
               <TableRow className="bg-muted/50 hover:bg-muted/50">
                 <TableHead className="w-[50%] text-xs h-9">异常内容</TableHead>
                 <TableHead className="text-xs h-9 text-right">等级/时间</TableHead>
               </TableRow>
             </TableHeader>
             <TableBody>
               {exceptions.map((ex) => {
                 const Icon = typeConfig[ex.type]?.icon || AlertTriangle;
                 return (
                   <TableRow key={ex.id} className="hover:bg-muted/50">
                     <TableCell className="py-2">
                       <div className="flex items-start gap-2">
                         <div className={`mt-0.5 p-1 rounded bg-muted ${typeConfig[ex.type]?.color}`}>
                            <Icon className="h-3 w-3" />
                         </div>
                         <div className="flex flex-col gap-0.5">
                           <span className="font-medium text-xs leading-tight">{ex.title}</span>
                           <span className="text-[10px] text-muted-foreground font-mono">{ex.relatedId}</span>
                         </div>
                       </div>
                     </TableCell>
                     <TableCell className="py-2 text-right">
                       <div className="flex flex-col items-end gap-1">
                         <Badge 
                           className={`text-[10px] h-4 px-1 ${
                             ex.level === "high" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" :
                             ex.level === "medium" ? "bg-warning text-warning-foreground hover:bg-warning/90" :
                             "bg-secondary text-secondary-foreground"
                           }`}
                         >
                           {ex.level === "high" ? "严重" : ex.level === "medium" ? "警告" : "一般"}
                         </Badge>
                         <span className="text-[10px] text-muted-foreground">{ex.time}前</span>
                       </div>
                     </TableCell>
                   </TableRow>
                 );
               })}
             </TableBody>
           </Table>
        </CardContent>
         <div className="p-2 border-t bg-muted/10 text-center">
            <Button variant="ghost" size="sm" className="w-full h-6 text-xs text-muted-foreground hover:text-foreground">
                进入异常中心处理
            </Button>
        </div>
      </Card>
    </div>
  );
}
