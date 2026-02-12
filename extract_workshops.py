import pandas as pd
import json
import numpy as np

from datetime import datetime

def clean_value(val, default=""):
    if pd.isna(val):
        return default
    if isinstance(val, datetime):
        return val.strftime('%Y-%m-%d')
    if isinstance(val, str):
        return val.strip().replace("\n", " ")
    return val

def clean_number(val, default=0):
    if pd.isna(val):
        return default
    try:
        return float(val)
    except:
        return default

file_path = r'c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx'

# --- Finished Goods Workshop ---
print("Extracting Finished Goods Workshop Data...")
df_fg = pd.read_excel(file_path, sheet_name='三级价格视图-卡航', header=9)
fg_items = []
for index, row in df_fg.iterrows():
    if pd.isna(row['起运国']) or str(row['起运国']).startswith('实际状态'):
        break
    
    item = {
        "id": f"FG-{index+1:03d}",
        "originCountry": clean_value(row['起运国']),
        "originPort": clean_value(row['起运港']),
        "destCountry": clean_value(row['目的国']),
        "destPort": clean_value(row['目的港']),
        "alliance": clean_value(row['联盟'], "-"),
        "carrier": clean_value(row['船公司']),
        "routeCode": clean_value(row['航线代码']),
        "vesselVoyage": clean_value(row['船名航次'], "-"),
        
        "price20GP": clean_number(row["20'GP"]),
        "price40GP": clean_number(row["40'GP"]),
        "price40HQ": clean_number(row["40'HQ"]),
        "priceOther": clean_value(row['其他'], "-"),
        "localCharge": clean_number(row['本地费用']),
        "priceRemark": clean_value(row['备注']),
        
        "inventory": clean_number(row['库存']),
        "recommendIndex": clean_number(row['推荐指数']),
        "inventoryRemark": clean_value(row['备注.1']),
        
        "acceptancePreference": clean_value(row['接货偏好']),
        "titleRestriction": clean_value(row['抬头限制']),
        "issueRestriction": clean_value(row['出单限制']),
        "acceptanceRestriction": clean_value(row['接货限制']),
        "restrictionRemark": clean_value(row['备注.2']),
        
        "timelinessStatus": clean_value(row['时效状态']),
        "validity": clean_value(row['有效期']),
        
        "opsOwner": clean_value(row['运营Owner']),
        "productOwner": clean_value(row['产品Owner']),
        "updateTime": str(row['更新时间']) if not pd.isna(row['更新时间']) else "",

        # Inject Metadata (Truck / LTL / Door-to-Warehouse)
        "transportMode": "TRUCK",
        "loadType": "LTL",
        "serviceScope": "DOOR-CFS"
    }
    fg_items.append(item)

# --- Processing Workshop (Draft Box) ---
print("Extracting Processing Workshop Data...")
df_proc = pd.read_excel(file_path, sheet_name='三级价格视图-卡航', header=25)
# Filter: Stop if '起运国' is NaN. 
# But wait, looking at the previous head() output, there are empty rows separating sections.
# The Raw Material section starts at row 35 (index). The header for Proc is 25.
# So Proc data is from 26 to 34 approx.
# Let's just iterate and break if we hit a row that looks like the start of next section or empty.
proc_items = []
for index, row in df_proc.iterrows():
    if pd.isna(row['起运国']) or str(row['起运国']).startswith('实际状态'):
        break
    
    item = {
        "id": f"PR-{index+1:03d}",
        "originCountry": clean_value(row['起运国']),
        "originPort": clean_value(row['起运港']),
        "destCountry": clean_value(row['目的国']),
        "destPort": clean_value(row['目的港']),
        "alliance": clean_value(row['联盟'], "-"),
        "carrier": clean_value(row['船公司']),
        "routeCode": clean_value(row['航线代码']),
        "vesselVoyage": clean_value(row['船名航次'], "-"),
        
        "price20GP": clean_number(row["20'GP"]),
        "price40GP": clean_number(row["40'GP"]),
        "price40HQ": clean_number(row["40'HQ"]),
        "priceOther": clean_value(row['其他'], "-"),
        "localCharge": clean_number(row['本地费用']),
        "priceRemark": clean_value(row['备注']),
        
        "inventory": clean_number(row['库存']),
        "recommendIndex": clean_number(row['推荐指数']),
        "inventoryRemark": clean_value(row['备注.1']),
        
        "acceptancePreference": clean_value(row['接货偏好']),
        "titleRestriction": clean_value(row['抬头限制']),
        "issueRestriction": clean_value(row['出单限制']),
        "acceptanceRestriction": clean_value(row['接货限制']),
        "restrictionRemark": clean_value(row['备注.4']), # Check column index logic if names are duplicate
        
        "timelinessStatus": clean_value(row['时效状态']),
        "validity": clean_value(row['有效期']),
        
        "opsOwner": clean_value(row['运营Owner']),
        "productOwner": clean_value(row['产品Owner']),
        "updateTime": str(row['更新时间']) if not pd.isna(row['更新时间']) else "",
        
        # Processing Specific
        "adj20GP": clean_number(row['调整']),
        "adj40GP": clean_number(row['调整.1']),
        "adj40HQ": clean_number(row['调整.2']),
        "adjPriceOther": clean_value(row['调整.3']),
        "adjLocalCharge": 0, # Not in excel
        
        "pkCode": clean_value(row['PK-Code']),
        "supplierCode": clean_value(row['供应商代码']),
        "supplierAbbr": clean_value(row['供应商简称']),
        "supplierLevel": clean_value(row['供应商级别']),
        "supplyChainRemark": clean_value(row['备注.5']),
        
        "status": "draft", # Default to draft as mapped from '状态' if needed, but row['状态'] exists
        "internalPublishTime": str(row['对内发布']) if not pd.isna(row['对内发布']) else "",
        "externalPublishTime": str(row['对外发布']) if not pd.isna(row['对外发布']) else "",
        
        # Inject Metadata (Truck / LTL / Door-to-Warehouse)
        "transportMode": "TRUCK",
        "loadType": "LTL",
        "serviceScope": "DOOR-CFS"
    }
    
    # Map status value
    status_map = {"草稿": "draft", "对内发布": "internal_published", "对外发布": "external_published"}
    raw_status = clean_value(row['状态'])
    if raw_status in status_map:
        item['status'] = status_map[raw_status]
        
    proc_items.append(item)

