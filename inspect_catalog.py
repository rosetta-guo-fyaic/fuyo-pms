import pandas as pd
import sys

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-卡航.xlsx"

try:
    xl = pd.ExcelFile(file_path)
    print(f"Sheet names: {xl.sheet_names}")
    
    for sheet in xl.sheet_names:
        print(f"\n--- Sheet: {sheet} ---")
        df = xl.parse(sheet)
        print("Columns:", df.columns.tolist())
        print("First 5 rows:")
        print(df.head().to_string())
        print("-" * 30)
        
except Exception as e:
    print(f"Error reading excel: {e}")
