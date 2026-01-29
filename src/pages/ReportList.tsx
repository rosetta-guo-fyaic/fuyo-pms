import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, FileText, Download, Calendar, Eye } from "lucide-react";

const reports = [
  {
    id: "RPT-2024-001",
    name: "1月运营月报",
    type: "月度报告",
    category: "运营分析",
    createdBy: "系统",
    createdAt: "2024-02-01",
    status: "已生成",
    downloads: 15,
  },
  {
    id: "RPT-2024-002",
    name: "Q4供应商绩效报告",
    type: "季度报告",
    category: "供应商分析",
    createdBy: "张三",
    createdAt: "2024-01-15",
    status: "已生成",
    downloads: 23,
  },
  {
    id: "RPT-2024-003",
    name: "异常趋势分析",
    type: "专项报告",
    category: "异常分析",
    createdBy: "李四",
    createdAt: "2024-01-28",
    status: "生成中",
    downloads: 0,
  },
  {
    id: "RPT-2024-004",
    name: "产品线收益分析",
    type: "专项报告",
    category: "财务分析",
    createdBy: "王五",
    createdAt: "2024-01-25",
    status: "已生成",
    downloads: 8,
  },
];

const reportTemplates = [
  { id: 1, name: "运营月报模板", description: "包含订单、营收、时效等核心指标" },
  { id: 2, name: "供应商绩效模板", description: "供应商评分、容量、成本分析" },
  { id: 3, name: "财务分析模板", description: "成本、毛利、账期分析" },
  { id: 4, name: "异常分析模板", description: "异常类型、处理时效、根因分析" },
];

export default function ReportList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已生成":
        return <Badge className="bg-success text-success-foreground">已生成</Badge>;
      case "生成中":
        return <Badge className="bg-accent text-accent-foreground">生成中</Badge>;
      default:
        return <Badge variant="secondary">草稿</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">报表列表</h1>
          <p className="page-description">报表管理与自定义报表创建</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          创建报表
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* 报表列表 */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>报表列表</CardTitle>
              <div className="flex gap-2">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="分类" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部分类</SelectItem>
                    <SelectItem value="operation">运营分析</SelectItem>
                    <SelectItem value="supplier">供应商分析</SelectItem>
                    <SelectItem value="financial">财务分析</SelectItem>
                    <SelectItem value="exception">异常分析</SelectItem>
                  </SelectContent>
                </Select>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="搜索报表..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>报表编号</TableHead>
                  <TableHead>报表名称</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>分类</TableHead>
                  <TableHead>创建人</TableHead>
                  <TableHead>创建时间</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>下载次数</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {report.name}
                      </div>
                    </TableCell>
                    <TableCell>{report.type}</TableCell>
                    <TableCell>{report.category}</TableCell>
                    <TableCell>{report.createdBy}</TableCell>
                    <TableCell className="text-xs">{report.createdAt}</TableCell>
                    <TableCell>{getStatusBadge(report.status)}</TableCell>
                    <TableCell>{report.downloads}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          disabled={report.status !== "已生成"}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* 报表模板 */}
        <Card>
          <CardHeader>
            <CardTitle>报表模板</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reportTemplates.map((template) => (
              <div
                key={template.id}
                className="p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">{template.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {template.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
