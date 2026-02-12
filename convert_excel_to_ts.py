import pandas as pd
import json
from datetime import datetime

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\界面参考.xlsx"
output_path = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\catalogData.ts"

def clean_value(val):
    if pd.isna(val):
        return None
    return val

def json_serial(obj):
    """JSON serializer for objects not serializable by default json code"""
    if isinstance(obj, datetime):
        return obj.strftime('%Y-%m-%d %H:%M:%S')
    return str(obj)

try:
    # Read without header to handle merged cells manually
    df = pd.read_excel(file_path, header=None)
    
    # Find the header row index
    header_row_idx = -1
    for idx, row in df.iterrows():
        # Check for a known column name
        if row[0] == "起运国" or row[1] == "起运港":
            header_row_idx = idx
            break
    
    if header_row_idx == -1:
        if df.iloc[0, 0] == "起运国":
            header_row_idx = 0
    
    if header_row_idx == -1:
        print("Could not find header row")
        exit(1)

    print(f"Header row found at index {header_row_idx}")
    
    # Extract data rows
    data_rows = df.iloc[header_row_idx + 1:]
    
    catalog_items = []
    
    for i, (_, row) in enumerate(data_rows.iterrows()):
        # Skip empty rows or repeated headers
        if pd.isna(row[0]) and pd.isna(row[4]): 
            continue
        if row[0] == "起运国": 
            continue
            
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
        }
        
        try:
            if item["price_cbm"]: item["price_cbm"] = float(item["price_cbm"])
        except: pass
        
        try:
            if item["customs_fee"]: item["customs_fee"] = float(item["customs_fee"])
        except: pass

        catalog_items.append(item)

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
}

export const catalogData: ProductCatalogItem[] = """ + json.dumps(catalog_items, indent=2, ensure_ascii=False, default=json_serial) + ";"

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(ts_content)
        
    print(f"Successfully wrote {len(catalog_items)} items to {output_path}")

except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
