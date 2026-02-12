import pandas as pd
import json
import sys

# Reconfigure stdout to handle UTF-8
sys.stdout.reconfigure(encoding='utf-8')

def clean_value(val):
    if pd.isna(val):
        return ""
    return str(val).strip()

def clean_float(val):
    try:
        return float(val)
    except:
        return 0.0

def extract_us_catalog_v2():
    file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-美线.xlsx"
    # Header is at row 9 (0-indexed) based on previous inspection
    df = pd.read_excel(file_path, header=9)
    
    products = []
    
    for index, row in df.iterrows():
        origin_country = clean_value(row.get('起运国'))
        
        # Skip invalid rows
        if not origin_country or "动作" in origin_country or "模板" in origin_country or len(origin_country) > 5:
            continue
            
        if origin_country in ["起运国", "承运区间", "贸易信息", "价格信息", "库存状态", "操作限制条件", "时效性", "产品归属"]:
            continue

        item = {
            "id": f"US-{index}",
            # 承运区间
            "origin_country": origin_country,
            "origin_port": clean_value(row.get('起运港')),
            "dest_country": clean_value(row.get('目的国')),
            "dest_region": clean_value(row.get('目的区域')),
            "dest_port": clean_value(row.get('目的港')),
            
            # 承运人信息
            "alliance": clean_value(row.get('联盟')),
            "carrier": clean_value(row.get('船公司')),
            "route_code": clean_value(row.get('航线代码')),
            "voyage": clean_value(row.get('船名航次')),
            
            # 价格信息
            "delivery_mode": clean_value(row.get('派送方式')),
            "price_cbm": clean_float(row.get('运输费用\n(元/CBM)-自税')),
            "price_unit": "CBM",
            "currency": "CNY",
            "customs_fee": clean_float(row.get('报关费用\n（元/票）')),
            
            # 运输时效
            "transit_time": clean_value(row.get('参考时效\n(开船-签收)')),
            "compensation_time": clean_value(row.get('赔付时效\n(开船次日起算)')),
            "etd": str(row.get('预计开船时间')),
            
            # 库存状态
            "inventory_kg": clean_float(row.get('库存\n（KG）')),
            "inventory_cbm": clean_float(row.get('库存\n（CBM）')),
            "recommendation_index": clean_float(row.get('推荐指数')),
            "remarks": clean_value(row.get('备注')),
            
            # 操作限制条件
            "cargo_preference": clean_value(row.get('接货偏好')),
            "cutoff_order_time": str(row.get('截系统下单时间')),
            "cutoff_warehouse_time": str(row.get('截仓时间')),
            "loading_time": str(row.get('装柜时间')),
            "issue_limit": clean_value(row.get('出单限制')),
            
            # 时效性
            "time_status": clean_value(row.get('时效状态')),
            "validity": clean_value(row.get('有效期')),
            
            # 产品归属
            "ops_owner": clean_value(row.get('运营Owner')),
            "product_owner": clean_value(row.get('产品Owner')),
            "update_time": "2024-02-12",
            "product_code": f"PC-US-SEA-{index}",
            "whitepaper": "WP-CN-US-SEA-LCL-V1.0"
        }
        products.append(item)
        
    return products

def extract_truck_catalog_v2():
    file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\卡航\产品目录-卡航.xlsx"
    # Header is at row 11 based on previous inspection
    df = pd.read_excel(file_path, header=11)
    
    products = []
    
    for index, row in df.iterrows():
        origin_country = clean_value(row.get('起运国'))
        
        if not origin_country or "动作" in origin_country or len(origin_country) > 5:
            continue

        # Map Trucking columns to new Unified Interface
        # Note: Trucking Excel has different column names, so we map them to best fit
        item = {
            "id": f"TRUCK-{index}",
            # 承运区间
            "origin_country": origin_country,
            "origin_port": clean_value(row.get('提货城市')),
            "dest_country": clean_value(row.get('目的国')),
            "dest_region": "", # Trucking doesn't have region column
            "dest_port": clean_value(row.get('目的城市')),
            
            # 承运人信息
            "alliance": "TRUCK", # Default
            "carrier": "SPS",    # Default
            "route_code": "",
            "voyage": clean_value(row.get('班期')), # Use Schedule as Voyage for Trucking
            
            # 价格信息
            "delivery_mode": "TRUCK",
            "price_cbm": clean_float(row.get('运输费用\n(USD/CBM)')),
            "price_unit": "CBM",
            "currency": "USD",
            "customs_fee": clean_float(row.get('报关费')),
            
            # 运输时效
            "transit_time": clean_value(row.get('全程时效')),
            "compensation_time": "",
            "etd": clean_value(row.get('班期')),
            
            # 库存状态
            "inventory_kg": clean_float(row.get('可售库存\n(TON)')), # Map Ton to KG approx * 1000 if needed, or keep raw
            "inventory_cbm": clean_float(row.get('可售库存\n(CBM)')),
            "recommendation_index": 0,
            "remarks": clean_value(row.get('备注')),
            
            # 操作限制条件
            "cargo_preference": clean_value(row.get('收货偏好')),
            "cutoff_order_time": "",
            "cutoff_warehouse_time": clean_value(row.get('截单时间')),
            "loading_time": "",
            "issue_limit": "",
            
            # 时效性
            "time_status": clean_value(row.get('状态')),
            "validity": clean_value(row.get('有效期')),
            
            # 产品归属
            "ops_owner": clean_value(row.get('运营Owner')),
            "product_owner": clean_value(row.get('产品Owner')),
            "update_time": "2024-02-12",
            "product_code": f"PC-CN-RU-TRUCK-{index}",
            "whitepaper": "WP-CN-RU-TRUCK-LTL-V1.0"
        }
        products.append(item)
        
    return products

if __name__ == "__main__":
    us_data = extract_us_catalog_v2()
    truck_data = extract_truck_catalog_v2()
    
    combined_data = us_data + truck_data
    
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
  loading_time: string;
  issue_limit: string;
  
  // 时效性
  time_status: string;
  validity: string;
  
  // 产品归属
  ops_owner: string;
  product_owner: string;
  update_time: string;
  product_code: string;
  whitepaper: string;
}

export const catalogData: ProductCatalogItem[] = """ + json.dumps(combined_data, indent=2, ensure_ascii=False) + ";"

    output_path = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\catalogData.ts"
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(ts_content)
        
    print(f"Successfully updated catalogData.ts with {len(combined_data)} items (US: {len(us_data)}, Truck: {len(truck_data)})")
