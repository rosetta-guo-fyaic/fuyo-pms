
import pandas as pd
import os

file_path = r'c:\Users\ryshi\.trae\产品运营管理系统\卡航\卡航加工车间.xlsx'

try:
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
    else:
        # Read the first few rows to infer headers
        # Assuming header might be on row 0 or 1. Let's try row 0 first.
        df = pd.read_excel(file_path, header=0) 
        print("Columns found (header=0):")
        for col in df.columns:
            print(f"- {col}")
        
        print("\nFirst row data sample (header=0):")
        if not df.empty:
            print(df.iloc[0].to_dict())
            
        # Also try header=1 just in case it's a multi-level header like the other file
        df1 = pd.read_excel(file_path, header=1)
        print("\nColumns found (header=1):")
        for col in df1.columns:
            print(f"- {col}")

except Exception as e:
    print(f"Error reading excel: {e}")
