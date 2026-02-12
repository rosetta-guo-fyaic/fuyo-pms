import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\卡航\产品目录-卡航.xlsx"

try:
    # Read all sheets
    xls = pd.ExcelFile(file_path)
    
    all_data = {}
    for sheet_name in xls.sheet_names:
        df = pd.read_excel(xls, sheet_name=sheet_name)
        # Convert NaNs to None (null in JSON)
        df = df.where(pd.notnull(df), None)
        # Convert to records
        records = df.to_dict(orient='records')
        all_data[sheet_name] = records
        
    print(json.dumps(all_data, indent=2, ensure_ascii=False, default=str))

except Exception as e:
    print(f"Error reading excel: {e}")
