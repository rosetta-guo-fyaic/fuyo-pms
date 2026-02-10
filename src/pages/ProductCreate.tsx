import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Box, Check, ChevronRight, Save } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function ProductCreate() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get("category");
  const orgType = searchParams.get("orgType");
  const transportMode = searchParams.get("mode");
  const crossBorder = searchParams.get("crossBorder");

  const getScenarioTitle = () => {
    if (category === "TRANSPORT") {
      return `${transportMode} ${orgType} ${crossBorder === "CROSS_BORDER" ? "Cross-border" : "Domestic"} Transport`;
    }
    if (category === "NODE") return "Node Service Product";
    if (category === "DOCUMENTATION") return "Documentation Service Product";
    return "New Product";
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/products")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="page-title">Create Product</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <span>Products</span>
              <ChevronRight className="h-4 w-4" />
              <span>Create</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">{getScenarioTitle()}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Save Draft</Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Publish Product
          </Button>
        </div>
      </div>

      {/* Context Banner */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="py-4 flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Box className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Product Category</p>
              <p className="font-semibold text-foreground">{category}</p>
            </div>
          </div>
          
          {category === "TRANSPORT" && (
            <>
              <Separator orientation="vertical" className="h-8 bg-primary/20" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Mode</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-background">{transportMode}</Badge>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8 bg-primary/20" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Organization</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-background">{orgType}</Badge>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8 bg-primary/20" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Scope</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-background">{crossBorder}</Badge>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Form Placeholder */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/20 text-muted-foreground">
                Feature Page Form Content for {getScenarioTitle()}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Service Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/20 text-muted-foreground">
                Specific configuration fields for {transportMode} / {orgType}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Completion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">1</div>
                <span className="font-medium">Scenario Selection</span>
                <Check className="ml-auto h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">2</div>
                <span className="font-medium">Basic Info</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-50">
                <div className="h-5 w-5 rounded-full border flex items-center justify-center text-xs">3</div>
                <span>Pricing</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-50">
                <div className="h-5 w-5 rounded-full border flex items-center justify-center text-xs">4</div>
                <span>Review</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
