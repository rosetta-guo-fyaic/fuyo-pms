# XLSX Skill

This skill provides capabilities to read, write, and analyze Excel files using Python and pandas.

## Setup

The necessary dependencies have been installed:
```bash
pip install pandas openpyxl xlrd
```

## Usage

You can use this skill by running Python scripts or asking the AI assistant to perform Excel operations.

### Example: Reading an Excel file

```python
import pandas as pd

df = pd.read_excel('filename.xlsx')
print(df.head())
```

### Example: Writing an Excel file

```python
import pandas as pd

df = pd.DataFrame({'A': [1, 2, 3], 'B': [4, 5, 6]})
df.to_excel('output.xlsx', index=False)
```

### Supported Formats
- .xlsx
- .xlsm
- .csv
- .tsv

## Guidelines
- Use Excel formulas for calculations instead of hardcoded values when possible.
- Ensure professional formatting.
- Verify zero formula errors.
