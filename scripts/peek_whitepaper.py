import pandas as pd
import json
import os

FILE_PATH = r"c:\Users\ryshi\.trae\产品运营管理系统\卡航\产品白皮书-卡航.xlsx"

def peek_excel():
    if not os.path.exists(FILE_PATH):
        print(f"File not found: {FILE_PATH}")
        return

    try:
        xl = pd.ExcelFile(FILE_PATH)
        for sheet_name in xl.sheet_names:
            print(f"\n--- Sheet: {sheet_name} ---")
            # 读取所有行，不设 header，因为结构可能很复杂
            df = pd.read_excel(FILE_PATH, sheet_name=sheet_name, header=None)
            
            # 替换 NaN 为空字符串以便阅读
            df = df.fillna('')
            
            # 打印所有行
            for index, row in df.iterrows():
                # 只打印非空行
                if row.astype(str).str.strip().str.len().sum() > 0:
                    print(f"Row {index}: {row.tolist()}")
            
    except Exception as e:
        print(f"Error reading Excel: {e}")

if __name__ == "__main__":
    peek_excel()
