import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import Whitepaper from "./Whitepaper";
import ProductCodes from "./ProductCodes";
import PoolKeys from "./PoolKeys";
import SOPManagement from "./SOPManagement";

export default function ProductSpecs() {
  const [activeTab, setActiveTab] = useState("whitepaper");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">产品规格管理</h1>
        <p className="text-muted-foreground">
          管理产品白皮书、产品代码、组装池及SOP节点库
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-[800px]">
          <TabsTrigger value="whitepaper">产品白皮书</TabsTrigger>
          <TabsTrigger value="product-code">产品代码</TabsTrigger>
          <TabsTrigger value="pool-keys">组装池</TabsTrigger>
          <TabsTrigger value="sop">SOP 节点库</TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          <TabsContent value="whitepaper" className="m-0">
            <Card className="border-0 shadow-none">
              <CardContent className="p-0">
                <Whitepaper />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="product-code" className="m-0">
            <Card className="border-0 shadow-none">
              <CardContent className="p-0">
                <ProductCodes />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="pool-keys" className="m-0">
            <Card className="border-0 shadow-none">
              <CardContent className="p-0">
                <PoolKeys />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="sop" className="m-0">
            <Card className="border-0 shadow-none">
              <CardContent className="p-0">
                <SOPManagement />
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
