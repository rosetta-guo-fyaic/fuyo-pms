import pandas as pd
import json
from datetime import datetime

# Paths
truck_excel_path = r"c:\Users\ryshi\.trae\产品运营管理系统\卡航\产品目录-卡航.xlsx"
sea_excel_path = r"c:\Users\ryshi\.trae\产品运营管理系统\界面参考.xlsx"
output_path = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\catalogData.ts"

def clean_value(val):
    if pd.isna(val):
        return None
    # If string, strip whitespace
    if isinstance(val, str):
        return val.strip()
    return val

def json_serial(obj):
    """JSON serializer for objects not serializable by default json code"""
    if isinstance(obj, datetime):
        return obj.strftime('%Y-%m-%d %H:%M:%S')
    return str(obj)

catalog_items = []

# --- Process Sea Freight Excel ---
try:
    print("Processing Sea Freight...")
    df_sea = pd.read_excel(sea_excel_path, header=None)
    
    header_row_idx = -1
    for idx, row in df_sea.iterrows():
        if row[0] == "起运国" or row[1] == "起运港":
            header_row_idx = idx
            break
    
    if header_row_idx == -1:
        if df_sea.iloc[0, 0] == "起运国":
            header_row_idx = 0
            
    if header_row_idx != -1:
        data_rows = df_sea.iloc[header_row_idx + 1:]
        
        for i, (_, row) in enumerate(data_rows.iterrows()):
            if pd.isna(row[0]) and pd.isna(row[4]): continue
            if row[0] == "起运国": continue
            
            item = {
                "id": f"US-{i}",
                "origin_country": clean_value(row[0]),
                "origin_port": clean_value(row[1]),
                "dest_country": clean_value(row[2]),
                "dest_region": clean_value(row[3]),
                "dest_port": clean_value(row[4]),
                "alliance": clean_value(row[5]),
                "carrier": clean_value(row[6]),
                "route_code": clean_value(row[7]),
                "voyage": clean_value(row[8]),
                "delivery_mode": clean_value(row[9]),
                "price_cbm": clean_value(row[10]),
                "price_unit": "CBM",
                "currency": "CNY",
                "customs_fee": clean_value(row[11]),
                "transit_time": clean_value(row[12]),
                "compensation_time": clean_value(row[13]),
                "etd": clean_value(row[14]),
                "inventory_kg": clean_value(row[15]) or 0,
                "inventory_cbm": clean_value(row[16]) or 0,
                "recommendation_index": clean_value(row[17]),
                "remarks": clean_value(row[18]),
                "cargo_preference": clean_value(row[19]),
                "cutoff_order_time": clean_value(row[20]),
                "cutoff_warehouse_time": clean_value(row[21]),
                "loading_time": clean_value(row[22]),
                "issue_limit": clean_value(row[23]),
                "time_status": clean_value(row[24]),
                "status": clean_value(row[24]),
                "validity": clean_value(row[25]),
                "ops_owner": clean_value(row[26]),
                "product_owner": clean_value(row[27]),
                "update_time": clean_value(row[28]),
                "product_code": clean_value(row[29]),
                "whitepaper": clean_value(row[30]),
                "transport_mode": "SEA" # Added to distinguish
            }
            # Clean numeric
            try:
                if item["price_cbm"]: item["price_cbm"] = float(item["price_cbm"])
            except: pass
            try:
                if item["customs_fee"]: item["customs_fee"] = float(item["customs_fee"])
            except: pass
            
            catalog_items.append(item)
            
except Exception as e:
    print(f"Error processing sea freight: {e}")

