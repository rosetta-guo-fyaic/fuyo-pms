
import pandas as pd
import os
import sys

# Redirect stdout to a file to ensure we capture it
with open(r'c:\Users\ryshi\.trae\产品运营管理系统\headers_output.txt', 'w', encoding='utf-8') as f:
    try:
        file_path = r'c:\Users\ryshi\.trae\产品运营管理系统\卡航\卡航成品车间.xlsx'
        if not os.path.exists(file_path):
            msg = f"File not found: {file_path}"
            print(msg)
            f.write(msg + '\n')
        else:
            df = pd.read_excel(file_path, header=0) 
            msg = "Columns found:"
            print(msg)
            f.write(msg + '\n')
            for col in df.columns:
                print(f"- {col}")
                f.write(f"- {col}\n")
            
            print("\nFirst row data sample:")
            f.write("\nFirst row data sample:\n")
            if not df.empty:
                print(df.iloc[0].to_dict())
                f.write(str(df.iloc[0].to_dict()) + '\n')
            else:
                print("File is empty.")
                f.write("File is empty.\n")

    except Exception as e:
        print(f"Error reading excel: {e}")
        f.write(f"Error reading excel: {e}\n")
