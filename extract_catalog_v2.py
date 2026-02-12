import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-卡航.xlsx"

try:
    # Read the file using row 11 (0-based index) as header
    df = pd.read_excel(file_path, header=11)
    
    # Filter out empty rows (where '起运国' is NaN)
    df = df[df['起运国'].notna()]
    
    products = []
    for _, row in df.iterrows():
        # Handle duplicated columns (like计费单位.1, 币种.1)
        
        product = {
            "origin_country": row.get('起运国'),
            "pickup_city": row.get('提货城市'),
            "exit_port": row.get('出境口岸'),
            "dest_country": row.get('目的国'),
            "dest_city": row.get('目的城市'),
            "transit_time": row.get('时效范围'),
            "schedule": row.get('班期'),
            "cutoff_schedule": row.get('时间节点'),
            "price_carton": row.get('纸箱'),
            "price_unit": row.get('计费单位'),
            "currency": row.get('币种'),
            "price_non_carton": row.get('非纸箱'),
            "price_unit_non_carton": row.get('计费单位.1'),
            "currency_non_carton": row.get('币种.1'),
            "ops_fee": row.get('操作费'),
            "ops_fee_unit": row.get('计费单位.2'),
            "ops_fee_currency": row.get('币种.2'),
            "remarks": row.get('备注'),
            "schedule_id": row.get('可选班次'),
            "cutoff_time": str(row.get('截仓时间')),
            "inventory_cbm": row.get('库存-CBM'),
            "inventory_ton": row.get('库存-TON'),
            "inventory_status": row.get('库存状态'),
            "stopover_cities": row.get('可停靠城市'),
            "cargo_preference": row.get('收货倾向'),
            "status": row.get('状态'),
            "validity": row.get('有效期'),
            "ops_owner": row.get('运营Owner'),
            "product_owner": row.get('产品Owner'),
            "product_code": row.get('产品编码'),
        }
        products.append(product)
        
    print(json.dumps(products, indent=2, ensure_ascii=False))

except Exception as e:
    print(f"Error: {e}")
