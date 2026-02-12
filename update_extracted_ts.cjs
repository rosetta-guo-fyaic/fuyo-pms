
const fs = require('fs');
const path = require('path');

const jsonPath = path.join('c:\\Users\\ryshi\\.trae\\产品运营管理系统\\src\\lib\\extracted_data.json');
const outputPath = path.join('c:\\Users\\ryshi\\.trae\\产品运营管理系统\\src\\lib\\extractedData.ts');

const rawData = fs.readFileSync(jsonPath, 'utf-8');
const data = JSON.parse(rawData);

const tsContent = `
import { ProcessingItem, RawMaterialItem, FinishedGoodsItem } from './pricingTypes';

export const finishedGoodsData: FinishedGoodsItem[] = ${JSON.stringify(data.finished, null, 2)};

export const processingData: ProcessingItem[] = ${JSON.stringify(data.processing, null, 2)};

export const rawMaterialData: RawMaterialItem[] = ${JSON.stringify(data.raw, null, 2)};
`;

fs.writeFileSync(outputPath, tsContent, 'utf-8');
console.log('Updated src/lib/extractedData.ts');
