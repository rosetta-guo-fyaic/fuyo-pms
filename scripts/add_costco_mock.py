import json
import os

FILE_PATH = "public/mock/data.json"

def add_mock_data():
    try:
        with open(FILE_PATH, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"Error reading file: {e}")
        return
    
    # 构造 COSTCO 数据
    costco_item = {
        "id": "RAW-COSTCO-001",
        "transportMode": "SEA",
        "loadType": "FCL",
        "serviceScope": "PORT-PORT",
        
        "originCountry": "CN",
        "originPort": "SHANGHAI",
        "destCountry": "US",
        "destPort": "LOS ANGELES",
        
        "alliance": "-",
        "carrier": "MATSON",
        "routeCode": "CLX",
        "vesselVoyage": "KAIMANA HILA 064E",
        
        "price20GP": 3200,
        "price40GP": 4500,
        "price40HQ": 4500,
        "priceOther": "-",
        "localCharge": 0,
        "priceRemark": "含燃油附加费，不含目的港DTHC",
        
        "inventory": 50,
        "recommendIndex": 5,
        "inventoryRemark": "每周固定50TEU舱位",
        
        "acceptancePreference": "普货",
        "titleRestriction": "无限制",
        "issueRestriction": "电放",
        "acceptanceRestriction": "不接危险品",
        "restrictionRemark": "",
        
        "timelinessStatus": "有效",
        "validity": "2024-12-31",
        
        "opsOwner": "Sarah",
        "productOwner": "Mike",
        "updateTime": "2024-02-13 10:00:00",
        
        # Raw Material Specific
        "sourceSupplierCode": "SUP-COSTCO-US",
        "sourceSupplierAbbr": "COSTCO",
        "sourceSupplierLevel": "战略级",
        "sourceRemark": "美线特惠协议价，优先保障舱位"
    }
    
    # 确保 raw 数组存在
    if "raw" not in data:
        data["raw"] = []
        
    # 检查是否已存在（避免重复添加）
    # Remove existing one if any to ensure update
    data["raw"] = [item for item in data["raw"] if item.get("id") != "RAW-COSTCO-001"]
    
    # 插在最前面
    data["raw"].insert(0, costco_item)
    print("Added COSTCO mock data.")
        
    with open(FILE_PATH, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

if __name__ == "__main__":
    add_mock_data()
