import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-美线.xlsx"
output_path = r"c:\Users\ryshi\.trae\产品运营管理系统\us_catalog_data.json"

def clean_value(val):
    if pd.isna(val):
        return ""
    return str(val).strip()

def extract_data():
    try:
        # Read Excel, header is at row 9 (0-indexed)
        df = pd.read_excel(file_path, header=9)
        
        # Filter out rows where crucial data is missing (e.g. Origin Country)
        df = df[df['起运国'].notna()]
        
        products = []
        for index, row in df.iterrows():
            origin_country = str(row.get('起运国')).strip()
            
            # Skip rows that might be section headers or empty
            if pd.isna(row.get('起运国')) or origin_country == "":
                continue
                
            # Filter out instruction rows (noise)
            if "动作" in origin_country or "模板" in origin_country or len(origin_country) > 5:
                continue

            # Filter out section headers disguised as data
            if origin_country in ["起运国", "承运区间", "贸易信息", "价格信息", "库存状态", "操作限制条件", "时效性", "产品归属"]:
                continue

            # Construct ProductCatalogItem
            item = {
                "id": f"US-{index}",
                "origin_country": clean_value(row.get('起运国')),
                "pickup_city": clean_value(row.get('起运港')),
                "exit_port": clean_value(row.get('起运港')), # Assuming same for now
                "dest_country": clean_value(row.get('目的国')),
                "dest_city": clean_value(row.get('目的港')) if clean_value(row.get('目的港')) else clean_value(row.get('目的区域')),
                "transit_time": clean_value(row.get('参考时效\n(开船-签收)')),
                "schedule": clean_value(row.get('预计开船时间')),
                "cutoff_schedule": clean_value(row.get('截仓时间')),
                "price_carton": row.get('运输费用\n(元/CBM)-自税'),
                "price_unit": "CBM",
                "currency": "CNY",
                "price_non_carton": 0, # Not in this sheet explicitly
                "price_unit_non_carton": "",
                "currency_non_carton": "",
                "ops_fee": row.get('报关费用\n（元/票）') if pd.notna(row.get('报关费用\n（元/票）')) else 0,
                "ops_fee_unit": "Bill",
                "ops_fee_currency": "CNY",
                "remarks": clean_value(row.get('备注')),
                "schedule_id": clean_value(row.get('船名航次')),
                "cutoff_time": clean_value(row.get('截系统下单时间')),
                "inventory_cbm": row.get('库存\n（CBM）') if pd.notna(row.get('库存\n（CBM）')) else 0,
                "inventory_ton": 0,
                "inventory_status": clean_value(row.get('库存状态')), # e.g. "已售罄"
                "stopover_cities": "", 
                "cargo_preference": clean_value(row.get('接货偏好')),
                "status": clean_value(row.get('时效状态')), # e.g. "有效"
                "validity": clean_value(row.get('有效期')),
                "ops_owner": clean_value(row.get('运营Owner')),
                "product_owner": clean_value(row.get('产品Owner')),
                "product_code": f"PC-US-SEA-{index}", # Generate code
                "carrier": clean_value(row.get('船公司')),
                "alliance": clean_value(row.get('联盟'))
            }
            
            # Data Type Cleaning
            try:
                item['price_carton'] = float(item['price_carton'])
            except:
                item['price_carton'] = 0
                
            try:
                item['ops_fee'] = float(item['ops_fee'])
            except:
                item['ops_fee'] = 0
                
            products.append(item)

        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(products, f, indent=2, ensure_ascii=False)
            
        print(f"Extracted {len(products)} items to {output_path}")
        
    except Exception as e:
        print(f"Error extracting data: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    extract_data()
