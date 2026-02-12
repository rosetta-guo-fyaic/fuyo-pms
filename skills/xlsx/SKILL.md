---
name: xlsx
description: Use this skill any time a spreadsheet file is the primary input or output.
---

# XLSX Creation, Editing, and Analysis

Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or fix an existing .xlsx, .xlsm, .csv, or .tsv file (e.g., adding columns, computing formulas, formatting, charting, cleaning messy data); create a new spreadsheet from scratch or from other data sources; or convert between tabular file formats.

Trigger especially when the user references a spreadsheet file by name or path — even casually (like "the xlsx in my downloads") — and wants something done to it or produced from it. Also trigger for cleaning or restructuring messy tabular data files (malformed rows, misplaced headers, junk data) into proper spreadsheets.

The deliverable must be a spreadsheet file. Do NOT trigger when the primary deliverable is a Word document, HTML report, standalone Python script, database pipeline, or Google Sheets API integration, even if tabular data is involved.

## Requirements for Outputs

### All Excel files
* **Professional Font**: Use a consistent, professional font (e.g., Arial, Times New Roman) for all deliverables unless otherwise instructed by the user.
* **Zero Formula Errors**: Every Excel model MUST be delivered with ZERO formula errors (#REF!, #DIV/0!, #VALUE!, #N/A, #NAME?).
* **Preserve Existing Templates**: When updating templates, study and EXACTLY match existing format, style, and conventions. Existing template conventions ALWAYS override these guidelines.

### Financial models

#### Color Coding Standards
Unless otherwise stated by the user or existing template:
* **Blue text** (RGB: 0,0,255): Hardcoded inputs, and numbers users will change for scenarios
* **Black text** (RGB: 0,0,0): ALL formulas and calculations
* **Green text** (RGB: 0,128,0): Links pulling from other worksheets within same workbook
* **Red text** (RGB: 255,0,0): External links to other files
* **Yellow background** (RGB: 255,255,0): Key assumptions needing attention or cells that need to be updated

#### Number Formatting Standards
* **Years**: Format as text strings (e.g., "2024" not "2,024")
* **Currency**: Use `$#,##0` format; ALWAYS specify units in headers ("Revenue ($mm)")
* **Zeros**: Use number formatting to make all zeros "-", including percentages (e.g., `$#,##0;($#,##0);-`)
* **Percentages**: Default to `0.0%` format (one decimal)
* **Multiples**: Format as `0.0x` for valuation multiples (EV/EBITDA, P/E)
* **Negative numbers**: Use parentheses `(123)` not minus `-123`

#### Formula Construction Rules
* **Assumptions Placement**: Place ALL assumptions (growth rates, margins, multiples, etc.) in separate assumption cells. Use cell references instead of hardcoded values in formulas.
  * Example: Use `=B5*(1+$B$6)` instead of `=B5*1.05`
* **Formula Error Prevention**: Verify all cell references are correct. Check for off-by-one errors in ranges. Ensure consistent formulas across all projection periods. Test with edge cases (zero values, negative numbers). Verify no unintended circular references.

#### Documentation Requirements for Hardcodes
Comment or in cells beside (if end of table). Format: "Source: [System/Document], [Date], [Specific Reference], [URL if applicable]"

## XLSX creation, editing, and analysis

### Overview
A user may ask you to create, edit, or analyze the contents of an .xlsx file. You have different tools and workflows available for different tasks.

### Data analysis with pandas
For data analysis, visualization, and basic operations, use pandas which provides powerful data manipulation capabilities:

```python
import pandas as pd

# Read Excel
df = pd.read_excel('file.xlsx')  # Default: first sheet
all_sheets = pd.read_excel('file.xlsx', sheet_name=None)  # All sheets as dict

# Analyze
print(df.head())      # Preview data
print(df.info())      # Column info
print(df.describe())  # Statistics

# Write Excel
df.to_excel('output.xlsx', index=False)
```

### Excel File Workflows

**CRITICAL: Use Formulas, Not Hardcoded Values**
Always use Excel formulas instead of calculating values in Python and hardcoding them. This ensures the spreadsheet remains dynamic and updateable.

❌ WRONG - Hardcoding Calculated Values
```python
# Bad: Calculating in Python and hardcoding result
total = df['Sales'].sum()
sheet['B10'] = total  # Hardcodes 5000

# Bad: Computing growth rate in Python
growth = (df.iloc[-1]['Revenue'] - df.iloc[0]['Revenue']) / df.iloc[0]['Revenue']
sheet['C5'] = growth
```

✅ RIGHT - Using Excel Formulas
```python
# Good: Using Excel formula
sheet['B10'] = "=SUM(B2:B9)"

# Good: Using Excel formula for growth
sheet['C5'] = "=(C4-C3)/C3"
```
