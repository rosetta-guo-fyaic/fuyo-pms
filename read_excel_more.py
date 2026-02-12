import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx"

try:
    # Read the first 20 rows to find the header
    df = pd.read_excel(file_path, sheet_name=0, header=None, nrows=20)
    print("First 20 rows:")
    print(df.to_string())
    
except Exception as e:
    print(f"Error: {e}")
