import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx"

try:
    # Read header from row 9 (index 9)
    df = pd.read_excel(file_path, sheet_name=0, header=9, nrows=10)
    print("Columns:", df.columns.tolist())
    
    # Process the data
    data = []
    for index, row in df.iterrows():
        # Skip empty rows
        if pd.isna(row['起运国']):
            continue
            
        item = {
            "id": f"FG-{str(index+1).zfill(3)}",
            "originCountry": row.get('起运国', ''),
            "originPort": row.get('起运港', ''),
            "destCountry": row.get('目的国', ''),
            "destPort": row.get('目的港', ''),
            "alliance": row.get('联盟', '') if not pd.isna(row.get('联盟')) else "-",
            "carrier": row.get('船公司', ''),
            "routeCode": row.get('航线代码', ''),
            "vesselVoyage": row.get('船名航次', '') if not pd.isna(row.get('船名航次')) else "-",
            "price20GP": row.get("20'GP", 0) if not pd.isna(row.get("20'GP")) else 0,
            "price40GP": row.get("40'GP", 0) if not pd.isna(row.get("40'GP")) else 0,
            "price40HQ": row.get("40'HQ", 0) if not pd.isna(row.get("40'HQ")) else 0,
            "priceOther": row.get("其他", "-") if not pd.isna(row.get("其他")) else "-",
            "localCharge": row.get("本地费用", 0) if not pd.isna(row.get("本地费用")) else 0,
            "priceRemark": row.get("备注", "") if not pd.isna(row.get("备注")) else "",
            "inventory": row.get("库存", 0) if not pd.isna(row.get("库存")) else 0,
            "recommendIndex": row.get("推荐指数", 0) if not pd.isna(row.get("推荐指数")) else 0,
            "inventoryRemark": row.get("备注.1", "") if not pd.isna(row.get("备注.1")) else "",
            "acceptancePreference": row.get("接货偏好", "") if not pd.isna(row.get("接货偏好")) else "",
            "titleRestriction": row.get("抬头限制", "") if not pd.isna(row.get("抬头限制")) else "",
            "issueRestriction": row.get("出单限制", "") if not pd.isna(row.get("出单限制")) else "",
            "acceptanceRestriction": row.get("接货限制", "") if not pd.isna(row.get("接货限制")) else "",
            "restrictionRemark": row.get("备注.2", "") if not pd.isna(row.get("备注.2")) else "",
            "timelinessStatus": row.get("时效状态", "正常") if not pd.isna(row.get("时效状态")) else "正常",
            "validity": str(row.get("有效期", "")) if not pd.isna(row.get("有效期")) else "",
            "opsOwner": row.get("运营Owner", "-") if not pd.isna(row.get("运营Owner")) else "-",
            "productOwner": row.get("产品Owner", "-") if not pd.isna(row.get("产品Owner")) else "-",
            "updateTime": str(row.get("更新时间", "")) if not pd.isna(row.get("更新时间")) else "",
        }
        data.append(item)
        
    print("\nGenerated Data JSON:")
    print(json.dumps(data, ensure_ascii=False, indent=2))
    
except Exception as e:
    print(f"Error: {e}")
