
import pandas as pd
import json
import os
from datetime import datetime

# Paths
input_file = r'c:\Users\ryshi\.trae\产品运营管理系统\卡航\卡航加工车间.xlsx'
target_file = r'c:\Users\ryshi\.trae\产品运营管理系统\public\mock\data.json'

def clean_value(val, default=""):
    if pd.isna(val):
        return default
    return str(val).strip()

def clean_number(val, default=0):
    if pd.isna(val):
        return default
    try:
        return float(val)
    except:
        return default

def map_status(val):
    val = clean_value(val).lower()
    if "草稿" in val or "draft" in val:
        return "draft"
    if "对内" in val or "internal" in val:
        return "internal_published"
    if "对外" in val or "external" in val or "已发布" in val:
        return "external_published"
    return "draft" # Default

try:
    # Read Excel, skipping the first row (merged headers) and using the second row as header
    df = pd.read_excel(input_file, header=1)
    
    items = []
    for index, row in df.iterrows():
        # Skip empty rows if any
        if pd.isna(row['起运国']):
            continue

        item = {
            "id": f"PROC-{index+1:03d}",
            "transportMode": "TRUCK",
            "loadType": "LTL",
            "serviceScope": "DOOR-CFS",
            
            # Base Fields
            "originCountry": clean_value(row.get('起运国')),
            "originPort": clean_value(row.get('起运港')),
            "destCountry": clean_value(row.get('目的国')),
            "destPort": clean_value(row.get('目的港')),
            
            "alliance": clean_value(row.get('联盟'), "-"),
            "carrier": clean_value(row.get('船公司')),
            "routeCode": clean_value(row.get('航线代码')),
            "vesselVoyage": clean_value(row.get('船名航次'), "-"),
            
            # Price
            "price20GP": clean_number(row.get("20'GP")),
            "price40GP": clean_number(row.get("40'GP")),
            "price40HQ": clean_number(row.get("40'HQ")),
            "priceOther": clean_value(row.get('其他'), "-"),
            "localCharge": clean_number(row.get('本地费用')),
            "priceRemark": clean_value(row.get('备注')),
            
            # Adjustments
            "adj20GP": clean_number(row.get("调整")),
            "adj40GP": clean_number(row.get("调整.1")),
            "adj40HQ": clean_number(row.get("调整.2")),
            "adjPriceOther": clean_value(row.get("调整.3"), ""),
            "adjLocalCharge": 0, # Not in Excel
            
            # Inventory
            "inventory": clean_number(row.get('库存')),
            "recommendIndex": clean_number(row.get('推荐指数')),
            "inventoryRemark": clean_value(row.get('备注.1')),
            
            # Restrictions
            "acceptancePreference": clean_value(row.get('接货偏好')),
            "titleRestriction": clean_value(row.get('抬头限制')),
            "issueRestriction": clean_value(row.get('出单限制')),
            "acceptanceRestriction": clean_value(row.get('接货限制')),
            "restrictionRemark": clean_value(row.get('备注.4')), # Check index if needed
            
            # Timeliness
            "timelinessStatus": clean_value(row.get('时效状态')),
            "validity": clean_value(row.get('有效期')),
            
            # Ownership
            "opsOwner": clean_value(row.get('运营Owner')),
            "productOwner": clean_value(row.get('产品Owner')),
            "updateTime": clean_value(row.get('更新时间')),
            
            # Supply Chain
            "pkCode": clean_value(row.get('PK-Code')),
            "supplierCode": clean_value(row.get('供应商代码')),
            "supplierAbbr": clean_value(row.get('供应商简称')),
            "supplierLevel": clean_value(row.get('供应商级别')),
            "supplyChainRemark": clean_value(row.get('备注.5')),
            
            # Status
            "status": map_status(row.get('状态')),
            "internalPublishTime": clean_value(row.get('发布时间')), # First publish time column
            "externalPublishTime": clean_value(row.get('发布时间.1')), # Second publish time column
        }
        items.append(item)
        
    # Update JSON
    if os.path.exists(target_file):
        with open(target_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {"raw": [], "processing": [], "finished": []}
        
    data['processing'] = items
    print(f"Updated 'processing' with {len(items)} items.")
    
    with open(target_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print("Successfully saved updated data.json")

except Exception as e:
    print(f"Error: {e}")
