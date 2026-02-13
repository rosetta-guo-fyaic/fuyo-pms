import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-美线.xlsx"

try:
    # Read the first few rows to understand the structure
    df = pd.read_excel(file_path, sheet_name=0) # Read first sheet by default
    
    print("Columns:")
    print(df.columns.tolist())
    
    print("\nFirst 3 rows:")
    # Convert to json for better readability in output
    print(df.head(3).to_json(orient='records', force_ascii=False))

except Exception as e:
    print(f"Error reading excel: {e}")
