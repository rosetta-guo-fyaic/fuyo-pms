import pandas as pd

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx"

try:
    xl = pd.ExcelFile(file_path)
    print("Sheet names:", xl.sheet_names)
    
    # Read all sheets to see if any of them is actually "卡航"
    for sheet in xl.sheet_names:
        print(f"\n--- Sheet: {sheet} ---")
        df = pd.read_excel(file_path, sheet_name=sheet, header=None, nrows=10)
        print(df.to_string())

except Exception as e:
    print(f"Error: {e}")
