# 产品编码生成逻辑 (Product Code Generation Logic)

本系统采用结构化的产品编码规则，以确保产品唯一性并能直观反映产品属性。编码由多个字段组合而成，字段之间用连字符 `-` 连接。

## 1. 运输类产品 (Transport Products)

适用于跨境物流、干线运输等产品。

**格式**: `[Origin]-[Dest]-[LoadType]-[TransportMode]-[Service]-[Special]`

| 字段 | 含义 | 来源字段 | 示例 |
| :--- | :--- | :--- | :--- |
| **Origin** | 起运地/国 | `originRegion` (解析国家代码) | CN, US, EU |
| **Dest** | 目的地/国 | `destRegion` (解析国家代码) | US, EU, GB |
| **LoadType** | 装载类型 | 推断自 `unit` (CBM->LCL, Truck->FTL) | LCL, FTL |
| **TransportMode** | 运输方式 | `transportMode` | SEA, AIR, TRUCK, RAIL |
| **Service** | 服务条款 | `incoterms` | DDP, DDU, FOB |
| **Special** | 特殊属性 | `cargoType` | GEN (普货), BAT (带电) |

**示例**: `[CN]-[US]-[LCL]-[SEA]-[DDP]-[BAT]` (中国到美国，海运拼箱，双清包税，带电产品)

---

## 2. 节点类产品 (Node Services)

适用于仓库操作、港口服务等特定节点的服务。

**格式**: `[Country]-[NodeCode]-[Operation]-[Type]`

| 字段 | 含义 | 来源字段 | 示例 |
| :--- | :--- | :--- | :--- |
| **Country** | 国家 | `originRegion` | US, CN |
| **NodeCode** | 节点代码 | 需录入或关联 | LAX01, SZX01 |
| **Operation** | 操作类别 | 固定或选择 | WH_OP (库内操作) |
| **Type** | 具体类型 | 固定或选择 | PALLET_IN (托盘入库) |

**示例**: `[US]-[LAX01]-[WH_OP]-[PALLET_IN]` (美国LAX01仓，库内操作，托盘入库)

---

## 3. 单证类产品 (Document Services)

适用于报关、清关、保险等单证服务。

**格式**: `[Country]-[Port]-[Type]-[Goods]`

| 字段 | 含义 | 来源字段 | 示例 |
| :--- | :--- | :--- | :--- |
| **Country** | 国家 | `originRegion` | CN |
| **Port** | 口岸/城市 | 需录入 | SZX, SHA |
| **Type** | 服务类型 | 固定 | CUS_DEC (报关) |
| **Goods** | 货物类型 | `cargoType` | GENERAL (普货) |

**示例**: `[CN]-[SZX]-[CUS_DEC]-[GENERAL]` (中国深圳，普货报关)

---

## 注意事项

1.  **自动生成**: 在新建或编辑产品时，点击"产品代码"输入框旁边的生成按钮，系统将根据当前填写的表单信息自动组合编码。
2.  **手动调整**: 自动生成的编码仅供参考，用户可以手动修改以适应特殊情况。
3.  **唯一性**: 系统建议保持编码唯一性，虽然目前演示环境未强制校验。