# --- Raw Materials Workshop ---
print("Extracting Raw Materials Workshop Data...")
df_raw = pd.read_excel(file_path, sheet_name='三级价格视图-卡航', header=41)
raw_items = []
for index, row in df_raw.iterrows():
    if pd.isna(row['起运国']):
        break
        
    item = {
        "id": f"RM-{index+1:03d}",
        "originCountry": clean_value(row['起运国']),
        "originPort": clean_value(row['起运港']),
        "destCountry": clean_value(row['目的国']),
        "destPort": clean_value(row['目的港']),
        "alliance": clean_value(row['联盟'], "-"),
        "carrier": clean_value(row['船公司']),
        "routeCode": clean_value(row['航线代码']),
        "vesselVoyage": clean_value(row['船名航次'], "-"),
        
        "price20GP": clean_number(row["20'GP"]),
        "price40GP": clean_number(row["40'GP"]),
        "price40HQ": clean_number(row["40'HQ"]),
        "priceOther": clean_value(row['其他'], "-"),
        "localCharge": clean_number(row['本地费用']),
        "priceRemark": clean_value(row['备注']),
        
        "inventory": clean_number(row['库存']),
        "recommendIndex": 0, # Not in Raw Material
        "inventoryRemark": clean_value(row['备注.1']),
        
        "acceptancePreference": clean_value(row['接货偏好']),
        "titleRestriction": clean_value(row['抬头限制']),
        "issueRestriction": clean_value(row['出单限制']),
        "acceptanceRestriction": clean_value(row['接货限制']),
        "restrictionRemark": clean_value(row['备注.2']),
        
        "timelinessStatus": clean_value(row['时效状态']),
        "validity": clean_value(row['有效期']),
        
        "opsOwner": clean_value(row['运营Owner']),
        "productOwner": clean_value(row['产品Owner']),
        "updateTime": str(row['更新时间']) if not pd.isna(row['更新时间']) else "",
        
        # Raw Material Specific
        "sourceSupplierCode": clean_value(row['供应商代码']),
        "sourceSupplierAbbr": clean_value(row['供应商简称']),
        "sourceSupplierLevel": clean_value(row['供应商级别']),
        "sourceRemark": clean_value(row['备注.3']),
        
        # Inject Metadata (Truck / LTL / Door-to-Warehouse)
        "transportMode": "TRUCK",
        "loadType": "LTL",
        "serviceScope": "DOOR-WAREHOUSE"
    }
    raw_items.append(item)

# Output TS
ts_content = f"""
import {{ ProcessingItem, RawMaterialItem }} from "../pages/ProductPricing";

export const processingData: ProcessingItem[] = {json.dumps(proc_items, indent=2, ensure_ascii=False)};

export const rawMaterialData: RawMaterialItem[] = {json.dumps(raw_items, indent=2, ensure_ascii=False)};
"""

# Fix the import path logic or just copy paste. 
# Since I cannot easily import types from pages (circular dependency or bad practice), 
# I will just output the data array content and I will embed it into ProductPricing.tsx directly using SearchReplace.

# --- Save to JSON ---
data = {
    "finished": fg_items,
    "processing": proc_items,
    "raw": raw_items
}

print("Done generating data.")
with open('c:/Users/ryshi/.trae/产品运营管理系统/src/lib/extracted_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
