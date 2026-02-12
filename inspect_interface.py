import pandas as pd
import sys

# Reconfigure stdout to handle UTF-8
sys.stdout.reconfigure(encoding='utf-8')

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\界面参考.xlsx"

try:
    # Read the Excel file
    # We don't know the structure, so let's read the first few rows without header first to see layout
    df = pd.read_excel(file_path, header=None, nrows=20)
    
    print("First 20 rows of the Excel file:")
    print(df.to_string())
    
    # Also try to infer if there's a specific sheet or structure
    xl = pd.ExcelFile(file_path)
    print(f"\nSheet names: {xl.sheet_names}")

except Exception as e:
    print(f"Error reading Excel file: {e}")
