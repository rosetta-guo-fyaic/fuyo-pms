import pandas as pd
import json
import datetime

def json_serial(obj):
    """JSON serializer for objects not serializable by default json code"""
    if isinstance(obj, (datetime.datetime, datetime.date)):
        return obj.isoformat()
    return str(obj)

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-美线.xlsx"
output_ts_path = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\usPricingData.ts"

try:
    # Read the excel, skipping the first row (merged headers)
    # The second row (index 1) contains the actual column names we care about for mapping order
    df = pd.read_excel(file_path, header=1)
    
    # Filter out empty rows (where critical fields are NaN)
    df = df[df['起运国'].notna()]
    
    pricing_items = []
    
    for index, row in df.iterrows():
        # Handle "调整" columns. 
        # Since pandas might rename duplicate columns (like "调整", "调整.1", "调整.2"), we need to access by index
        row_values = row.values
        
        # Helper to safely get value
        def get_val(idx, default=None):
            if idx < len(row_values):
                val = row_values[idx]
                if pd.isna(val):
                    return default
                return val
            return default

        # Helper to get float
        def get_float(idx, default=0):
            val = get_val(idx)
            try:
                return float(val)
            except:
                return default

        # Helper to get string
        def get_str(idx, default=""):
            val = get_val(idx)
            if val is None:
                return default
            return str(val)

        item = {
            "id": f"US-FCL-{index}",
            "transportMode": "SEA",
            "loadType": "FCL",
            "serviceScope": "PORT-PORT",
            
            # 承运区间
            "originCountry": get_str(0),
            "originPort": get_str(1),
            "destCountry": get_str(2),
            "destPort": get_str(3),
            
            # 承运人信息
            "alliance": get_str(4),
            "carrier": get_str(5),
            "routeCode": get_str(6),
            "vesselVoyage": get_str(7),
            
            # 价格信息
            "price20GP": get_float(8),
            "adj20GP": get_float(9),
            "price40GP": get_float(10),
            "adj40GP": get_float(11),
            "price40HQ": get_float(12),
            "adj40HQ": get_float(13),
            "priceOther": get_str(14),
            # adjOther at 15
            "localCharge": get_float(16),
            "priceRemark": get_str(17),
            
            # 库存状态
            "inventory": get_float(18),
            "recommendIndex": get_float(19),
            # inventoryRemark (20, 21, 22??) - using 22 based on preview
            "inventoryRemark": get_str(22),
            
            # 限制条件
            "acceptancePreference": get_str(23),
            "titleRestriction": get_str(24),
            "issueRestriction": get_str(25),
            "acceptanceRestriction": get_str(26),
            "restrictionRemark": get_str(27),
            
            # 时效性
            "timelinessStatus": get_str(28),
            "validity": get_str(29),
            
            # 产品归属
            "opsOwner": get_str(30),
            "productOwner": get_str(31),
            "updateTime": get_str(32),
            
            # Supply Chain (Processing Item specific)
            "pkCode": get_str(33),
            "supplierCode": get_str(34),
            "supplierAbbr": get_str(35),
            "supplierLevel": get_str(36),
            "supplyChainRemark": get_str(37),
            
            # Status
            "status": "active" # Default
        }
        pricing_items.append(item)
        
    # Generate TypeScript file
    ts_content = "import { ProcessingItem } from '@/lib/pricingTypes';\n\n"
    ts_content += "export const usPricingData: ProcessingItem[] = " + json.dumps(pricing_items, default=json_serial, indent=2, ensure_ascii=False) + ";"
    
    with open(output_ts_path, 'w', encoding='utf-8') as f:
        f.write(ts_content)
        
    print(f"Successfully converted {len(pricing_items)} items to {output_ts_path}")

except Exception as e:
    print(f"Error converting excel: {e}")
