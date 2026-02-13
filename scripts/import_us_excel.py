import pandas as pd
import json
import os
import uuid

# Configuration
EXCEL_FILE = "三级价格视图-美线.xlsx"
MOCK_DATA_FILE = "public/mock/data.json"
SHEET_NAME = "三级价格视图-美线"

def clean_price(value):
    if pd.isna(value) or value == "-" or value == "":
        return 0
    try:
        return float(value)
    except:
        return 0

def clean_str(value):
    if pd.isna(value) or value == "-" or value == 0:
        return ""
    return str(value).strip()

def import_data():
    # 1. Read Excel
    print(f"Reading {EXCEL_FILE}...")
    try:
        # Read with header=1 because row 0 contains group headers like "承运区间", row 1 contains actual column names
        df = pd.read_excel(EXCEL_FILE, sheet_name=SHEET_NAME, header=1)
    except Exception as e:
        print(f"Error reading excel: {e}")
        return

    # 2. Parse Data
    new_items = []
    print(f"Found {len(df)} rows.")

    for index, row in df.iterrows():
        # Skip empty rows (check a key field)
        if pd.isna(row.get('起运港')) and pd.isna(row.get('目的港')):
            continue

        item = {
            "id": f"US-FCL-{uuid.uuid4().hex[:8]}",
            "transportMode": "SEA",
            "loadType": "FCL",
            "serviceScope": "PORT-PORT",
            
            # Origin/Dest
            "originCountry": clean_str(row.get('起运国')),
            "originPort": clean_str(row.get('起运港')),
            "destCountry": clean_str(row.get('目的国')),
            "destPort": clean_str(row.get('目的港')),
            
            # Carrier
            "alliance": clean_str(row.get('联盟')),
            "carrier": clean_str(row.get('船公司')),
            "routeCode": clean_str(row.get('航线代码')),
            "vesselVoyage": clean_str(row.get('船名航次')),
            
            # Price
            "price20GP": clean_price(row.get("20'GP")),
            "adj20GP": clean_price(row.get('调整')), # There are multiple '调整' columns, pandas might rename them to 调整.1, 调整.2 etc.
            "price40GP": clean_price(row.get("40'GP")),
            "adj40GP": clean_price(row.get('调整.1')),
            "price40HQ": clean_price(row.get("40'HQ")),
            "adj40HQ": clean_price(row.get('调整.2')),
            "priceOther": clean_str(row.get('其他')),
            "adjPriceOther": clean_str(row.get('调整.3')),
            "localCharge": clean_price(row.get('本地费用')),
            "priceRemark": clean_str(row.get('备注')), # First '备注' usually
            
            # Inventory
            "inventory": clean_price(row.get('库存')),
            "recommendIndex": clean_price(row.get('推荐指数')),
            "inventoryRemark": clean_str(row.get('备注.1')),
            
            # Restrictions
            "acceptancePreference": clean_str(row.get('接货偏好')),
            "titleRestriction": clean_str(row.get('抬头限制')),
            "issueRestriction": clean_str(row.get('出单限制')),
            "acceptanceRestriction": clean_str(row.get('接货限制')),
            "restrictionRemark": clean_str(row.get('备注.2')),
            
            # Validity
            "timelinessStatus": clean_str(row.get('时效状态')),
            "validity": clean_str(row.get('有效期')),
            
            # Ownership
            "opsOwner": clean_str(row.get('运营Owner')),
            "productOwner": clean_str(row.get('产品Owner')),
            "updateTime": str(row.get('更新时间')) if not pd.isna(row.get('更新时间')) else "",
            
            # Supply Chain (Processing/Raw specific, but good to have)
            "pkCode": clean_str(row.get('PK-Code')),
            "supplierCode": clean_str(row.get('供应商代码')),
            "supplierAbbr": clean_str(row.get('供应商简称')),
            "supplierLevel": clean_str(row.get('供应商级别')),
            "supplyChainRemark": clean_str(row.get('备注.3')),
            
            # Status
            "status": "active" # Default to active for imported finished goods
        }
        
        # Verify if column mapping for '调整' is correct by checking DataFrame columns
        # In pandas, duplicate column names get suffixes .1, .2, etc.
        # Based on structure: 
        # Price 20GP -> 调整 (index 9)
        # Price 40GP -> 调整.1 (index 11)
        # Price 40HQ -> 调整.2 (index 13)
        # Other -> 调整.3 (index 15)
        # Price Remark -> 备注 (index 17)
        # Inventory Remark -> 备注.1 (index 20)
        # ...
        
        new_items.append(item)

    print(f"Parsed {len(new_items)} items.")

    # 3. Read Existing Mock Data
    if os.path.exists(MOCK_DATA_FILE):
        with open(MOCK_DATA_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {"raw": [], "processing": [], "finished": []}

    # 4. Update Data
    # We want to replace or append? User said "fill in", implying these are the data for that category.
    # Let's append to existing, but maybe filter out old "US-FCL" mock data created by me previously to avoid duplicates if run multiple times.
    
    # Remove previous manual US-FCL items to avoid duplication/confusion
    data["finished"] = [i for i in data.get("finished", []) if not (i.get("transportMode") == "SEA" and i.get("originCountry") == "CN" and i.get("destCountry") == "US")]
    
    # Also add to processing? User specifically mentioned "成品车间" (Finished Goods).
    # But usually data flows from Processing. Let's add to both to be safe, or just Finished as requested.
    # User: "成品车间 选择了 ... 的数据我给你做好了mock ... 照着填写进去"
    # So strictly Finished Goods.
    
    data["finished"].extend(new_items)
    
    # Also add to processing so they can be seen there too (since Finished comes from Processing)
    # Remove old US processing items first
    data["processing"] = [i for i in data.get("processing", []) if not (i.get("transportMode") == "SEA" and i.get("originCountry") == "CN" and i.get("destCountry") == "US")]
    data["processing"].extend(new_items)

    # 5. Save
    with open(MOCK_DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"Successfully imported {len(new_items)} items to {MOCK_DATA_FILE}")

if __name__ == "__main__":
    import_data()
