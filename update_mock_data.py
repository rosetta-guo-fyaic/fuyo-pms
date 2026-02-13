
import json
import os

target_file = r'c:\Users\ryshi\.trae\产品运营管理系统\public\mock\data.json'
new_data_file = r'c:\Users\ryshi\.trae\产品运营管理系统\temp_finished_goods.json'

try:
    if os.path.exists(target_file):
        with open(target_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        print(f"Warning: {target_file} does not exist. Creating new structure.")
        data = {"raw": [], "processing": [], "finished": []}

    if os.path.exists(new_data_file):
        with open(new_data_file, 'r', encoding='utf-8') as f:
            new_finished_goods = json.load(f)
        
        # Replace the 'finished' section
        # Note: In the original file, the key might be 'finished' or 'finishedGoods'. 
        # Based on extract_workshops.py, it saved as 'finished'.
        # Based on pricingService.ts, it expects 'finished'.
        
        data['finished'] = new_finished_goods
        print(f"Updated 'finished' with {len(new_finished_goods)} items.")
        
        with open(target_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print("Successfully saved updated data.json")
    else:
        print(f"Error: {new_data_file} not found.")

except Exception as e:
    print(f"Error updating JSON: {e}")
