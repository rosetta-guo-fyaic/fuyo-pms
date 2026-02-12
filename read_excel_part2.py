import pandas as pd

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx"

try:
    df = pd.read_excel(file_path, sheet_name=0, header=None, skiprows=18, nrows=30)
    print("Rows 18-48:")
    print(df.to_string())
    
except Exception as e:
    print(f"Error: {e}")
