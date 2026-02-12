import json

json_path = r"c:\Users\ryshi\.trae\产品运营管理系统\us_catalog_data.json"
ts_path = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\catalogData.ts"

# The existing item (hardcoded for simplicity as we know it)
existing_item = {
    "id": "1",
    "origin_country": "CHN",
    "pickup_city": "全国",
    "exit_port": "满洲里",
    "dest_country": "RUA",
    "dest_city": "莫斯科",
    "transit_time": "21天",
    "schedule": "2月4日/3月4日/3月11日",
    "cutoff_schedule": "一截三开",
    "price_carton": 180.0,
    "price_unit": "CBM",
    "currency": "USD",
    "price_non_carton": 190.0,
    "price_unit_non_carton": "CBM",
    "currency_non_carton": "USD",
    "ops_fee": 200.0,
    "ops_fee_unit": "Bill",
    "ops_fee_currency": "USD",
    "remarks": "1提货范围:\n广东广西湖南江西福建浙江江苏上海安徽湖北山东重庆四川山西河南河北北京天津陕西除上述外其他省份需加收提货费\n2除莫斯科/圣彼得堡外可到客户指定监管仓，免押时间6小时，超过后押车费200USD/天\n3货值超过50W人民币必须购买保险，否则无法承运\n4转关HS\n4303,6101-6106, 6110, 6401-6405, 8517,8519,8521,8525-8528,\n需要额外办理俄罗斯过境航行封条，费用200USD/Bil",
    "schedule_id": "0304-02",
    "cutoff_time": "2026-03-02 00:00:00",
    "inventory_cbm": 16,
    "inventory_ton": 8.0,
    "inventory_status": "可定",
    "stopover_cities": "莫斯科/喀山",
    "cargo_preference": "收重货",
    "status": "生效中",
    "validity": "2026/01-2026/02",
    "ops_owner": "Layla",
    "product_owner": "Kama",
    "product_code": "PC-CN-RU-TRUCK-LTL-001"
}

try:
    with open(json_path, 'r', encoding='utf-8') as f:
        us_data = json.load(f)
        
    combined_data = [existing_item] + us_data
    
    ts_content = """export interface ProductCatalogItem {
  id: string;
  origin_country: string;
  pickup_city: string;
  exit_port: string;
  dest_country: string;
  dest_city: string;
  transit_time: string;
  schedule: string;
  cutoff_schedule: string;
  price_carton: number;
  price_unit: string;
  currency: string;
  price_non_carton: number;
  price_unit_non_carton: string;
  currency_non_carton: string;
  ops_fee: number;
  ops_fee_unit: string;
  ops_fee_currency: string;
  remarks: string;
  schedule_id: string;
  cutoff_time: string;
  inventory_cbm: number;
  inventory_ton: number;
  inventory_status: string;
  stopover_cities: string;
  cargo_preference: string;
  status: string;
  validity: string;
  ops_owner: string;
  product_owner: string;
  product_code?: string;
  carrier?: string;
  alliance?: string;
}

export const catalogData: ProductCatalogItem[] = """ + json.dumps(combined_data, indent=2, ensure_ascii=False) + ";"

    with open(ts_path, 'w', encoding='utf-8') as f:
        f.write(ts_content)
        
    print(f"Updated {ts_path} with {len(combined_data)} items.")

except Exception as e:
    print(f"Error: {e}")
