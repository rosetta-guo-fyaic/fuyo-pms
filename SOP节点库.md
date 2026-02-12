---

## SOP节点库设计方案

### 设计用途
- 把产品规则落实到每个节点的执行细节
- 明确：谁做、做什么、留什么证据、超时怎么办
- 运营执行的唯一依据

---

### 字段映射说明

- 英文 = 代码中的 data key
- 中文 = 界面上显示的 UI String

---

### 数据结构定义

#### A. 节点基本信息

- node_code → 节点编码
  - 代码字段：node_code
  - 界面显示：节点编码
  - 字段类型：单选，必填
  - V1固定9节点（代码值 → 界面显示）
    - OrderCreated → 订单创建
    - DocsReady → 资料齐套
    - BatteryPrecheckPass → 电池预审通过
    - WarehouseReceived → 仓库收货
    - CutoffConfirmed → 截关确认
    - ETDConfirmed → 开船确认
    - ArrivalConfirmed → 到港确认
    - CustomsReleased → 海关放行
    - POD → 签收
  - DOOR类额外节点（代码值 → 界面显示）
    - LastMileBooked → 尾程预约
    - DeliveredPOD → 送达签收

- node_name → 节点名称
  - 代码字段：node_name
  - 界面显示：节点名称
  - 字段类型：文本

- node_type → 节点类型
  - 代码字段：node_type
  - 界面显示：节点类型
  - 字段类型：单选
  - 可选值（代码值 → 界面显示）
    - business → 业务
    - customer_service → 客服
    - warehouse → 仓库
    - booking → 订舱
    - customs → 关务
    - last_mile → 尾端
    - finance → 财务
    - system → 系统

- applicable_poolkeys → 适用PoolKey
  - 代码字段：applicable_poolkeys
  - 界面显示：适用PoolKey
  - 字段类型：关联PoolKey，多选，必填

- sop_ref → SOP关联
  - 代码字段：sop_ref
  - 界面显示：SOP关联
  - 字段类型：关联SOP_Header，单选

---

#### B. 节点流转条件

- enter_criteria → 节点进入条件
  - 代码字段：enter_criteria
  - 界面显示：节点进入条件
  - 字段类型：长文本，必填
  - 示例：DocsReady=资料齐套通过；BatteryPrecheckPass=haz_type=BAT且预审通过

- exit_criteria → 节点退出条件
  - 代码字段：exit_criteria
  - 界面显示：节点退出条件
  - 字段类型：长文本，必填
  - 示例：CustomsReleased=放行凭证号已回传且证据上传

- time_field → 关键时间字段
  - 代码字段：time_field
  - 界面显示：关键时间字段
  - 字段类型：文本，必填
  - 示例：docs_ready_at / customs_released_at / pod_at

- data_source → 数据来源
  - 代码字段：data_source
  - 界面显示：数据来源
  - 字段类型：单选
  - 可选值（代码值 → 界面显示）
    - system → 系统回传
    - manual → 人工录入
    - agent → 代理回传
    - attachment → 附件上传

---

#### C. RACI与时限（运营执行关键）

- R → 执行人
  - 代码字段：R
  - 界面显示：执行人
  - 字段类型：必填
  - 示例：操作主管 / 清关对接岗 / 客服 / 关务专员

- A → 决策人
  - 代码字段：A
  - 界面显示：决策人
  - 字段类型：必填
  - 示例：运营经理（或产品经理按节点）

- C → 协作人
  - 代码字段：C
  - 界面显示：协作人
  - 字段类型：协作角色

- I → 通知人
  - 代码字段：I
  - 界面显示：通知人
  - 字段类型：知会角色

- sla_limit → 服务标准
  - 代码字段：sla_limit
  - 界面显示：服务标准
  - 字段类型：数字/文本，必填
  - 示例：查验24h首次反馈；POD T+2/T+3

---

#### D. 必填字段与证据链（审计关键）

- required_fields → 必填字段
  - 代码字段：required_fields
  - 界面显示：必填字段
  - 字段类型：长文本，必填
  - 示例：运单号、放行凭证号、客户确认ID

- evidence_required → 证据
  - 代码字段：evidence_required
  - 界面显示：证据
  - 字段类型：多选，必填
  - 示例：POD文件、查验通知、税费凭证、加固前后照片

- evidence_deadline → 证据时限
  - 代码字段：evidence_deadline
  - 界面显示：证据时限
  - 字段类型：文本
  - 示例：当日 / T+1 / T+2

- no_evidence_handling → 无证据处理
  - 代码字段：no_evidence_handling
  - 界面显示：无证据处理
  - 字段类型：单选，必填
  - 可选值（代码值 → 界面显示）
    - block → 禁止进入下一节点
    - audit_pool → 允许但进入审计池
    - emergency_only → 仅紧急CR例外

---

#### E. 补录与豁免（指标治理关键）

- backfill_allowed → 允许补录
  - 代码字段：backfill_allowed
  - 界面显示：允许补录
  - 字段类型：单选
  - 可选值（代码值 → 界面显示）
    - yes → 是
    - no → 否

- backfill_deadline → 补录时限
  - 代码字段：backfill_deadline
  - 界面显示：补录时限
  - 字段类型：文本
  - 示例：T+1 / T+2

- backfill_reason_code_required → 补录代码
  - 代码字段：backfill_reason_code_required
  - 界面显示：补录代码
  - 字段类型：是/否
  - 强制要求：是

- exempt_code_allowed → 允许豁免
  - 代码字段：exempt_code_allowed
  - 界面显示：允许豁免
  - 字段类型：是/否
  - 要求：是（但必须证据）

- exempt_evidence_required → 豁免证据
  - 代码字段：exempt_evidence_required
  - 界面显示：豁免证据
  - 字段类型：是/否
  - 要求：是

---

#### F. 触发动作（护栏/红线落地）

- trigger_actions → 触发动作
  - 代码字段：trigger_actions
  - 界面显示：触发动作
  - 字段类型：长文本
  - 示例
    - 电池未预审=拦截
    - 税费代缴无凭证=拦截
    - 补录>10%=升级
    - POD超时=供应商降权建议

- escalation_path → 升级路径
  - 代码字段：escalation_path
  - 界面显示：升级路径
  - 字段类型：文本
  - 格式：谁->谁->何时升级
  - 示例：超时2h升级运营经理

---

### 实现要点（给codeagent）

- 数据模型
  - 表名：SOP_Node_Dictionary
  - 代码字段做主键/外键
  - 界面展示用中文映射

- 多语言配置建议
  - 代码中使用英文常量
  - UI层通过 i18n 映射为中文
  - 或前端维护字段映射表

- 节点编码枚举
  - 后端：英文常量 OrderCreated, DocsReady...
  - 前端：显示"订单创建"、"资料齐套"...

- 下拉选项枚举
  - 所有单选字段都需要代码值和显示值的映射
  - 如 node_type: business→业务, system→系统...