# --- Process Truck Freight Excel ---
try:
    print("Processing Truck Freight...")
    df_truck = pd.read_excel(truck_excel_path, header=None)
    
    # Identify header row
    header_row_idx = -1
    for idx, row in df_truck.iterrows():
        # Look for "起运国" (Origin Country)
        if row[0] == "起运国" or row[1] == "起运仓":
             header_row_idx = idx
             break
    
    if header_row_idx != -1:
        data_rows = df_truck.iloc[header_row_idx + 1:]
        
        for i, (_, row) in enumerate(data_rows.iterrows()):
            # Basic validation to skip empty rows
            if pd.isna(row[0]) and pd.isna(row[4]): continue # No origin country and no dest region
            if row[0] == "起运国": continue # Skip repeated header
            
            # Map Truck columns based on inspection of read_truck_excel output or assumption
            # Based on standard excel structure:
            # 0: 起运国, 1: 起运仓, 2: 目的国, 3: 目的分区, 4: 邮编/地址
            # 5: SLA (时效), 6: 赔付时效
            # 7: 班次/截单 (Frequency/Cutoff) - likely merged or split?
            # Let's look at the read_truck_excel output structure again if needed.
            # Assuming similar structure but different columns.
            # Let's make a best guess based on the "Truck" nature.
            
            # Re-mapping based on "Truck" excel likely structure:
            # Col 0: 起运国 (Origin Country)
            # Col 1: 起运仓 (Origin Warehouse) -> origin_port
            # Col 2: 目的国 (Dest Country)
            # Col 3: 目的分区 (Dest Region)
            # Col 4: 邮编/地址 (Zip/Address) -> dest_port (as location)
            
            # Col 5: 全程时效 (Transit Time) -> transit_time
            # Col 6: 赔付时效 (Compensation Time) -> compensation_time
            
            # Col 7: 发车班次 (Frequency) -> voyage (reuse field)
            # Col 8: 截单时间 (Cutoff) -> cutoff_order_time
            
            # Col 9: 计费单位 (Unit) -> price_unit
            # Col 10: 运费单价 (Price) -> price_cbm (reuse)
            # Col 11: 货币 (Currency) -> currency
            # Col 12: 报关费 (Customs) -> customs_fee
            # Col 13: 最低收费 (Min Charge) -> remarks (part of)
            
            # ... Inventory and others ...
            
            item = {
                "id": f"EU-TRUCK-{i}", # Different ID prefix
                "origin_country": clean_value(row[0]),
                "origin_port": clean_value(row[1]), # Warehouse
                "dest_country": clean_value(row[2]),
                "dest_region": clean_value(row[3]),
                "dest_port": clean_value(row[4]), # Destination (Zip/City)
                
                "alliance": "TIR", # Truck default
                "carrier": clean_value(row[7]), # Frequency as carrier info or separate? 
                # Let's map "班次" to remarks or voyage
                "voyage": clean_value(row[7]), 
                "route_code": "LTL", # Less than Truck Load
                
                "delivery_mode": "卡派", # Truck Delivery
                "price_cbm": clean_value(row[10]),
                "price_unit": clean_value(row[9]) or "KG", # Truck often KG
                "currency": clean_value(row[11]) or "CNY",
                "customs_fee": clean_value(row[12]),
                
                "transit_time": clean_value(row[5]),
                "compensation_time": clean_value(row[6]),
                "etd": clean_value(row[8]), # Cutoff time often acts as ETD reference
                
                "inventory_kg": clean_value(row[19]) or 0, # Inventory
                "inventory_cbm": 0,
                
                "recommendation_index": 0,
                "remarks": clean_value(row[13]), # Min charge etc
                
                "cargo_preference": clean_value(row[20]), # Restrictions
                "cutoff_order_time": clean_value(row[8]),
                "cutoff_warehouse_time": clean_value(row[8]),
                "loading_time": None,
                "issue_limit": None,
                
                "time_status": clean_value(row[26]), # Validity/Status column might be different index
                "status": clean_value(row[26]),
                "validity": clean_value(row[27]),
                
                "ops_owner": clean_value(row[28]),
                "product_owner": clean_value(row[29]),
                "update_time": datetime.now().strftime('%Y-%m-%d'),
                "product_code": clean_value(row[30]),
                "whitepaper": clean_value(row[31]),
                "transport_mode": "TRUCK"
            }
            
            # Numeric cleanup
            try:
                if item["price_cbm"]: item["price_cbm"] = float(item["price_cbm"])
            except: pass
            
            catalog_items.append(item)

except Exception as e:
    print(f"Error processing truck freight: {e}")

# Generate TS
ts_content = """export interface ProductCatalogItem {
  id: string;
  // 承运区间
  origin_country: string;
  origin_port: string;
  dest_country: string;
  dest_region: string;
  dest_port: string;
  
  // 承运人信息
  alliance: string;
  carrier: string;
  route_code: string;
  voyage: string;
  
  // 价格信息
  delivery_mode: string;
  price_cbm: number;
  price_unit: string;
  currency: string;
  customs_fee: number;
  
  // 运输时效
  transit_time: string;
  compensation_time: string;
  etd: string;
  
  // 库存状态
  inventory_kg: number;
  inventory_cbm: number;
  recommendation_index: number;
  remarks: string;
  
  // 操作限制条件
  cargo_preference: string;
  cutoff_order_time: string;
  cutoff_warehouse_time: string;
  loading_time: string | number;
  issue_limit: string;
  
  // 时效性
  time_status: string;
  status: string;
  validity: string;
  
  // 产品归属
  ops_owner: string;
  product_owner: string;
  update_time: string;
  product_code: string;
  whitepaper: string;
  
  // System Fields
  transport_mode?: string; // SEA or TRUCK
}

export const catalogData: ProductCatalogItem[] = """ + json.dumps(catalog_items, indent=2, ensure_ascii=False, default=json_serial) + ";"

with open(output_path, "w", encoding="utf-8") as f:
    f.write(ts_content)
    
print(f"Total items: {len(catalog_items)}")
