import pandas as pd

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-卡航.xlsx"

try:
    # Skip the first 4 rows to align with what might be the header
    df = pd.read_excel(file_path, header=None, skiprows=4)
    print("Rows 5-30:")
    print(df.head(25).to_string())
        
except Exception as e:
    print(f"Error reading excel: {e}")
