import pandas as pd

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\产品目录-美线.xlsx"
output_path = r"c:\Users\ryshi\.trae\产品运营管理系统\inspect_result.txt"

try:
    # Read the first 20 rows
    df = pd.read_excel(file_path, header=None, nrows=20)
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write("First 20 rows of the Excel file:\n")
        f.write(df.to_string())
        
    print(f"Inspection written to {output_path}")
except Exception as e:
    print(f"Error: {e}")
