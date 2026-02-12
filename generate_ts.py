import pandas as pd

file_path = r"c:\Users\ryshi\.trae\产品运营管理系统\三级价格视图-卡航.xlsx"

try:
    # Read header from row 9 (index 9)
    df = pd.read_excel(file_path, sheet_name=0, header=9)
    
    ts_code = "const finishedGoodsData: FinishedGoodsItem[] = [\n"
    
    count = 1
    for index, row in df.iterrows():
        # Stop if we hit the next section header
        if row['起运国'] == "产品经理视角":
            break
            
        # Skip empty rows or invalid data
        if pd.isna(row['起运国']) or pd.isna(row['船公司']):
            continue
            
        # Clean values
        def clean(val, default):
            if pd.isna(val): return default
            return val

        id_str = f"FG-{str(count).zfill(3)}"
        originCountry = clean(row['起运国'], "")
        originPort = clean(row['起运港'], "")
        destCountry = clean(row['目的国'], "")
        destPort = clean(row['目的港'], "")
        alliance = clean(row['联盟'], "-")
        carrier = clean(row['船公司'], "")
        routeCode = clean(row['航线代码'], "")
        vesselVoyage = clean(row['船名航次'], "-")
        
        price20GP = clean(row["20'GP"], 0)
        price40GP = clean(row["40'GP"], 0)
        price40HQ = clean(row["40'HQ"], 0)
        priceOther = clean(row["其他"], "-")
        localCharge = clean(row["本地费用"], 0)
        priceRemark = clean(row["备注"], "").replace('\n', ' ') # Remove newlines
        
        inventory = clean(row["库存"], 0)
        recommendIndex = clean(row["推荐指数"], 0)
        inventoryRemark = clean(row["备注.1"], "")
        
        acceptancePreference = clean(row["接货偏好"], "")
        titleRestriction = clean(row["抬头限制"], "")
        issueRestriction = clean(row["出单限制"], "")
        acceptanceRestriction = clean(row["接货限制"], "")
        restrictionRemark = clean(row["备注.2"], "")
        
        timelinessStatus = clean(row["时效状态"], "正常")
        validity = clean(row["有效期"], "")
        opsOwner = clean(row["运营Owner"], "-")
        productOwner = clean(row["产品Owner"], "-")
        updateTime = clean(row["更新时间"], "")
        
        # Format updateTime if it's a datetime
        if hasattr(updateTime, 'strftime'):
            updateTime = updateTime.strftime('%Y-%m-%d')
        else:
            updateTime = str(updateTime)

        ts_code += "  {\n"
        ts_code += f'    id: "{id_str}",\n'
        ts_code += f'    originCountry: "{originCountry}", originPort: "{originPort}", destCountry: "{destCountry}", destPort: "{destPort}",\n'
        ts_code += f'    alliance: "{alliance}", carrier: "{carrier}", routeCode: "{routeCode}", vesselVoyage: "{vesselVoyage}",\n'
        ts_code += f'    price20GP: {price20GP}, price40GP: {price40GP}, price40HQ: {price40HQ}, priceOther: "{priceOther}", localCharge: {localCharge}, priceRemark: "{priceRemark}",\n'
        ts_code += f'    inventory: {inventory}, recommendIndex: {recommendIndex}, inventoryRemark: "{inventoryRemark}",\n'
        ts_code += f'    acceptancePreference: "{acceptancePreference}", titleRestriction: "{titleRestriction}", issueRestriction: "{issueRestriction}", acceptanceRestriction: "{acceptanceRestriction}", restrictionRemark: "{restrictionRemark}",\n'
        ts_code += f'    timelinessStatus: "{timelinessStatus}", validity: "{validity}",\n'
        ts_code += f'    opsOwner: "{opsOwner}", productOwner: "{productOwner}", updateTime: "{updateTime}",\n'
        ts_code += "  },\n"
        
        count += 1
        
    ts_code += "];"
    
    print(ts_code)
    
except Exception as e:
    print(f"Error: {e}")
