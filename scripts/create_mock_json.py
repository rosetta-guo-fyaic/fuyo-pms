import json
import os

# 定义美线数据 (从 usPricingData.ts 手动复制过来的)
us_pricing_data = [
  {
    "id": "US-FCL-0",
    "transportMode": "SEA",
    "loadType": "FCL",
    "serviceScope": "PORT-PORT",
    "originCountry": "CN",
    "originPort": "Shanghai",
    "destCountry": "US",
    "destPort": "Los Angeles",
    "alliance": "OA",
    "carrier": "COSCO",
    "routeCode": "AAC2",
    "vesselVoyage": "COSCO SHIPPING PLANET 023E",
    "price20GP": 3200.0,
    "adj20GP": 0,
    "price40GP": 4000.0,
    "adj40GP": 0,
    "price40HQ": 4000.0,
    "adj40HQ": 0,
    "priceOther": "",
    "localCharge": 0,
    "priceRemark": "含LSS，不含AMS",
    "inventory": 50,
    "recommendIndex": 9,
    "inventoryRemark": "舱位充足",
    "acceptancePreference": "普货",
    "titleRestriction": "无",
    "issueRestriction": "SWB",
    "acceptanceRestriction": "不接危险品",
    "restrictionRemark": "",
    "timelinessStatus": "有效",
    "validity": "2025-06-16~2025-06-30",
    "opsOwner": "Sarah",
    "productOwner": "Mike",
    "updateTime": "2025-06-15 10:00:00",
    "pkCode": "PK-US-001",
    "supplierCode": "COSCO-SH",
    "supplierAbbr": "中远海",
    "supplierLevel": "一级",
    "supplyChainRemark": "直客合约",
    "status": "active"
  },
  {
    "id": "US-FCL-1",
    "transportMode": "SEA",
    "loadType": "FCL",
    "serviceScope": "PORT-PORT",
    "originCountry": "CN",
    "originPort": "Ningbo",
    "destCountry": "US",
    "destPort": "Long Beach",
    "alliance": "THE",
    "carrier": "ONE",
    "routeCode": "PS5",
    "vesselVoyage": "ONE ORPHEUS 068E",
    "price20GP": 3150.0,
    "adj20GP": 0,
    "price40GP": 3950.0,
    "adj40GP": 0,
    "price40HQ": 3950.0,
    "adj40HQ": 0,
    "priceOther": "",
    "localCharge": 0,
    "priceRemark": "特价现舱",
    "inventory": 20,
    "recommendIndex": 8,
    "inventoryRemark": "剩余不多",
    "acceptancePreference": "",
    "titleRestriction": "",
    "issueRestriction": "",
    "acceptanceRestriction": "",
    "restrictionRemark": "",
    "timelinessStatus": "有效",
    "validity": "2025-06-16~2025-06-30",
    "opsOwner": "Sarah",
    "productOwner": "Mike",
    "updateTime": "2025-06-15 10:00:00",
    "pkCode": "PK-US-002",
    "supplierCode": "ONE-NB",
    "supplierAbbr": "ONE",
    "supplierLevel": "一级",
    "supplyChainRemark": "",
    "status": "active"
  },
  {
    "id": "US-FCL-2",
    "transportMode": "SEA",
    "loadType": "FCL",
    "serviceScope": "PORT-PORT",
    "originCountry": "CN",
    "originPort": "Yantian",
    "destCountry": "US",
    "destPort": "New York",
    "alliance": "2M",
    "carrier": "MSC",
    "routeCode": "LIBERTY",
    "vesselVoyage": "MSC KANOKO 325E",
    "price20GP": 3800.0,
    "adj20GP": 0,
    "price40GP": 4800.0,
    "adj40GP": 0,
    "price40HQ": 4800.0,
    "adj40HQ": 0,
    "priceOther": "",
    "localCharge": 0,
    "priceRemark": "美东全水",
    "inventory": 15,
    "recommendIndex": 7,
    "inventoryRemark": "",
    "acceptancePreference": "",
    "titleRestriction": "",
    "issueRestriction": "",
    "acceptanceRestriction": "",
    "restrictionRemark": "",
    "timelinessStatus": "有效",
    "validity": "2025-06-16~2025-06-30",
    "opsOwner": "Sarah",
    "productOwner": "Mike",
    "updateTime": "2025-06-15 10:00:00",
    "pkCode": "PK-US-003",
    "supplierCode": "MSC-SZ",
    "supplierAbbr": "MSC",
    "supplierLevel": "一级",
    "supplyChainRemark": "",
    "status": "active"
  }
]

# 读取 extracted_data.json
input_path = os.path.join("src", "lib", "extracted_data.json")
with open(input_path, "r", encoding="utf-8") as f:
    extracted_data = json.load(f)

# 确保所有部分都存在
if "raw" not in extracted_data:
    extracted_data["raw"] = []
if "processing" not in extracted_data:
    extracted_data["processing"] = []
if "finished" not in extracted_data:
    extracted_data["finished"] = []

# 将美线数据添加到 processing 和 finished (假设 finished 需要转换，这里暂时简单添加)
# 注意：实际业务逻辑可能需要对 finished 进行 price + adj 的计算，但这里我们先作为 mock data 直接用
extracted_data["processing"] = us_pricing_data + extracted_data["processing"]
extracted_data["finished"] = us_pricing_data + extracted_data["finished"] # 简单起见，直接复用

# 输出到 public/mock/data.json
output_dir = os.path.join("public", "mock")
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

output_path = os.path.join(output_dir, "data.json")
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(extracted_data, f, indent=2, ensure_ascii=False)

print(f"Mock data created at {output_path}")
