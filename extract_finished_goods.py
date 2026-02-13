
import pandas as pd
import json
import os

# Paths
input_file = r'c:\Users\ryshi\.trae\产品运营管理系统\卡航\卡航成品车间.xlsx'
output_json = r'c:\Users\ryshi\.trae\产品运营管理系统\temp_finished_goods.json'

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

try:
    # Read Excel, skipping the first row (merged headers) and using the second row as header
    df = pd.read_excel(input_file, header=1)
    
    # Identify columns by name (pandas handles duplicate names by appending .1, .2)
    # Based on previous inspection:
    # 备注 -> priceRemark
    # 备注.1 -> inventoryRemark
    # 备注.2 -> restrictionRemark
    
    items = []
    for index, row in df.iterrows():
        # Skip empty rows if any
        if pd.isna(row['起运国']):
            continue

        item = {
            "id": f"FG-{index+1:03d}",
            "transportMode": "TRUCK", # Assuming Truck based on folder name '卡航'
            "loadType": "LTL",       # Defaulting to LTL or similar
            "serviceScope": "DOOR-CFS", # Default
            
            "originCountry": clean_value(row.get('起运国')),
            "originPort": clean_value(row.get('起运港')),
            "destCountry": clean_value(row.get('目的国')),
            "destPort": clean_value(row.get('目的港')),
            
            "alliance": clean_value(row.get('联盟'), "-"),
            "carrier": clean_value(row.get('船公司')),
            "routeCode": clean_value(row.get('航线代码')),
            "vesselVoyage": clean_value(row.get('船名航次'), "-"),
            
            "price20GP": clean_number(row.get("20'GP")),
            "price40GP": clean_number(row.get("40'GP")),
            "price40HQ": clean_number(row.get("40'HQ")),
            "priceOther": clean_value(row.get('其他'), "-"),
            "localCharge": clean_number(row.get('本地费用')),
            "priceRemark": clean_value(row.get('备注')),
            
            "inventory": clean_number(row.get('库存')),
            "recommendIndex": clean_number(row.get('推荐指数')),
            "inventoryRemark": clean_value(row.get('备注.1')),
            
            "acceptancePreference": clean_value(row.get('接货偏好')),
            "titleRestriction": clean_value(row.get('抬头限制')),
            "issueRestriction": clean_value(row.get('出单限制')),
            "acceptanceRestriction": clean_value(row.get('接货限制')),
            "restrictionRemark": clean_value(row.get('备注.2')),
            
            "timelinessStatus": clean_value(row.get('时效状态')),
            "validity": clean_value(row.get('有效期')),
            
            "opsOwner": clean_value(row.get('运营Owner')),
            "productOwner": clean_value(row.get('产品Owner')),
            "updateTime": clean_value(row.get('更新时间')),
        }
        items.append(item)
        
    with open(output_json, 'w', encoding='utf-8') as f:
        json.dump(items, f, indent=2, ensure_ascii=False)
        
    print(f"Successfully extracted {len(items)} items to {output_json}")

except Exception as e:
    print(f"Error: {e}")
