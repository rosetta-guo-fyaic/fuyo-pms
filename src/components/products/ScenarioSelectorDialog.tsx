import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Ship, Truck, Train, FileText, MapPin, Box } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScenarioSelectorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: ScenarioData) => void;
}

export interface ScenarioData {
  category: "TRANSPORT" | "NODE" | "DOCUMENTATION";
  subScenario?: {
    orgType: string;
    transportMode: string;
    crossBorder: string;
  };
}

export function ScenarioSelectorDialog({
  open,
  onOpenChange,
  onConfirm,
}: ScenarioSelectorDialogProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [category, setCategory] = useState<"TRANSPORT" | "NODE" | "DOCUMENTATION" | null>(null);
  
  // Transport specific state
  const [orgType, setOrgType] = useState("FCL");
  const [transportMode, setTransportMode] = useState("SEA");
  const [crossBorder, setCrossBorder] = useState("CROSS_BORDER");

  const handleNext = () => {
    if (category === "TRANSPORT") {
      setStep(2);
    } else if (category) {
      // For Node and Document, we might skip step 2 or have different logic.
      // Assuming for now they just confirm directly or have no sub-options yet.
      // Based on requirements, Step 2 is "if Transport is selected".
      // So for others, we can confirm immediately.
      onConfirm({ category });
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleConfirm = () => {
    if (category === "TRANSPORT") {
      onConfirm({
        category,
        subScenario: {
          orgType,
          transportMode,
          crossBorder,
        },
      });
    }
  };

  const resetAndClose = (open: boolean) => {
    if (!open) {
      // Reset state after a small delay or immediately
      setTimeout(() => {
        setStep(1);
        setCategory(null);
      }, 300);
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "选择产品大类" : "配置细分场景"}
          </DialogTitle>
        </DialogHeader>

        <div className="py-6">
          {step === 1 ? (
            <div className="grid grid-cols-3 gap-4">
              <CategoryCard
                title="运输服务"
                icon={Ship}
                selected={category === "TRANSPORT"}
                onClick={() => setCategory("TRANSPORT")}
              />
              <CategoryCard
                title="节点服务"
                icon={MapPin}
                selected={category === "NODE"}
                onClick={() => setCategory("NODE")}
              />
              <CategoryCard
                title="文件服务"
                icon={FileText}
                selected={category === "DOCUMENTATION"}
                onClick={() => setCategory("DOCUMENTATION")}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Organization Type */}
              <div className="space-y-3">
                <Label>组织形式</Label>
                <div className="grid grid-cols-4 gap-2">
                  {["FCL", "LCL", "FTL", "LTL"].map((type) => (
                    <SelectionCard
                      key={type}
                      label={type}
                      selected={orgType === type}
                      onClick={() => setOrgType(type)}
                    />
                  ))}
                </div>
              </div>

              {/* Transport Mode */}
              <div className="space-y-3">
                <Label>运输方式</Label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "SEA", label: "Sea", icon: Ship },
                    { id: "AIR", label: "Air", icon: Plane },
                    { id: "RAIL", label: "Rail", icon: Train },
                    { id: "TRUCK", label: "Truck", icon: Truck },
                  ].map((mode) => (
                    <SelectionCard
                      key={mode.id}
                      label={mode.label}
                      icon={mode.icon}
                      selected={transportMode === mode.id}
                      onClick={() => setTransportMode(mode.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Cross-border Attribute */}
              <div className="space-y-3">
                <Label>跨境属性</Label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: "CROSS_BORDER", label: "Cross-border (跨境)" },
                    { id: "DOMESTIC", label: "Domestic (国内)" },
                  ].map((attr) => (
                    <SelectionCard
                      key={attr.id}
                      label={attr.label}
                      selected={crossBorder === attr.id}
                      onClick={() => setCrossBorder(attr.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {step === 2 && (
            <Button variant="outline" onClick={handleBack} className="mr-auto">
              上一步
            </Button>
          )}
          <Button onClick={step === 1 ? handleNext : handleConfirm} disabled={step === 1 && !category}>
            {step === 1 ? (category === "TRANSPORT" ? "下一步" : "确定") : "确定"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function CategoryCard({ title, icon: Icon, selected, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-xl border-2 p-4 transition-all hover:bg-accent/50",
        selected
          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
          : "border-muted bg-card hover:border-primary/50"
      )}
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-full transition-colors",
          selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
        )}>
          <Icon className="h-6 w-6" />
        </div>
        <span className={cn("font-medium", selected ? "text-primary" : "text-foreground")}>
          {title}
        </span>
      </div>
    </div>
  );
}

function SelectionCard({ label, icon: Icon, selected, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "cursor-pointer flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all",
        selected
          ? "border-primary bg-primary/10 text-primary font-medium"
          : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
      )}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {label}
    </div>
  );
}
