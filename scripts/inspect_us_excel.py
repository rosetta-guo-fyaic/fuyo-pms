import pandas as pd
import os

file_path = "三级价格视图-美线.xlsx"

try:
    xl = pd.ExcelFile(file_path)
    print(f"Sheet names: {xl.sheet_names}")
    
    for sheet in xl.sheet_names:
        print(f"\n--- Sheet: {sheet} ---")
        df = pd.read_excel(file_path, sheet_name=sheet, nrows=5)
        print("Columns:")
        for col in df.columns:
            print(f"  {col}")
        print("\nFirst row sample:")
        print(df.iloc[0].to_dict() if not df.empty else "Empty sheet")
        
except Exception as e:
    print(f"Error reading excel: {e}")
