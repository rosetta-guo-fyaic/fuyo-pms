import pandas as pd
import sys

# Reconfigure stdout to handle UTF-8
sys.stdout.reconfigure(encoding='utf-8')

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\界面参考.xlsx"

try:
    # Read the Excel file, first few rows to identify the complex header structure
    # Row 0: Group Headers (承运区间, 承运人信息, etc.)
    # Row 1: Detailed Headers (起运国, 起运港, etc.)
    df = pd.read_excel(file_path, header=None, nrows=5)
    
    print("Excel Structure Analysis:")
    print("-" * 50)
    
    # Analyze Row 0 (Group Headers)
    row0 = df.iloc[0].fillna(method='ffill') # Forward fill merged cells
    groups = []
    current_group = None
    group_start = 0
    
    for i, val in enumerate(row0):
        if pd.isna(val): continue
        if val != current_group:
            if current_group:
                groups.append(f"{current_group}: Cols {group_start}-{i-1}")
            current_group = val
            group_start = i
            
    print("Top Level Groups (Row 0):")
    print(row0.tolist())
    
    print("\nDetailed Headers (Row 1):")
    row1 = df.iloc[1].tolist()
    print(row1)
    
    print("\nMapping Structure:")
    for i, (group, header) in enumerate(zip(row0, row1)):
        if pd.notna(header):
            print(f"Col {i}: [{group}] -> {header}")

except Exception as e:
    print(f"Error reading Excel file: {e}")
