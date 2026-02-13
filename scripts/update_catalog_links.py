import re

FILE_PATH = r"c:\Users\ryshi\.trae\产品运营管理系统\src\lib\catalogData.ts"

def update_catalog():
    try:
        with open(FILE_PATH, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace whitepaper: null with whitepaper: "WP-US-LINE-SPECIAL"
        new_content = content.replace('whitepaper: null', 'whitepaper: "WP-US-LINE-SPECIAL"')
        
        with open(FILE_PATH, 'w', encoding='utf-8') as f:
            f.write(new_content)
            
        print("Updated catalogData.ts")
    except Exception as e:
        print(f"Error updating catalog: {e}")

if __name__ == "__main__":
    update_catalog()
