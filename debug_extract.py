import pandas as pd
import json

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-卡航.xlsx"

try:
    # Read the file again, using row 7 (0-based index) as header
    df = pd.read_excel(file_path, header=7)
    print("Columns found:", df.columns.tolist())
    
except Exception as e:
    print(f"Error: {e}")
