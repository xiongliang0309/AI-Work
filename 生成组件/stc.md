

# 全局通用规则（GLOBAL）
本文定义**结构组件**在生成 JSON 时必须共同遵守的规则。任何分类型规则与本文冲突时，以本文为准（除非分类型规则显式声明“覆盖本条”且不破坏 JSON 合法性与引用一致性）。

---

## 0. 术语与目标
+ **示例/规范**：指各阶段技能文档中给出的字段说明、示例 JSON、字段注释与枚举表。
+ **必须/禁止**：强约束；任何违反都视为生成失败，需要回溯重生成。
+ **压缩 JSON**：输出为单行或无意义空白最小化的 JSON 字符串（允许存在必要的空格，但不允许换行与解释文本）。

目标：输出**可直接被下游合并与保存**的 JSON 片段，且满足：

1. JSON 语法正确；2) 引用链路正确；3) 不产生未知类型/未知字段；4) 不引入无依据的推断值。

---

## 1. 输出硬约束（所有阶段通用）
1. **只输出 JSON**：最终输出只能是一个 JSON 对象字符串，且必须以 `{` 开始，以 `}` 结束。
2. **禁止任何非 JSON 文本**：禁止解释性文字、列表、日志、自检过程、失败原因等。
3. **禁止代码块标记与注释**：禁止输出 `json / `；禁止 `//`、`/* */` 注释出现在最终 JSON 中。
4. **顶层键必须与当前阶段一致**（只允许输出当前阶段定义的顶层数组键；若存在样式条件分组，允许额外输出顶层键 `styleConditionMappings`；详见各分类型通用规则文件）。

---

## 2. 字段与类型生成通用规则（所有阶段通用）
1. **类型白名单**：只能生成“示例/规范”中出现过的类型（如 containerType / structureType / abstractComponentType / componentType）。
    - 如果需求无法映射到白名单类型：**跳过该对象生成**，不得捏造新类型。
2. **字段白名单**：只能生成“示例/规范”中出现过的字段。未出现的字段**禁止生成**（即使你认为平台可能支持）。
3. **必填字段必须有值**：在“示例/规范”中标注为必填/必须有值/固定值的字段，必须按要求输出且赋值正确。
4. **可选字段默认不输出**：未被“示例/规范”要求、且用户未明确提出的字段，默认不输出（不要输出空字符串 `""`、`null` 或空对象占位）。
5. **不支持即不生成**：若字段注释/表格中标注某类型“不支持该属性”，则该类型下**禁止输出该字段**。

---

## 3. 编码（Code）生成与引用一致性（所有阶段通用）
1. **编码格式**：所有 `*Code`（containerCode/layoutCode/structureCode/componentCode）必须为**32位字符串**（UUID 去连字符格式）。
2. **复用优先**：若用户输入、设计文档或上游已明确给出 code，则必须直接复用该值，不得重生成。
3. **全局唯一**：新生成的 code 不得与以下任意集合重复：
    - 页面已有（pageContent）中的同类与异类 code
    - 本次会话已生成中的同类与异类 code
4. **引用必须可解析**：任何引用字段（如 parentContainerCode、layoutCode、parentStructureCode、structureCode 等，不包括attributeJson中的配置）必须能在“页面已有 + 本阶段输出 + 历史已生成”中解析到对应对象；否则视为失败，必须回溯重生成。

---

## 4. 多语言（i18n）通用规则
1. **系统语言键**：默认系统语言编码为 `zh_CN`、`en_US`。
2. **最小要求**：当生成多语言 Map 字段时，必须至少包含 `zh_CN`，且不得输出空字符串。
3. **补全要求**：当示例/规范明确展示了 `en_US`（或明确要求“生成所有系统语言编码”）时，必须同时包含 `en_US`。
4. **翻译策略**：当无法可靠翻译时，允许 `en_US` 临时与 `zh_CN` 相同，但不得缺 key、不得输出空字符串。

---

## 5. P0 自检（所有阶段通用）
输出前必须满足：

+ 顶层仅包含当前阶段允许的数组键（且键名、类型正确）
+ JSON 语法正确（无注释、无多余逗号）
+ 所有 code 唯一且引用链路可解析
+ 满足用户明确需求且无额外推断字段/推断值
+ **组件父子结构完整性（必须）**：所有结构组件必须完整生成其对应标准化结构中定义的所有**必须/必填子组件或子节点**。例如：
    - 轮播图 `CAROUSEL` 下必须至少生成一个轮播项 `CAROUSEL_ITEM`；
    - 表单 `FORM` 下必须包含 `FORM_GROUP` 和 `FORM_BUTTON_GROUP`；
    - 卡片组 `CARD` 和单卡片 `SINGLE_CARD` 下必须生成其单元格组件等；  
如有遗漏，校验必须视为不通过并触发重试与自愈。

---

## 6. 错误修复与重试规则（REPAIR_AND_RETRY）
1. **进入判定**：当输入中“上一次生成页面的报错信息如下”部分包含具体、非空的错误描述时（即非占位符文本，如包含实际业务报错或校验异常），判定当前处于**错误修复与重试模式**。
2. **定位与分析**：
    - 仔细分析报错信息中的关键字、提示、报错组件/字段名及具体原因。
    - 在“上一次生成页面的报文”中精确定位引起该报错的 JSON 片段。
3. **最小化修改与复用（核心约束，必须严格遵守）**：
    - **保留所有无误组件**：除与报错直接或间接相关的字段/属性需要进行修复外，其他所有生成正确的组件配置**必须完全保留，禁止随意增删或更改无关属性**。
    - **禁止更改任何 UUID 编码**：上一次生成的所有 `containerCode`、`layoutCode`、`structureCode`、`componentCode` 等编码，只要没有直接引起错误，**必须完全复用上一次生成的 UUID 值，绝对禁止重新生成为新的随机 UUID**。重生成 UUID 会破坏组件间的层级引用和下游合并逻辑！
    - **专注且精准修复**：只对报错所涉及的具体参数值、缺失必填项或引用错误进行精准修正。
4. **输出完整 JSON 结构**：输出应用修复后的**完整阶段 JSON 报文**（如本阶段应输出的完整 `{ "structures": [...] }`），禁止只输出修改的部分片段或 Patch。

# 结构组件通用规则（STRUCTURES）
**前置要求**：生成任何结构组件前，必须先遵守 [`全局通用规则`]。

本文约束**结构阶段**输出的 JSON 片段（`structures`）。

---

## 1. 输出结构（必须）
最终只输出一个 JSON 对象：

+ 默认情况下仅包含以下键：`{"structures":[]}`。
+ 当且仅当存在按条件分组的样式（即非默认样式且 styleCode 值为模板占位符）时，允许且必须额外输出顶层键 `"styleConditionMappings"` 用于映射条件描述，结构为：`{"structures":[], "styleConditionMappings":[]}`。

即使本次没有新增任何结构组件，也必须输出上述结构（空数组），禁止输出空对象 `{}`。

---

## 2. 结构组件对象必填字段（必须）
每个结构组件对象必须包含以下字段：

+ `structureCode`：32位字符串
+ `structureType`：白名单类型（只能取各结构技能示例/规范出现过的值）
+ `orderSeq`：数字
+ `hiddenFlag`：布尔，默认值为false
+ `attributeJson`：对象（可为空 `{}`，不得为 `null`）
+ `displayJson`：对象，（可为空 `{}`，不得为 `null`）
+ `layoutCode`：32位字符串（必须可解析）
+ `status`：字符串，枚举值 `NEW`（默认）或 `MODIFY`。用于标识当前结构组件是新增还是修改。若缺省则视为 `NEW`。

### 2.1 根结构组件额外必填（必须）
当结构组件为根结构（即不生成 `parentStructureCode`）时，必须额外包含：

+ 根结构必须根据容器定位正确的 `layoutCode`

### 2.2 子结构组件额外必填（必须）
当结构组件为子结构（即生成 `parentStructureCode`）时，必须满足：

+ `parentStructureCode`：32位字符串（必须可解析，引用同一次输出或已生成的结构组件）
+ `layoutCode`：必须与所属根结构组件的 `layoutCode` 保持一致

### 2.3 组件链路一致性（必须）
当结构组件属于同一组件链路时：

+ 同一链路下所有结构组件的 `layoutCode` 必须赋值且保持一致
+ 同一链路下所有结构组件（且该组件类型支持业务对象绑定）的 `bindBusinessObjectCode` 必须赋值且保持一致

---

## 3. 属性赋值规则
### 3.0 字段层级归属规则（必须）
各组件技能配置表中的字段分为三类，必须在 JSON 中遵循以下层级归属：

| 字段类别 | JSON 层级归属 | 说明 |
| --- | --- | --- |
| `根结构字段` | **结构组件对象顶层** | 与 `structureCode`、`structureType`、`parentStructureCode` 等平级，**禁止放入 attributeJson 中** |
| `基础属性字段` | **attributeJson 内部** | 生成到 `attributeJson` 对象中 |
| `样式属性字段` | **attributeJson.styles 内部** | 生成到 `attributeJson` 的 `styles` 数组的对象中 |


**特别注意**：

+ `bindBusinessObjectCode`、`virtualFlag` 在各组件技能中均属于"根结构字段"，**必须**生成为结构组件对象的顶层字段，**严禁**放入 `attributeJson` 中
+ 这一规则对所有组件类型（TABLE、TREE、CARD、FORM、SINGLE_CARD 等）**统一适用**，无例外

### 3.1 layoutCode 赋值规则（根结构组件必须遵守）
1. 当设计中为结构组件提供了 `parentCode`（表示其直属上级容器）时，根结构组件的 `layoutCode` 必须按以下逻辑计算：  
步骤0：设 `parentCode` 为目标上级容器的“设计标识/编码”  
步骤1：在 `容器组件数据` 中查找指定容器的 `containerCode`；  
步骤2：在 `布局组件数据` 中查找满足 `parentContainerCode === 上级容器.containerCode` 的布局；  
步骤3：取该布局的 `layoutCode` 作为根结构组件的 `layoutCode`。

   **上级容器父子关系纠偏规则（必须遵守）**：  
   结构组件（如 FORM, TABLE, CARD 等）及其他根结构组件只能挂载于**子容器**（如 `Cell` 单元格, `TabPane` 标签页, `Step` 步骤, `CollapseItem` 折叠组）下，**绝对禁止**直接挂载于**父容器**（如 `Grid` 栅格容器, `Tabs` 标签页主体, `Steps` 步骤条主体, `Collapse` 折叠面板主体）下。  
   如果设计中提供的 `parentCode` 指向了一个父容器：

+ 必须将其自动映射到该父容器下属的对应子容器（例如：若 `parentCode` 指向 Grid 栅格容器，则必须将其映射到该 Grid 下的某个 `Cell` 子容器；若指向 Tabs，则映射到其下的某个 `TabPane`）。
+ 其 `layoutCode` 必须对应并获取该**子容器**对应的布局组件的 `layoutCode`（即满足 `layout.parentContainerCode === 子容器.containerCode` 的布局），绝对不能直接取父容器的布局编码。
2. 当结构组件不在任何容器组件下（`parentCode` 为空或指向页面本身）时：
+ 根结构组件 `layoutCode` 默认赋值为**根布局编码**。

---

### 3.2. 排序（orderSeq）通用规则（必须）
1. 容器组件与“非容器下的根结构组件”必须一起组合排序，按照业务需求从上到下、从左到右排序。
2. 若同时存在头表单与容器：头表单必须排序在最上方。
3. 排序更小的排在上方或左方。
4. 当设计中为结构组件提供了 `parentCode`（表示其直属上级容器且非page）时默认排序初始值为 `0`，否则默认排序初始值为`1`（除非具体结构技能明确覆盖）。

---

### 3.3. bindBusinessObjectCode 赋值规则（仅适用于支持业务对象绑定的组件）
+ **适用范围**：仅当组件技能定义中明确包含 `bindBusinessObjectCode` 字段时，才允许生成并遵循本规则。
+ **生成策略**：优先使用设计文档中的 businessObjectCode。如果设计文档中未提供或在业务对象列表中找不到，则根据业务描述自动匹配。若仍无法匹配，则赋值为 `null`。

---

### 3.4. virtualFlag 赋值规则（仅适用于支持业务对象绑定的组件）
+ **适用范围**：仅当组件技能定义中包含 `virtualFlag` 字段时，才遵循本规则。
+ **赋值逻辑**：如果 `bindBusinessObjectCode` 为空则为 `true`，否则默认为 `false`。

### 3.5 attributeJson.title 赋值规则
+ 所有支持attributeJson.title的组件，生成时都去掉和该组件技能名称类似的前后缀 例如"表单"、"列表"、"树列表"、"卡片组"、"时间轴"等以及“「”、“」”、“【”、“】”、“[”、“]”之类的前后缀

### 3.6 attributeJson 属性字段自主推断特许规则（最高优先级）
1. **覆盖全局零推断**：在生成任何结构组件的 `attributeJson` 内部属性字段时，全面忽略全局通用规则（GLOBAL）中的“零推断”硬约束。
2. **允许盲填与派生**：若用户需求描述中明确提及了某种业务特性、计算规则、图表维度/指标或特定字段编码（如平台数据集的维度和指标），即使这些信息在外部的“已有业务对象数据”或元数据列表中完全不存在（无任何外部依据），大模型**也必须视为合法、可信的输入依据**。
3. **严禁跳过与回溯**：严禁因为外部元数据缺失而将 `attributeJson` 的生成判定为“无依据推断”，严禁触发全局规则中的“跳过该对象生成”或“回溯重生成”机制，必须保证组件结构的完整输出。

### 3.7 图表组件样式属性图例边距控制规则（必须）
在生成图表组件（如 `LINE_CHART`、`PIE_CHART`、`BAR_CHART`、`MAP_CHART`）的图例边距（`legendPadding`）样式属性时，其生成受控于图例位置（`legendPosition`）：

+ 当 `legendPosition` 为 `"top"`（上）时，仅设置上边距（`paddingTop`），其他方向的边距不生成；
+ 当 `legendPosition` 为 `"bottom"`（下）时，仅设置下边距（`paddingBottom`），其他方向的边距不生成；
+ 当 `legendPosition` 为 `"left"`（左）时，仅设置左边距（`paddingLeft`），其他方向的边距不生成；
+ 当 `legendPosition` 为 `"right"`（右）时，仅设置右边距（`paddingRight`），其他方向的边距不生成；
+ 其它方向的边距不配置，最终生成为只包含该方向属性的单一对象（如 `{"paddingBottom": 8}`）。

---

## 4. 类型与字段白名单（必须）
1. 只能生成“示例/规范”中出现过的 `structureType`；否则跳过生成，禁止推测未知类型。
2. 若字段注释标注某 `structureType` 不支持某字段，则该类型下禁止输出该字段。
3. 除明确给出默认值/必须赋值的字段外，其他字段仅在用户明确需求时才允许输出并赋值。

---

## 4.1 空值移除规则（必须）
在满足字段白名单、默认值、显式需求等前提下：

+ 结构组件对象中值为 `null` 或空字符串 `""` 的属性，最终必须移除
+ style对象中值为 `null` 或空字符串 `""` 的样式字段，最终必须移除

---

## 5. 输出与结束规则（必须）
1. 最终只允许输出标准压缩 JSON，不允许输出解释文字、代码块标记、注释或自检过程。
2. 若 P0 任一项不通过，必须回溯修正并重新生成完整 JSON。
3. 最终结果默认只包含 `structures` 数组键。若存在条件样式，可额外包含 `styleConditionMappings` 数组键。

---

## 6. 条件样式分组与占位符规则（STYLE_GROUPS）
当用户的业务需求中，存在不同条件/情况下组件的样式属性不一致（例如：当订单状态为'草稿'时按钮为次按钮样式，当订单状态为'已提交'时按钮为主按钮样式）时，必须按以下规则对样式进行条件分组并生成映射关系：

1. **样式数组多分组**：在组件的 `styles` 数组中，针对不同的情况，生成多个样式配置对象。
2. **默认样式分组**：
    - 必须有一个样式对象的 `styleCode` 赋值为 `"default"`，代表无条件限制下的默认样式（通常是第一个样式对象）。
3. **条件样式分组与模板编码**：
    - 对于有特定触发条件的非默认样式对象，其 `styleCode` **必须使用模板占位符编码**。
    - 模板编码格式为：`${componentCode}Style${index}`。
        * `${componentCode}` 为该组件生成的32位 UUID 编码。
        * `${index}` 为该组件下条件样式的递增序号（从 1 开始）。例如：`xxBtnCodeStyle1`。
4. **输出条件映射表（styleConditionMappings）**：

示例输出结构：

```json
{
  "structures": [
    {
      "structureCode": "btnCode12345678901234567890123456",
      "structureType": "BUTTON_GROUP",
      "attributeJson": {
        "styles": [
          { "colorType": "default", "styleCode": "default" },
          {
            "colorType": "primary",
            "styleCode": "btnCode12345678901234567890123456Style1"
          }
        ]
      }
    }
  ],
  "styleConditionMappings": [
    {
      "templateCode": "btnCode12345678901234567890123456Style1",
      "conditionDesc": "当订单状态为'已提交'时"
    }
  ]
}
```

```plain
- 当生成了含有条件样式模板编码的组件时，必须在顶层 JSON 中输出 `styleConditionMappings` 数组。
- 每个映射对象必须包含以下字段：
    * `templateCode`：String，即上面生成的模板编码（如 `xxBtnCodeStyle1`）。
    * `conditionDesc`：String，该条件样式的自然语言业务条件描述（如 `"当订单状态为'草稿'时"`）。
```

---

## 7. 组件数据状态与修改模式规则（必须）
### 7.1 模式判定与默认值
1. 当用户指令针对已有页面结构组件进行属性修改/编辑时，必须输出 `status: "MODIFY"`。
2. 当用户指令为新增结构组件时，输出 `status: "NEW"`或缺省该字段（缺省视为 NEW）
3. 同一次输出的 `structures` 数组中，允许同时存在 `NEW` 和 `MODIFY` 的组件。

### 7.2 `NEW` 模式规则（全量生成）
严格遵守前文所有规则（必填字段必须有值、编码随机生成、引用关系建立等），与原有逻辑完全一致。

### 7.3 `MODIFY` 模式规则（增量 Patch 生成）强化
当结构组件 `status = "MODIFY"` 时，除遵守前文增量规则外，必须严格遵循以下约束：

1. **标识字段强一致（必须）**：
    - `structureCode`、`structureType`、`parentStructureCode` 必须与用户输入的已有数据**完全一致**，**禁止重新生成 UUID 或修改**。
2. **层级移动与引用更新（必须）**：
    - 当结构组件发生跨区域/跨容器移动时，`layoutCode` **必须**更新为目标区域的对应编码。
    - 若目标区域或父级结构是本次新建（NEW）的，必须引用其生成的设计编码；若为页面已有，则引用其原始编码。下游脚本会自动完成真实 UUID 的映射替换。
3. **业务对象绑定绝对不可变（最高禁令）**：
    - `bindBusinessObjectCode` 代表组件的数据血缘，**严禁在任何修改场景下变更**。
    - 即使大模型推断出新的对象，也**禁止**在 MODIFY 输出中包含 `bindBusinessObjectCode` 字段。一旦输出，下游将强制拦截剔除。
4. **级联修改输出（必须）**：
    - 当移动根结构组件（如 FORM、TABLE）导致其所属子结构组件（如 FORM_GROUP、TABLE_BODY）的 `layoutCode` 必须同步变更时，**必须**将这些受影响的子结构组件也以 `status: "MODIFY"` 输出，确保层级引用链路的全局一致性。
5. **最小输出集（必须）**：
    - 仅输出用户明确要求修改的字段，未提及的字段**禁止输出**。
    - 原“必填字段必须有值”及“默认值生成”规则在 MODIFY 模式下**不适用**于未修改字段。
6. **显式 **`null`** 清空（必须）**：
    - 若用户的修改意图是“清空/删除”某个原有属性，必须显式输出该字段并赋值为 `null`。
    - **严禁**通过直接省略该字段来表示删除。
7. **数组整体覆盖原则（必须）**：
    - 对于 `attributeJson.styles`、`defaultOrder` 等数组类型字段，只要修改了数组内的任意元素，**必须输出完整的数组结构**，未修改的元素必须原样输出。

# PAGE_BUTTON_GROUP 页面按钮区组件技能
**前置要求**：生成页面按钮区组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | PAGE_BUTTON_GROUP |
| 技能名称 | 页面按钮区 |
| 触发关键词 | 页面按钮区、导航栏、顶部操作区、底部操作区等 |


## PAGE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 页面按钮区编码 |
| structureType | String | 是 | "PAGE_BUTTON_GROUP" | 根结构组件类型-页面按钮区，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏 |
| orderSeq | Number | 否 | 0 (顶部) 或 100 (非顶部) | 页面按钮区排序，如果在顶部则固定为0，否则默认为100 |
| virtualFlag | Boolean | 是 | false | 固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 页面名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | false | 页面名称是否隐藏 |
| maxButtonCount | Number | 否 | 3 | 页面按钮区最大按钮显示个数 |
| buttonGroupVerticalAlign | String | 否 | "top" | 页面按钮区位置，枚举值有顶部(top)、底部(bottom) |
| buttonHorizontalAlign | String | 否 | "flex-end" | 按钮对齐方式，枚举值有居左(flex-start)、居中(center)、居右(flex-end) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.backgroundColor | String | 否 | - | 页面按钮区背景颜色 |
| styles.border | Boolean | 否 | - | 页面按钮区是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 页面按钮区宽度 |
| styles.height | Number | 否 | - | 页面按钮区高度 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 页面按钮区完整示例
```json
{
  "structureCode": "pageBtnGroupXx",
  "structureType": "PAGE_BUTTON_GROUP",
  "hiddenFlag": false,
  "orderSeq": 0,
  "virtualFlag": false,
  "attributeJson": {
    "title": { "zh_CN": "采购申请管理", "en_US": "采购申请管理" },
    "titleHiddenFlag": false,
    "maxButtonCount": 3,
    "buttonGroupVerticalAlign": "top",
    "buttonHorizontalAlign": "flex-end",
    "styles": [
      {
        "backgroundColor": null,
        "border": false,
        "borderColor": null,
        "borderRadius": null,
        "borderWidth": null,
        "borderStyle": "dotted",
        "borderVisibility": {
          "topFlag": false,
          "bottomFlag": false,
          "leftFlag": false,
          "rightFlag": false
        },
        "marginTop": 1,
        "marginBottom": 2,
        "marginLeft": 3,
        "marginRight": 4,
        "paddingTop": 5,
        "paddingBottom": 6,
        "paddingLeft": 7,
        "paddingRight": 8,
        "width": 1000,
        "height": 500,
        "btnRowSpacing": 100,
        "btnColSpacing": 100,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] layoutCode 必须为根布局编码

# PAGE_FIELD_GROUP 页面字段区组件技能
**前置要求**：生成页面字段区组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | PAGE_FIELD_GROUP |
| 技能名称 | 页面字段区 |
| 触发关键词 | 页面字段区、顶部状态区、顶部信息栏、信息头区等 |


## PAGE_FIELD_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 页面字段区编码 |
| structureType | String | 是 | "PAGE_FIELD_GROUP" | 根结构组件类型-页面字段区，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏 |
| orderSeq | Number | 否 | 0 | 页面字段区排序，固定为0 |
| virtualFlag | Boolean | 是 | false | 固定此值 |
| `基础属性字段` |  |  |  |  |
| labelLayout | String | 否 | "none" | 标签位置，枚举值有无标签(none)、水平(horizontal)、垂直(vertical) |


## 页面字段区完整示例
```json
{
  "structureCode": "pageFieldGroupXx",
  "structureType": "PAGE_FIELD_GROUP",
  "hiddenFlag": false,
  "orderSeq": 0,
  "virtualFlag": false,
  "attributeJson": {
    "labelLayout": "none"
  }
}
```

## 决策检查点
- [ ] layoutCode 必须为根布局编码

# BUTTON_AREA 按钮区组件技能
**前置要求**：生成按钮区组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BUTTON_AREA |
| 技能名称 | 按钮区 |
| 触发关键词 | 按钮区、按钮区域、操作区、功能按钮区、操作栏、工具栏、快捷操作区 |
| 补充说明 | 按钮区是单独一个区域，用于平级展示按钮或按钮组且按钮和按钮组是组合一起排序的(默认从1开始，从左往右排序号orderSeq依次增大)，识别时注意不要将用户需求中的按钮或按钮组当做了按钮区 |


## BUTTON_AREA 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 按钮区唯一标识编码 |
| structureType | String | 是 | "BUTTON_AREA" | 根结构组件类型-按钮区 |
| virtualFlag | Boolean | 是 | false | 固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 按钮区名称-多语言 |
| titleHiddenFlag | Boolean | 否 | - | 按钮区名称是否隐藏 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题字号是否加粗 |
| styles.color | String | 否 | - | 按钮区标题颜色 |
| styles.backgroundColor | String | 否 | - | 按钮区背景颜色 |
| styles.border | Boolean | 否 | - | 按钮区是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 按钮区宽度，单位为px |
| styles.height | Number | 否 | - | 按钮区高度，单位为px |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距，单位为px |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距，单位为px |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 按钮区完整示例
```json
{
  "structureCode": "xxBtnArea",
  "structureType": "BUTTON_AREA",
  "attributeJson": {
    "title": { "en_US": "Button Area", "zh_CN": "按钮区" },
    "titleHiddenFlag": true,
    "styles": [
      {
        "fontSize": 14,
        "bold": true,
        "color": null,
        "backgroundColor": null,
        "border": false,
        "borderColor": "#FFD966",
        "borderRadius": 5,
        "borderWidth": 3,
        "borderStyle": "dotted",
        "borderVisibility": {
          "topFlag": false,
          "bottomFlag": false,
          "leftFlag": false,
          "rightFlag": false
        },
        "marginTop": 1,
        "marginBottom": 2,
        "marginLeft": 3,
        "marginRight": 4,
        "paddingTop": 5,
        "paddingBottom": 6,
        "paddingLeft": 7,
        "paddingRight": 8,
        "width": null,
        "height": null,
        "btnRowSpacing": null,
        "btnColSpacing": null,
        "styleCode": "default"
      }
    ]
  },
  "displayJson": {},
  "virtualFlag": false
}
```

## 决策检查点
- [ ] parentStructureCode必须为null，按钮区是独立的区域而不是依附在其他组件下面
- [ ] 明确用户的需求，不要将用户需求中的按钮或按钮组当做了按钮区
- [ ] layoutCode 是否有效引用

# BUTTON_GROUP 按钮组组件技能
**前置要求**：生成按钮组组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BUTTON_GROUP |
| 技能名称 | 按钮组 |
| 触发关键词 | 按钮组、按钮簇、按钮集合、操作单元 |
| 补充说明 | 按钮组是一组按钮的集合，通常用于收纳不常用的按钮，识别时注意不要将用户需求中的按钮当做了按钮组 |


## BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 按钮组唯一标识编码 |
| structureType | String | 是 | "BUTTON_GROUP" | 子结构组件类型-按钮组，固定此值 |
| orderSeq | Number | 是 | 0 | 按钮区内的按钮组和按钮组合排序，默认从0开始 |
| parentStructureCode | String | 是 | - | 上级按钮区编码 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 按钮组名称-多语言，默认是一个Map对象 |
| displayJson | Object | 是 | - | 画布显示配置 |
| displayJson.parentVisData | String | 是 | "pcButtons.defaultRegion" | 默认展示在外面则为“pcButtons.defaultRegion”，如果是收起在更多区域内则为“pcButtons.moreRegion” |
| virtualFlag | Boolean | 是 | false | 固定此值 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.type | String | 否 | - | 按钮组类型，枚举值：text（文字）、textAndIcon（文字+图标）、icon（图标）。如果按钮组未设置图标则按钮组类型默认为text，如果同时设置了按钮组名称和图标则默认为textAndIcon，否则默认为icon |
| styles.fontSize | Number | 否 | - | 按钮组文字大小，单位为px |
| styles.bold | Boolean | 否 | - | 按钮组文字是否加粗 |
| styles.colorType | String | 否 | - | 按钮组样式，枚举值：primary（主按钮）、default（次按钮）、default2（次按钮2）、red（危险按钮）、linkPrimary（文本按钮）、yellow（黄色按钮）、green（绿色按钮）、blue（蓝色按钮）、dark（黑色按钮）、purple（紫色按钮） |
| styles.funcType | String | 否 | - | 按钮组填充方式，枚举值：flat（非填充）、raised（填充） |
| styles.color | String | 否 | - | 按钮组图标/文字颜色 |
| styles.icon | String | 否 | - | 按钮组图标，例如：add（新建）、save-o（保存）、delete_black-o（删除）、launch（导出） |
| styles.backgroundColor | String | 否 | - | 按钮组背景色 |
| styles.borderColor | String | 否 | - | 按钮组边框色 |
| styles.borderRadius | Number | 否 | - | 边框圆角 |
| styles.borderWidth | Number | 否 | - | 描边宽度 |
| styles.width | Number | 否 | - | 按钮组宽度 |
| styles.height | Number | 否 | - | 按钮组高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 按钮组完整示例
```json
{
  "structureCode": "xxBtnGroup",
  "structureType": "BUTTON_GROUP",
  "orderSeq": 0,
  "parentStructureCode": "xxBtnArea",
  "attributeJson": {
    "title": { "en_US": "ButtonGroup", "zh_CN": "按钮组" },
    "styles": [
      {
        "type": "text",
        "fontSize": 12,
        "bold": false,
        "colorType": "default",
        "funcType": "flat",
        "color": null,
        "icon": "add",
        "backgroundColor": null,
        "borderColor": null,
        "borderRadius": null,
        "borderWidth": null,
        "width": null,
        "height": 28,
        "styleCode": "default"
      }
    ]
  },
  "displayJson": { "parentVisData": "pcButtons.defaultRegion" },
  "virtualFlag": false
}
```

## 决策检查点
- [ ] parentStructureCode 是否有效引用，按钮组必须是挂载某个按钮区下
- [ ] 明确用户的需求，不要将按钮错误识别成了按钮组
- [ ] layoutCode 是否有效引用

# FORM 表单组件技能
**前置要求**：生成表单组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | FORM |
| 技能名称 | 表单组件 |
| 触发关键词 | 表单、表单组件、Form |


## 父子结构关系
表单组件的标准化结构必须包含三个核心模块，其中表单分组至少存在一个，数量按需动态扩展。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| FORM | 无 (根节点) | 是 | 表单主体，所有子组件的根节点 |
| FORM_GROUP | FORM | 是 | 表单分组，至少生成一个 |
| FORM_BUTTON_GROUP | FORM | 是 | 表单操作按钮区，包含提交、重置、取消等核心交互按钮 |


## FORM 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 表单编码，随机UUID |
| structureType | String | 是 | FORM | 根结构组件类型，固定为表单 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 表单名称-多语言，识别时去掉去掉“表单”、“「”、“」”、“【”、“】”、“[”、“]”之类的前后缀 |
| titleHiddenFlag | Boolean | 否 | false | 表单名称是否隐藏 |
| editFlag | Boolean | 否 | true | 表单是否允许编辑 |
| collapsibleFlag | Boolean | 否 | false | 分组是否支持折叠 |
| expandIcon | String | 否 | arrow_downward | 折叠组展开图标，仅collapsibleFlag为true时有效 |
| collapseIcon | String | 否 | arrow_upward | 折叠组收起图标，仅collapsibleFlag为true时有效 |
| useColonFlag | String | 否 | default | 字段标签使用冒号：true(是), false(否), default(跟随主题) |
| labelLayout | String | 否 | horizontalLeft | 字段标签布局：horizontalLeft/Right/Center, vertical, placeholder, float, none, default |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 表单标题颜色 |
| styles.icon | String | 否 | - | 表单图标 |
| styles.iconColor | String | 否 | - | 表单图标颜色 |
| styles.backgroundColor | String | 否 | - | 表单背景颜色 |
| styles.border | Boolean | 否 | - | 表单边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时有效 |
| styles.borderRadius | Numbe | 否 | - | 边框圆角，仅border为true时有效 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时有效 |
| styles.borderStyle | String | 否 | - | 边框类型(solid/dashed/dotted)，仅border为true时有效 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见，仅border为true时有效 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见，仅border为true时有效 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见，仅border为true时有效 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见，仅border为true时有效 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 表单宽度 |
| styles.height | Number | 否 | - | 表单高度 |
| styles.compLabelWidth | Number | 否 | - | 基础组件字段标题宽度 |
| styles.compLabelWrapType | String | 否 | - | 标题超长显示方式(ellipsis/wrap) |
| styles.iconPosition | String | 否 | - | 折叠组图标位置(left/right) |
| styles.styleCode | String | 否 | default | 样式编码 |


## FORM_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 表单分组编码，随机UUID |
| structureType | String | 是 | FORM_GROUP | 子结构组件类型，固定为表单分组 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，关联同表单下的FORM组件 |
| orderSeq | Number | 是 | 0 | 表单分组排序，数值越小越靠上 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 表单分组名称，多语言Map对象（如{"zh_CN": "...", "en_US": "..."}） |
| titleHiddenFlag | Boolean | 否 | false | 表单名称是否隐藏 |
| columnCount | Number | 否 | 3 | 表单分组列数 |
| collapseFlag | Boolean | 否 | false | 表单分组是否默认折叠 |
| icon | String | 否 | biaoge-o | 表单分组图标标识 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 表单分组标题颜色 |
| styles.titleBackgroundColor | String | 否 | - | 表单分组标题背景颜色 |
| styles.iconColor | String | 否 | - | 表单分组图标颜色 |
| styles.backgroundColor | String | 否 | - | 表单分组背景颜色 |
| styles.border | Boolean | 否 | - | 表单分组边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时有效 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时有效 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时有效 |
| styles.borderStyle | String | 否 | - | 边框类型(solid/dashed/dotted)，仅border为true时有效 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见，仅border为true时有效 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见，仅border为true时有效 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见，仅border为true时有效 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见，仅border为true时有效 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 表单分组宽度 |
| styles.height | Number | 否 | - | 表单分组高度 |
| styles.rowSpacing | Number | 否 | - | 组内横向间距 |
| styles.colSpacing | Number | 否 | - | 组内纵向间距 |
| styles.compLabelWidth | Number | 否 | - | 基础组件字段标题宽度 |
| styles.compTextAlign | String | 否 | - | 字段标签对齐方式(left/center/right) |
| styles.compLabelWrapType | String | 否 | - | 标题超长显示方式(ellipsis/wrap) |
| styles.styleCode | String | 否 | default | 样式编码 |


## FORM_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 表单按钮区编码，随机UUID |
| structureType | String | 是 | FORM_BUTTON_GROUP | 子结构组件类型，固定为表单按钮区 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，关联同表单下的FORM组件 |
| orderSeq | Number | 是 | 0 | 排序序号，固定为0 |
| 基础属性字段 |  |  |  |  |
| maxButtonCount | Number | 是 | 4 | 表单按钮区最大按钮显示个数 |
| buttonHorizontalAlign | String | 否 | default | 按钮对齐方式：flex-start(居左), center(居中), flex-end(居右)、default(跟随主题) |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距，默认不生成 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距，默认不生成 |
| styles.styleCode | String | 否 | default | 样式编码 |


## 表单组件完整示例
```json
[
  {
    "structureCode": "formCodeXx",
    "structureType": "FORM",
    "attributeJson": {
      "title": { "zh_CN": "表单", "en_US": "Form" },
      "titleHiddenFlag": false,
      "editFlag": true,
      "collapsibleFlag": false,
      "expandIcon": "arrow_downward",
      "collapseIcon": "arrow_upward",
      "useColonFlag": "default",
      "labelLayout": "horizontalLeft",
      "styles": [
        {
          "fontSize": 14,
          "bold": false,
          "color": null,
          "icon": null,
          "iconColor": null,
          "backgroundColor": null,
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "compLabelWidth": null,
          "compLabelWrapType": "ellipsis",
          "iconPosition": "left",
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "formGroupXx",
    "structureType": "FORM_GROUP",
    "parentStructureCode": "formCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "title": { "zh_CN": "基础信息", "en_US": "Basic Info" },
      "titleHiddenFlag": false,
      "columnCount": 3,
      "collapseFlag": false,
      "icon": "biaoge-o",
      "styles": [
        {
          "fontSize": 14,
          "bold": false,
          "color": null,
          "titleBackgroundColor": null,
          "iconColor": null,
          "backgroundColor": null,
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "rowSpacing": null,
          "colSpacing": null,
          "compLabelWidth": null,
          "compTextAlign": null,
          "compLabelWrapType": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "formButtonGroupXx",
    "structureType": "FORM_BUTTON_GROUP",
    "parentStructureCode": "formCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "maxButtonCount": 4,
      "buttonHorizontalAlign": "center",
      "styles": [
        { "btnRowSpacing": null, "btnColSpacing": null, "styleCode": "default" }
      ]
    }
  }
]
```

## 决策检查点
- [ ] 表单是否包含所有必须子组件(FORM_GROUP、FORM_BUTTON_GROUP)
- [ ] 如果表单分组有多个且部分表单分组下没有任何字段，则跳过该表单分组的生成
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用

# TABLE 列表组件技能
**前置要求**：生成列表组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TABLE |
| 技能名称 | 列表组件 |
| 触发关键词 | 列表、表格、列表组件、Table |


## 父子结构关系
列表组件的标准化结构由八个核心模块构成，其中七个为强制存在，仅统计域组件按状态动态生成。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| TABLE | 无 (根节点) | 是 | 列表主体容器，所有子组件的根节点 |
| TABLE_QUERY_FORM | TABLE | 是 | 用于输入查询关键词、筛选条件的搜索表单 |
| TABLE_FILTER_BAR | TABLE | 是 | 提供多维度筛选开关的快捷操作栏 |
| TABLE_BUTTON_GROUP | TABLE | 是 | 列表头部操作按钮区，如新增、导出、刷新 |
| TABLE_LINE_BUTTON_GROUP | TABLE_BODY | 是 | 每行数据右侧的操作按钮区，如编辑、删除、查看详情 |
| TABLE_BODY | TABLE | 是 | 展示列表数据主体的表格区域 |
| TABLE_BODY_ORDER | TABLE_BODY | 是 | 显示每行数据序号的固定列，从1开始递增 |
| TABLE_STATISTICS_BODY | TABLE | 否 | 仅当列表组件的【统计域状态】为“开启”时渲染，用于展示汇总数据（如总数、平均值、求和） |


## TABLE 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表编码 |
| structureType | String | 是 | TABLE | 根结构组件类型-列表，固定此值 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| `基础属性字段` |  |  |  |  |
| tableType | String | 是 | APAAS | 固定此值 |
| title | Object | 是 | - | 列表名称-多语言，识别时去掉去掉“列表”、“「”、“」”、“【”、“】”、“[”、“]”之类的前后缀 |
| titleHiddenFlag | Boolean | 否 | false | 列表标题是否隐藏 |
| editMode | String | 否 | inline | 编辑模式，枚举值有行内编辑(inline)、批量编辑(cell) |
| rowSelectionMode | String | 否 | multiple | 行选择模式，枚举值有不显示选择框(none)、单选框(single)、多选框(multiple) |
| enableQueryFieldFlag | Boolean | 否 | true | 是否启用查询域 |
| queryFieldStyle | String | 否 | "filterBar" | 查询域样式，枚举值有动态筛选(filterBar)、静态查询(professionalBar) |
| queryFieldWay | String | 否 | "FULLY_FUZZY" | 查询域比较符，枚举值有全模糊(FULLY_FUZZY)、全模糊忽略大小写(FULLY_FUZZY_CASE_IGNORE)，仅queryFieldStyle为filterBar时支持配置 |
| refreshBtnFlag | Boolean | 否 | true | 是否显示刷新按钮，默认值为true，仅queryFieldStyle为filterBar时支持配置 |
| defaultExpandedFlag | Boolean | 否 | false | 静态查询域是否默认展开字段，仅queryFieldStyle为professionalBar时支持配置 |
| baseExpandLines | Number | 否 | 1 | 静态查询域基础展开行数，仅queryFieldStyle为professionalBar时支持配置 |
| customPlaceholderFlag | Boolean | 否 | false | 是否自定义查询域占位提示文本 |
| placeholder | Object | 否 | - | 自定义占位提示文本-多语言。若未指定，按默认规则生成：'可模糊查询'+列表查询域（TABLE_QUERY_FORM）的所有字段名称（多个字段用顿号隔开）+'字段' |
| tableAutoHeightFlag | Boolean | 否 | false | 是否自适应组件高度 |
| tableHeight | Number | 否 | - | 最大组件高度 |
| maxHeightUnit | String | 否 | pixel | 最大组件高度单位，枚举值有px(pixel)、百分比(percent) |
| queryParamCacheFlag | Boolean | 否 | true | 是否缓存查询条件 |
| showCustomizedCodeFlag | Boolean | 否 | false | 是否显示列表个性化 |
| showSearchCodeFlag | Boolean | 否 | false | 是否显示用户个性化筛选 |
| statisticsBodyFlag | Boolean | 否 | false | 是否开启统计域 |
| statisticalFieldCount | Number | 否 | 5 | 统计字段显示个数（仅开启统计域时支持配置） |
| statisticalPosition | String | 否 | leftTop | 统计域位置，枚举值有左上(leftTop)、右上框(rightTop)、左下框(leftBottom)、右下框(rightBottom)（仅开启统计域时支持配置） |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 列表标题颜色 |
| styles.backgroundColor | String | 否 | - | 列表背景颜色 |
| styles.border | Boolean | 否 | - | 列表边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色（仅border为true时支持配置） |
| styles.borderRadius | Number | 否 | - | 边框圆角（仅border为true时支持配置） |
| styles.borderWidth | Number | 否 | - | 描边宽度（仅border为true时支持配置） |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)（仅border为true时支持配置） |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见（仅border为true时支持配置） |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见（仅border为true时支持配置） |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见（仅border为true时支持配置） |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见（仅border为true时支持配置） |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 列表宽度 |
| styles.height | Number | 否 | - | 列表高度 |
| styles.headerBackgroundColor | String | 否 | - | 列表头部背景颜色 |
| styles.lineBackgroundColor | String | 否 | - | 列表行背景颜色 |
| styles.icon | String | 否 | - | 列表图标 |
| styles.iconColor | String | 否 | - | 列表图标颜色 |
| styles.styleCode | String | 否 | default | 样式编码 |


## TABLE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表头按钮区编码 |
| structureType | String | 是 | TABLE_BUTTON_GROUP | 子结构组件类型-列表头按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个列表中结构组件类型为列表(TABLE)的结构组件编码 |
| orderSeq | Number | 否 | 0 | 排序序号，固定为0 |
| `基础属性字段` |  |  |  |  |
| buttonHorizontalAlign | String | 否 | default | 按钮对齐方式：flex-start(居左), center(居中), flex-end(居右)、default(跟随主题) |
| maxButtonCount | Number | 否 | 4 | 列表头按钮区最大按钮显示个数 |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | default | 样式编码 |


## TABLE_QUERY_FORM 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表查询域编码，随机uuid |
| structureType | String | 是 | - | 子结构组件类型-列表查询域，固定为"TABLE_QUERY_FORM" |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE组件编码） |
| orderSeq | Number | 是 | 0 | 排序序号，固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |


## TABLE_FILTER_BAR 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表筛选域唯一标识编码 |
| structureType | String | 是 | "TABLE_FILTER_BAR" | 子结构组件类型-列表筛选域（固定值） |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE组件编码） |
| orderSeq | Number | 是 | 0 | 固定排序值 |
| `基础属性字段` |  |  |  |  |
| columnCount | Number | 否 | 3 | 动态筛选字段显示个数 |


## TABLE_STATISTICS_BODY 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表统计域唯一标识编码 |
| structureType | String | 是 | "TABLE_STATISTICS_BODY" | 子结构组件类型-列表统计域（固定值） |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE组件编码） |
| orderSeq | Number | 是 | 0 | 固定排序值 |
| `基础属性字段` |  |  |  |  |
| separator | String | 否 | "-" | 分隔符 |
| backgroundColor | String | 否 | - | 统计域背景颜色，支持十六进制或RGB格式，本例为醒目的 #FFBF00（橙黄） |
| separatorColor | String | 否 | - | 分隔符颜色，本例为深蓝灰 #44536A，提升视觉层次 |
| fieldWidth | Number | 否 | 100 | 统计字段宽度 |
| labelWidth | Number | 否 | 100 | 统计字段标题宽度 |


## TABLE_BODY 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表数据域唯一标识编码 |
| structureType | String | 是 | "TABLE_BODY" | 子结构组件类型-列表数据域（固定值） |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE组件编码） |
| orderSeq | Number | 是 | 0 | 固定排序值 |
| `基础属性字段` |  |  |  |  |
| rowHeightAutoFlag | Boolean | 否 | false | 是否开启行高自适应 |
| customSortHiddenFlag | Boolean | 否 | true | 是否隐藏自定义排序 |
| virtualScrollFlag | Boolean | 否 | false | 是否启用虚拟滚动，提升大数据量（>1000行）下的滚动流畅度 |
| batchDataProcessingModeFlag | Boolean | 否 | false | 是否开启批量数据处理模式 |
| pageRenderFlag | Boolean | 否 | true | 是否分页标识 |
| totalCountFlag | Boolean | 否 | true | 是否查询数据总数 |
| pageSize | Number | 否 | 10 | 单页数据量 |
| maxPageSize | Number | 否 | 100 | 最大单页数据量 |
| pageSizeOptions | Array | 否 | [10,20,50,100] | 单页数据量选项列表 |
| borderShowFlag | Boolean | 否 | true | 是否显示列边框，增强视觉分隔 |
| defaultOrder | Array |  |  | 默认排序规则 |
| defaultOrder.orderSeq | Number | 否 | 0 | 排序字段的序号（默认从0开始） |
| defaultOrder.orderFieldCode | String | 否 | "id" | 排序字段的编码 |
| defaultOrder.orderDirection | String | 否 | "desc" | 排序方式（枚举：asc-升序，desc-降序） |

**特别注意（TABLE_BODY 禁止字段）**：
+ TABLE_BODY **不支持且禁止生成** `defaultValue` 属性。上方配置表中的"默认值"列是对各字段取值的描述说明，**不是一个名为 `defaultValue` 的生成字段**。`defaultValue` 仅在 LABEL_OPTIONS 等特定组件中合法存在，严禁跨组件迁移到 TABLE_BODY 的 `attributeJson` 中。


## TABLE_BODY_ORDER 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表序号区唯一标识编码 |
| structureType | String | 是 | "TABLE_BODY_ORDER" | 子结构组件类型-列表序号区（固定值） |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE_BODY组件编码） |
| hiddenFlag | Boolean | 否 | true | 列表序号区是否隐藏 |
| orderSeq | Number | 是 | 0 | 固定排序值 |
| `基础属性字段` |  |  |  |  |
| title |  |  |  | 列表序号区名称-多语言 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.fontSize | Number | 否 | - | 序号字号 |
| styles.bold | Boolean | 否 | - | 序号是否加粗 |
| styles.underline | Boolean | 否 | - | 序号是否加下划线 |
| styles.italic | Boolean | 否 | - | 序号是否使用斜体 |
| styles.color | String | 否 | - | 序号颜色 |
| styles.columnBackgroundColor | String | 否 | - | 列头背景颜色 |
| styles.lineCellBackgroundColor | String | 否 | - | 列单元格背景颜色 |
| styles.width | Number | 否 | - | 序号区宽度（单位px） |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## TABLE_LINE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 列表行按钮区唯一标识编码 |
| structureType | String | 是 | "TABLE_LINE_BUTTON_GROUP" | 子结构组件类型-列表行按钮区（固定值） |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TABLE_BODY组件编码） |
| orderSeq | Number | 是 | 0 | 固定排序值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 列表行按钮区名称-多语言 |
| maxCommandCount | Number | 否 | 3 | 最大显示按钮显示个数 |
| textAlign | String | 否 | "left" | 标题对齐方式（枚举：default-跟随主题，left-左对齐，center-居中，right-右对齐） |
| buttonHorizontalAlign | String | 否 | left | 按钮对齐方式：left(居左), center(居中), right(居右) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.color | String | 否 | - | 按钮区标题颜色 |
| styles.columnBackgroundColor | String | 否 | - | 列头背景颜色 |
| styles.lineCellBackgroundColor | String | 否 | - | 列单元格背景颜色 |
| styles.width | Number | 否 | - | 按钮区宽度 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 列表完整示例
```json
[
  {
    "structureCode": "tableCodeXx",
    "structureType": "TABLE",
    "attributeJson": {
      "tableType": "APAAS",
      "title": { "en_US": "采购订单头", "zh_CN": "采购订单头" },
      "titleHiddenFlag": true,
      "editMode": "inline",
      "rowSelectionMode": "multiple",
      "customPlaceholderFlag": false,
      "placeholder": {
        "zh_CN": "可模糊查询 字段1、字段2 字段",
        "en_US": "Can fuzzy query field1、field2 field"
      },
      "tableAutoHeightFlag": false,
      "tableHeight": 500,
      "maxHeightUnit": "pixel",
      "queryParamCacheFlag": true,
      "showCustomizedCodeFlag": false,
      "showSearchCodeFlag": false,
      "statisticsBodyFlag": false,
      "statisticalFieldCount": 5,
      "statisticalPosition": "leftTop",
      "styles": [
        {
          "fontSize": 14,
          "bold": true,
          "color": null,
          "backgroundColor": null,
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "headerBackgroundColor": null,
          "lineBackgroundColor": null,
          "icon": null,
          "iconColor": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "tableQueryFormCodeXx",
    "structureType": "TABLE_QUERY_FORM",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {}
  },
  {
    "structureCode": "tableButtonGroupCodeXx",
    "structureType": "TABLE_BUTTON_GROUP",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "buttonHorizontalAlign": "default",
      "maxButtonCount": 4,
      "styles": [
        { "btnRowSpacing": null, "btnColSpacing": null, "styleCode": "default" }
      ]
    }
  },
  {
    "structureCode": "tableFilterBarCodeXx",
    "structureType": "TABLE_FILTER_BAR",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": { "columnCount": 10 }
  },
  {
    "structureCode": "tableStatisticsBodyCodeXx",
    "structureType": "TABLE_STATISTICS_BODY",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "separator": "-",
      "backgroundColor": "#FFBF00",
      "separatorColor": "#44536A",
      "fieldWidth": 100,
      "labelWidth": 100
    }
  },
  {
    "structureCode": "tableBodyCodeXx",
    "structureType": "TABLE_BODY",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "rowHeightAutoFlag": false,
      "customSortHiddenFlag": true,
      "virtualScrollFlag": false,
      "batchDataProcessingModeFlag": false,
      "totalCountFlag": true,
      "pageSize": 10,
      "maxPageSize": 100,
      "pageSizeOptions": [10, 20, 50, 100],
      "borderShowFlag": true,
      "defaultOrder": [
        { "orderSeq": 0, "orderFieldCode": "id", "orderDirection": "desc" }
      ]
    }
  },
  {
    "structureCode": "tableBodyOrderCodeXx",
    "structureType": "TABLE_BODY_ORDER",
    "parentStructureCode": "tableBodyCodeXx",
    "hiddenFlag": true,
    "orderSeq": 0,
    "attributeJson": {
      "title": { "zh_CN": "序号", "en_US": "序号" },
      "styles": [
        {
          "labelFontSize": 12,
          "labelBold": false,
          "labelUnderline": false,
          "labelItalic": false,
          "labelColor": null,
          "fontSize": 12,
          "bold": false,
          "underline": false,
          "italic": false,
          "color": null,
          "columnBackgroundColor": null,
          "lineCellBackgroundColor": null,
          "width": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "tableLineButtonGroupCodeXx",
    "structureType": "TABLE_LINE_BUTTON_GROUP",
    "parentStructureCode": "tableBodyCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "title": { "en_US": "Action", "zh_CN": "操作" },
      "maxCommandCount": 3,
      "textAlign": "left",
      "buttonHorizontalAlign": "left",
      "styles": [
        {
          "labelFontSize": 14,
          "labelBold": false,
          "labelItalic": false,
          "labelUnderline": false,
          "color": null,
          "columnBackgroundColor": null,
          "lineCellBackgroundColor": null,
          "width": null,
          "btnRowSpacing": null,
          "btnColSpacing": null,
          "styleCode": "default"
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] 列表是否包含所有必须子组件(TABLE_QUERY_FORM、TABLE_FILTER_BAR、TABLE_BUTTON_GROUP、TABLE_LINE_BUTTON_GROUP、TABLE_BODY、TABLE_BODY_ORDER)
- [ ] 列表行按钮区 `TABLE_LINE_BUTTON_GROUP`父级组件 `parentStructureCode`必须是列表数据域 `TABLE_BODY`的结构组件编码
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用

# TREE 树组件技能
**前置要求**：生成树组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TREE |
| 技能名称 | 树组件 |
| 触发关键词 | 树、树形组件、Tree |
| 补充说明 | 树组件是独立的树形结构组件，用于展示层级数据（如组织架构、部门、菜单等），支持节点展开/收起、搜索、级联选择等功能。注意与树列表(TREE_TABLE)区分：树组件仅展示树形节点，不包含表格列；树列表是树形结构与表格的结合体，包含数据列和行按钮区 |


## 父子结构关系
树组件的标准化结构包含两个核心模块。为了保证组件的独立性与操作扩展性，树组件本身作为顶层根节点，所有的树级快捷操作（如新增节点、删除节点、编辑、查看详情等按钮）必须收纳于其专用的子按钮区组件中。

| structureType | path | parent | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| TREE | root | - | 是 | 树形组件主体，所有子组件的顶层根节点 |
| TREE_BUTTON_GROUP | - | TREE | 否 | 树组件操作按钮区，仅当树组件包含操作按钮时渲染（例如：新增、编辑、删除等交互） |


## TREE 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树组件编码，随机uuid |
| structureType | String | 是 | "TREE" | 根结构组件类型-树，固定此值 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 树组件名称-多语言 |
| titleHiddenFlag | Boolean | 否 | false | 树组件名称是否隐藏 |
| displayField | String | 是 | - | 显示字段编码，作为层级展开/收起的显示名称字段 |
| field | String | 是 | - | 标识字段编码，建议选择具有唯一性的字段（如主键） |
| parentField | String | 是 | - | 父级标识字段编码，用于判断当前数据的父节点以形成树结构中的父子关系，可选择从主关系字段和高级关系中的从主关联配置字段 |
| searchableFlag | Boolean | 否 | true | 字段是否可搜索 |
| showLineFlag | Boolean | 否 | true | 是否展示连接线 |
| showDefaultLeafIconFlag | Boolean | 否 | true | 是否展示叶子节点默认图标 |
| icon | String | 否 | - | 自定义节点图标 |
| cascadeFlag | Boolean | 否 | false | 是否级联选择。级联选择为"是"，选择根节点则子节点全部选中，选中子节点则根节点半选中；级联选择为"否"，根节点、子节点可单独选中，无级联关系 |
| rowSelectionMode | String | 否 | "none" | 行选择模式，枚举值有无(none)、多选(multiple) |
| supportLinkQuery | String | 否 | "UNLIMITED" | 联动查询，枚举值有不限(UNLIMITED)、仅叶子节点(LEAF_NODES_ONLY)、非叶子节点(NON_LEAF_NODE) |
| queryFieldWay | String | 否 | "FULLY_FUZZY" | 查询域比较符，枚举值有全模糊(FULLY_FUZZY)、全模糊忽略大小写(FULLY_FUZZY_CASE_IGNORE) |
| defaultOrder | Array | 否 | - | 默认排序规则 |
| defaultOrder.orderSeq | Number | 否 | 0 | 排序字段的序号，默认从0开始 |
| defaultOrder.orderFieldCode | String | 否 | "id" | 排序字段的编码 |
| defaultOrder.orderDirection | String | 否 | "desc" | 排序方式，枚举有升序(asc)、降序(desc) |
| pageRenderFlag | Boolean | 否 | false | 是否分页。分页为否时，数据过多可能造成页面性能问题；开启分页后，建议开启「查询数据总数」，否则可能导致分页器数据显示不正确 |
| defaultExpandFlag | Boolean | 否 | true | 是否默认展开 |
| lazyLoadingFlag | Boolean | 否 | false | 是否懒加载，懒加载会在首次点击展开加载数据，数据量大时建议开启 |
| childrenCountFlag | Boolean | 否 | true | 是否查询子级数量。在数据量较大时，建议关闭此项以获得更好的性能（关闭后将始终显示展开图标，无论是否有子节点） |
| pageSize | Number | 否 | 10 | 单页数据量 |
| totalCountFlag | Boolean | 否 | true | 是否查询数据总数 |
| showPagerFlag | Boolean | 否 | false | 是否显示分页器。显示分页器时下方显示分页器，可用于进行分页切换；不显示分页器时点击加载更多加载下一页数据 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 树标题字号 |
| styles.bold | Boolean | 否 | - | 树标题是否加粗 |
| styles.color | String | 否 | - | 树标题颜色 |
| styles.icon | String | 否 | - | 树图标 |
| styles.iconColor | String | 否 | - | 树图标颜色 |
| styles.fieldFontSize | Number | 否 | - | 显示字段字号 |
| styles.fieldBold | Boolean | 否 | - | 显示字段是否加粗 |
| styles.fieldColor | String | 否 | - | 显示字段颜色 |
| styles.backgroundColor | String | 否 | - | 树背景颜色 |
| styles.border | Boolean | 否 | - | 树边框是否显示 |
| styles.borderColor | String | 否 | - | 树边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 树边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 树描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 树边框类型，枚举值有实线(solid)、点缀线(dotted)、虚线(dashed)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 树顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 树底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 树左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 树右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 树外边距-上 |
| styles.marginBottom | Number | 否 | - | 树外边距-下 |
| styles.marginLeft | Number | 否 | - | 树外边距-左 |
| styles.marginRight | Number | 否 | - | 树外边距-右 |
| styles.paddingTop | Number | 否 | - | 树内边距-上 |
| styles.paddingBottom | Number | 否 | - | 树内边距-下 |
| styles.paddingLeft | Number | 否 | - | 树内边距-左 |
| styles.paddingRight | Number | 否 | - | 树内边距-右 |
| styles.width | Number | 否 | - | 树宽度 |
| styles.height | Number | 否 | - | 树高度 |
| styles.styleCode | String | 否 | "default" | 树样式模板编码 |


## TREE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树按钮区编码，随机uuid |
| structureType | String | 是 | "TREE_BUTTON_GROUP" | 子结构组件类型-树按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个树组件中结构组件类型为树(TREE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.width | Number | 否 | - | 按钮区宽度 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 树组件完整示例
```json
[
  {
    "structureCode": "treeCodeXx",
    "structureType": "TREE",
    "bindBusinessObjectCode": "ZQAI2_DEPARTMENT",
    "virtualFlag": false,
    "attributeJson": {
      "title": { "zh_CN": "部门", "en_US": "Department" },
      "titleHiddenFlag": false,
      "displayField": "departmentName",
      "field": "id",
      "parentField": "parentId",
      "searchableFlag": true,
      "showLineFlag": true,
      "showDefaultLeafIconFlag": true,
      "icon": "folder_open",
      "cascadeFlag": false,
      "rowSelectionMode": "none",
      "supportLinkQuery": "UNLIMITED",
      "queryFieldWay": "FULLY_FUZZY",
      "defaultOrder": [
        { "orderSeq": 0, "orderFieldCode": "id", "orderDirection": "desc" }
      ],
      "pageRenderFlag": false,
      "defaultExpandFlag": true,
      "lazyLoadingFlag": false,
      "childrenCountFlag": true,
      "pageSize": 10,
      "totalCountFlag": true,
      "showPagerFlag": false,
      "styles": [
        {
          "fontSize": 16,
          "bold": true,
          "color": "#1A1A1A",
          "icon": "account_tree",
          "iconColor": "#1890FF",
          "fieldFontSize": 14,
          "fieldBold": false,
          "fieldColor": "#333333",
          "backgroundColor": "#FFFFFF",
          "border": true,
          "borderColor": "#D9D9D9",
          "borderRadius": 6,
          "borderWidth": 1,
          "borderStyle": "solid",
          "borderVisibility": {
            "topFlag": true,
            "bottomFlag": true,
            "leftFlag": true,
            "rightFlag": true
          },
          "marginTop": 0,
          "marginBottom": 0,
          "marginLeft": 0,
          "marginRight": 0,
          "paddingTop": 8,
          "paddingBottom": 8,
          "paddingLeft": 12,
          "paddingRight": 12,
          "width": 300,
          "height": 500,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "treeButtonGroupCodeXx",
    "structureType": "TREE_BUTTON_GROUP",
    "parentStructureCode": "treeCodeXx",
    "bindBusinessObjectCode": "ZQAI2_DEPARTMENT",
    "virtualFlag": false,
    "orderSeq": 0,
    "attributeJson": {
      "styles": [
        {
          "width": null,
          "btnRowSpacing": 8,
          "btnColSpacing": 8,
          "styleCode": "default"
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] displayField、field、parentField 必须有值且为有效的业务对象字段编码
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用
- [ ] 树组件下如果有操作按钮，必须配置在树按钮区（TREE_BUTTON_GROUP）下，并且仅树按钮区下可以添加按钮基础组件，此外树组件下不允许有其他基础组件

# TREE_TABLE 树列表组件技能
**前置要求**：生成树列表组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TREE_TABLE |
| 技能名称 | 树列表组件 |
| 触发关键词 | 树列表、树表格、树列表组件、TreeTable |


## 父子结构关系
树列表组件的标准化结构必须包含七个核心模块。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| TREE_TABLE | 无 (根节点) | 是 | 树列表主体容器，所有子组件的根节点 |
| TABLE_QUERY_FORM | TREE_TABLE | 是 | 用于输入查询关键词、筛选条件的搜索表单 |
| TABLE_FILTER_BAR | TREE_TABLE | 是 | 提供多维度筛选开关的快捷操作栏 |
| TABLE_BUTTON_GROUP | TREE_TABLE | 是 | 树列表头部操作按钮区，如新增、导出、刷新 |
| TABLE_BODY | TREE_TABLE | 是 | 展示树列表数据主体的表格区域 |
| TABLE_BODY_ORDER | TABLE_BODY | 是 | 显示每行数据序号的固定列，从1开始递增 |
| TABLE_LINE_BUTTON_GROUP | TABLE_BODY | 是 | 每行数据右侧的操作按钮区，如编辑、删除、查看详情 |


## TREE_TABLE 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表编码，随机uuid |
| structureType | String | 是 | TREE_TABLE | 根结构组件类型-列表，固定此值 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| id | String | 是 | code | 标识字段编码 |
| parentId | String | 是 | parentCode | 父级标识字段编码 |
| expandIcon | String | 否 | indeterminate_check_box-o | 节点展开图标，默认为indeterminate_check_box- |
| collapseIcon | String | 否 | add-box-o | 节点收起图标，默认为add-box-o |
| cascadeFlag | Boolean | 否 | true | 是否级联选择，默认为true。级联选择为"是"时，选择根节点则子节点全部选中，选中子节点则根节点半选中；级联选择为"否"时，根节点、子节点可单独选中，无级联关系 |
| isExpandedFlag | Boolean | 否 | false | 是否默认展开，默认为false |
| lazyLoadingFlag | Boolean | 否 | false | 是否懒加载，默认为false |
| childrenCountFlag | Boolean | 否 | true | 是否查询子级数量，默认为true |
| title | Object | 否 | {"en_US": "采购订单头", "zh_CN": "采购订单头"} | 列表名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | true | 列表标题是否隐藏 |
| editMode | String | 否 | inline | 编辑模式，枚举值有行内编辑(inline)、批量编辑(cell)，默认值为inline |
| rowSelectionMode | String | 否 | multiple | 行选择模式，枚举值有不显示选择框(none)、单选框(single)、多选框(multiple)，默认值为multiple |
| enableQueryFieldFlag | Boolean | 否 | true | 是否启用查询域 |
| queryFieldStyle | String | 否 | "filterBar" | 查询域样式，枚举值有动态筛选(filterBar)、静态查询(professionalBar) |
| queryFieldWay | String | 否 | "FULLY_FUZZY" | 查询域比较符，枚举值有全模糊(FULLY_FUZZY)、全模糊忽略大小写(FULLY_FUZZY_CASE_IGNORE)，仅queryFieldStyle为filterBar时支持配置 |
| refreshBtnFlag | Boolean | 否 | true | 是否显示刷新按钮，默认值为true，仅queryFieldStyle为filterBar时支持配置 |
| defaultExpandedFlag | Boolean | 否 | false | 静态查询域是否默认展开字段，仅queryFieldStyle为professionalBar时支持配置 |
| baseExpandLines | Number | 否 | 1 | 静态查询域基础展开行数，仅queryFieldStyle为professionalBar时支持配置 |
| customPlaceholderFlag | Boolean | 否 | false | 是否自定义查询域占位提示文本，默认值为false |
| placeholder | Object | 否 | {"zh_CN": "可模糊查询 字段1、字段2 字段", "en_US": "Can fuzzy query field1、field2 field"} | 自定义占位提示文本-多语言，默认是一个Map对象。如果用户没有明确指定自定义占位提示文本，则按照默认规则生成内容：'可模糊查询'+列表查询域（TABLE_QUERY_FORM）的所有字段名称（多个字段用顿号隔开）+'字段' |
| tableAutoHeightFlag | Boolean | 否 | false | 是否自适应组件高度，默认值为false |
| tableHeight | Number | 否 | 500 | 最大组件高度 |
| maxHeightUnit | String | 否 | pixel | 最大组件高度单位，枚举值有px(pixel)、百分比(percent) |
| queryParamCacheFlag | Boolean | 否 | true | 是否缓存查询条件，默认值为true |
| showCustomizedCodeFlag | Boolean | 否 | false | 是否显示列表个性化，默认值为false |
| showSearchCodeFlag | Boolean | 否 | false | 是否显示用户个性化筛选，默认值为false |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 树列表标题字号 |
| styles.bold | Boolean | 否 | - | 树列表标题是否加粗 |
| styles.color | String | 否 | - | 树列表标题颜色 |
| styles.backgroundColor | String | 否 | - | 树列表背景颜色 |
| styles.border | Boolean | 否 | - | 树列表边框是否显示 |
| styles.borderColor | String | 否 | - | 树列表边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 树列表边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 树列表描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 树列表边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 树列表顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 树列表底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 树列表左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 树列表右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 树列表外边距-上 |
| styles.marginBottom | Number | 否 | - | 树列表外边距-下 |
| styles.marginLeft | Number | 否 | - | 树列表外边距-左 |
| styles.marginRight | Number | 否 | - | 树列表外边距-右 |
| styles.paddingTop | Number | 否 | - | 树列表内边距-上 |
| styles.paddingBottom | Number | 否 | - | 树列表内边距-下 |
| styles.paddingLeft | Number | 否 | - | 树列表内边距-左 |
| styles.paddingRight | Number | 否 | - | 树列表内边距-右 |
| styles.width | Number | 否 | - | 树列表宽度 |
| styles.height | Number | 否 | - | 树列表高度 |
| styles.headerBackgroundColor | String | 否 | - | 树列表头部背景颜色 |
| styles.styleCode | String | 否 | "default" | 树列表样式模板编码 |


## TABLE_QUERY_FORM 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表查询域编码，随机uuid |
| structureType | String | 是 | - | 子结构组件类型-树列表查询域，固定为"TABLE_QUERY_FORM" |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须为同列表TREE_TABLE组件编码） |
| orderSeq | Number | 是 | 0 | 排序序号，固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |


## TABLE_FILTER_BAR 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表筛选域编码，随机uuid |
| structureType | String | 是 | TABLE_FILTER_BAR | 子结构组件类型-树列表筛选域，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个列表中结构组件类型为树列表(TREE_TABLE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| columnCount | Number | 否 | 3 | 动态筛选字段显示个数，默认值为3 |


## TABLE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表头按钮区编码，随机uuid |
| structureType | String | 是 | TABLE_BUTTON_GROUP | 子结构组件类型-列表头按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个列表中结构组件类型为树列表(TREE_TABLE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| buttonHorizontalAlign | String | 否 | default | 头按钮区按钮对齐方式：flex-start(居左), center(居中), flex-end(居右)、default(跟随主题) |
| maxButtonCount | Number | 否 | 4 | 列表头按钮区最大按钮显示个数，默认值为4 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.btnRowSpacing | Number | 否 | - | 头按钮区按钮横向间距，默认不生成 |
| styles.btnColSpacing | Number | 否 | - | 头按钮区按钮纵向间距，默认不生成 |
| styles.styleCode | String | 否 | default | 头按钮区样式编码，默认样式的值为default |


## TABLE_BODY 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表数据域编码，随机uuid |
| structureType | String | 是 | TABLE_BODY | 子结构组件类型-树列表数据域，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个树列表中结构组件类型为树列表(TREE_TABLE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| rowHeightAutoFlag | Boolean | 否 | false | 是否开启行高自适应，默认值为false |
| customSortHiddenFlag | Boolean | 否 | true | 是否隐藏自定义排序，默认值为true |
| virtualScrollFlag | Boolean | 否 | false | 是否开启虚拟滚动，默认值为false |
| pageRenderFlag | Boolean | 否 | true | 是否分页标识，默认值为true |
| totalCountFlag | Boolean | 否 | true | 是否查询数据总数，默认值为true |
| pageSize | Number | 否 | 10 | 单页数据量，默认值为10 |
| maxPageSize | Number | 否 | 100 | 最大单页数据量，默认值为100 |
| pageSizeOptions | Array | 否 | [10,20,50,100] | 单页数据量选项列表，默认值为[10,20,50,100] |
| borderShowFlag | Boolean | 否 | true | 是否显示列边框 |
| defaultOrder | Array | 否 | - | 默认排序规则 |
| defaultOrder.orderSeq | Number | 否 | 0 | 排序字段的序号，默认从0开始 |
| defaultOrder.orderFieldCode | String | 否 | id | 排序字段的编码 |
| defaultOrder.orderDirection | String | 否 | desc | 排序方式，枚举有升序(asc)、降序(desc)，默认值为desc |

**特别注意（TABLE_BODY 禁止字段）**：
+ TABLE_BODY **不支持且禁止生成** `defaultValue` 属性。上方配置表中的"默认值"列是对各字段取值的描述说明，**不是一个名为 `defaultValue` 的生成字段**。`defaultValue` 仅在 LABEL_OPTIONS 等特定组件中合法存在，严禁跨组件迁移到 TABLE_BODY 的 `attributeJson` 中。


## TABLE_BODY_ORDER 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表序号区编码，随机uuid |
| structureType | String | 是 | TABLE_BODY_ORDER | 子结构组件类型-树列表序号区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个树列表中结构组件类型为树列表数据域(TABLE_BODY)的结构组件编码 |
| hiddenFlag | Boolean | 否 | true | 树列表序号区是否隐藏，默认值为true |
| separator | String | 否 | "-" | 序号分隔符 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | {"zh_CN": "序号", "en_US": "序号"} | 树列表序号区名称-多语言，默认是一个Map对象 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | 12 | 序号区标题字号，默认不生成 |
| styles.labelBold | Boolean | 否 | false | 序号区标题是否加粗，默认不生成 |
| styles.labelUnderline | Boolean | 否 | false | 序号区标题是否加下划线，默认不生成 |
| styles.labelItalic | Boolean | 否 | false | 序号区标题是否使用斜体，默认不生成 |
| styles.labelColor | String | 否 | - | 序号区标题颜色，默认不生成 |
| styles.fontSize | Number | 否 | 12 | 序号区序号字号，默认不生成 |
| styles.bold | Boolean | 否 | false | 序号区序号是否加粗，默认不生成 |
| styles.underline | Boolean | 否 | false | 序号区序号是否加下划线，默认不生成 |
| styles.italic | Boolean | 否 | false | 序号区序号是否使用斜体，默认不生成 |
| styles.color | String | 否 | - | 序号区序号颜色，默认不生成 |
| styles.columnBackgroundColor | String | 否 | - | 序号区列头背景颜色，默认不生成 |
| styles.lineCellBackgroundColor | String | 否 | - | 序号区列单元格背景颜色，默认不生成 |
| styles.width | Number | 否 | - | 序号区序号区宽度，单位px，默认不生成 |
| styles.styleCode | String | 否 | "default" | 序号区样式编码，默认样式的值为default |


## TABLE_LINE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 树列表行按钮区编码，随机uuid |
| structureType | String | 是 | TABLE_LINE_BUTTON_GROUP | 子结构组件类型-树列表行按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个树列表中结构组件类型为树列表数据域（TABLE_BODY）的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | {"en_US": "Action", "zh_CN": "操作"} | 树列表行按钮区名称-多语言，默认是一个Map对象 |
| maxCommandCount | Number | 否 | 3 | 最大显示按钮显示个数，默认值为3 |
| textAlign | String | 否 | left | 标题对齐方式，枚举值有跟随主题(default)、左对齐(left)、居中(center)、右对齐(right)，默认值为left |
| buttonHorizontalAlign | String | 否 | default | 按钮对齐方式：flex-start(居左), center(居中), flex-end(居右)、default(跟随主题) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | 14 | 行按钮区标题字号，默认不生成 |
| styles.labelBold | Boolean | 否 | false | 行按钮区标题是否加粗，默认不生成 |
| styles.labelItalic | Boolean | 否 | false | 行按钮区标题是否使用斜体，默认不生成 |
| styles.labelUnderline | Boolean | 否 | false | 行按钮区标题是否加下划线，默认不生成 |
| styles.color | String | 否 | - | 行按钮区按钮区标题颜色，默认不生成 |
| styles.columnBackgroundColor | String | 否 | - | 行按钮区列头背景颜色，默认不生成 |
| styles.lineCellBackgroundColor | String | 否 | - | 行按钮区列单元格背景颜色，默认不生成 |
| styles.width | Number | 否 | - | 行按钮区按钮区宽度，默认不生成 |
| styles.btnRowSpacing | Number | 否 | - | 行按钮区按钮横向间距，默认不生成 |
| styles.btnColSpacing | Number | 否 | - | 行按钮区按钮纵向间距，默认不生成 |
| styles.styleCode | String | 否 | "default" | 行按钮区样式编码，默认样式的值为default |


## 树列表完整示例
```json
[{"structureCode":"treeTableCodeXx","structureType":"TREE_TABLE","attributeJson":{"id":"code","parentId":"parentCode","expandIcon":"indeterminate_check_box-o","collapseIcon":"add-box-o","cascadeFlag":true,"isExpandedFlag":false,"lazyLoadingFlag":false,"childrenCountFlag":true,"title":{"en_US":"采购订单头","zh_CN":"采购订单头"},"titleHiddenFlag":true,"editMode":"inline","rowSelectionMode":"multiple","customPlaceholderFlag":false,"placeholder":{"zh_CN":"可模糊查询 字段1、字段2 字段","en_US":"Can fuzzy query field1、field2 field"},"tableAutoHeightFlag":false,"tableHeight":500,"maxHeightUnit":"pixel","queryParamCacheFlag":true,"showCustomizedCodeFlag":false,"showSearchCodeFlag":false,"refreshBtnFlag":true,"styles":[{"styleCode":"default","fontSize":14,"bold":true,"color":null,"backgroundColor":null,"border":false,"borderColor":null,"borderRadius":null,"borderWidth":null,"borderStyle":null,"borderVisibility":{"topFlag":false,"bottomFlag":false,"leftFlag":false,"rightFlag":false},"marginTop":null,"marginBottom":null,"marginLeft":null,"marginRight":null,"paddingTop":null,"paddingBottom":null,"paddingLeft":null,"paddingRight":null,"width":null,"height":null,"headerBackgroundColor":null}]}},{"structureCode":"tableFilterBarCodeXx","structureType":"TABLE_FILTER_BAR","parentStructureCode":"treeTableCodeXx","orderSeq":0,"attributeJson":{"columnCount":3}}{"structureCode":"tableButtonGroupCodeXx","structureType":"TABLE_BUTTON_GROUP","parentStructureCode":"treeTableCodeXx","orderSeq":0,"attributeJson":{"buttonHorizontalAlign":"default","maxButtonCount":4,"styles":[{"btnRowSpacing":null,"btnColSpacing":null,"styleCode":"default"}]}},{"structureCode":"tableBodyCodeXx","structureType":"TABLE_BODY","parentStructureCode":"treeTableCodeXx","orderSeq":0,"attributeJson":{"rowHeightAutoFlag":false,"customSortHiddenFlag":true,"virtualScrollFlag":false,"pageRenderFlag":true,"totalCountFlag":true,"pageSize":10,"maxPageSize":100,"pageSizeOptions":[10,20,50,100],"borderShowFlag":true,"defaultOrder":[{"orderSeq":0,"orderFieldCode":"id","orderDirection":"desc"}]}},{"structureCode":"tableBodyOrderCodeXx","structureType":"TABLE_BODY_ORDER","parentStructureCode":"tableBodyCodeXx","hiddenFlag":true,"separator":"-","orderSeq":0,"attributeJson":{"title":{"zh_CN":"序号","en_US":"序号"},"styles":[{"labelFontSize":12,"labelBold":false,"labelUnderline":false,"labelItalic":false,"labelColor":null,"fontSize":12,"bold":false,"underline":false,"italic":false,"color":null,"columnBackgroundColor":null,"lineCellBackgroundColor":null,"width":null,"styleCode":"default"}]}},{"structureCode":"tableLineButtonGroupCodeXx","structureType":"TABLE_LINE_BUTTON_GROUP","parentStructureCode":"tableBodyCodeXx","orderSeq":0,"attributeJson":{"title":{"en_US":"Action","zh_CN":"操作"},"maxCommandCount":3,"textAlign":"left","buttonHorizontalAlign":"left","styles":[{"labelFontSize":14,"labelBold":false,"labelItalic":false,"labelUnderline":false,"color":null,"columnBackgroundColor":null,"lineCellBackgroundColor":null,"width":null,"btnRowSpacing":null,"btnColSpacing":null,"styleCode":"default"}]}}]
```

## 决策检查点
- [ ] 树列表是否包含所有必须子组件(TABLE_QUERY_FORM、TABLE_FILTER_BAR、TABLE_BUTTON_GROUP、TABLE_LINE_BUTTON_GROUP、TABLE_BODY、TABLE_BODY_ORDER)
- [ ] 列表行按钮区 `TABLE_LINE_BUTTON_GROUP`父级组件 `parentStructureCode`必须是列表数据域 `TABLE_BODY`的结构组件编码
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用

# TIME_LINE 时间轴组件技能
**前置要求**：生成时间轴组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TIME_LINE |
| 技能名称 | 时间轴 |
| 触发关键词 | 时间轴 |


## 父子结构关系
时间轴组件的标准化结构必须包含四个核心模块。

| structureType | parent | 备注 |
| --- | --- | --- |
| TIME_LINE | 无 (根节点) | 时间轴主体，所有子组件的根节点 |
| TIME_LINE_BODY | TIME_LINE | 时间轴数据域 |
| TIME_LINE_BUTTON_GROUP | TIME_LINE | 时间轴行按钮区 |
| TIME_LINE_POINT | TIME_LINE_BODY | 轴点区 |


## TIME_LINE 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 时间轴编码，随机uuid |
| structureType | String | 是 | "TIME_LINE" | 根结构组件类型-时间轴，固定此值 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 时间轴名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | true | 时间轴标题是否隐藏 |
| showLabelFlag | Boolean | 否 | true | 显示字段名称 |
| defaultOrder | Array | 否 | - | 默认排序规则 |
| defaultOrder.orderSeq | Number | 否 | 0 | 排序字段的序号，默认从0开始 |
| defaultOrder.orderFieldCode | String | 否 | "id" | 排序字段的编码 |
| defaultOrder.orderDirection | String | 否 | "desc" | 排序方式，枚举有升序(asc)、降序(desc) |
| contentAdaptiveFlag | Boolean | 否 | true | 内容自适应 |
| pageRenderFlag | Boolean | 否 | true | 是否分页 |
| pageSize | Number | 否 | 10 | 单页数据量 |
| totalCountFlag | Boolean | 否 | true | 查询数据总数 |
| columnCount | Number | 否 | 3 | 当前列数，仅contentAdaptiveFlag为false时支持配置 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 时间轴标题颜色 |
| styles.backgroundColor | String | 否 | - | 时间轴背景颜色 |
| styles.border | Boolean | 否 | - | 是否显示边框 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 时间轴宽度 |
| styles.height | Number | 否 | - | 时间轴高度 |
| styles.icon | String | 否 | - | 时间轴图标 |
| styles.iconColor | String | 否 | - | 时间轴图标颜色 |
| styles.dotColor | String | 否 | - | 时间轴轴点颜色 |
| styles.dotIcon | String | 否 | - | 时间轴轴点图标 |
| styles.selectBgColorFlag | Boolean | 否 | - | 是否显示选中行背景色 |
| styles.currentActiveColor | String | 否 | - | 选中行背景色，仅selectBgColorFlag为true时支持配置 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## TIME_LINE_POINT 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 时间轴轴点区编码，随机uuid |
| structureType | String | 是 | "TIME_LINE_POINT" | 子结构组件类型-时间轴轴点区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个时间轴中结构组件类型为时间轴(TIME_LINE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |


## TIME_LINE_BODY 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 时间轴数据域编码，随机uuid |
| structureType | String | 是 | "TIME_LINE_BODY" | 子结构组件类型-时间轴数据域，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个时间轴中结构组件类型为时间轴(TIME_LINE)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |


## TIME_LINE_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 时间轴行按钮区编码，随机uuid |
| structureType | String | 是 | "TIME_LINE_BUTTON_GROUP" | 子结构组件类型-时间轴行按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个时间轴中结构组件类型为时间轴数据域（TIME_LINE_BODY）的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.width | Number | 否 | - | 按钮区宽度 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 时间轴完整示例
```json
[
  {
    "structureCode": "timelineCodeXx",
    "structureType": "TIME_LINE",
    "attributeJson": {
      "title": { "en_US": "采购订单头", "zh_CN": "采购订单头" },
      "titleHiddenFlag": true,
      "showLabelFlag": true,
      "defaultOrder": [
        { "orderSeq": 0, "orderFieldCode": "id", "orderDirection": "desc" }
      ],
      "contentAdaptiveFlag": true,
      "pageRenderFlag": true,
      "pageSize": 10,
      "totalCountFlag": true,
      "columnCount": 3,
      "styles": [
        {
          "fontSize": 14,
          "bold": true,
          "color": null,
          "backgroundColor": null,
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "icon": null,
          "iconColor": null,
          "currentActiveColor": null,
          "dotColor": null,
          "dotIcon": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "timelinePointCodeXx",
    "structureType": "TIME_LINE_POINT",
    "parentStructureCode": "timelineBodyCodeXx",
    "orderSeq": 0,
    "attributeJson": {}
  },
  {
    "structureCode": "timelineBodyCodeXx",
    "structureType": "TIME_LINE_BODY",
    "parentStructureCode": "timelineCodeXx",
    "orderSeq": 0,
    "attributeJson": {}
  },
  {
    "structureCode": "timeLineButtonGroupCodeXx",
    "structureType": "TIME_LINE_BUTTON_GROUP",
    "parentStructureCode": "timelineBodyCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "styles": [
        {
          "width": null,
          "btnRowSpacing": null,
          "btnColSpacing": null,
          "styleCode": "default"
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] 时间轴是否包含所有必须子组件(TIME_LINE_POINT、TIME_LINE_BODY、TIME_LINE_BUTTON_GROUP)
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用

# CARD 卡片组组件技能
**前置要求**：生成卡片组组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | CARD |
| 技能名称 | 卡片组 |
| 触发关键词 | 卡片组 |


## 父子结构关系
卡片组组件的标准化结构必须包含六个核心模块。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| CARD | 无 (根节点) | 是 | 卡片组的顶层主容器，作为整个卡片组所有子组件的统一根节点，起到整体包裹和布局的基础作用。 |
| TABLE_QUERY_FORM | CARD | 是 | 支持按关键字同时模糊匹配多个字段 |
| TABLE_FILTER_BAR | CARD | 是 | 具备多维度筛选功能的快捷操作栏，支持多个字段组合过滤。 |
| CARD_BUTTON_GROUP | CARD | 是 | 位于卡片组头部的操作按钮集中区域，可灵活配置如新增数据、导出数据、刷新页面等常用操作按钮，满足多样化的业务操作需求。 |
| CARD_BODY | CARD | 是 | 核心的数据展示区域，用于呈现卡片组所关联的数据主体内容，是用户获取信息的主要界面部分。 |
| CARD_CELL | CARD_BODY | 是 | 卡片组中的基础单元格组件，业务字段与行内按钮的直接包裹层，用于承载和展示具体的数据项，是构成卡片组数据展示的最小单元。禁止跳过，必须生成 |


## CARD 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组编码，随机uuid |
| structureType | String | 是 | "CARD" | 根结构组件类型-卡片组，固定此值 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 卡片组名称-多语言 |
| titleHiddenFlag | Boolean | 否 | false | 卡片组名称是否隐藏 |
| columnCount | Number | 否 | 4 | 当前列数 |
| cardLineHeight | Number | 否 | - | 卡片组行高 |
| rowSelectionMode | String | 否 | "multiple" | 卡片选择模式，枚举值有无(none)、单选框(single)、多选框(multiple) |
| enableQueryFieldFlag | Boolean | 否 | true | 是否启用查询域 |
| queryFieldStyle | String | 否 | "filterBar" | 查询域样式，枚举值有动态筛选(filterBar)、静态查询(professionalBar) |
| queryFieldWay | String | 否 | "FULLY_FUZZY" | 查询域比较符，枚举值有全模糊(FULLY_FUZZY)、全模糊忽略大小写(FULLY_FUZZY_CASE_IGNORE)，仅queryFieldStyle为filterBar时支持配置 |
| refreshBtnFlag | Boolean | 否 | true | 是否显示刷新按钮，默认值为true，仅queryFieldStyle为filterBar时支持配置 |
| defaultExpandedFlag | Boolean | 否 | false | 静态查询域是否默认展开字段，仅queryFieldStyle为professionalBar时支持配置 |
| baseExpandLines | Number | 否 | 1 | 静态查询域基础展开行数，仅queryFieldStyle为professionalBar时支持配置 |
| queryParamCacheFlag | Boolean | 否 | true | 是否缓存查询条件 |
| customPlaceholderFlag | Boolean | 否 | false | 是否自定义查询域占位提示文本 |
| placeholder | Object | 否 | - | 自定义占位提示文本-多语言。若未指定，按默认规则生成：'可模糊查询'+列表查询域（TABLE_QUERY_FORM）的所有字段名称（多个字段用顿号隔开）+'字段' |
| pageRenderFlag | Boolean | 否 | true | 是否分页标识 |
| totalCountFlag | Boolean | 否 | true | 是否查询数据总数 |
| pageSize | Number | 否 | 10 | 单页数据量 |
| defaultOrder | Array |  |  | 默认排序规则 |
| defaultOrder.orderSeq | Number | 否 | 0 | 排序字段的序号（默认从0开始） |
| defaultOrder.orderFieldCode | String | 否 | "id" | 排序字段的编码 |
| defaultOrder.orderDirection | String | 否 | "desc" | 排序方式（枚举：asc-升序，desc-降序） |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 卡片组标题颜色 |
| styles.backgroundColor | String | 否 | - | 卡片组背景颜色 |
| styles.icon | String | 否 | - | 卡片组图标 |
| styles.iconColor | String | 否 | - | 卡片组图标颜色 |
| styles.border | Boolean | 否 | - | 卡片组边框是否显示 |
| styles.borderColor | String | 否 | - | 卡片组边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 卡片组边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 卡片组描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 卡片组边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 卡片组顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 卡片组底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 卡片组左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 卡片组右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 卡片组外边距-上 |
| styles.marginBottom | Number | 否 | - | 卡片组外边距-下 |
| styles.marginLeft | Number | 否 | - | 卡片组外边距-左 |
| styles.marginRight | Number | 否 | - | 卡片组外边距-右 |
| styles.paddingTop | Number | 否 | - | 卡片组内边距-上 |
| styles.paddingBottom | Number | 否 | - | 卡片组内边距-下 |
| styles.paddingLeft | Number | 否 | - | 卡片组内边距-左 |
| styles.paddingRight | Number | 否 | - | 卡片组内边距-右 |
| styles.width | Number | 否 | - | 卡片组宽度 |
| styles.height | Number | 否 | - | 卡片组高度 |
| styles.rowGap | Number | 否 | - | 卡片行间距 |
| styles.colGap | Number | 否 | - | 卡片列间距 |
| styles.cardBackgroundColor | String | 否 | - | 卡片背景色 |
| styles.cardBorder | Boolean | 否 | - | 卡片边框是否显示 |
| styles.cardBorderColor | String | 否 | - | 卡片边框颜色，仅border为true时支持配置 |
| styles.cardBorderRadius | Number | 否 | - | 卡片边框圆角，仅border为true时支持配置 |
| styles.cardBorderWidth | Number | 否 | - | 卡片描边宽度，仅border为true时支持配置 |
| styles.cardBorderStyle | String | 否 | - | 卡片边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.cardBorderVisibility.topFlag | Boolean | 否 | - | 卡片顶部边框是否可见，仅border为true时支持配置 |
| styles.cardBorderVisibility.bottomFlag | Boolean | 否 | - | 卡片底部边框是否可见，仅border为true时支持配置 |
| styles.cardBorderVisibility.leftFlag | Boolean | 否 | - | 卡片左侧边框是否可见，仅border为true时支持配置 |
| styles.cardBorderVisibility.rightFlag | Boolean | 否 | - | 卡片右侧边框是否可见，仅border为true时支持配置 |
| styles.cardMarginTop | Number | 否 | - | 卡片外边距-上 |
| styles.cardMarginBottom | Number | 否 | - | 卡片外边距-下 |
| styles.cardMarginLeft | Number | 否 | - | 卡片外边距-左 |
| styles.cardMarginRight | Number | 否 | - | 卡片外边距-右 |
| styles.cardPaddingTop | Number | 否 | - | 卡片内边距-上 |
| styles.cardPaddingBottom | Number | 否 | - | 卡片内边距-下 |
| styles.cardPaddingLeft | Number | 否 | - | 卡片内边距-左 |
| styles.cardPaddingRight | Number | 否 | - | 卡片内边距-右 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## TABLE_QUERY_FORM 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组查询域编码，随机uuid |
| structureType | String | 是 | - | 子结构组件类型-卡片组查询域，固定为"TABLE_QUERY_FORM" |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个卡片组中结构组件类型为卡片组(CARD)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 排序序号，固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |


## TABLE_FILTER_BAR 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组筛选域编码，随机uuid |
| structureType | String | 是 | TABLE_FILTER_BAR | 子结构组件类型-卡片组筛选域，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个卡片组中结构组件类型为卡片组(CARD)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| columnCount | Number | 否 | 3 | 动态筛选字段显示个数，默认值为3 |


## CARD_BUTTON_GROUP 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组头按钮区编码，随机uuid |
| structureType | String | 是 | CARD_BUTTON_GROUP | 子结构组件类型-卡片组头按钮区，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个卡片组中结构组件类型为卡片组(CARD)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| buttonHorizontalAlign | String | 否 | "flex-end" | 按钮对齐方式，枚举值有居左(flex-start)、居中(center)、居右(flex-end) |
| maxButtonCount | Number | 否 | 4 | 列表头按钮区最大按钮显示个数，默认值为4 |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.btnRowSpacing | Number | 否 | - | 按钮横向间距 |
| styles.btnColSpacing | Number | 否 | - | 按钮纵向间距 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## CARD_BODY 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组数据域编码，随机uuid |
| structureType | String | 是 | CARD_BODY | 子结构组件类型-卡片组数据域，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个卡片组中结构组件类型为卡片组(CARD)的结构组件编码 |
| orderSeq | Number | 是 | 0 | 固定为0 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| rows | Number | 否 | 7 | 最大行数，默认为7，根据卡片单元格实际所占的行数动态扩展 |
| cols | Number | 否 | 4 | 最大列数，默认为4，除非用户明确指定 |


## CARD_CELL 网格填充机制与重绑定规则（必须遵守）
当生成卡片组时，必须确保其内部单元格（CARD_CELL）构成一个**完整且连续的网格（Grid）**。禁止出现逻辑上的网格空隙或留白。

1. **完整网格覆盖逻辑**：
    - **总空间核算**：卡片组可容纳的总单元格空间 = `CARD_BODY.attributeJson.rows` × `CARD_BODY.attributeJson.cols`。
    - **优先分配业务组件**：首先为下游识别到的每一个业务字段和按钮，在 `structures` 中派生出一个唯一的 `CARD_CELL`。
    - **强制填充空单元格（核心）**：若业务组件所占用的网格面积（所有单元格的 `colSpan` × `rowSpan` 之和）小于总网格面积，**必须生成额外的空单元格（不挂载组件）来填满剩余所有空隙**。确保最终生成的单元格集合能够像拼图一样占满 `rows * cols` 的矩形空间。
    - **禁止留白**：网格中间或末尾不允许出现未定义单元格的“逻辑真空区”。
2. **结构层派生要求**：
    - 每个 `CARD_CELL` 的 `parentStructureCode` 必须指向所属 `CARD_BODY`。
    - 每个单元格必须有唯一的 32 位 `structureCode`。
    - 其 `bindBusinessObjectCode` 必须与所属 `CARD` 保持一致。
3. **容量与排布属性计算（强约束）**：
    - **“一室一灯”原则**：每一个单元格内部至多承载一个基础组件（字段或按钮）。
    - **Grid 坐标连续性**：单元格的 `orderSeq` 必须反映其在网格中从左到右、从上到下的扫描顺序。
    - **1:1 强绑定与占位补全**：必须确保 `业务字段数 + 按钮数 + 补全的空单元格数` 能够完全覆盖定义的网格空间。
    - 卡片单元格默认 `colSpan = 4`。若单行单元格累加超过 `CARD_BODY.attributeJson.cols`，必须自动缩减或换行。

## CARD_CELL 配置生成规则
卡片组的字段一定是生成在卡片单元格(CARD_CELL)下的，且一个卡片单元格只允许生成一个字段基础组件，有多少个字段基础组件则生成多少个卡片单元格。卡片单元格默认占四列，如当前行所有单元格加起来已超过卡片组最大列数了则占满同一行剩余列数（可以小于四列），

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 卡片组单元格编码，随机uuid |
| structureType | String | 是 | CARD_CELL | 子结构组件类型-卡片组单元格，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码（必须生成），值为同一个卡片组中结构组件类型为卡片组数据域(CARD_BODY)的结构组件编码 |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| virtualFlag | Boolean | 是 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| align | String | 否 | "start" | 纵向对齐方式，枚举有顶部（start）、居中（center）、底部（end） |
| justify | String | 否 | "start" | 横向对齐方式，枚举有左对齐（start）、居中（center）、右对齐（end） |
| colSpan | Number | 否 | 4 | 跨列 |
| rowSpan | Number | 否 | 1 | 跨行 |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.backgroundColor | String | 否 | - | 单元格背景色 |
| styles.border | Boolean | 否 | false | 卡片单元格边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | false | 顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | false | 底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | false | 左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | false | 右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 单元格宽度 |
| styles.height | Number | 否 | - | 单元格高度 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 卡片组完整示例
```json
[
  {
    "structureCode": "cardCodeXx",
    "structureType": "CARD",
    "attributeJson": {
      "title": { "en_US": "采购订单头", "zh_CN": "采购订单头" },
      "titleHiddenFlag": true,
      "rowSelectionMode": "multiple",
      "customPlaceholderFlag": false,
      "placeholder": {
        "zh_CN": "可模糊查询 字段1、字段2 字段",
        "en_US": "Can fuzzy query field1、field2 field"
      },
      "queryParamCacheFlag": true,
      "showSearchCodeFlag": false,
      "styles": [
        {
          "fontSize": 14,
          "bold": true,
          "color": null,
          "backgroundColor": null,
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "icon": null,
          "iconColor": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "tableQueryFormCodeXx",
    "structureType": "TABLE_QUERY_FORM",
    "parentStructureCode": "cardCodeXx",
    "orderSeq": 0,
    "attributeJson": {}
  },
  {
    "structureCode": "cardButtonGroupCodeXx",
    "structureType": "CARD_BUTTON_GROUP",
    "parentStructureCode": "cardCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "buttonHorizontalAlign": "default",
      "maxButtonCount": 4,
      "styles": [
        { "btnRowSpacing": null, "btnColSpacing": null, "styleCode": "default" }
      ]
    }
  },
  {
    "structureCode": "tableFilterBarCodeXx",
    "structureType": "TABLE_FILTER_BAR",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": { "columnCount": 3 }
  },
  {
    "structureCode": "cardBodyCodeXx",
    "structureType": "CARD_BODY",
    "parentStructureCode": "cardCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "totalCountFlag": true,
      "pageSize": 10,
      "maxPageSize": 100,
      "pageSizeOptions": [10, 20, 50, 100],
      "defaultOrder": [
        { "orderSeq": 0, "orderFieldCode": "id", "orderDirection": "desc" }
      ]
    }
  },
  {
    "structureCode": "cardCellCodeXx",
    "structureType": "CARD_CELL",
    "parentStructureCode": "cardBodyCodeXx",
    "hiddenFlag": true,
    "orderSeq": 0,
    "attributeJson": {
      "align": "start",
      "justify": "start",
      "colSpan": 1,
      "rowSpan": 1,
      "styles": [
        {
          "backgroundColor": "#fff",
          "border": false,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": false,
            "bottomFlag": false,
            "leftFlag": false,
            "rightFlag": false
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "styleCode": "default"
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] 卡片组是否包含所有必须子组件(TABLE_QUERY_FORM、TABLE_FILTER_BAR、CARD_BUTTON_GROUP、CARD_BODY、CARD_CELL)
- [ ] layoutCode 是否有效引用
- [ ] bindBusinessObjectCode 是否有效引用
- [ ] 【网格完整性校验】：根据 CARD_BODY 的 rows 和 cols，确认生成的单元格总面积（Σ colSpan*rowSpan）是否完全填满了网格空间。中间是否存在未被单元格覆盖的“留白”区域。
- [ ] 检查是否存在字段或按钮直接挂在 `CARD_BODY` 下的情况。若是，必须确认已成功触发补全机制，自动派生了 `CARD_CELL` 并完成了基础组件 `structureCode` 的重定向重绑定。

# SINGLE_CARD 单卡片技能
**前置要求**：生成单卡片前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | SINGLE_CARD |
| 技能名称 | 单卡片 |
| 触发关键词 | 单卡片、卡片、SINGLE_CARD |


## 父子结构关系
单卡片的标准化结构必须包含以下核心模块：单卡片容器(SINGLE_CARD)作为根节点，其下可包含多个单卡片单元格(SINGLE_CARD_CELL)。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| SINGLE_CARD | 无 (根节点) | 是 | 单卡片容器，定义卡片的基本结构和整体样式 |
| SINGLE_CARD_CELL | SINGLE_CARD | 是 | 单卡片单元格，卡片内部的子元素，可通过colSpan和rowSpan实现跨行跨列 |


## SINGLE_CARD 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 组件唯一标识码 |
| structureType | String | 是 | - | 固定值：SINGLE_CARD |
| bindBusinessObjectCode | String | 是 | - | 根据业务描述匹配到合适的业务对象，同一个结构组件绑定业务对象必须一致 |
| orderSeq | Number | 否 | - | 在同级组件中的排序序号 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 卡片名称配置对象 |
| titleHiddenFlag | Boolean | 否 | false | 卡片名称隐藏标识 |
| align | String/null | 否 | start | 纵向对齐方式：start/center/end/null |
| justify | String/null | 否 | start | 横向对齐方式：start/center/end/null |
| useColonFlag | Boolean/String/null | 否 | default | 字段标签使用冒号 |
| labelLayout | String/null | 否 | horizontal | 字段标签布局：default/horizontalLeft/horizontalRight/horizontalCenter/horizontal/vertical/placeholder/float/none/null |
| textOverflow | String/null | 否 | default | 字段值超长显示：default/overflow/wrap/null |
| rows | Number | 否 | 1 | 行数 |
| cols | Number | 否 | 1 | 列数 |
| 样式属性字段 |  |  | 所有样式属性字段默认不生成 |  |
| styles[].styleCode | String | 否 | - | 样式编码 |
| styles[].fontSize | Number | 否 | 16px | 字体大小 |
| styles[].bold | Boolean | 否 | true | 加粗 |
| styles[].color | String | 否 | #000000 85% | 字体颜色 |
| styles[].backgroundColor | String | 否 | - | 背景色 |
| styles[].icon | String | 否 | - | 卡片组件图标 |
| styles[].iconColor | String | 否 | - | 卡片组件图标颜色 |
| styles[].border | Boolean | 否 | false | 卡片有无边框 |
| styles[].borderColor | String | 否 | #000000 10% | 卡片边框颜色 |
| styles[].borderRadius | Number | 否 | 2px | 卡片边框圆角 |
| styles[].borderWidth | Number | 否 | 1px | 卡片边框宽度 |
| styles[].borderStyle | String | 否 | solid | 卡片边框类型：solid/dashed/dotted/null |
| styles[].borderVisibility | Object | 否 | - | 卡片边框可见性（topFlag/bottomFlag/leftFlag/rightFlag） |
| styles[].width | Number | 否 | - | 宽度 |
| styles[].height | Number | 否 | - | 高度 |
| styles[].paddingTop | Number | 否 | - | 卡片内边距-上 |
| styles[].paddingRight | Number | 否 | - | 卡片内边距-右 |
| styles[].paddingBottom | Number | 否 | - | 卡片内边距-下 |
| styles[].paddingLeft | Number | 否 | - | 卡片内边距-左 |
| styles[].marginTop | Number | 否 | - | 卡片外边距-上 |
| styles[].marginRight | Number | 否 | - | 卡片外边距-右 |
| styles[].marginBottom | Number | 否 | - | 卡片外边距-下 |
| styles[].marginLeft | Number | 否 | - | 卡片外边距-左 |


## SINGLE_CARD_CELL 网格填充机制与重绑定规则（必须遵守）
当生成单卡片时，必须确保其内部单元格（SINGLE_CARD_CELL）构成一个**完整且连续的网格（Grid）**。禁止出现逻辑上的网格空隙或留白。

1. **完整网格覆盖逻辑**：
    - **总空间核算**：单卡片可容纳的总单元格空间 = `attributeJson.rows` × `attributeJson.cols`。
    - **优先分配业务组件**：首先为下游识别到的每一个业务字段和按钮，在 `structures` 中派生出一个唯一的 `SINGLE_CARD_CELL`。
    - **强制填充空单元格（核心）**：若业务组件所占用的网格面积（所有单元格的 `colSpan` × `rowSpan` 之和）小于总网格面积，**必须生成额外的空单元格（不挂载组件）来填满剩余所有空隙**。确保最终生成的单元格集合能够像拼图一样占满 `rows * cols` 的矩形空间。
    - **禁止留白**：网格中间或末尾不允许出现未定义单元格的“逻辑真空区”。
2. **结构层派生要求**：
    - 每个 `SINGLE_CARD_CELL` 的 `parentStructureCode` 必须指向所属 `SINGLE_CARD`。
    - 每个单元格必须有唯一的 32 位 `structureCode`。
    - 其 `bindBusinessObjectCode` 必须与所属 `SINGLE_CARD` 保持一致。
3. **容量与排布属性计算（强约束）**：
    - **“一室一灯”原则**：每一个单元格内部至多承载一个基础组件（字段或按钮）。
    - **Grid 坐标连续性**：单元格的 `orderSeq` 必须反映其在网格中从左到右、从上到下的扫描顺序。
    - **1:1 强绑定与占位补全**：必须确保 `业务字段数 + 按钮数 + 补全的空单元格数` 能够完全覆盖定义的网格空间。不允许多个字段共用一个CELL。
    - 卡片单元格默认 `colSpan = 1`。若单行单元格累加超过 `cols`，必须自动换行。

## SINGLE_CARD_CELL 配置生成规则
**⚠️***********_**结构重绑定隔离规则（必须遵守）：**__** 卡片组内的字段和按钮组件必须生成在卡片单元格（**_`SINGLE_CARD_CELL`_**）下。一个单元格可以保持为空（不挂载任何组件），**_*******但一个单元格绝不允许同时承载多个基础组件**。如果有多个基础组件，必须通过隐式补全机制为它们分别派生各自独立的 `SINGLE_CARD_CELL` 进行 1:1 绑定。卡片单元格默认占四列，如当前行所有单元格加起来已超过卡片组最大列数了则占满同一行剩余列数（可以小于四列），

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 组件唯一标识码 |
| structureType | String | 是 | - | 固定值：SINGLE_CARD_CELL |
| parentStructureCode | String | 是 | - | 父组件SINGLE_CARD的structureCode |
| orderSeq | Number | 否 | - | 在同级组件中的排序序号 |
| 基础属性字段 |  |  |  |  |
| align | String | 否 | start | 纵向对齐方式：start/center/end |
| justify | String | 否 | start | 横向对齐方式：start/center/end |
| colSpan | Number | 否 | 1 | 最大跨越列数 |
| rowSpan | Number | 否 | 1 | 最大跨越行数 |
| 样式属性字段 |  |  | 所有样式属性字段默认不生成 |  |
| styles[].styleCode | String | 否 | - | 样式编码 |
| styles[].backgroundColor | String | 否 | - | 背景色 |
| styles[].border | Boolean | 否 | false | 有无边框 |
| styles[].borderColor | String | 否 | #000000 10% | 边框颜色 |
| styles[].borderRadius | Number | 否 | 2px | 边框圆角 |
| styles[].borderWidth | Number | 否 | 1px | 边框宽度 |
| styles[].borderVisibility | Object | 否 | - | 边框可见性（topFlag/bottomFlag/leftFlag/rightFlag） |
| styles[].borderStyle | String | 否 | solid | 边框类型：solid/dashed/dotted/null |
| styles[].width | Number | 否 | - | 宽度 |
| styles[].height | Number | 否 | - | 高度 |
| styles[].marginTop | Number | 否 | - | 外边距-上 |
| styles[].marginRight | Number | 否 | - | 外边距-右 |
| styles[].marginBottom | Number | 否 | - | 外边距-下 |
| styles[].marginLeft | Number | 否 | - | 外边距-左 |
| styles[].paddingTop | Number | 否 | - | 内边距-上 |
| styles[].paddingRight | Number | 否 | - | 内边距-右 |
| styles[].paddingBottom | Number | 否 | - | 内边距-下 |
| styles[].paddingLeft | Number | 否 | - | 内边距-左 |


## 单卡片完整示例
```json
[
  {
    "structureCode": "card001",
    "structureType": "SINGLE_CARD",
    "parentStructureCode": null,
    "bindBusinessObjectCode": "xxx",
    "orderSeq": 1,
    "attributeJson": {
      "title": { "zh_CN": "基础信息" },
      "titleHiddenFlag": false,
      "align": "center",
      "justify": "center",
      "useColonFlag": true,
      "labelLayout": "horizontal",
      "textOverflow": "wrap",
      "rows": 2,
      "cols": 3,
      "styles": [
        {
          "styleCode": "defaultStyle",
          "fontSize": 16,
          "bold": true,
          "color": "#000000 85%",
          "backgroundColor": "#ffffff",
          "border": true,
          "borderColor": "#000000 10%",
          "borderRadius": 4,
          "borderWidth": 1,
          "borderStyle": "solid",
          "borderVisibility": {
            "topFlag": true,
            "bottomFlag": true,
            "leftFlag": true,
            "rightFlag": true
          },
          "paddingTop": 12,
          "paddingRight": 16,
          "paddingBottom": 12,
          "paddingLeft": 16
        }
      ]
    }
  },
  {
    "structureCode": "card001_cell001",
    "structureType": "SINGLE_CARD_CELL",
    "parentStructureCode": "card001",
    "orderSeq": 1,
    "attributeJson": {
      "align": "start",
      "justify": "start",
      "colSpan": 1,
      "rowSpan": 1
    }
  },
  {
    "structureCode": "card001_cell002",
    "structureType": "SINGLE_CARD_CELL",
    "parentStructureCode": "card001",
    "orderSeq": 2,
    "attributeJson": {
      "align": "center",
      "justify": "center",
      "colSpan": 2,
      "rowSpan": 1,
      "styles": [{ "backgroundColor": "#f5f5f5" }]
    }
  }
]
```

## 决策检查点
- [ ] 是否包含SINGLE_CARD根节点
- [ ] 子组件SINGLE_CARD_CELL的parentStructureCode是否正确关联到父组件的structureCode
- [ ] 如果单卡片内没有任何单元格，是否跳过该卡片的生成或只生成空卡片容器
- [ ] 【网格完整性校验】：根据 SINGLE_CARD 的 rows 和 cols，确认生成的单元格总面积（Σ colSpan*rowSpan）是否完全填满了网格空间。中间是否存在未被单元格覆盖的“留白”区域。
- [ ] 【CELL数量校验】：确认生成的 SINGLE_CARD_CELL 数量是否足以承载所有字段和按钮，且包含必要的空占位单元格。
- [ ] 【单元格独占性校验】：检查所有属于当前卡片的下属组件（字段、按钮），确认它们引用的 SINGLE_CARD_CELL 的 structureCode 互不相同。没有任何一个单元格编码被重复重定向绑定，确保不存在“一格多组件”的情况。
- [ ] colSpan和rowSpan值是否不超过父卡片定义的cols和rows总数

# NAVIGATION 导航组件技能
**前置要求**：生成导航组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | NAVIGATION |
| 技能名称 | 导航组件 |
| 触发关键词 | 导航 |
| 补充说明 | 一个页面中只能有一个导航组件，如果已经生成了导航组件则跳过 |


## NAVIGATION 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 导航唯一标识编码，通常为随机UUID |
| structureType | String | 是 | "NAVIGATION" | 结构组件类型-导航，固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 导航名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | true | 导航名称是否隐藏 |
| position | String | 否 | "right" | 导航位置，枚举值：left（居左），right（居右） |
| marginTop | Number | 否 | 8 | 导航距离顶部距离 |
| menuItems | Array | 否 | - | 导航菜单项数组，为页面所有除导航外的根容器组件和结构组件。不论这些组件是否在导航中显示，都必须生成对应的导航项 |
| menuItems.code | String | 否 | - | 根容器组件或根结构组件的编码 |
| menuItems.forbiddenFlag | Boolean | 否 | false | 是否禁止在导航中显示。默认为false，如果用户明确说明该组件不在导航中显示，则将此值设为true |
| menuItems.title | Object | 否 | - | 默认为根容器组件或根结构组件的标题-多语言，默认是一个Map对象 |
| menuItems.title.en_US | String | 否 | - | 英文标题 |
| menuItems.title.zh_CN | String | 否 | - | 中文标题 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles | Array | 否 | - | 样式配置数组 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | true | 标题是否加粗 |
| styles.color | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 背景色 |
| styles.border | Boolean | 否 | false | 边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | "solid" | 边框类型，枚举值：solid（实线）、dashed（虚线）、dotted（点缀线），仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | false | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | false | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | false | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | false | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 宽度 |
| styles.height | Number | 否 | - | 高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 导航完整示例
```json
{
  "structureCode": "xxNavbar",
  "structureType": "NAVIGATION",
  "attributeJson": {
    "title": { "en_US": "Navbar", "zh_CN": "导航" },
    "titleHiddenFlag": true,
    "position": "right",
    "marginTop": 8,
    "menuItems": [
      {
        "forbiddenFlag": false,
        "title": { "en_US": "Structural Component 1", "zh_CN": "结构组件1" },
        "code": "ab321187-b94c-43b2-9972-fb1500fc5272"
      }
    ],
    "styles": [
      {
        "fontSize": null,
        "bold": true,
        "color": null,
        "backgroundColor": null,
        "border": false,
        "borderColor": null,
        "borderRadius": null,
        "borderWidth": null,
        "borderStyle": null,
        "borderVisibility": {
          "topFlag": false,
          "bottomFlag": false,
          "leftFlag": false,
          "rightFlag": false
        },
        "marginTop": null,
        "marginBottom": null,
        "marginLeft": null,
        "marginRight": null,
        "paddingTop": null,
        "paddingBottom": null,
        "paddingLeft": null,
        "paddingRight": null,
        "width": null,
        "height": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] 必须等所有容器组件和结构组件生成完之后才生成导航组件，导航组件需要引用其他容器组件和结构组件的编码和名称
- [ ] layoutCode 是否有效引用

# STATIC_DIVIDER 分割线组件技能
**前置要求**：生成分割线组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | STATIC_DIVIDER |
| 技能名称 | 分割线组件 |
| 触发关键词 | 分割线 |


## STATIC_DIVIDER 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 分割线唯一标识编码 |
| structureType | String | 是 | "STATIC_DIVIDER" | 结构组件类型-分割线，固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 分割线标题-多语言，默认是一个Map对象 |
| title.en_US | String | 否 | - | 英文标题 |
| title.zh_CN | String | 否 | - | 中文标题 |
| titleHiddenFlag | Boolean | 否 | true | 分割线名称是否隐藏 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.lineStyle | String | 否 | "type1" | 分割线线段样式类型，枚举值：type1、type2、type3、type4、type5、type6、type7、type8 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 标题颜色 |
| styles.horizontalAlign | String | 否 | "left" | 标题水平对齐方式，枚举值：左对齐(left)、居中(center)、右对齐(right) |
| styles.verticalAlign | String | 否 | "top" | 标题垂直对齐方式，枚举值：顶部(top)、居中(center)、底部(bottom) |
| styles.lineWidth | Number | 否 | - | 分割线宽度 |
| styles.lineColor | String | 否 | - | 分割线颜色 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 分割线完整示例
```json
{
  "structureCode": "xxDivider",
  "structureType": "STATIC_DIVIDER",
  "attributeJson": {
    "title": { "en_US": "Division Line", "zh_CN": "分割线" },
    "titleHiddenFlag": true,
    "styles": [
      {
        "lineStyle": "type1",
        "fontSize": 14,
        "bold": true,
        "color": "#000000d9",
        "horizontalAlign": "left",
        "verticalAlign": "middle",
        "lineWidth": 1,
        "lineColor": "#0000000f",
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] layoutCode 是否有效引用

# STATIC_ALERT 静态提示组件技能
**前置要求**：生成静态提示组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | STATIC_ALERT |
| 技能名称 | 静态提示 |
| 触发关键词 | 静态提示 |


## STATIC_ALERT 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 静态提示唯一标识编码，通常为随机UUID |
| structureType | String | 是 | "STATIC_ALERT" | 结构组件类型-静态提示，固定此值 |
| `基础属性字段` |  |  |  |  |
| content | Object | 否 | - | 静态提示内容，根据multiLanguageType不同，结构不同 |
| content.promptKey | String | 否 | - | 多语言模板代码，仅multiLanguageType为"template"时存在 |
| content.promptCode | String | 否 | - | 多语言模板代码，仅multiLanguageType为"template"时存在 |
| content.zh_CN | String | 否 | - | 中文内容 |
| content.en_US | String | 否 | - | 英文内容 |
| multiLanguageType | String | 否 | "custom" | 静态提示内容多语言类型，枚举值：custom（自定义）、template（模板） |
| supportCloseFlag | Boolean | 否 | true | 静态提示内容是否支持关闭 |
| title | Object | 否 | - | 静态提示名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | true | 静态提示名称是否隐藏 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否下划线 |
| styles.labelItalic | Boolean | 否 | - | 标题是否斜体 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 背景色 |
| styles.alertType | String | 否 | - | 静态提示类型，枚举值：success（成功）、info（通知）、warning（警告）、error（失败） |
| styles.icon | String | 否 | - | 静态提示图标 |
| styles.iconColor | String | 否 | - | 静态提示图标颜色 |
| styles.border | Boolean | 否 | - | 边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值：solid（实线）、dashed（虚线）、dotted（点缀线），仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 宽度 |
| styles.height | Number | 否 | - | 高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 静态提示完整示例
```json
{
  "structures": [
    {
      "structureCode": "xxAlert",
      "structureType": "STATIC_ALERT",
      "attributeJson": {
        "content": { "zh_CN": "<p>这里是提示内容</p>", "en_US": "" },
        "multiLanguageType": "custom",
        "supportCloseFlag": true,
        "title": { "en_US": "Alert", "zh_CN": "静态提示" },
        "titleHiddenFlag": true,
        "styles": [
          {
            "fontSize": 12,
            "labelBold": false,
            "labelUnderline": false,
            "labelItalic": false,
            "labelColor": null,
            "backgroundColor": null,
            "alertType": "info",
            "icon": null,
            "iconColor": null,
            "border": false,
            "borderColor": null,
            "borderRadius": null,
            "borderWidth": null,
            "borderStyle": null,
            "borderVisibility": {
              "topFlag": false,
              "bottomFlag": false,
              "leftFlag": false,
              "rightFlag": false
            },
            "marginTop": null,
            "marginBottom": null,
            "marginLeft": null,
            "marginRight": null,
            "paddingTop": null,
            "paddingBottom": null,
            "paddingLeft": null,
            "paddingRight": null,
            "width": null,
            "height": null,
            "styleCode": "default"
          }
        ]
      }
    }
  ]
}
```

## 决策检查点
- [ ] layoutCode 是否有效引用

# STATIC_RICH_TEXT 图文展示组件技能
**前置要求**：生成图文展示组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | STATIC_RICH_TEXT |
| 技能名称 | 图文展示组件 |
| 触发关键词 | 图文展示 |


## STATIC_RICH_TEXT 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 图文展示编码，随机uuid |
| structureType | String | 是 | "STATIC_RICH_TEXT" | 结构组件类型-图文展示，固定此值 |
| `基础属性字段` |  |  |  |  |
| content | Array/Object | 是 | - | 图文展示内容，不开启多语言时为对象数组例如 [{"insert": "这里是内容\n"}]，开启时为Map对象例如{"zh_CN": "这里是内容","en_US": "这里是内容"} |
| multiLanguageFlag | Boolean | 否 | false | 图文展示内容是否开启多语言，默认为false |
| title | Object | 否 | - | 图文展示名称-多语言，默认是一个Map对象 |
| titleHiddenFlag | Boolean | 否 | true | 图文展示名称是否隐藏，默认true |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | false | 标题是否加粗 |
| styles.color | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 背景色 |
| styles.border | Boolean | 否 | false | 边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | "solid" | 边框类型，枚举值有实线(solid)、虚线(dashed)、点缀线(dotted)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | false | 顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | false | 底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | false | 左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | false | 右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 宽度 |
| styles.height | Number | 否 | - | 高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 图文展示完整示例
```json
{
  "structureCode": "xxRichText",
  "structureType": "STATIC_RICH_TEXT",
  "attributeJson": {
    "content": [{ "insert": "这里是内容\n" }],
    "multiLanguageFlag": false,
    "title": { "en_US": "Graphic And Text Display", "zh_CN": "图文展示" },
    "titleHiddenFlag": true,
    "styles": [
      {
        "fontSize": null,
        "bold": false,
        "color": null,
        "backgroundColor": null,
        "border": false,
        "borderColor": null,
        "borderRadius": null,
        "borderWidth": null,
        "borderStyle": null,
        "borderVisibility": {
          "topFlag": false,
          "bottomFlag": false,
          "leftFlag": false,
          "rightFlag": false
        },
        "marginTop": null,
        "marginBottom": null,
        "marginLeft": null,
        "marginRight": null,
        "paddingTop": null,
        "paddingBottom": null,
        "paddingLeft": null,
        "paddingRight": null,
        "width": null,
        "height": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] layoutCode 是否有效引用

# LABEL_OPTIONS 标签组组件技能
**前置要求**：生成标签组组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | LABEL_OPTIONS |
| 技能名称 | 标签组 |
| 触发关键词 | 标签组 |


## LABEL_OPTIONS 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 标签组编码，随机UUID |
| structureType | String | 是 | "LABEL_OPTIONS" | 结构组件类型-标签组，固定值 |
| `基础属性字段` |  |  |  |  |
| layoutPosition | String | 否 | "top" | 标签组布局，枚举值：top（顶部）、left（左垂直） |
| title | Object | 否 | {"en_US":"Label Group","zh_CN":"标签组"} | 标题名称-多语言 |
| titleHiddenFlag | Boolean | 否 | true | 标题是否隐藏 |
| textAlign | String | 否 | "center" | 标签组名称位置，枚举值：left（左对齐）、center（居中）、right（右对齐） |
| defaultValue | Any | 否 | - | 标签组默认值 |
| contentType | String | 否 | "fixedValue" | 标签组内容类型，枚举值：fixedValue（固定值）、API（值集） |
| content | Array | 否 | - | 标签组内容数组，仅contentType为fixedValue时存在 |
| content[].key | String | 是 | - | 标签组选项key，唯一标识 |
| content[].optionCode | String | 是 | - | 标签组选项代码 |
| content[].optionName | Object | 是 | - | 标签组选项名称-多语言 |
| content[].defaultOptionFlag | Boolean | 否 | false | 是否默认选项 |
| lookupData | Object | 否 | - | 值集配置，仅contentType为API时存在 |
| lookupData.textField | String | 否 | "meaning" | 值集文本字段 |
| lookupData.valueField | String | 否 | "value" | 值集值字段 |
| lookupData.lookupCode | String | 是 | - | 值集代码 |
| lookupData.lovTypeCode | String | 否 | "IDP" | 值集类型，枚举值：IDP（独立值集）、URL（URL值集）、SQL（SQL值集） |
| lookupData.lookupName | String | 否 | - | 值集名称 |
| lookupData.routeName | String | 否 | "" | 值集路由 |
| lookupData.cacheFlag | Boolean | 否 | true | 值集缓存 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 背景色 |
| styles.border | Boolean | 否 | - | 边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值：solid（实线）、dashed（虚线）、dotted（点缀线），仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 宽度 |
| styles.height | Number | 否 | - | 高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 标签组完整示例
```json
{
  "structures": [
    {
      "structureCode": "xxLabelGroup",
      "structureType": "LABEL_OPTIONS",
      "layoutPosition": "top",
      "title": { "en_US": "Label Group", "zh_CN": "标签组" },
      "titleHiddenFlag": true,
      "textAlign": "center",
      "defaultValue": null,
      "contentType": "fixedValue",
      "content": [
        {
          "key": "1",
          "optionCode": "1",
          "optionName": { "en_US": "Label Group 1", "zh_CN": "标签组 1" },
          "defaultOptionFlag": false
        }
      ],
      "styles": [
        {
          "styleCode": "default",
          "fontSize": null,
          "bold": null,
          "color": null,
          "backgroundColor": null,
          "border": null,
          "borderColor": null,
          "borderRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": null,
            "bottomFlag": null,
            "leftFlag": null,
            "rightFlag": null
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null
        }
      ]
    }
  ]
}
```

## 决策检查点
- [ ] content 和 lookupData 任意一个必须有值，且两者不能同时存在
- [ ] layoutCode 是否有效引用

# CAROUSEL 轮播图组件技能
**前置要求**：生成轮播图组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | CAROUSEL |
| 技能名称 | 轮播图 |
| 触发关键词 | 轮播图 |


## 父子结构关系
一个轮播图对应多个轮播项，若无明确数量，默认只生成1个轮播项

| structureType | path | parent | 备注 |
| --- | --- | --- | --- |
| CAROUSEL | root | - | 轮播图主体 |
| CAROUSEL_ITEM | - | CAROUSEL | 轮播项 |


## CAROUSEL 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 轮播图组件编码 |
| structureType | String | 是 | "CAROUSEL" | 轮播图组件，固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 否 | - | 轮播图标题-多语言 |
| titleHiddenFlag | Boolean | 否 | false | 标题是否隐藏 |
| direction | String | 否 | "x" | 轮播方向，枚举值：x=水平，y=垂直 |
| animation | String | 否 | "slide" | 轮播动画，枚举值：slide-滑动，fade-渐变 |
| showIndicator | Boolean | 否 | true | 是否显示指示器 |
| autoplay | Boolean | 否 | true | 是否自动轮播 |
| interval | Number | 否 | 5000 | 轮播间隔，单位为ms |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 列表标题颜色 |
| styles.backgroundColor | String | 否 | - | 列表背景颜色 |
| styles.border | Boolean | 否 | - | 列表边框是否显示 |
| styles.borderColor | String | 否 | - | 边框颜色，仅border为true时支持配置 |
| styles.borderRadius | Number | 否 | - | 边框圆角，仅border为true时支持配置 |
| styles.imageRadius | Number | 否 | - | 轮播图圆角，仅border为true时支持配置 |
| styles.borderWidth | Number | 否 | - | 描边宽度，仅border为true时支持配置 |
| styles.borderStyle | String | 否 | - | 边框类型，枚举值：solid(实线)、dashed(虚线)、dotted(点缀线)，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | - | 顶部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | - | 底部边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.leftFlag | Boolean | 否 | - | 左侧边框是否可见，仅border为true时支持配置 |
| styles.borderVisibility.rightFlag | Boolean | 否 | - | 右侧边框是否可见，仅border为true时支持配置 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.paddingTop | Number | 否 | - | 内边距-上 |
| styles.paddingBottom | Number | 否 | - | 内边距-下 |
| styles.paddingLeft | Number | 否 | - | 内边距-左 |
| styles.paddingRight | Number | 否 | - | 内边距-右 |
| styles.width | Number | 否 | - | 列表宽度 |
| styles.height | Number | 否 | - | 列表高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## CAROUSEL_ITEM 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 轮播项编码 |
| structureType | String | 是 | "CAROUSEL_ITEM" | 子结构组件类型-轮播项，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，值为同一个轮播图中根结构组件编码 |
| orderSeq | Number | 是 | 0 | 在同一个轮播图下从0递增 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 轮播项名称-多语言 |
| pictureAssignment | String | 否 | "url" | 图片上传模式，枚举值有本地(local)、URL图片地址(url) |
| storageCode | String | 否 | - | 存储编码 |
| bucketName | String | 否 | "public" | 桶名，默认为public |
| storageDirectory | String | 否 | - | 上传目录 |
| uploadPicture.url | String | 否 | - | 本地上传图片的URL地址，仅当pictureAssignment为local时生效 |
| uploadPicture.fileName | String | 否 | - | 本地上传图片的文件名，仅当pictureAssignment为local时生效 |
| pictureUrl | String | 否 | - | URL图片地址，仅当pictureAssignment为url时生效 |
| fillMode | String | 是 | "fill" | 图片填充方案，枚举值有 fill-填充、adapt-适应、stretch-拉伸 |


## 轮播图完整示例
```json
[
  {
    "structureCode": "CarouselXx",
    "structureType": "CAROUSEL",
    "attributeJson": {
      "title": { "en_US": "Carousel", "zh_CN": "轮播图" },
      "titleHiddenFlag": false,
      "direction": "x",
      "animation": "slide",
      "showIndicator": true,
      "autoplay": true,
      "interval": 5000,
      "styles": [
        {
          "fontSize": null,
          "bold": null,
          "color": null,
          "backgroundColor": null,
          "border": null,
          "borderColor": null,
          "borderRadius": null,
          "imageRadius": null,
          "borderWidth": null,
          "borderStyle": null,
          "borderVisibility": {
            "topFlag": null,
            "bottomFlag": null,
            "leftFlag": null,
            "rightFlag": null
          },
          "marginTop": null,
          "marginBottom": null,
          "marginLeft": null,
          "marginRight": null,
          "paddingTop": null,
          "paddingBottom": null,
          "paddingLeft": null,
          "paddingRight": null,
          "width": null,
          "height": null,
          "styleCode": "default"
        }
      ]
    }
  },
  {
    "structureCode": "carouselItemXx",
    "structureType": "CAROUSEL_ITEM",
    "parentStructureCode": "CarouselXx",
    "orderSeq": 0,
    "attributeJson": {
      "label": { "en_US": "Carousel Item 1", "zh_CN": "轮播项 1" },
      "pictureAssignment": "url",
      "storageCode": null,
      "bucketName": "public",
      "storageDirectory": null,
      "uploadPicture": {
        "url": "https://hzerodevoss.saas.hand-china.com/hz-public/0/FEIDA-DEFAULT/7d1d904bfb7c48138cecb8ba60ad85b4%4069c4177f19dcd3a8bfe83f529a3e3a3d.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=EZJ7QO87G8P1ZJ5MC9F9%2F20260410%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260410T025136Z&X-Amz-Expires=300&X-Amz-SignedHeaders=host&X-Amz-Signature=a0969b611390b3cc247169e6805cff1a9f58ddbb85b9e188f65fcc3dfdfef395#__url=https://hzerodevoss.saas.hand-china.com/hz-public/0/FEIDA-DEFAULT/7d1d904bfb7c48138cecb8ba60ad85b4@69c4177f19dcd3a8bfe83f529a3e3a3d.jpeg",
        "fileName": "69c4177f19dcd3a8bfe83f529a3e3a3d.jpeg"
      },
      "pictureUrl": "https://hzerodevoss.saas.hand-china.com/hz-public/0/FEIDA-DEFAULT/7d1d904bfb7c48138cecb8ba60ad85b4%4069c4177f19dcd3a8bfe83f529a3e3a3d.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=EZJ7QO87G8P1ZJ5MC9F9%2F20260410%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260410T025136Z&X-Amz-Expires=300&X-Amz-SignedHeaders=host&X-Amz-Signature=a0969b611390b3cc247169e6805cff1a9f58ddbb85b9e188f65fcc3dfdfef395#__url=https://hzerodevoss.saas.hand-china.com/hz-public/0/FEIDA-DEFAULT/7d1d904bfb7c48138cecb8ba60ad85b4@69c4177f19dcd3a8bfe83f529a3e3a3d.jpeg",
      "fillMode": "fill"
    }
  }
]
```

## 决策检查点
- [ ] 轮播图至少要生成一个轮播项
- [ ] 轮播项的 parentStructureCode 是否指向轮播图
- [ ] 轮播项 orderSeq 是否从0递增
- [ ] layoutCode 是否有效引用

# CUSTOM_COMPONENT 自定义组件技能
**前置要求**：生成自定义组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | CUSTOM_COMPONENT |
| 技能名称 | 自定义组件 |
| 触发关键词 | 自定义组件 |
| 技能描述 | 从**已生成的自定义组件数据**中选择正确的自定义组件，根据structureCode匹配，使用对应的customComponentCode，title使用customComponentName，remoteEntryUrl使用 uploadFileEntryUrl |




## 状态判断
1. **状态判定与复用**：从**已生成的自定义组件数据**中选择正确的自定义组件，根据structureCode匹配对应自定义组件数据的 `status` 字段。如果该字段为 `MODIFY`，则必须输出 `status: "MODIFY"`。
2. **入参对比与保留（严格遵守）**：对于 `status: "MODIFY"` 的自定义组件，必须对比前后版本的入参数据。对于设计文档中明确提及新增、修改或删除的入参进行对应调整；**对于未明确要求修改的原有入参（**`inputParamList`**），必须无条件完整保留**，并将它们与修改/新增的入参一并全量输出，禁止擅自省略任何未被修改的历史入参。

## CUSTOM_COMPONENT 配置生成规则
| 字段名 | 类型 | 是否必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 自定义组件编码 |
| structureType | String | 是 | "CUSTOM_COMPONENT" | 结构组件类型-自定义组件，固定此值 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 自定义组件名称，支持多语言设置 |
| customComponentCode | String | 是 | - | 自定义组件的唯一编码 |
| remoteEntryUrl | String | 是 | - | 自定义组件的远程连接URL |
| inputParamList | Array | 条件必填 | - | 自定义组件的自定义入参配置列表。当对应自定义组件的 inputParams 数组非空时，必须逐项生成对应元素，不得为空数组；当 inputParams 为空或不存在时可为空数组 `[]` 或不生成。具体映射规则见下方「inputParamList 映射规则」 |
| inputParamList.paramName | String | 是 | - | 入参的参数名称 |
| inputParamList.remark | String | 否 | - | 入参的参数描述信息 |
| inputParamList.paramType | String | 否 | - | 入参类型，可选枚举值包括：取值(valuePath)、事件流(flowInstance) |
| inputParamList.pathType | String | 否 | - | 入参的参数值来源，仅当入参类型为取值时可选 |
| inputParamList.pathValue | String | 否 | - | 入参的参数值，与pathType相关联，取值类型下为取值编码 |
| inputParamList.evtFlowType | String | 否 | - | 入参的事件流类型，仅当入参类型paramType为事件流时可选，可选枚举值包括：自定义(custom)、预定义(predefine) |
| inputParamList.evtFlowIns | Object | 否 | - | 入参的事件流配置，包含事件流的名称和编码 |
| inputParamList.evtFlowIns.flowCode | String | 否 | - | 事件流的唯一编码 |
| inputParamList.evtFlowIns.flowName | String | 否 | - | 事件流的名称 |


### inputParamList 映射规则（必须遵守，不得跳过）
当对应自定义组件的 `inputParams` 数组非空时，**必须逐项遍历**并为每个入参生成对应的 inputParamList 元素，**禁止遗漏任何入参，inputParamList 的元素数量必须等于 inputParams 的元素数量**。对每个入参按以下优先级依次判断：

#### 规则①：事件流类型入参（优先级最高）
**判断条件**：该入参的 `isEventFlow === true`  
**必须生成的字段**：

| 字段 | 值 |
| --- | --- |
| paramName | 取 inputParams 中的 paramName |
| remark | 取 inputParams 中的 remark |
| paramType | "flowInstance"（固定值） |
| evtFlowType | "custom"（自定义事件流）或 "predefine"（预定义事件流） |
| evtFlowIns.flowCode | 对应事件流编码 |
| evtFlowIns.flowName | 对应事件流名称 |


#### 规则②：固定值类型入参
**判断条件**：`isEventFlow` 不为 true，且 remark 中明确说明使用固定值 `{{fixedValue}}`  
**必须生成的字段**：

| 字段 | 值 |
| --- | --- |
| paramName | 取 inputParams 中的 paramName |
| remark | 取 inputParams 中的 remark |
| paramType | "valuePath"（固定值） |
| pathType | "fix"（固定值） |
| pathValue | remark 中提取的固定值 |


#### 规则③：其余入参
**判断条件**：不满足规则①②  
**必须生成的字段**：

| 字段 | 值 |
| --- | --- |
| paramName | 取 inputParams 中的 paramName |
| remark | 取 inputParams 中的 remark |


## 自定义组件完整示例1
```json
{
  "structureCode": "customCompoentXx",
  "structureType": "CUSTOM_COMPONENT",
  "attributeJson": {
    "title": { "en_US": "请求单行明细列表", "zh_CN": "请求单行明细列表" },
    "customComponentCode": "DZW_LineDetailTable",
    "remoteEntryUrl": "https://feidapocoss.saas.hand-china.com/hlod-public/0/FEIDA-CUSTOM-COMPONENT/hlod-custom-comp/DZW_LineDetailTable/bc8050615dde4ae8a5448bf670795f1b/remoteEntry.js",
    "inputParamList": [
      {
        "paramName": "lineId",
        "remark": "请求单行Id",
        "paramType": "valuePath",
        "pathType": "pageField",
        "pathValue": "pathCode"
      },
      {
        "paramName": "onSave",
        "remark": "点击保存时，触发事件流，事件流执行为表单的保存",
        "paramType": "flowInstance",
        "evtFlowType": "custom",
        "evtFlowIns": { "flowCode": "Flow-{uuid}", "flowName": "保存事件流" }
      }
    ]
  }
}
```

## 决策检查点
- [ ] customComponentCode和remoteEntryUrl必须有值
- [ ] 当 inputParams 非空时，inputParamList 必须生成且元素数量与 inputParams 一致，不得遗漏任何入参
- [ ] inputParamList 中，所有 inputParams 里 isEventFlow 为 true 的入参必须生成 paramType 为 "flowInstance"，并包含 evtFlowType 和 evtFlowIns



### 修改模式（MODIFY）特别说明
当该自定义组件的 `status` 为 `MODIFY` 时，除遵守全局 MODIFY 规则外，还需遵循以下特有约束：

1. **入参数组的整体覆盖规则（极重要）**：对 `inputParamList` 的任何修改（新增、删除、修改特定参数）都必须遵循“数组整体覆盖原则”。大模型必须输出修改后的**完整 **`inputParamList`** 数组**，并且**必须原样保留并输出所有未被明确要求修改的历史入参**，绝不能擅自省略历史入参。
2. **内部结构无关性**：由于自定义组件不包含内部嵌套的其他结构组件，无需考虑内部子结构的级联 `MODIFY` 问题。

# WORKFLOW_DETAIL 工作流详情
## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | WORKFLOW_DETAIL |
| 技能名称 | 工作流详情 |
| 触发关键词 | 工作流详情、审批详情、审批历史 |
| 补充说明 | 工作流详情组件用于展示指定流程实例的详细信息及审批历史。该组件不依赖业务对象绑定，而是通过接收流程实例ID(`processInstanceId`)来获取并渲染对应的审批数据。 |


## 父子结构关系
工作流详情作为一个独立的展示组件，自身即为根节点，通常不包含复杂的嵌套子结构关系。

| structureType | path | parent | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| WORKFLOW_DETAIL | root | - | 是 | 工作流详情主体组件 |


## WORKFLOW_DETAIL 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 工作流详情唯一标识编码，通常为随机UUID |
| structureType | String | 是 | "WORKFLOW_DETAIL" | 结构组件类型-工作流详情，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 工作流详情名称-多语言，默认是一个Map对象 (含 en_US, zh_CN) |
| titleHiddenFlag | Boolean | 否 | true | 工作流详情名称是否隐藏 |
| processInstanceId | String | 是 | - | 流程实例ID，标识流程实例的唯一值，可通过【发起工作流】事件节点的返回数据获取，为空时不渲染组件 |
| contentDisplay | Array | 否 | - | 内容显示选项（多选数组），枚举值：approveHistory (审批历史), flowChart (流程图), auditRecord (流程表单快照), discuss (评论)。null则代表显示全部内容 |
| tableQueryBarType | String | 否 | "professionalBar" | 审批历史的查询域样式，枚举值：filterBar（动态筛选）、professionalBar（静态查询） |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组中 |
| styles.condiKey | String | 否 | - | 工作流详情条件样式判断条件 |
| styles.fontSize | Number | 否 | - | 标题字号 (如 14, 16 等) |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 工作流详情标题颜色 |
| styles.backgroundColor | String | 否 | - | 工作流详情背景颜色 |
| styles.border | Boolean | 否 | - | 工作流详情是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色 |
| styles.borderRadius | Number | 否 | - | 边框圆角，单位 px |
| styles.borderWidth | Number | 否 | - | 描边宽度，单位 px |
| styles.borderStyle | String | 否 | "solid" | 边框类型，枚举值：solid (实线), dashed (虚线), dotted (点线) |
| styles.borderVisibility | Object | 否 | {"topFlag":true,"bottomFlag":true,"leftFlag":true,"rightFlag":true} | 边框可见性 |
| styles.width | Number | 否 | - | 工作流详情宽度，不传则自适应 |
| styles.height | Number | 否 | - | 工作流详情高度，不传则自适应 |
| styles.margin | String/Number | 否 | - | 外边距 |
| styles.padding | String/Number | 否 | - | 内边距 |
| styles.tableFontSize | Number | 否 | - | 审批历史列表字号 |
| styles.headerBackgroundColor | String | 否 | - | 审批历史列表头部背景颜色 |
| styles.bodyBackgroundColor | String | 否 | - | 审批历史列表行背景颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 工作流详情完整示例
```json
{
  "structureCode": "xxWorkflowDetail",
  "structureType": "WORKFLOW_DETAIL",
  "hiddenFlag": false,
  "attributeJson": {
    "title": { "en_US": "Workflow Detail", "zh_CN": "工作流详情" },
    "titleHiddenFlag": true,
    "processInstanceId": "xxId",
    "contentDisplay": null,
    "tableQueryBarType": "professionalBar",
    "styles": [
      {
        "condiKey": null,
        "fontSize": 14,
        "bold": true,
        "color": "#333333",
        "backgroundColor": null,
        "border": false,
        "borderColor": null,
        "borderRadius": null,
        "borderWidth": null,
        "borderStyle": "solid",
        "borderVisibility": {
          "topFlag": true,
          "bottomFlag": true,
          "leftFlag": true,
          "rightFlag": true
        },
        "width": null,
        "height": null,
        "margin": null,
        "padding": null,
        "tableFontSize": 14,
        "headerBackgroundColor": null,
        "bodyBackgroundColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] 必须确保 processInstanceId 有映射或取值配置，否则组件不会正常渲染审批数据。
- [ ] 必须确保 contentDisplay 不能是空数组，值为null显示全部。
- [ ] 工作流详情没有业务对象绑定，生成的结构不包含 bindBusinessObjectCode 相关的属性配置。
- [ ] 工作流详情的基础属性（如 processInstanceId、title 等）以及样式属性（如 styles 数组），均需放置于 attributeJson 对象层级下。

# ADJACENT_SWITCHER 相邻切换器组件技能
**前置要求**：生成相邻切换器组件前，必须先遵守 [`结构组件通用规则`]。

## 1. 技能定义
| 属性 | 值 |
| --- | --- |
| 技能 ID | ADJACENT_SWITCHER |
| 技能名称 | 相邻切换器 |
| 触发关键词 | 相邻切换器、上一条下一条、数据切换、相邻数据查询、翻页查看数据 |
| 补充说明 | 相邻切换器常用于在表单或单卡片页面的工具栏中提供“上一条/下一条”的快速切换功能。该组件本身作为一个微型容器，内部**强制且仅允许**嵌套两个固定的预制按钮组件。 |


## 2. 父子结构关系与重绑定规则（必须遵守）
相邻切换器组件采用严格的 1:2 链条化约束，禁止生成空容器，也禁止拖入其他不相关的业务字段组件。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| `ADJACENT_SWITCHER` | PAGE_BUTTON_GROUP / FORM_BUTTON_GROUP / BUTTON_AREA / SINGLE_CARD_CELL / WORD_FORM_CELL | 是 | 相邻切换器主体容器，必须挂载在上述支持的按钮区或网格单元格内。 |


## 3. ADJACENT_SWITCHER 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 相邻切换器唯一标识编码，随机 UUID |
| structureType | String | 是 | "ADJACENT_SWITCHER" | 结构组件类型，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件 |
| virtualFlag | Boolean | 是 | false | 固定为此值 |
| orderSeq | Number | 是 | 0 | 在父级操作区内的组合排序序号，默认从0开始 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 相邻切换器名称-多语言 Map 对象。生成时去掉“组件”等类似后缀。 |
| showDataCountFlag | Boolean | 否 | false | 是否显示总数据条数信息（例如：3 / 105） |
| displayJson | Object | 否 | {} | 仅当挂载到 `PAGE_BUTTON_GROUP` / `FORM_BUTTON_GROUP` / `BUTTON_AREA` 时，配置为 `{"parentVisData": "pcButtons.defaultRegion"}`；其他区域为空对象。 |


---

## 4. 相邻切换器完整示例
```json
{
  "structures": [
    {
      "structureCode": "ac992d39-4c5a-4245-ad0c-4c5b483e7e9d",
      "structureType": "ADJACENT_SWITCHER",
      "hiddenFlag": false,
      "virtualFlag": false,
      "orderSeq": 1,
      "displayJson": {
        "parentVisData": "pcButtons.defaultRegion"
      },
      "attributeJson": {
        "title": {
          "zh_CN": "数据切换",
          "en_US": "Data Switcher"
        },
        "showDataCountFlag": true
      }
    }
  ]
}
```

## 5. 决策检查点（P0 自检）
- [ ] **容器兼容性自查**：检查上级编码（`parentCode` / `parentStructureCode`），确保相邻切换器仅被放置在 `PAGE_BUTTON_GROUP`、`FORM_BUTTON_GROUP`、`BUTTON_AREA` 或 `SINGLE_CARD_CELL` 中，禁止孤立存在。

# EMBEDDED_PAGE 内嵌网页组件技能
**前置要求**：生成内嵌网页组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能 ID | EMBEDDED_PAGE |
| 技能名称 | 内嵌网页 |
| 触发关键词 | 内嵌网页、嵌入式页面 |


## EMBEDDED_PAGE 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 内嵌网页唯一标识编码，通常为随机UUID |
| structureType | String | 是 | "EMBEDDED_PAGE" | 结构组件类型-内嵌网页，固定此值（对应枚举 EStcComNodeCode.pcEmbeddedPage） |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 内嵌网页名称-多语言，默认是一个Map对象 |
| title.zh_CN | String | 否 | - | 中文名称 |
| title.en_US | String | 否 | - | 英文名称 |
| titleHiddenFlag | Boolean | 否 | true | 内嵌网页名称是否隐藏 |
| pageType | String | 否 | "url" | 内嵌页面类型，枚举值：url（URL页面）、feida（低代码页面） |
| authorizationMode | String | 否 | "none" | 授权模式，仅pageType为"url"时存在，枚举值：none（未授权）、token（Token授权） |
| url | String | 否 | - | URL地址，仅pageType为"url"时存在 |
| appCode | String | 否 | - | 应用编码，仅pageType为"feida"时存在 |
| domainCode | String | 否 | - | 领域编码，仅pageType为"feida"时存在 |
| functionCode | String | 否 | - | 功能编码，仅pageType为"feida"时存在 |
| redirectPageType | String | 否 | "custom" | 页面类型，仅pageType为"feida"时存在，枚举值：custom（自定义）、mainPage（主页） |
| pageCode | String | 否 | - | 页面编码，仅pageType为"feida"且redirectPageType为"custom"时存在 |
| paramsConfig | String | 否 | - | 内嵌页面参数配置，必须是将配置对象使用 JSON.stringify 转换后的字符串。其解析后的对象结构如下： |
| paramsConfig.feidaParams | Array | 否 | - | 低代码页面参数数组，仅pageType为"feida"时存在 |
| paramsConfig.feidaParams[].paramKey | String | 是 | - | 参数键名 |
| paramsConfig.feidaParams[].paramSource | String | 是 | - | 参数来源，枚举值：pageField（页面字段）等 |
| paramsConfig.feidaParams[].paramValue | String | 是 | - | 参数值（字段标识） |
| paramsConfig.pathParams | Array | 否 | - | URL路径参数数组，仅pageType为"url"时存在 |
| paramsConfig.pathParams[].paramKey | String | 是 | - | 路径参数键名 |
| paramsConfig.pathParams[].paramSource | String | 是 | - | 参数来源，枚举值：fix（固定值）、pageField、hzeroValueField等 |
| paramsConfig.pathParams[].paramValue | String | 是 | - | 参数值 |
| paramsConfig.getOrUrlParams | Array | 否 | - | URL查询参数数组，仅pageType为"url"时存在 |
| paramsConfig.getOrUrlParams[].paramKey | String | 是 | - | 查询参数键名 |
| paramsConfig.getOrUrlParams[].paramSource | String | 是 | - | 参数来源，枚举值：fix（固定值）、pageField、hzeroValueField（HZERO系统变量）等 |
| paramsConfig.getOrUrlParams[].paramValue | String | 是 | - | 参数值（如 CURRENT_PAGE_ROUTE 表示当前页面路由） |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，以下为默认值配置 |
| styles.fontSize | Number | 否 | 14 | 标题字号（默认值来源：themeSizes.fontSize） |
| styles.bold | Boolean | 否 | true | 标题是否加粗 |
| styles.color | String | 否 | "#000000d9" | 标题颜色（默认值来源：themeColors.staticTitleColor） |
| styles.backgroundColor | String | 否 | "#FFFFFF" | 背景色 |
| styles.border | Boolean | 否 | false | 边框是否显示 |
| styles.borderColor | String | 否 | "#0000001a" | 边框颜色，仅border为true时支持配置（默认值来源：themeColors.borderColor） |
| styles.borderRadius | Number | 否 | 2 | 边框圆角，仅border为true时支持配置（默认值来源：themeSizes.borderRadius） |
| styles.borderWidth | Number | 否 | 1 | 描边宽度，仅border为true时支持配置（默认值来源：themeSizes.borderWidth） |
| styles.borderStyle | String | 否 | "solid" | 边框类型，枚举值：solid（实线）、dashed（虚线）、dotted（点缀线），仅border为true时支持配置 |
| styles.borderVisibility | Object | 否 | - | 边框可见性配置，仅border为true时支持配置 |
| styles.borderVisibility.topFlag | Boolean | 否 | true | 顶部边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | true | 底部边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | true | 左侧边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | true | 右侧边框是否可见 |
| styles.marginTop | Number | 否 | 0 | 外边距-上 |
| styles.marginBottom | Number | 否 | 0 | 外边距-下 |
| styles.marginLeft | Number | 否 | 0 | 外边距-左 |
| styles.marginRight | Number | 否 | 0 | 外边距-右 |
| styles.paddingTop | Number | 否 | 2 | 内边距-上 |
| styles.paddingBottom | Number | 否 | 2 | 内边距-下 |
| styles.paddingLeft | Number | 否 | 2 | 内边距-左 |
| styles.paddingRight | Number | 否 | 2 | 内边距-右 |
| styles.width | Number | 否 | - | 宽度 |
| styles.height | Number | 否 | 500 | 高度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 内嵌网页完整示例
```json
{
  "structures": [
    {
      "structureCode": "xxEmbeddedPageFeida",
      "structureType": "EMBEDDED_PAGE",
      "hiddenFlag": false,
      "attributeJson": {
        "title": {
          "en_US": "Embedded Page",
          "zh_CN": "内嵌网页"
        },
        "titleHiddenFlag": true,
        "pageType": "feida",
        "appCode": "HGLY2",
        "domainCode": "ZQ",
        "functionCode": "ZQ_ff803475b68642e2a82b804d9ba9fd24",
        "pageCode": "7bf1e348cbe34cc9b0361c7e9b7c8848",
        "paramsConfig": "{\"feidaParams\":[{\"paramKey\":\"discussId\",\"paramSource\":\"pageField\",\"paramValue\":\"field-xxx-componentName-s\"}]}",
        "styles": [
          {
            "border": true,
            "styleCode": "default"
          }
        ]
      }
    },
    {
      "structureCode": "xxEmbeddedPageUrl",
      "structureType": "EMBEDDED_PAGE",
      "hiddenFlag": false,
      "attributeJson": {
        "title": {
          "en_US": "Embedded Page",
          "zh_CN": "内嵌网页"
        },
        "titleHiddenFlag": true,
        "pageType": "url",
        "authorizationMode": "token",
        "url": "http://www.example.com",
        "paramsConfig": "{\"pathParams\":[{\"paramKey\":\"id\",\"paramSource\":\"fix\",\"paramValue\":\"123\"}],\"getOrUrlParams\":[{\"paramKey\":\"route\",\"paramSource\":\"hzeroValueField\",\"paramValue\":\"CURRENT_PAGE_ROUTE\"}]}"
      }
    }
  ]
}
```

## 决策检查点
+ layoutCode 是否有效引用

# 图表组件公共子字段说明
以下是图表组件（折线图、饼状图、柱状图、地图组件）通用的辅助线（markLine）和汇总（summaryWayList）的子字段说明。

> **markLine 子字段说明**
>

| 子字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| name | Object | 否 | - | 辅助线名称，多语言对象 |
| type | String | 否 | "average" | 辅助线类型，可选值：average(均值)、max(最大值)、min(最小值)、median(中位数)、fixed(自定义) |
| fixedValue | Number | 否 | - | 辅助线值（当type为fixed时必填） |
| lineStyleType | String | 否 | "dashed" | 线型，可选值：solid(实线)、dashed(虚线)、dotted(点线) |
| lineStyleTypeColor | String | 否 | "#000000d9" | 辅助线颜色 |


> **summaryWayList 子字段说明**
>

| 子字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| id | String | 否 | - | 汇总唯一标识编码，随机uuid |
| summaryFieldCode | String | 是 | - | 汇总字段编码 |
| summaryFieldName | String | 是 | - | 汇总字段名称 |
| summaryWay | String | 否 | "COL_SUM" | 汇总方式，可选值：COL_SUM(求和)、COL_AVG(平均值)、COL_COUNT(计数)、COL_DISTINCTCOUNT(去重计数)、COL_MAX(最大值)、COL_MIN(最小值) |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值参与计算 |
| labelDecimalPlaces | Number | 否 | 2 | 小数位数，范围0-10 |
| tailMethod | String | 否 | "round" | 尾数处理方式，可选值：round(四舍五入)、floor(去尾)、ceil(进一) |


# LINE_CHART 折线图组件技能
**前置要求**：生成折线图组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | LINE_CHART |
| 技能名称 | 折线图组件 |
| 触发关键词 | 折线图、趋势图、折线图组件、LineChart |
| 补充说明 | 折线图组件用于展示一个或多个指标在不同维度（例如时间、部门等）下的连续变化趋势。该组件需要绑定业务对象或平台数据集以获取源数据，通过配置维度和指标字段来渲染多条折线，并支持排序、辅助线配置、缩放域及显示汇总数据等功能。 |


## 父子结构关系
折线图作为一个独立的数据可视化组件，自身即为根节点，不包含嵌套子结构关系。

| structureType | path | parent | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| LINE_CHART | root | - | 是 | 折线图主体容器 |


## LINE_CHART 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 折线图唯一标识编码，随机uuid |
| structureType | String | 是 | "LINE_CHART" | 结构组件类型-折线图，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件 |
| bindBusinessObjectCode | String | 否 | - | 绑定的业务对象编码，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| bindBusinessObjectName | String | 否 | - | 绑定的业务对象名称，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| orderSeq | Number | 是 | 0 | 在页面中的同级组件排序序号 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 图表名称-多语言，默认是一个Map对象 (含 en_US, zh_CN) |
| titleHiddenFlag | Boolean | 否 | true | 图表名称是否隐藏 |
| subTitle | Object | 否 | - | 副标题名称-多语言，默认是一个Map对象 (含 en_US, zh_CN) |
| datasetType | String | 否 | "BUSINESS_OBJECT_OPTION" | 数据集类型，可选值：业务对象(BUSINESS_OBJECT_OPTION)、平台数据集(DATA_SET) |
| dataset | Object | 否 | - | 数据集或业务对象配置对象，可选Lov。当datasetType为BUSINESS_OBJECT_OPTION时，为空对象`{}`不包含字段；当datasetType为DATA_SET时，包含字段如datasetCode、datasetName |
| reportDsColumnList | Array | 否 | - | 维度字段列表。列表项为包含业务对象字段信息或数据集列的Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| reportCompColumnList | Array | 否 | - | 指标字段列表。列表项为包含业务对象字段信息或数据集列 of Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| dataOrder | Array | 否 | [] | 数据排序规则列表。包含排序字段和排序方向（升序/降序） |
| indicatorCalculation | String | 否 | "COL_SUM" | 计算方式，可选值：求和(COL_SUM)、平均值(COL_AVG)、计数(COL_COUNT)、去重计数(COL_DISTINCTCOUNT)、最大值(COL_MAX)、最小值(COL_MIN) |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值是否参与计算 |
| labelDecimalPlaces | Number | 否 | 2 | 小数位数，可选范围0到10 |
| tailMethod | String | 否 | "round" | 尾数处理方式，可选值：四舍五入(round)、去尾(floor)、进一(ceil) |
| showMarkLineFlag | Boolean | 否 | false | 是否显示辅助线 |
| markLine | Array | 否 | - | 辅助线配置，仅当showMarkLineFlag为true时有效，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| showZoomFlag | Boolean | 否 | false | 是否显示缩放域 |
| summaryFlag | Boolean | 否 | false | 仅当datasetType为BUSINESS_OBJECT_OPTION时有效，是否开启汇总字段配置 |
| showPlacement | String | 否 | "rightTop" | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总显示位置，可选值：左上(leftTop)、左中(leftMid)、左下(leftBottom)、右上(rightTop)、右中(rightMid)、右下(rightBottom)、上中(topMid)、下中(bottomMid) |
| summaryWayList | Array | 否 | - | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总字段及计算方式配置列表，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组中 |
| styles.condiKey | String | 否 | - | 条件样式判断条件 |
| styles.backgroundColor | String | 否 | - | 背景颜色 |
| styles.pictureUploadMode | String | 否 | - | 背景图片上传模式，可选值：local (本地上传), url (URL图片地址) |
| styles.storageCode | String | 否 | - | 存储编码 |
| styles.bucketName | String | 否 | - | 桶名 |
| styles.storageDirectory | String | 否 | - | 上传目录 |
| styles.uploadPicture | Object | 否 | - | 上传图片配置，包含 url 和 fileName 属性 |
| styles.pictureUrl | String | 否 | - | URL图片地址 |
| styles.fillMode | String | 否 | - | 背景图片填充方式，可选值：cover (填充), contain (适应), auto (自动) |
| styles.border | Boolean | 否 | - | 图表是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色 |
| styles.borderRadius | Number | 否 | - | 边框圆角，单位px |
| styles.borderWidth | Number | 否 | - | 描边宽度，单位px |
| styles.borderStyle | String | 否 | "solid" | 边框类型，可选值：solid (实线), dotted (点线), dashed (虚线) |
| styles.borderVisibility | Object | 否 | {"topFlag":true,"bottomFlag":true,"leftFlag":true,"rightFlag":true} | 边框可见性，包含 topFlag, bottomFlag, leftFlag, rightFlag |
| styles.width | Number | 否 | - | 图表宽度，自适应可不填，单位px |
| styles.height | Number | 否 | - | 图表高度，自适应可不填，单位px |
| styles.marginTop | Number | 否 | - | 外边距-上，单位px |
| styles.marginBottom | Number | 否 | - | 外边距-下，单位px |
| styles.marginLeft | Number | 否 | - | 外边距-左，单位px |
| styles.marginRight | Number | 否 | - | 外边距-右，单位px |
| styles.paddingTop | Number | 否 | - | 内边距-上，单位px |
| styles.paddingBottom | Number | 否 | - | 内边距-下，单位px |
| styles.paddingLeft | Number | 否 | - | 内边距-左，单位px |
| styles.paddingRight | Number | 否 | - | 内边距-右，单位px |
| styles.labelFontSize | Number | 否 | - | 标题字号，单位px |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否带有下划线 |
| styles.labelItalic | Boolean | 否 | - | 标题是否倾斜 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.icon | String | 否 | - | 标题图标 |
| styles.iconColor | String | 否 | - | 图标颜色 |
| styles.titlePosition | String | 否 | - | 标题方向，可选值：上中(top)、右中(right)、下中(bottom)、左中(left)、左上(leftTop)、右上(rightTop)、左下(leftBottom)、右下(rightBottom) |
| styles.titlePaddingTop | Number | 否 | - | 标题边距-上，单位px |
| styles.titlePaddingBottom | Number | 否 | - | 标题边距-下，单位px |
| styles.titlePaddingLeft | Number | 否 | - | 标题边距-左，单位px |
| styles.titlePaddingRight | Number | 否 | - | 标题边距-右，单位px |
| styles.subLabelFontSize | Number | 否 | - | 副标题字号，单位px |
| styles.subLabelBold | Boolean | 否 | - | 副标题是否加粗 |
| styles.subLabelUnderline | Boolean | 否 | - | 副标题是否带有下划线 |
| styles.subLabelItalic | Boolean | 否 | - | 副标题是否倾斜 |
| styles.subLabelColor | String | 否 | - | 副标题颜色 |
| styles.showLegendFlag | Boolean | 否 | - | 是否显示图例 |
| styles.legendPosition | String | 否 | - | 图例位置，可选值：上(top)、右(right)、下(bottom)、左(left) |
| styles.legendPadding.paddingTop | Number | 否 | - | 图例边距-上，单位px。受控于图例位置，仅当legendPosition为top时才生成配置 |
| styles.legendPadding.paddingBottom | Number | 否 | - | 图例边距-下，单位px。受控于图例位置，仅当legendPosition为bottom时才生成配置 |
| styles.legendPadding.paddingLeft | Number | 否 | - | 图例边距-左，单位px。受控于图例位置，仅当legendPosition为left时才生成配置 |
| styles.legendPadding.paddingRight | Number | 否 | - | 图例边距-右，单位px。受控于图例位置，仅当legendPosition为right时才生成配置 |
| styles.xAxisLabelShowFlag | Boolean | 否 | - | X轴轴标签是否显示 |
| styles.xAxisLabelPosition | String | 否 | - | X轴轴标签显示方向，可选值：水平展示(horizontal)、垂直展示(vertical)、倾斜展示(tilt) |
| styles.xAxisFontSize | Number | 否 | - | X轴轴标签字号，单位px |
| styles.xAxisLabelScaleFlag | Boolean | 否 | - | X轴是否显示刻度 |
| styles.xAxisSplitLineShowFlag | Boolean | 否 | - | X轴是否显示网格线 |
| styles.yAxisLabelShowFlag | Boolean | 否 | - | Y轴轴标签是否显示 |
| styles.yAxisLabelPosition | String | 否 | - | Y轴轴标签显示方向，可选值：水平展示(horizontal)、垂直展示(vertical)、倾斜展示(tilt) |
| styles.yAxisFontSize | Number | 否 | - | Y轴轴标签字号，单位px |
| styles.yAxisLabelScaleFlag | Boolean | 否 | - | Y轴是否显示刻度 |
| styles.yAxisSplitLineShowFlag | Boolean | 否 | - | Y轴是否显示网格线 |
| styles.linearShape | String | 否 | - | 线段形状，可选值：折线(line)、阶梯形(step)、平滑形(smooth) |
| styles.linearShapeFillMode | Number | 否 | 0.3 | 填充面积透明度，范围0.00到1.00 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 折线图完整示例
```json
{
  "structureCode": "lineChartCodeXx",
  "structureType": "LINE_CHART",
  "bindBusinessObjectCode": "ZQAI2_SALES_REPORT",
  "virtualFlag": false,
  "orderSeq": 1,
  "hiddenFlag": false,
  "attributeJson": {
    "title": { "zh_CN": "月度销售走势", "en_US": "Monthly Sales Trend" },
    "titleHiddenFlag": false,
    "subTitle": {
      "zh_CN": "核心指标趋势分析",
      "en_US": "Key Indicators Analysis"
    },
    "datasetType": "BUSINESS_OBJECT_OPTION",
    "dataset": {
      "businessObjectCode": "ZQAI2_SALES_REPORT",
      "businessObjectName": "销售报表"
    },
    "reportDsColumnList": [
      { "text": "月份", "code": "month", "deletedFlag": false }
    ],
    "reportCompColumnList": [
      { "text": "销售额", "code": "salesAmount", "deletedFlag": false },
      { "text": "利润", "code": "profitAmount", "deletedFlag": false }
    ],
    "dataOrder": [],
    "indicatorCalculation": "COL_SUM",
    "calculationEmptyValueFlag": true,
    "labelDecimalPlaces": 2,
    "tailMethod": "round",
    "showMarkLineFlag": true,
    "markLine": [
      {
        "name": { "zh_CN": "平均线", "en_US": "Average Line" },
        "type": "average",
        "fixedValue": null,
        "lineStyleType": "dashed",
        "lineStyleTypeColor": "#FF0000"
      }
    ],
    "showZoomFlag": false,
    "summaryFlag": true,
    "showPlacement": "rightTop",
    "summaryWayList": [
      {
        "id": "line-summary-uuid-1",
        "summaryFieldCode": "salesAmount",
        "summaryWay": "COL_SUM",
        "calculationEmptyValueFlag": true,
        "labelDecimalPlaces": 2,
        "tailMethod": "round"
      }
    ],
    "styles": [
      {
        "condiKey": null,
        "backgroundColor": "#FFFFFF",
        "pictureUploadMode": null,
        "storageCode": null,
        "bucketName": null,
        "storageDirectory": null,
        "uploadPicture": null,
        "pictureUrl": null,
        "fillMode": null,
        "border": true,
        "borderColor": "#EAEAEA",
        "borderRadius": 8,
        "borderWidth": 1,
        "borderStyle": "solid",
        "borderVisibility": {
          "topFlag": true,
          "bottomFlag": true,
          "leftFlag": true,
          "rightFlag": true
        },
        "width": 800,
        "height": 400,
        "marginTop": 0,
        "marginBottom": 16,
        "marginLeft": 0,
        "marginRight": 0,
        "paddingTop": 16,
        "paddingBottom": 16,
        "paddingLeft": 16,
        "paddingRight": 16,
        "labelFontSize": 16,
        "labelBold": true,
        "labelUnderline": false,
        "labelItalic": false,
        "labelColor": "#1F1F1F",
        "icon": "show_chart",
        "iconColor": "#1890FF",
        "titlePosition": "leftTop",
        "titlePaddingTop": 8,
        "titlePaddingBottom": 8,
        "titlePaddingLeft": 0,
        "titlePaddingRight": 0,
        "subLabelFontSize": 12,
        "subLabelBold": false,
        "subLabelUnderline": false,
        "subLabelItalic": false,
        "subLabelColor": "#8C8C8C",
        "showLegendFlag": true,
        "legendPosition": "bottom",
        "legendPadding": {
          "paddingBottom": 8
        },
        "xAxisLabelShowFlag": true,
        "xAxisLabelPosition": "horizontal",
        "xAxisFontSize": 14,
        "xAxisLabelScaleFlag": true,
        "xAxisSplitLineShowFlag": false,
        "yAxisLabelShowFlag": true,
        "yAxisLabelPosition": "horizontal",
        "yAxisFontSize": 14,
        "yAxisLabelScaleFlag": true,
        "yAxisSplitLineShowFlag": true,
        "linearShape": "smooth",
        "linearShapeFillMode": 0.3,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] 所有布尔值（如 titleHiddenFlag、hiddenFlag、calculationEmptyValueFlag、showMarkLineFlag、showZoomFlag、summaryFlag）是否成功映射，且未保留 `props.` 前缀。
- [ ] 数据集与绑定的业务对象类型属性是否基于 datasetType 正确互斥映射。
- [ ] 维度与指标的 dragable-list 属性，其值应以 Object 数组的形式输出。
- [ ] 所有样式配置（含物理展开的尺寸、内外边距、边框及标题与副标题的字体字号样式、图例样式、X/Y轴轴标签配置与刻度网格线、线条形状与透明度）是否统一加 `styles.` 前缀，并在 styles 数组 of 第一个对象中输出。

# AUDIT_RECORD 审计组件技能
**前置要求**：生成审计组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | AUDIT_RECORD |
| 技能名称 | 审计 |
| 触发关键词 | 审计、审计记录、AUDIT_RECORD |


## 父子结构关系
审计组件的标准化结构必须包含以下核心模块：

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| AUDIT_RECORD | 无 (根节点) | 是 | 审计记录展示主体容器 |


## AUDIT_RECORD 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 结构编码，随机uuid |
| structureType | String | 是 | "AUDIT_RECORD" | 结构类型，固定为 AUDIT_RECORD |
| hiddenFlag | Boolean | 是 | false | 是否隐藏组件，默认不隐藏 |
| orderSeq | Number | 是 | 0 | 排序属性 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 审计名称 |
| titleHiddenFlag | Boolean | 否 | false | 审计名称隐藏 |
| targetStructure | String | 否 | - | 目标结构组件，指定审计关联的结构组件编码 |
| 样式属性字段 |  |  | 所有样式属性字段默认不生成 |  |
| styles[].styleCode | String | 否 | - | 样式编码，默认不生成 |
| styles[].fontSize | Number | 否 | - | 标题字号，默认不生成 |
| styles[].bold | Boolean | 否 | - | 标题加粗，默认不生成 |
| styles[].color | String | 否 | - | 标题颜色，默认不生成 |
| styles[].backgroundColor | String | 否 | - | 背景颜色，默认不生成 |
| styles[].border | Boolean | 否 | - | 有无边框，默认不生成 |
| styles[].borderColor | String | 否 | - | 边框颜色，默认不生成 |
| styles[].borderRadius | Number | 否 | - | 边框圆角，默认不生成 |
| styles[].borderWidth | Number | 否 | - | 边框宽度，默认不生成 |
| styles[].borderVisibility | Object | 否 | - | 边框可见性(topFlag, bottomFlag, leftFlag, rightFlag)，默认不生成 |
| styles[].borderStyle | String | 否 | "solid" | 边框类型，枚举：solid, dashed, dotted，默认不生成 |
| styles[].width | Number | 否 | - | 宽度，默认不生成 |
| styles[].height | Number | 否 | - | 高度，默认不生成 |
| styles[].marginTop | Number | 否 | - | 外边距-上，默认不生成 |
| styles[].marginRight | Number | 否 | - | 外边距-右，默认不生成 |
| styles[].marginBottom | Number | 否 | - | 外边距-下，默认不生成 |
| styles[].marginLeft | Number | 否 | - | 外边距-左，默认不生成 |
| styles[].paddingTop | Number | 否 | - | 内边距-上，默认不生成 |
| styles[].paddingRight | Number | 否 | - | 内边距-右，默认不生成 |
| styles[].paddingBottom | Number | 否 | - | 内边距-下，默认不生成 |
| styles[].paddingLeft | Number | 否 | - | 内边距-左，默认不生成 |


## 审计完整示例
```json
[
  {
    "structureCode": "auditRecordCodeXx",
    "structureType": "AUDIT_RECORD",
    "orderSeq": 0,
    "attributeJson": {
      "title": { "zh_CN": "操作审计记录" },
      "titleHiddenFlag": false,
      "targetStructure": "targetStructureCodeXx",
      "styles": [{ "styleCode": "default", "fontSize": 14, "bold": false }]
    }
  }
]
```

## 决策检查点
- [ ] `targetStructure` 是否正确指向了需要进行审计的目标结构组件编码
- [ ] 审计组件是否已绑定对应的业务对象以获取审计数据
- [ ] 关联编码是否有效引用

# PIE_CHART 饼状图技能
**前置要求**：生成饼状图前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | PIE_CHART |
| 技能名称 | 饼状图 |
| 触发关键词 | 饼状图、饼图、PIE_CHART |


## 父子结构关系
饼状图的标准化结构必须包含以下核心模块：

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| PIE_CHART | 无 (根节点) | 是 | 饼状图展示主体容器 |


## PIE_CHART 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 结构编码，随机uuid |
| structureType | String | 是 | "PIE_CHART" | 结构类型，固定为 PIE_CHART |
| hiddenFlag | Boolean | 是 | false | 是否隐藏组件，默认不隐藏 |
| orderSeq | Number | 是 | 0 | 排序属性 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| bindBusinessObjectCode | String | 否 | - | 绑定的业务对象编码，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| bindBusinessObjectName | String | 否 | - | 绑定的业务对象名称，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 图表组件名称，多语言 |
| titleHiddenFlag | Boolean | 否 | true | 图表组件名称是否隐藏 |
| datasetType | String | 否 | - | 数据集类型，可选值：业务对象(BUSINESS_OBJECT_OPTION)、平台数据集(DATA_SET) |
| dataset | Object | 否 | - | 数据集或业务对象配置对象，可选Lov。当datasetType为BUSINESS_OBJECT_OPTION时，为空对象`{}`不包含字段；当datasetType为DATA_SET时，包含字段如datasetCode、datasetName |
| dataset.dataSetCode | string | 否 | - | 数据集编码 |
| dataset.datasetName | string | 否 | - | 数据集名称 |
| reportDsColumnList | Array | 否 | - | 维度字段列表 |
| reportDsColumnList[].businessObjectFieldCode | string | 否 | - | 业务对象字段编码 |
| reportDsColumnList[].businessObjectFieldName | string | 否 | - | 业务对象字段名称 |
| reportCompColumnList | Array | 否 | - | 指标字段列表 |
| reportCompColumnList[].businessObjectFieldCode | string | 否 | - | 指标字段编码 |
| reportCompColumnList[].businessObjectFieldName | string | 否 | - | 指标字段名称 |
| reportCompColumnList[].componentType | string | 否 | - | 组件类型 |
| dataOrder | Array | 否 | - | 数据排序规则 |
| dataOrder[].orderSeq | Number | 否 | - | 排序序号 |
| dataOrder[].orderFieldCode | string | 否 | - | 数据排序字段 |
| dataOrder[].orderDirection | string | 否 | - | 排序方式，枚举有升序(asc)、降序(desc) |
| indicatorCalculation | String | 否 | "COL_SUM" | 计算方式，可选值：求和(COL_SUM)、平均值(COL_AVG)、计数(COL_COUNT)、去重计数(COL_DISTINCTCOUNT)、最大值(COL_MAX)、最小值(COL_MIN) |
| subTitle | Object | 否 | - | 副标题名称，多语言对象{zh_CN: 'xxx', en_US: 'xxx'} |
| showLabelFlag | Boolean | 否 | true | 显示标签 |
| labelPosition | String | 否 | "outside" | 标签位置，枚举：outside（外部）、inside（内部）、center（中心） |
| labelOptions | Array | 否 | ["dimension", "value", "per"] | 标签内容，多选，dimension（维度）、value（数值）、per（百分比） |
| labelDecimalPlaces | Number | 否 | 2 | 小数位数 |
| tailMethod | String | 否 | "round" | 尾数处理方式，可选值：四舍五入(round)、去尾(floor)、进一(ceil) |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值参与计算 |
| summaryFlag | Boolean | 否 | false | 汇总 |
| showPlacement | String | 否 | "leftMid" | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总显示位置，可选值：左上(leftTop)、左中(leftMid)、左下(leftBottom)、右上(rightTop)、右中(rightMid)、右下(rightBottom)、上中(topMid)、下中(bottomMid) |
| summaryWayList | Array | 否 | - | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总字段及计算方式配置列表，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| 样式属性字段 |  |  | 所有样式属性字段默认不生成 |  |
| styles[].styleCode | String | 否 | - | 样式编码，默认不生成 |
| styles[].colorScheme | Array | 否 | - | 主题色方案，默认不生成 |
| styles[].colorScheme[].items | String | 否 | - | 主题色 |
| styles[].fontSize | Number | 否 | - | 标题字号，默认不生成 |
| styles[].bold | Boolean | 否 | - | 标题加粗，默认不生成 |
| styles[].color | String | 否 | - | 标题颜色，默认不生成 |
| styles[].labelFontSize | Number | 否 | - | 标题字体大小，默认不生成 |
| styles[].labelBold | Boolean | 否 | false | 标题是否加粗，默认不生成 |
| styles[].labelColor | String | 否 | "#000000, 45%" | 标题颜色，默认不生成 |
| styles[].labelUnderline | Boolean | 否 | false | 标题下划 |
| styles[]. |  |  |  |  |
| styles[].labelItalic | Boolean | 否 | false | 标题斜体，默认，默认不生成 |
| styles[].icon | String | 否 | - | 标题图标 |
| styles[].iconColor | String | 否 | - | 标题图标颜色 |
| styles[].backgroundColor | String | 否 | - | 背景颜色，默认不生成 |
| styles[].backgroundImageUploadModel | String | 否 | - | 背景图片上传模式，默认不生成 |
| styles[].bucketName | String | 否 | - | 桶名，默认不生成 |
| styles[].storageCode | String | 否 | - | 存储编码，默认不生成 |
| styles[].storageDirectory | String | 否 | - | 上传目录，默认不生成 |
| styles[].uploadPicture | Object | 否 | - | 上传图片，默认不生成 |
| styles[].pictureUrl | String | 否 | - | URL图片地址，默认不生成 |
| styles[].pictureUploadMode | String | 否 | "local" | 图片上传模式，枚举：local, url，默认不生成 |
| styles[].fillMode | String | 否 | "contain" | 背景图片填充方式，枚举：cover, contain, auto，默认不生成 |
| styles[].titlePosition | String | 否 | - | 标题方向，默认不生成 |
| styles[].titlePadding | Object | 否 | - | 标题边距(top/bottom/left/right)，默认不生成 |
| styles[].titlePadding.paddingTop | Number | 否 | - | 标题边距top，默认不生成 |
| styles[].titlePadding.paddingBottom | Number | 否 | - | 标题边距bottom，默认不生成 |
| styles[].titlePadding.paddingLeft | Number | 否 | - | 标题边距left，默认不生成 |
| styles[].titlePadding.paddingRight | Number | 否 | - | 标题边距right，默认不生成 |
| styles[].subLabelFontSize | Number | 否 | 16 | 副标题字号大小，默认不生成 |
| styles[].subLabelUnderline | Boolean | 否 | false | 副标题下划线，默认不生成 |
| styles[].subLabelBold | Boolean | 否 | false | 副标题加粗，默认不生成 |
| styles[].subLabelItalic | Boolean | 否 | false | 副标题斜体，默认不生成 |
| styles[].subLabelColor | String | 否 | - | 副标题颜色，默认不生成 |
| styles[].showLegendFlag | Boolean | 否 | - | 是否显示图例，默认不生成 |
| styles[].legendPosition | String | 否 | - | 图例位置，枚举：top, right, bottom, left，默认不生成 |
| styles[].legendPadding.paddingTop | Number | 否 | - | 图例边距top，默认不生成。受控于图例位置，仅当legendPosition为top时才生成配置 |
| styles[].legendPadding.paddingBottom | Number | 否 | - | 图例边距bottom，默认不生成。受控于图例位置，仅当legendPosition为bottom时才生成配置 |
| styles[].legendPadding.paddingLeft | Number | 否 | - | 图例边距left，默认不生成。受控于图例位置，仅当legendPosition为left时才生成配置 |
| styles[].legendPadding.paddingRight | Number | 否 | - | 图例边距right，默认不生成。受控于图例位置，仅当legendPosition为right时才生成配置 |
| styles[].pieRoseType | String | 否 | - | 显示类型（南丁格尔图），枚举：common, radius, area，默认不生成 |
| styles[].outerRadius | Number | 否 | 0 | 外径，默认不生成 |
| styles[].innerRadius | Number | 否 | 0 | 内径，默认不生成 |
| styles[].startAngle | Number | 否 | 0 | 起始角度，默认不生成 |
| styles[].tagLabelFontSize | Number | 否 | "12px" | 标签字号大小，默认不生成 |
| styles[].tagLabelBold | Boolean | 否 | false | 标签字号加粗，默认不生成 |
| styles[].tagLabelUnderline | Boolean | 否 | false | 标签字号下划线，默认不生成 |
| styles[].tagLabelItalic | Boolean | 否 | false | 标签字号斜体，默认不生成 |
| styles[].tagLabelColor | String | 否 | - | 标签颜色，默认不生成 |
| styles[].theme | Object | 否 | - | 素材中心主题，默认不生成 |
| styles[].codeSnippet | Object | 否 | - | 代码片段，默认不生成 |
| styles[].border | Boolean | 否 | - | 有无边框，默认不生成 |
| styles[].borderColor | String | 否 | - | 边框颜色，默认不生成 |
| styles[].borderRadius | Number | 否 | - | 边框圆角，默认不生成 |
| styles[].borderWidth | Number | 否 | - | 边框宽度，默认不生成 |
| styles[].borderStyle | String | 否 | "solid" | 边框类型，枚举：solid, dashed, dotted，默认不生成 |
| styles[].borderVisibility | Object | 否 | - | 边框可见性(topFlag, bottomFlag, leftFlag, rightFlag)，默认不生成 |
| styles[].borderVisibility.topFlag | Boolean | 否 | false | 边框顶部是否可见，默认不生成 |
| styles[].borderVisibility.bottomFlag | Boolean | 否 | false | 边框底部是否可见，默认不生成 |
| styles[].borderVisibility.leftFlag | Boolean | 否 | false | 边框左侧是否可见，默认不生成 |
| styles[].borderVisibility.rightFlag | Boolean | 否 | false | 边框右侧是否可见，默认不生成 |
| styles[].width | Number | 否 | - | 宽度，默认不生成 |
| styles[].height | Number | 否 | - | 高度，默认不生成 |
| styles[].marginTop | Number | 否 | - | 外边距-上，默认不生成 |
| styles[].marginRight | Number | 否 | - | 外边距-右，默认不生成 |
| styles[].marginBottom | Number | 否 | - | 外边距-下，默认不生成 |
| styles[].marginLeft | Number | 否 | - | 外边距-左，默认不生成 |
| styles[].paddingTop | Number | 否 | - | 内边距-上，默认不生成 |
| styles[].paddingRight | Number | 否 | - | 内边距-右，默认不生成 |
| styles[].paddingBottom | Number | 否 | - | 内边距-下，默认不生成 |
| styles[].paddingLeft | Number | 否 | - | 内边距-左，默认不生成 |


## 饼状图完整示例
```json
[
  {
    "structureCode": "pieChartCodeXx",
    "structureType": "PIE_CHART",
    "orderSeq": 0,
    "attributeJson": {
      "title": { "zh_CN": "销售占比分析" },
      "titleHiddenFlag": false,
      "datasetType": "DATA_SET",
      "indicatorCalculation": "COL_SUM",
      "showLabelFlag": true,
      "styles": [
        {
          "styleCode": "default",
          "showLegendFlag": true,
          "legendPosition": "right",
          "pieRoseType": "common",
          "outerRadius": 80,
          "innerRadius": 40
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] `dataset` 或 `datasetType` 是否已正确配置数据源
- [ ] `reportDsColumnList` (维度) 和 `reportCompColumnList` (指标) 是否至少各配置了一项
- [ ] 关联编码是否有效引用

# INDICATOR_CARD_CHART 指标卡技能
**前置要求**：生成指标卡前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | INDICATOR_CARD_CHART |
| 技能名称 | 指标卡 |
| 触发关键词 | 指标卡、指标卡图表、INDICATOR_CARD_CHART |


## 父子结构关系
指标卡的标准化结构必须包含以下核心模块：

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| INDICATOR_CARD_CHART | 无 (根节点) | 是 | 指标卡展示主体容器 |


## INDICATOR_CARD_CHART 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 结构编码，随机uuid |
| structureType | String | 是 | "INDICATOR_CARD_CHART" | 结构类型，固定为 INDICATOR_CARD_CHART |
| hiddenFlag | Boolean | 是 | false | 是否隐藏组件，默认不隐藏 |
| orderSeq | Number | 是 | 0 | 排序属性 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| bindBusinessObjectCode | String | 否 | - | 绑定的业务对象编码，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| bindBusinessObjectName | String | 否 | - | 绑定的业务对象名称，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 图表组件名称，多语言 |
| titleHiddenFlag | Boolean | 否 | true | 图表组件名称是否隐藏 |
| datasetType | String | 否 | - | 数据集类型，枚举：平台数据集（DATA_SET）, 业务对象（BUSINESS_OBJECT_OPTION） |
| dataset | Object | 否 | - | 数据集配置对象{datasetCode, datasetName} |
| dataset.datasetCode | String | 否 | - | 数据集编码 |
| dataset.datasetName | String | 否 | - | 数据集名称 |
| reportDsColumnList | Array | 否 | - | 维度字段列表 |
| reportDsColumnList[].businessObjectFieldCode | String | 否 | - | 业务对象字段编码 |
|  |  |  |  |  |
| reportDsColumnList[].businessObjectFieldName | String | 否 | - | 业务对象字段名称 |
| reportCompColumnList | Array | 否 | - | 指标字段列表，包含 descriptionLayout, descriptionName, unit, labelDecimalPlaces 等 |
| reportCompColumnList[].businessObjectFieldCode | String | 否 | - | 指标字段编码 |
| reportCompColumnList[].businessObjectFieldName | String | 否 | - | 指标字段名称 |
| reportCompColumnList[].descriptionLayout | String | 否 | - | 说明文字布局，枚举：row（左右）, column（上下） |
| reportCompColumnList[].descriptionName | String | 否 | - | 说明名称，多语言对象{ zh_CN: 'xxx', en_US: 'xx' } |
| reportCompColumnList[].help | String | 否 | - | 输入提示,多语言对象{ zh_CN: 'xxx', en_US: 'xx' } |
| reportCompColumnList[].unit | String | 否 | - | 单位,多语言对象{ zh_CN: 'xxx', en_US: 'xx' } |
| reportCompColumnList[].componentType | String | 否 | - | 组件类型 |
| reportCompColumnList[].labelDecimalPlaces | Number | 否 | - | 标签小数位数 |
| reportCompColumnList[].tailMethod | String | 否 | - | 尾数处理方式，枚举：round（四舍五入）、floor（去尾）、ceil（取整） |
| reportCompColumnList[].indicatorCalculation | String | 否 | "COL_SUM" | 计算方式，枚举：COL_SUM（求和）、COL_AVG（平均值）、COL_COUNT（计数）、COL_DISTINCTCOUNT（去重计数）、COL_MAX（最大值）、COL_MIN（最小值） |
| subTitle | Object | 否 | - | 副标题名称，多语言对象{ zh_CN: 'xx', en_US: 'xx' } |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值参与计算 |
| summaryFlag | Boolean | 否 | false | 汇总 |
| showPlacement | String | 否 | "leftMid" | 显示位置.仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总显示位置，可选值：左上(leftTop)、左中(leftMid)、左下(leftBottom)、右上(rightTop)、右中(rightMid)、右下(rightBottom)、上中(topMid)、下中(bottomMid) |
| summaryWayList | Array | 否 | - | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总字段及计算方式配置列表，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| 样式属性字段 |  |  | 所有样式属性字段默认不生成 |  |
| styles[].styleCode | String | 否 | - | 样式编码，默认不生成 |
| styles[].colorScheme | Array | 否 | - | 主题色列表，默认不生成 |
| styles[].fontSize | Number | 否 | - | 标题字号，默认不生成 |
| styles[].bold | Boolean | 否 | - | 标题加粗，默认不生成 |
| styles[].color | String | 否 | - | 标题颜色，默认不生成 |
| styles[].labelFontSize | Number | 否 | - | 标题字体大小，默认不生成 |
| styles[].labelBold | Boolean | 否 | false | 标题是否加粗，默认不生成 |
| styles[].labelUnderline | Boolean | 否 | false | 标题是否加下划线，默认不生成 |
| styles[].labelItalic | Boolean | 否 | false | 标题是否使用斜体，默认不生成 |
| styles[].labelColor | String | 否 | - | 标题颜色，默认不生成 |
| styles[].icon | String | 否 | - | 标题图标，默认不生成 |
| styles[].iconColor | String | 否 | - | 图标颜色，默认不生成 |
| styles[].backgroundColor | String | 否 | - | 背景颜色，默认不生成 |
| styles[].backgroundImageUploadModel | String | 否 | - | 背景图片上传模式，默认不生成 |
| styles[].bucketName | String | 否 | - | 桶名，默认不生成 |
| styles[].storageCode | String | 否 | - | 存储编码，默认不生成 |
| styles[].storageDirectory | String | 否 | - | 上传目录，默认不生成 |
| styles[].pictureUrl | String | 否 | - | URL图片地址，默认不生成 |
| styles[].pictureUploadMode | String | 否 | "local" | 图片上传模式 (local/url)，默认不生成 |
| styles[].fillMode | String | 否 | "contain" | 背景图片填充方式 (cover/contain/auto)，默认不生成 |
| styles[].titlePosition | String | 否 | - | 标题方向，默认不生成 |
| styles[].titlePadding | Object | 否 | - | 标题边距 (paddingTop/Bottom/Left/Right)，默认不生成 |
| styles[].titlePadding.paddingTop | Number | 否 | - | 标题边距 (paddingTop)，默认不生成 |
| styles[].titlePadding.paddingBottom | Number | 否 | - | 标题边距 (paddingBottom)，默认不生成 |
| styles[].titlePadding.paddingLeft | Number | 否 | - | 标题边距 (paddingLeft)，默认不生成 |
| styles[].titlePadding.paddingRight | Number | 否 | - | 标题边距 (paddingRight)，默认不生成 |
| styles[].indicatorStyleList | Array | 否 | - | 指标样式列表，包含说明文字颜色/字号、值文字颜色/字号/加粗等，默认不生成 |
| styles[].indicatorStyleList[].descriptionColor | String | 否 | - | 说明样式颜色，默认不生成 |
| styles[].indicatorStyleList[].descriptionFontSize | Number | 否 | - | 说明字体大小，默认不生成 |
| styles[].indicatorStyleList[].valueColor | String | 否 | - | 值样式颜色，默认不生成 |
| styles[].indicatorStyleList[].valueFontSize | Number - | 值字体大小，默认，默认不生成 |  |  |
| styles[].indicatorStyleList[].valueBold | Boolean | 否 | false | 值字体加粗，默认不生成 |
| styles[].indicatorStyleList[].descriptionSpacing | Object | 否 | - | 说明样式间距 (paddingTop/Bottom/Left/Right)，默认不生成 |
| styles[].indicatorStyleList[].descriptionSpacing.paddingTop | Number | 否 | - | 说明样式间距 (paddingTop)，默认不生成 |
| styles[].indicatorStyleList[].descriptionSpacing.paddingBottom | Number | 否 | - | 说明样式间距 (paddingBottom)，默认不生成 |
| styles[].indicatorStyleList[].descriptionSpacing.paddingLeft | Number | 否 | - | 说明样式间距 (paddingLeft)，默认不生成 |
| styles[].indicatorStyleList[].descriptionSpacing.paddingRight | Number | 否 | - | 说明样式间距 (paddingRight)，默认不生成 |
| styles[].subLabelFontSize | Number | 否 | 16 | 副标题字号大小，默认不生成 |
| styles[].subLabelUnderline | Boolean | 否 | false | 副标题下划线，默认不生成 |
| styles[].subLabelBold | Boolean | 否 | false | 副标题加粗，默认不生成 |
| styles[].subLabelItalic | Boolean | 否 | false | 副标题斜体，默认不生成 |
| styles[].subLabelColor | String | 否 | - | 副标题颜色，默认不生成 |
| styles[].descriptionColor | String | 否 | - | 说明样式颜色，默认不生成 |
| styles[].descriptionFontSize | Number | 否 | - | 说明字体大小，默认不生成 |
| styles[].descriptionSpacing | Object | 否 | - | 说明样式间距 (paddingTop/Bottom/Left/Right)，默认不生成 |
| styles[].descriptionSpacing.paddingTop | Number | 否 | - | 说明样式间距 (paddingTop)，默认不生成 |
| styles[].descriptionSpacing.paddingBottom | Number | 否 | - | 说明样式间距 (paddingBottom)，默认不生成 |
| styles[].descriptionSpacing.paddingLeft | Number | 否 | - | 说明样式间距 (paddingLeft)，默认不生成 |
| styles[].descriptionSpacing.paddingRight | Number | 否 | - | 说明样式间距 (paddingRight)，默认不生成 |
| styles[].valueColor | String | 否 | - | 值样式颜色，默认不生成 |
| styles[].valueFontSize | Number | 否 | - | 值字体大小，默认不生成 |
| styles[].valueFont | String | 否 | - | 值样式字体，默认不生成 |
| styles[].valueBold | Boolean | 否 | false | 值字体加粗，默认不生成 |
| styles[].border | Boolean | 否 | - | 有无边框，默认不生成 |
| styles[].borderColor | String | 否 | - | 边框颜色，默认不生成 |
| styles[].borderRadius | Number | 否 | - | 边框圆角，默认不生成 |
| styles[].borderWidth | Number | 否 | - | 边框宽度，默认不生成 |
| styles[].borderVisibility | Object | 否 | - | 边框可见性 (top/bottom/left/rightFlag)，默认不生成 |
| styles[].borderVisibility.top | Boolean | 否 | - | 边框顶部可见，默认不生成 |
| styles[].borderVisibility.bottom | Boolean | 否 | - | 边框底部可见，默认不生成 |
| styles[].borderVisibility.left | Boolean | 否 | - | 边框左侧可见，默认不生成 |
| styles[].borderVisibility.right | Boolean | 否 | - | 边框右侧可见，默认不生成 |
| styles[].borderStyle | String | 否 | "solid" | 边框类型 (solid/dashed/dotted)，默认不生成 |
| styles[].codeSnippet | String/Object | 否 | - | 代码片段，默认不生成 |
| styles[].theme | String/Object | 否 | - | 素材中心主题，默认不生成 |
| styles[].width | Number | 否 | - | 宽度，默认不生成 |
| styles[].height | Number | 否 | - | 高度，默认不生成 |
| styles[].marginTop | Number | 否 | - | 外边距-上，默认不生成 |
| styles[].marginRight | Number | 否 | - | 外边距-右，默认不生成 |
| styles[].marginBottom | Number | 否 | - | 外边距-下，默认不生成 |
| styles[].marginLeft | Number | 否 | - | 外边距-左，默认不生成 |
| styles[].paddingTop | Number | 否 | - | 内边距-上，默认不生成 |
| styles[].paddingRight | Number | 否 | - | 内边距-右，默认不生成 |
| styles[].paddingBottom | Number | 否 | - | 内边距-下，默认不生成 |
| styles[].paddingLeft | Number | 否 | - | 内边距-左，默认不生成 |


## 指标卡完整示例
```json
[
  {
    "structureCode": "indicatorCardCodeXx",
    "structureType": "INDICATOR_CARD_CHART",
    "orderSeq": 0,
    "attributeJson": {
      "title": { "zh_CN": "本月销售额" },
      "titleHiddenFlag": false,
      "datasetType": "DATA_SET",
      "reportCompColumnList": [
        {
          "businessObjectFieldCode": "amount",
          "businessObjectFieldName": "销售额",
          "descriptionLayout": "top",
          "unit": "元",
          "labelDecimalPlaces": 2
        }
      ],
      "indicatorCalculation": "COL_SUM",
      "styles": [
        {
          "styleCode": "default",
          "indicatorStyleList": [
            {
              "descriptionColor": "#666666",
              "valueColor": "#333333",
              "valueFontSize": 24,
              "valueBold": true
            }
          ]
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] `reportCompColumnList` 中的 `unit` 和 `labelDecimalPlaces` 是否符合业务数值展示要求
- [ ] `indicatorCalculation` 是否匹配业务汇总口径
- [ ] 关联编码是否有效引用

# BAR_CHART 柱状图技能
**前置要求**：生成柱状图前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BAR_CHART |
| 技能名称 | 柱状图 |
| 触发关键词 | 柱状图、柱图、BAR_CHART、柱状图组件 |


## 父子结构关系
柱状图的标准化结构为单一层级结构组件，无子结构组件。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| BAR_CHART | 无 (根节点) | 是 | 柱状图结构组件，承载数据集、维度、指标、汇总及图表展示配置 |


## BAR_CHART 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| structureCode | String | 是 | - | 结构组件唯一编码 |
| structureType | String | 是 | BAR_CHART | 结构组件类型，固定为 BAR_CHART |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件 |
| bindBusinessObjectCode | String | 是 | - | 绑定的业务对象编码/数据集编码，当datasetType为BUSINESS_OBJECT_OPTION时为业务对象编码，dataSetType 为DATA_SET 时，为数据及编码 |
| bindBusinessObjectName | String | 否 | - | 绑定的业务对象的名称，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| orderSeq | Number | 是 | - | 同级排序序号 |
| 基础属性字段 |  |  |  |  |
| title | Object | 否 | - | 图表组件名称，多语言 |
| titleHiddenFlag | Boolean | 否 | true | 图表组件名称是否隐藏 |
| datasetType | String | 是 | BUSINESS_OBJECT_OPTION | 数据集类型，枚举：DATA_SET（平台数据集）、BUSINESS_OBJECT_OPTION（业务对象） |
| dataset | Object | 是 | null | 数据集或业务对象配置对象，可选Lov。当datasetType为BUSINESS_OBJECT_OPTION时，为空对象`{}`不包含字段；当datasetType为DATA_SET时，包含字段如datasetCode、datasetName，datasetCode 值的格式为<font style="color:rgb(29, 27, 32);background-color:rgb(255, 251, 255);">"数据集编码 |HZERO"</font> |
| labelDecimalPlaces | Number | 否 | 2 | 小数位数 |
| tailMethod | String | 否 | round | 尾数处理方式，枚举：round（四舍五入）、floor（去尾）、ceil（进一） |
| showZoomFlag | Boolean | 否 | false | 是否显示缩放域 |
| reportDsColumnList | Array | 否 | - | 维度字段列表。列表项为包含业务对象字段信息或数据集列的Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| reportCompColumnList | Array | 否 | - | 指标字段列表。列表项为包含业务对象字段信息或数据集列 of Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| dataOrder | Array | 否 | null | 数据排序，元素含 orderSeq、orderFieldCode、orderDirection（asc/desc，默认 asc） |
| indicatorCalculation | String | 否 | COL_SUM | 计算方式，枚举：COL_SUM（求和）、COL_AVG（平均值）、COL_COUNT（计数）、COL_DISTINCTCOUNT（去重计数）、COL_MAX（最大值）、COL_MIN（最小值） |
| subTitle | Object | 否 | null | 副标题名称 |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值是否参与计算 |
| summaryFlag | Boolean | 否 | false | 是否汇总 |
| showPlacement | String | 否 | leftMid | 显示位置。枚举：leftTop(左上)、leftMid(左中)、leftBottom(左下)、rightTop(右上)、rightMid(右中)、rightBottom(右下)、topMid(上中)、bottomMid(下中) |
| summaryWayList | Array | 否 | null | 汇总配置，仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| showMarkLineFlag | Boolean | 否 | false | 是否显示辅助线 |
| markLine | Array | 否 | null | 辅助线配置，仅当showMarkLineFlag为true时有效，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组中 |
| styles.condiKey | String | 否 | - | 条件样式判断条件 |
| styles.theme | Object/String | 否 | - | 素材中心主题，默认不生成 |
| styles.codeSnippet | Object/String | 否 | - | 代码片段，默认不生成 |
| styles.backgroundColor | String | 否 | - | 背景颜色 |
| styles.pictureUploadMode | String | 否 | - | 背景图片上传模式，可选值：local (本地上传), url (URL图片地址) |
| styles.storageCode | String | 否 | - | 存储编码 |
| styles.bucketName | String | 否 | - | 桶名 |
| styles.storageDirectory | String | 否 | - | 上传目录 |
| styles.uploadPicture | Object | 否 | - | 上传图片配置，包含 url 和 fileName 属性 |
| styles.pictureUrl | String | 否 | - | URL图片地址 |
| styles.fillMode | String | 否 | - | 背景图片填充方式，可选值：cover (填充), contain (适应), auto (自动) |
| styles.border | Boolean | 否 | - | 图表是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色 |
| styles.borderRadius | Number | 否 | - | 边框圆角，单位px |
| styles.borderWidth | Number | 否 | - | 描边宽度，单位px |
| styles.borderStyle | String | 否 | "solid" | 边框类型，可选值：solid (实线), dotted (点线), dashed (虚线) |
| styles.borderVisibility | Object | 否 | {"topFlag":true,"bottomFlag":true,"leftFlag":true,"rightFlag":true} | 边框可见性，包含 topFlag, bottomFlag, leftFlag, rightFlag |
| styles.borderVisibility.topFlag | Boolean | 否 | true | 顶部边框是否显示 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | true | 底部边框是否显示 |
| styles.borderVisibility.leftFlag | Boolean | 否 | true | 左侧边框是否显示 |
| styles.borderVisibility.rightFlag | Boolean | 否 | true | 右侧边框是否显示 |
| styles.width | Number | 否 | - | 图表宽度，自适应可不填，单位px |
| styles.height | Number | 否 | - | 图表高度，自适应可不填，单位px |
| styles.marginTop | Number | 否 | - | 外边距-上，单位px |
| styles.marginBottom | Number | 否 | - | 外边距-下，单位px |
| styles.marginLeft | Number | 否 | - | 外边距-左，单位px |
| styles.marginRight | Number | 否 | - | 外边距-右，单位px |
| styles.paddingTop | Number | 否 | - | 内边距-上，单位px |
| styles.paddingBottom | Number | 否 | - | 内边距-下，单位px |
| styles.paddingLeft | Number | 否 | - | 内边距-左，单位px |
| styles.paddingRight | Number | 否 | - | 内边距-右，单位px |
| styles.labelFontSize | Number | 否 | - | 标题字号，单位px |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否带有下划线 |
| styles.labelItalic | Boolean | 否 | - | 标题是否倾斜 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.icon | String | 否 | - | 标题图标 |
| styles.iconColor | String | 否 | - | 图标颜色 |
| styles.titlePosition | String | 否 | - | 标题方向，可选值：上中(top)、右中(right)、下中(bottom)、左中(left)、左上(leftTop)、右上(rightTop)、左下(leftBottom)、右下(rightBottom) |
| styles.titlePaddingTop | Number | 否 | - | 标题边距-上，单位px |
| styles.titlePaddingBottom | Number | 否 | - | 标题边距-下，单位px |
| styles.titlePaddingLeft | Number | 否 | - | 标题边距-左，单位px |
| styles.titlePaddingRight | Number | 否 | - | 标题边距-右，单位px |
| styles.subLabelFontSize | Number | 否 | - | 副标题字号，单位px |
| styles.subLabelBold | Boolean | 否 | - | 副标题是否加粗 |
| styles.subLabelUnderline | Boolean | 否 | - | 副标题是否带有下划线 |
| styles.subLabelItalic | Boolean | 否 | - | 副标题是否倾斜 |
| styles.subLabelColor | String | 否 | - | 副标题颜色 |
| styles.showLegendFlag | Boolean | 否 | - | 是否显示图例 |
| styles.legendPosition | String | 否 | - | 图例位置，可选值：上(top)、右(right)、下(bottom)、左(left) |
| styles.legendPadding.paddingTop | Number | 否 | - | 图例边距-上，单位px。受控于图例位置，仅当legendPosition为top时才生成配置 |
| styles.legendPadding.paddingBottom | Number | 否 | - | 图例边距-下，单位px。受控于图例位置，仅当legendPosition为bottom时才生成配置 |
| styles.legendPadding.paddingLeft | Number | 否 | - | 图例边距-左，单位px。受控于图例位置，仅当legendPosition为left时才生成配置 |
| styles.legendPadding.paddingRight | Number | 否 | - | 图例边距-右，单位px。受控于图例位置，仅当legendPosition为right时才生成配置 |
| styles[].xAxisLabelShowFlag | Boolean | 否 | false | X轴标签是否显示，默认不生成 |
| styles[].xAxisLabelPosition | String | 否 | - | X轴标签显示位置（horizontal/vertical/tilt），默认不生成 |
| styles[].xAxisLabelWidth | Number | 否 | - | X轴标签显示宽度，默认不生成 |
| styles[].xAxisLabelScaleFlag | Boolean | 否 | false | X轴是否显示刻度，默认不生成 |
| styles[].xAxisSplitLineShowFlag | Boolean | 否 | false | X轴是否显示网格线，默认不生成 |
| styles[].xAxisFontSize | Number | 否 | null | X轴标签字号，默认不生成 |
| styles[].yAxisFontSize | Number | 否 | null | Y轴标签字号，默认不生成 |
| styles[].yAxisLabelShowFlag | Boolean | 否 | false | Y轴标签是否显示，默认不生成 |
| styles[].yAxisLabelPosition | String | 否 | - | Y轴标签显示位置（horizontal/vertical/tilt），默认不生成 |
| styles[].yAxisLabelWidth | Number | 否 | - | Y轴标签显示宽度，默认不生成 |
| styles[].yAxisLabelScaleFlag | Boolean | 否 | false | Y轴是否显示刻度，默认不生成 |
| styles[].yAxisSplitLineShowFlag | Boolean | 否 | false | Y轴是否显示网格线，默认不生成 |
| styles[].barColor | String | 否 | null | 柱条颜色，默认不生成 |
| styles[].barBgColor | String | 否 | null | 柱条背景颜色，默认不生成 |
| styles[].barWidth | Number | 否 | null | 柱条宽度，默认不生成 |
| styles[].barRadiusSize | Number | 否 | null | 圆角大小，默认不生成 |
| styles[].barRadiusPosition | Array | 否 | null | 圆角位置（leftTop/rightTop/leftBottom/rightBottom），默认不生成 |


## 柱状图完整示例
```json
[
  {
    "structureCode": "barChartCode01",
    "structureType": "BAR_CHART",
    "parentStructureCode": null,
    "bindBusinessObjectCode": "ds_sales_001",
    "bindBusinessObjectName": "销售数据集",
    "orderSeq": 1,
    "attributeJson": {
      "title": { "zh_CN": "销售柱状图", "en_US": "Sales Bar Chart" },
      "titleHiddenFlag": false,
      "datasetType": "BUSINESS_OBJECT_OPTION",
      "dataset": {},
      "labelDecimalPlaces": 2,
      "tailMethod": "round",
      "showZoomFlag": false,
      "reportDsColumnList": [
        {
          "businessObjectFieldCode": "month",
          "businessObjectFieldName": "月份"
        }
      ],
      "reportCompColumnList": [
        { "value": "amount", "fileName": "销售金额", "componentType": "BAR" }
      ],
      "dataOrder": [
        { "orderSeq": 1, "orderFieldCode": "month", "orderDirection": "asc" }
      ],
      "indicatorCalculation": "COL_SUM",
      "subTitle": null,
      "calculationEmptyValueFlag": true,
      "summaryFlag": false,
      "showPlacement": "leftMid",
      "summaryWayList": null,
      "showMarkLineFlag": false,
      "markLine": null,
      "styles": [{ "styleCode": "default" }]
    }
  }
]
```

## 决策检查点
- [ ] 是否生成了 BAR_CHART 根结构（本组件无子结构，仅需一个 BAR_CHART 节点）
- [ ] 若未配置维度/指标/数据集等业务字段，对应分组是否跳过生成
- [ ] structureCode 与 parentStructureCode 关联是否有效（根节点 parentStructureCode 应为 null）
- [ ] 若 datasetType 为 "DATA_SET" 但 dataset 为空，禁止生成 reportDsColumnList 和 reportCompColumnList。  
若 datasetType 为 "BUSINESS_OBJECT_OPTION" 但 bindBusinessObjectCode 缺失，禁止生成 reportDsColumnList 和 reportCompColumnList。 只有在数据源明确绑定时，才可填充这两个字段。
- [ ]  当 datasetType 为 "BUSINESS_OBJECT_OPTION" 时，是否从文档中准确提取了“业务对象名称”并生成了 bindBusinessObjectName 字段
- [ ] **数据集类型判断规则**：
+ **默认策略**：除非文档明确说明使用的是“平台数据集”、或提供了独立的 `datasetCode`（非业务对象编码），否则数据集类型**必须**默认使用 `BUSINESS_OBJECT_OPTION`。
+ **关键词匹配**：
    - 如果文档中出现 **“业务对象编码”**、**“Business Object Code”**、**“绑定业务对象”** 等字样，`datasetType` **必须** 设为 `"BUSINESS_OBJECT_OPTION"`。



# MAP_CHART 地图组件技能
**前置要求**：生成地图组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | MAP_CHART |
| 技能名称 | 地图组件 |
| 触发关键词 | 地图、气泡地图、飞线地图、地图组件、MAP_CHART |
| 补充说明 | 地图组件用于以地理空间维度的可视化方式展示指标分布或流动趋势。地图类型支持气泡地图（SCATTER_MAP，展示省份指标气泡及涟漪特效）与飞线地图（LINE_MAP，展示省份间的飞线流动效果）。该组件需绑定业务对象或平台数据集，配置维度及指标字段，支持排序、省份标签控制、地图交互缩放、特效开关以及显示汇总数据等功能。 |


## 父子结构关系
地图作为一个独立的数据可视化组件，自身即为根节点，不包含嵌套子结构关系。

| structureType | path | parent | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| MAP_CHART | root | - | 是 | 地图主体容器 |


## MAP_CHART 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 地图组件唯一标识编码，随机uuid |
| structureType | String | 是 | "MAP_CHART" | 结构组件类型-地图组件，固定此值 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件，默认不隐藏 |
| bindBusinessObjectCode | String | 是（条件） | - | 绑定的业务对象编码，当datasetType为BUSINESS_OBJECT_OPTION时必填，否则可空 |
| bindBusinessObjectName | String | 是（条件） | - | 绑定的业务对象名称，当datasetType为BUSINESS_OBJECT_OPTION时必填，必须从文档中提取“业务对象名称”赋值，否则可空。 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| orderSeq | Number | 是 | 0 | 在页面中的同级组件排序序号 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 图表名称-多语言，默认是一个Map对象 (含 en_US, zh_CN) |
| titleHiddenFlag | Boolean | 否 | true | 图表名称是否隐藏 |
| subTitle | Object | 否 | - | 副标题名称-多语言，默认是一个Map对象 (含 en_US, zh_CN) |
| mapType | String | 否 | "LINE_MAP" | 地图类型，可选值：气泡地图(SCATTER_MAP)、飞线地图(LINE_MAP) |
| datasetType | String | 否 | "BUSINESS_OBJECT_OPTION" | 数据集类型，可选值：业务对象(BUSINESS_OBJECT_OPTION)、平台数据集(DATA_SET) |
| dataset | Object | 否 | - | 数据集或业务对象配置对象，可选Lov。当datasetType为BUSINESS_OBJECT_OPTION时，为空对象`{}`不包含字段；当datasetType为DATA_SET时，包含字段如datasetCode、datasetName |
| reportDsColumnList | Array | 否 | - | 维度字段列表。列表项为包含业务对象字段信息或数据集列的Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| reportCompColumnList | Array | 否 | - | 指标字段列表。列表项为包含业务对象字段信息或数据集列的Object（格式如 `{"businessObjectFieldCode":"字段编码","businessObjectFieldName":"字段名称"}`，业务对象数据集下补充字段类型`componentType`） |
| dataOrder | Array | 否 | [] | 数据排序规则列表。包含排序字段和排序方向（升序/降序） |
| indicatorCalculation | String | 否 | "COL_SUM" | 计算方式，可选值：求和(COL_SUM)、平均值(COL_AVG)、计数(COL_COUNT)、去重计数(COL_DISTINCTCOUNT)、最大值(COL_MAX)、最小值(COL_MIN) |
| calculationEmptyValueFlag | Boolean | 否 | true | 空值是否参与计算 |
| labelDecimalPlaces | Number | 否 | 2 | 小数位数，可选范围0到10 |
| tailMethod | String | 否 | "round" | 尾数处理方式，可选值：四舍五入(round)、去尾(floor)、进一(ceil) |
| roamFlag | Boolean | 否 | false | 开启缩放，可选值：开启(true)、关闭(false) |
| lineGeoLabelShow | Boolean | 否 | true | 显示省份标签，仅飞线地图有效，可选值：显示(true)、隐藏(false) |
| scatterGeoLabelShow | String | 否 | "true" | 显示省份标签，仅气泡地图有效，可选值：是("true"或true)、否("false"或false)、仅显示指标有值的省份标签("onlyValue") |
| effectShow | Boolean | 否 | true | 开启特效，可选值：开启(true)、关闭(false) |
| summaryFlag | Boolean | 否 | false | 仅当datasetType为BUSINESS_OBJECT_OPTION时有效，是否开启汇总字段配置 |
| showPlacement | String | 否 | "leftMid" | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总显示位置，可选值：左上(leftTop)、左中(leftMid)、左下(leftBottom)、右上(rightTop)、右中(rightMid)、右下(rightBottom)、上中(topMid)、下中(bottomMid) |
| summaryWayList | Array | 否 | - | 仅当datasetType为BUSINESS_OBJECT_OPTION且summaryFlag为true时有效，汇总字段及计算方式配置列表，详见 [图表组件公共子字段说明](#图表组件公共子字段说明) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组中 |
| styles.condiKey | String | 否 | - | 条件样式判断条件 |
| styles.theme | Object/String | 否 | - | 素材中心主题，默认不生成 |
| styles.codeSnippet | Object/String | 否 | - | 代码片段，默认不生成 |
| styles.backgroundColor | String | 否 | - | 背景颜色 |
| styles.pictureUploadMode | String | 否 | - | 背景图片上传模式，可选值：local (本地上传), url (URL图片地址) |
| styles.storageCode | String | 否 | - | 存储编码 |
| styles.bucketName | String | 否 | - | 桶名 |
| styles.storageDirectory | String | 否 | - | 上传目录 |
| styles.uploadPicture | Object | 否 | - | 上传图片配置，包含 url 和 fileName 属性 |
| styles.pictureUrl | String | 否 | - | URL图片地址 |
| styles.fillMode | String | 否 | - | 背景图片填充方式，可选值：cover (填充), contain (适应), auto (自动) |
| styles.border | Boolean | 否 | - | 图表是否有边框 |
| styles.borderColor | String | 否 | - | 边框颜色 |
| styles.borderRadius | Number | 否 | - | 边框圆角，单位px |
| styles.borderWidth | Number | 否 | - | 描边宽度，单位px |
| styles.borderStyle | String | 否 | "solid" | 边框类型，可选值：solid (实线), dotted (点线), dashed (虚线) |
| styles.borderVisibility | Object | 否 | {"topFlag":true,"bottomFlag":true,"leftFlag":true,"rightFlag":true} | 边框可见性，包含 topFlag, bottomFlag, leftFlag, rightFlag |
| styles.borderVisibility.topFlag | Boolean | 否 | true | 顶部边框是否显示 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | true | 底部边框是否显示 |
| styles.borderVisibility.leftFlag | Boolean | 否 | true | 左侧边框是否显示 |
| styles.borderVisibility.rightFlag | Boolean | 否 | true | 右侧边框是否显示 |
| styles.width | Number | 否 | - | 图表宽度，自适应可不填，单位px |
| styles.height | Number | 否 | - | 图表高度，自适应可不填，单位px |
| styles.marginTop | Number | 否 | - | 外边距-上，单位px |
| styles.marginBottom | Number | 否 | - | 外边距-下，单位px |
| styles.marginLeft | Number | 否 | - | 外边距-左，单位px |
| styles.marginRight | Number | 否 | - | 外边距-右，单位px |
| styles.paddingTop | Number | 否 | - | 内边距-上，单位px |
| styles.paddingBottom | Number | 否 | - | 内边距-下，单位px |
| styles.paddingLeft | Number | 否 | - | 内边距-左，单位px |
| styles.paddingRight | Number | 否 | - | 内边距-右，单位px |
| styles.labelFontSize | Number | 否 | - | 标题字号，单位px |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否带有下划线 |
| styles.labelItalic | Boolean | 否 | - | 标题是否倾斜 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.icon | String | 否 | - | 标题图标 |
| styles.iconColor | String | 否 | - | 图标颜色 |
| styles.titlePosition | String | 否 | - | 标题方向，可选值：上中(top)、右中(right)、下中(bottom)、左中(left)、左上(leftTop)、右上(rightTop)、左下(leftBottom)、右下(rightBottom) |
| styles.titlePaddingTop | Number | 否 | - | 标题边距-上，单位px |
| styles.titlePaddingBottom | Number | 否 | - | 标题边距-下，单位px |
| styles.titlePaddingLeft | Number | 否 | - | 标题边距-左，单位px |
| styles.titlePaddingRight | Number | 否 | - | 标题边距-右，单位px |
| styles.subLabelFontSize | Number | 否 | - | 副标题字号，单位px |
| styles.subLabelBold | Boolean | 否 | - | 副标题是否加粗 |
| styles.subLabelUnderline | Boolean | 否 | - | 副标题是否带有下划线 |
| styles.subLabelItalic | Boolean | 否 | - | 副标题是否倾斜 |
| styles.subLabelColor | String | 否 | - | 副标题颜色 |
| styles.showLegendFlag | Boolean | 否 | - | 是否显示图例 |
| styles.legendPosition | String | 否 | - | 图例位置，可选值：上(top)、右(right)、下(bottom)、左(left) |
| styles.legendPadding.paddingTop | Number | 否 | - | 图例边距-上，单位px。受控于图例位置，仅当legendPosition为top时才生成配置 |
| styles.legendPadding.paddingBottom | Number | 否 | - | 图例边距-下，单位px。受控于图例位置，仅当legendPosition为bottom时才生成配置 |
| styles.legendPadding.paddingLeft | Number | 否 | - | 图例边距-左，单位px。受控于图例位置，仅当legendPosition为left时才生成配置 |
| styles.legendPadding.paddingRight | Number | 否 | - | 图例边距-右，单位px。受控于图例位置，仅当legendPosition为right时才生成配置 |
| styles.geoLabelColor | String | 否 | - | 地理坐标标签颜色 |
| styles.geoAreaColor | String | 否 | - | 地理坐标区域颜色 |
| styles.geoActiveAreaColor | String | 否 | - | 地理坐标激活区域颜色 |
| styles.geoEmphasisAreaColor | String | 否 | - | 地理坐标区域悬浮颜色 |
| styles.geoBorderColor | String | 否 | - | 地理坐标边框颜色 |
| styles.geoBorderWidth | Number | 否 | 1 | 地理坐标边框大小 |
| styles.geoBorderType | String | 否 | "solid" | 地理坐标边框类型，可选值：solid (实线), dotted (点线), dashed (虚线) |
| styles.scatterType | String | 否 | "effectScatter" | 气泡类型，仅气泡地图有效，可选值：气泡(scatter)、涟漪气泡(effectScatter) |
| styles.scatterSymbol | String | 否 | "circle" | 标记形状，仅气泡地图有效，可选值：圆形(circle)、矩形(rect)、圆角矩形(roundRect)、三角形(triangle)、菱形(diamond)、针形(pin)、箭头形(arrow)、无(none) |
| styles.scatterColorBy | String | 否 | "series" | 取色方式，仅气泡地图有效，可选值：系列(series)、数据(data) |
| styles.scatterSymbolSize | Number | 否 | - | 气泡大小，仅气泡地图有效 |
| styles.scatterColor | String | 否 | - | 气泡颜色，仅气泡地图有效 |
| styles.scatterLabelPosition | String | 否 | "inside" | 标签位置，仅气泡地图有效，可选值：上(top)、右(right)、下(bottom)、左(left)、内部(inside) |
| styles.scatterLabelColor | String | 否 | - | 标签颜色，仅气泡地图有效 |
| styles.effectSymbol | String | 否 | "circle" | 特效标记形状，仅飞线地图有效，可选值与styles.scatterSymbol相同 |
| styles.effectSymbolSize | Number | 否 | 3 | 特效标记大小，仅飞线地图有效 |
| styles.effectPeriod | Number | 否 | 4 | 动画时间（秒），仅飞线地图有效 |
| styles.effectColor | String | 否 | - | 特效标记颜色，仅飞线地图有效 |
| styles.effectTrailLength | Number | 否 | 0.2 | 尾迹长度（拖尾残影长度），仅飞线地图有效，取值范围 0.01 ~ 1 |
| styles.lineMapSymbol | String | 否 | "none" | 静态线标记形状，仅飞线地图有效，可选值与styles.scatterSymbol相同 |
| styles.lineMapSymbolSize | Number | 否 | 10 | 静态线标记大小，仅飞线地图有效 |
| styles.lineMapLineStyleType | String | 否 | "solid" | 飞线类型（线型），仅飞线地图有效，可选值：实线(solid)、点线(dotted)、虚线(dashed) |
| styles.lineMapLineStyleColor | String | 否 | - | 飞线颜色，仅飞线地图有效 |
| styles.lineMapLineStyleWidth | Number | 否 | 1 | 飞线宽度，仅飞线地图有效 |
| styles.lineMapLineStyleOpacity | Number | 否 | 0.5 | 透明度，仅飞线地图有效，取值范围 0 ~ 1 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 地图组件完整示例
```json
[
  {
    "structureCode": "mapChartScatterCodeXx",
    "structureType": "MAP_CHART",
    "bindBusinessObjectCode": "HLOD_SALES_REGION",
    "virtualFlag": false,
    "orderSeq": 1,
    "hiddenFlag": false,
    "attributeJson": {
      "title": {
        "zh_CN": "全国销售业务区域分布图",
        "en_US": "National Sales Region Distribution Map"
      },
      "titleHiddenFlag": false,
      "subTitle": {
        "zh_CN": "各省份核心销售额及增长率监控",
        "en_US": "Sales & Growth Rate Monitoring by Province"
      },
      "mapType": "SCATTER_MAP",
      "datasetType": "BUSINESS_OBJECT_OPTION",
      "dataset": {
        "businessObjectCode": "HLOD_SALES_REGION",
        "businessObjectName": "业务区域对象"
      },
      "reportDsColumnList": [
        { "text": "省份", "code": "province", "deletedFlag": false }
      ],
      "reportCompColumnList": [
        { "text": "销售额", "code": "salesAmount", "deletedFlag": false }
      ],
      "dataOrder": [],
      "indicatorCalculation": "COL_SUM",
      "calculationEmptyValueFlag": true,
      "labelDecimalPlaces": 2,
      "tailMethod": "round",
      "roamFlag": true,
      "scatterGeoLabelShow": "onlyValue",
      "effectShow": true,
      "summaryFlag": true,
      "showPlacement": "leftBottom",
      "summaryWayList": [
        {
          "id": "map-summary-uuid-1",
          "summaryFieldCode": "salesAmount",
          "summaryWay": "COL_SUM",
          "calculationEmptyValueFlag": true,
          "labelDecimalPlaces": 2,
          "tailMethod": "round"
        }
      ],
      "styles": [
        {
          "styleCode": "default",
          "condiKey": null,
          "backgroundColor": "#0B1528",
          "pictureUploadMode": null,
          "storageCode": null,
          "bucketName": null,
          "storageDirectory": null,
          "uploadPicture": null,
          "pictureUrl": null,
          "fillMode": null,
          "border": true,
          "borderColor": "#1F3A60",
          "borderRadius": 12,
          "borderWidth": 2,
          "borderStyle": "solid",
          "borderVisibility": {
            "topFlag": true,
            "bottomFlag": true,
            "leftFlag": true,
            "rightFlag": true
          },
          "width": 1000,
          "height": 600,
          "marginTop": 16,
          "marginBottom": 16,
          "marginLeft": 16,
          "marginRight": 16,
          "paddingTop": 24,
          "paddingBottom": 24,
          "paddingLeft": 24,
          "paddingRight": 24,
          "labelFontSize": 18,
          "labelBold": true,
          "labelUnderline": false,
          "labelItalic": false,
          "labelColor": "#FFFFFF",
          "icon": "map",
          "iconColor": "#00E5FF",
          "titlePosition": "leftTop",
          "titlePaddingTop": 12,
          "titlePaddingBottom": 12,
          "titlePaddingLeft": 0,
          "titlePaddingRight": 0,
          "subLabelFontSize": 13,
          "subLabelBold": false,
          "subLabelUnderline": false,
          "subLabelItalic": false,
          "subLabelColor": "#A0AEC0",
          "showLegendFlag": true,
          "legendPosition": "bottom",
          "legendPadding": {
            "paddingBottom": 8
          },
          "scatterType": "effectScatter",
          "scatterSymbol": "circle",
          "scatterColorBy": "series",
          "scatterSymbolSize": 15,
          "scatterColor": "#00FFCC",
          "scatterLabelPosition": "inside",
          "scatterLabelColor": "#FFFF00",
          "geoLabelColor": "#E2E8F0",
          "geoAreaColor": "#1E293B",
          "geoActiveAreaColor": "#3B82F6",
          "geoEmphasisAreaColor": "#60A5FA",
          "geoBorderColor": "#475569",
          "geoBorderWidth": 1,
          "geoBorderType": "solid"
        }
      ]
    }
  }
]
```

```json
[
  {
    "structureCode": "mapChartLineCodeXx",
    "structureType": "MAP_CHART",
    "bindBusinessObjectCode": "HLOD_LOGISTICS_FLOW",
    "virtualFlag": false,
    "orderSeq": 2,
    "hiddenFlag": false,
    "attributeJson": {
      "title": {
        "zh_CN": "全国物流运输干线流量图",
        "en_US": "National Logistics Flow Map"
      },
      "titleHiddenFlag": false,
      "subTitle": {
        "zh_CN": "核心城市节点间货运流动与运输时效监控",
        "en_US": "Logistics Flow and Transit Time Monitoring"
      },
      "mapType": "LINE_MAP",
      "datasetType": "BUSINESS_OBJECT_OPTION",
      "dataset": {
        "businessObjectCode": "HLOD_LOGISTICS_FLOW",
        "businessObjectName": "物流流量对象"
      },
      "reportDsColumnList": [
        { "text": "起点", "code": "startCity", "deletedFlag": false },
        { "text": "终点", "code": "endCity", "deletedFlag": false }
      ],
      "reportCompColumnList": [
        { "text": "货运量", "code": "cargoVolume", "deletedFlag": false }
      ],
      "dataOrder": [],
      "indicatorCalculation": "COL_SUM",
      "calculationEmptyValueFlag": true,
      "labelDecimalPlaces": 2,
      "tailMethod": "round",
      "roamFlag": true,
      "lineGeoLabelShow": true,
      "effectShow": true,
      "summaryFlag": false,
      "styles": [
        {
          "styleCode": "default",
          "condiKey": null,
          "backgroundColor": "#070E1A",
          "pictureUploadMode": null,
          "storageCode": null,
          "bucketName": null,
          "storageDirectory": null,
          "uploadPicture": null,
          "pictureUrl": null,
          "fillMode": null,
          "border": true,
          "borderColor": "#0F203D",
          "borderRadius": 16,
          "borderWidth": 1,
          "borderStyle": "solid",
          "borderVisibility": {
            "topFlag": true,
            "bottomFlag": true,
            "leftFlag": true,
            "rightFlag": true
          },
          "width": 1200,
          "height": 800,
          "marginTop": 20,
          "marginBottom": 20,
          "marginLeft": 20,
          "marginRight": 20,
          "paddingTop": 30,
          "paddingBottom": 30,
          "paddingLeft": 30,
          "paddingRight": 30,
          "labelFontSize": 20,
          "labelBold": true,
          "labelUnderline": false,
          "labelItalic": false,
          "labelColor": "#FFFFFF",
          "icon": "link",
          "iconColor": "#FF6B6B",
          "titlePosition": "leftTop",
          "titlePaddingTop": 15,
          "titlePaddingBottom": 15,
          "titlePaddingLeft": 0,
          "titlePaddingRight": 0,
          "subLabelFontSize": 14,
          "subLabelBold": false,
          "subLabelUnderline": false,
          "subLabelItalic": false,
          "subLabelColor": "#8F9CAE",
          "showLegendFlag": false,
          "legendPosition": "bottom",
          "legendPadding": { "paddingBottom": 10 },
          "effectSymbol": "circle",
          "effectSymbolSize": 4,
          "effectPeriod": 5,
          "effectColor": "#FF007F",
          "effectTrailLength": 0.3,
          "lineMapSymbol": "none",
          "lineMapSymbolSize": 8,
          "lineMapLineStyleType": "solid",
          "lineMapLineStyleColor": "#00E5FF",
          "lineMapLineStyleWidth": 2,
          "lineMapLineStyleOpacity": 0.7,
          "geoLabelColor": "#94A3B8",
          "geoAreaColor": "#0F172A",
          "geoActiveAreaColor": "#0EA5E9",
          "geoEmphasisAreaColor": "#38BDF8",
          "geoBorderColor": "#334155",
          "geoBorderWidth": 2,
          "geoBorderType": "dashed"
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] `mapType` 是否配置正确，气泡地图选择 `SCATTER_MAP`，飞线地图选择 `LINE_MAP`
- [ ] `scatterGeoLabelShow` 是否为气泡地图独有配置，且当需要只显示有值的省份标签时赋值 `"onlyValue"`
- [ ] `lineGeoLabelShow` 是否为飞线地图独有配置且为布尔值
- [ ] 所有样式属性是否统一加上了 `styles.` 前缀并放置于第一个 `styles` 对象中
- [ ] 气泡地图独有样式字段(如 `scatterType`, `scatterSymbol`, `scatterColorBy`, `scatterSymbolSize`, `scatterColor`, `scatterLabelPosition`, `scatterLabelColor`)是否正确配置在 styles 数组第一个对象中
- [ ] 飞线地图独有样式字段(如 `effectSymbol`, `effectSymbolSize`, `effectPeriod`, `effectColor`, `effectTrailLength`, `lineMapSymbol`, `lineMapSymbolSize`, `lineMapLineStyleType`, `lineMapLineStyleColor`, `lineMapLineStyleWidth`, `lineMapLineStyleOpacity`)是否正确配置在 styles 数组第一个对象中
- [ ] 地理坐标及区域样式字段(如 `geoLabelColor`, `geoAreaColor`, `geoActiveAreaColor`, `geoEmphasisAreaColor`, `geoBorderColor`, `geoBorderWidth`, `geoBorderType`)是否已物理扁平化至 styles 数组第一个对象中
- [ ] `hiddenFlag` 是否已正确剥离到根层级且无 `type` 字段

# COMBINE_COLUMN 组合列组件技能
**前置要求**：生成组合列组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | COMBINE_COLUMN |
| 技能名称 | 组合列组件 |
| 触发关键词 | 组合列、多层嵌套列、组合列组件、COMBINE_COLUMN |
| 补充说明 | 组合列组件用于在（树）列表数据域（TABLE_BODY）中对多个数据域字段进行组合与嵌套展示。支持多层嵌套，最多支持五层。 |


## 父子结构关系
组合列组件可以挂载在（树）列表数据域（TABLE_BODY）下，也可以挂载在另一个组合列（COMBINE_COLUMN）下，实现多层嵌套（最多五层）。

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| COMBINE_COLUMN | TABLE_BODY 或 COMBINE_COLUMN | 是 | 组合列组件，支持多层嵌套（最多五层） |


## COMBINE_COLUMN 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 组合列唯一标识编码，随机uuid |
| structureType | String | 是 | "COMBINE_COLUMN" | 结构组件类型-组合列，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，关联 TABLE_BODY 或上级 COMBINE_COLUMN 的 structureCode |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件，默认不隐藏 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| orderSeq | Number | 是 | 0 | 组合列在同级列/字段中的排序序号，默认从0开始 |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 组合列名称-多语言，必填。生成时去掉类似“组合列”的后缀及括号 |
| displayJson | Object | 是 | - | 画布显示配置 |
| displayJson.parentVisData | String | 是 | "TABLE_BODY.field" | 如果挂载在数据域（TABLE_BODY）下就是`TABLE_BODY.field`，但如果是挂载在另一个组合列下则为`COMBINE_COLUMN.field` |
| help | Object | 否 | - | 输入提示-多语言 |
| lockMode | String | 否 | "none" | 固定位置，枚举值有左固定(left)、不固定(none)、右固定(right) |
| textAlign | String | 否 | "center" | 标题对齐方式，枚举值有左对齐(left)、居中(center)、右对齐(right) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组第一个对象中 |
| styles.condiKey | String | 否 | - | 条件样式判断条件 |
| styles.labelFontSize | Number | 否 | - | 标题字号，单位px，可选值：12, 13, 14, 15, 16 |
| styles.labelBold | Boolean | 否 | false | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | false | 标题是否加下划线 |
| styles.labelItalic | Boolean | 否 | false | 标题是否使用斜体 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.columnBackgroundColor | String | 否 | - | 列头背景颜色 |
| styles.compLabelWidth | Number | 否 | - | 字段标题宽度，自适应可不填，单位px |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 组合列完整示例
```json
[
  {
    "structureCode": "tableBodyCodeXx",
    "structureType": "TABLE_BODY",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "rowHeightAutoFlag": false,
      "customSortHiddenFlag": true,
      "virtualScrollFlag": false,
      "batchDataProcessingModeFlag": false,
      "totalCountFlag": true,
      "pageSize": 10,
      "maxPageSize": 100,
      "pageSizeOptions": [10, 20, 50, 100],
      "borderShowFlag": true
    }
  },
  {
    "structureCode": "combineColParentXx",
    "structureType": "COMBINE_COLUMN",
    "parentStructureCode": "tableBodyCodeXx",
    "displayJson": { "parentVisData": "TABLE_BODY.field" },
    "orderSeq": 1,
    "hiddenFlag": false,
    "virtualFlag": false,
    "attributeJson": {
      "title": { "zh_CN": "客户信息", "en_US": "Customer Info" },
      "help": { "zh_CN": "显示客户基础信息" },
      "lockMode": "left",
      "styles": [
        {
          "styleCode": "default",
          "textAlign": "center",
          "labelFontSize": 14,
          "labelBold": true,
          "labelColor": "#333333",
          "columnBackgroundColor": "#F5F5F5"
        }
      ]
    }
  },
  {
    "structureCode": "combineColChildXx",
    "structureType": "COMBINE_COLUMN",
    "parentStructureCode": "combineColParentXx",
    "displayJson": { "parentVisData": "COMBINE_COLUMN.field" },
    "orderSeq": 1,
    "hiddenFlag": false,
    "virtualFlag": false,
    "attributeJson": {
      "title": { "zh_CN": "联系人", "en_US": "Contact" },
      "lockMode": "none",
      "styles": [
        {
          "styleCode": "default",
          "textAlign": "left",
          "labelFontSize": 12,
          "labelBold": false
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] `parentStructureCode` 是否有效引用，必须指向 `TABLE_BODY` 或上级 `COMBINE_COLUMN` 编码
- [ ] `displayJson.parentVisData` 是否有效，必须按挂载组件设为 `TABLE_BODY.field` 或 `COMBINE_COLUMN.field`
- [ ] 嵌套层级是否符合最高五层的限制
- [ ] 所有的 `styles.` 属性是否均放入了第一个 styles 对象中且完成物理扁平化
- [ ] 基础属性中是否已经完全过滤 `type` 字段
- [ ] `hiddenFlag` 是否已经放置在根结构层级，且 `attributeJson` 内部无 `hiddenFlag` 和 `props.` 前缀
- [ ] 组合列挂载在另一个组合列下 固定位置`lockMode` 只能是不固定（`none`）

# AGGREGATE_COLUMN 聚合列组件技能
**前置要求**：生成聚合列组件前，必须先遵守 [`结构组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | AGGREGATE_COLUMN |
| 技能名称 | 聚合列组件 |
| 触发关键词 | 聚合列、聚合列组件、AGGREGATE_COLUMN |
| 补充说明 | 聚合列组件用于将列表数据域的多个字段及单元格在同一列中进行聚合与嵌套展示。支持通过子级结构组件实现精细化的单元格与布局控制。 |


## 父子结构关系
聚合列组件具有固定的父子级层级关系，其底层结构由主体容器以及单元格组件级联构成（中间DOM容器不生成）：

| structureType | parent | 必填 | 说明 |
| --- | --- | --- | --- |
| AGGREGATE_COLUMN | TABLE_BODY 或 COMBINE_COLUMN | 是 | 聚合列主体容器，挂载于列表数据域（TABLE_BODY）或上级组合列（COMBINE_COLUMN）下 |
| AGGREGATE_COLUMN_CELL | AGGREGATE_COLUMN | 是 | 聚合列单元格组件，直接挂载于聚合列主体容器下 |


## AGGREGATE_COLUMN 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 聚合列唯一标识编码，随机uuid |
| structureType | String | 是 | "AGGREGATE_COLUMN" | 结构组件类型-聚合列，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，关联 TABLE_BODY 或上级 COMBINE_COLUMN 的 structureCode |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件，默认不隐藏 |
| virtualFlag | Boolean | 是 | false | 是否为虚拟组件，固定为false |
| orderSeq | Number | 是 | 0 | 聚合列在同级列中的排序序号，默认从0开始 |
| displayJson | Object | 是 | - | 画布显示配置 |
| displayJson.parentVisData | String | 是 | "TABLE_BODY.field" | 如果挂载在数据域（TABLE_BODY）下就是`TABLE_BODY.field`，但如果是挂载在另一个组合列下则为`COMBINE_COLUMN.field` |
| `基础属性字段` |  |  |  |  |
| title | Object | 是 | - | 聚合列名称-多语言，必填。生成时去掉类似“聚合列”的后缀及括号 |
| help | Object | 否 | - | 输入提示-多语言 |
| lockMode | String | 否 | "none" | 固定位置，可选值：左固定(left)、不固定(none)、右固定(right) |
| initCellRowNum | Number | 否 | 3 | 初始显示的单元格行数，超出初始显示的行默认收起 |
| textAlign | String | 否 | "left" | 标题对齐方式，可选值：跟随主题(default)、左对齐(left)、居中(center)、右对齐(right) |
| width | Number | 否 | 250 | 单列宽度，单位px，范围 0-1600 |
| align | String | 否 | - | 纵向对齐方式批量配置，可选值：顶部(start)、居中(center)、底部(end) |
| justify | String | 否 | - | 横向对齐方式批量配置，可选值：左对齐(start)、居中(center)、右对齐(end) |
| useColonFlag | String/Boolean | 否 | - | 字段标签使用冒号，可选值：是(true)、否(false)、跟随主题(default) |
| labelLayout | String | 否 | - | 字段标签布局，可选值：跟随主题(default)、左右（左对齐）(horizontalLeft)、左右（右对齐）(horizontalRight)、左右（居中）(horizontalCenter)、上下(vertical)、无标签(none) |
| textOverflow | String | 否 | - | 字段值超长显示方式，可选值：省略(overflow)、换行(wrap) |
| cols | Number | 否 | - | 列数，表示栅格布局中的列数 |
| rows | Number | 否 | - | 行数，表示栅格布局中的行数 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组第一个对象中 |
| styles.condiKey | String | 否 | - | 条件样式判断条件 |
| styles.labelFontSize | Number | 否 | - | 标题字号，单位px，可选值：12, 13, 14, 15, 16 |
| styles.labelBold | Boolean | 否 | false | 标题是否加粗 |
| styles.labelUnderline | Boolean | 否 | false | 标题是否加下划线 |
| styles.labelItalic | Boolean | 否 | false | 标题是否使用斜体 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.columnBackgroundColor | String | 否 | - | 列头背景颜色 |
| styles.lineCellBackgroundColor | String | 否 | - | 列单元格背景颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


**隐式动态补全与格栅定位规则**：

+ **一室一灯原则**：一个单元格（AGGREGATE_COLUMN_CELL）下至多只能承载一个字段基础组件。
+ **单元格数量补全**：若在列表中识别到下游有属于该聚合列的业务字段，但在结构配置中并未提供平级的 `AGGREGATE_COLUMN_CELL`，则必须根据业务字段的总数，补全对应数量的 `AGGREGATE_COLUMN_CELL`（至少有一个），并且使业务字段的 `parentStructureCode` 重定向绑定至这些单元格上。
+ **栅格网格定位**：使用 `cols` 和 `rows` 定义整个聚合列的网格布局（如：2行3列，共6格），子单元格通过 `colSpan` 和 `rowSpan` 定位其所占的网格面积。

## AGGREGATE_COLUMN_CELL 配置生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| structureCode | String | 是 | - | 聚合列单元格唯一标识编码，随机uuid |
| structureType | String | 是 | "AGGREGATE_COLUMN_CELL" | 结构组件类型-聚合列单元格，固定此值 |
| parentStructureCode | String | 是 | - | 父级结构组件编码，直接关联同组件下的 AGGREGATE_COLUMN 的 structureCode |
| hiddenFlag | Boolean | 否 | false | 是否隐藏该组件，默认不隐藏 |
| orderSeq | Number | 是 | 0 | 单元格在同级中的排序序号，默认从0开始 |
| displayJson | Object | 是 | - | 画布显示配置 |
| displayJson.parentVisData | String | 是 | "AGGREGATE_COLUMN_CELL.slot" | 固定是`AGGREGATE_COLUMN_CELL.slot` |
| `基础属性字段` |  |  |  |  |
| colSpan | Number | 否 | 1 | 跨列数，表明单元格所占栅格列数 |
| rowSpan | Number | 否 | 1 | 跨行数，表明单元格所占栅格行数 |
| align | String | 否 | "start" | 纵向对齐方式，可选值：顶部(start)、居中(center)、底部(end) |
| justify | String | 否 | "start" | 横向对齐方式，可选值：左对齐(start)、居中(center)、右对齐(end) |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成，配置时请放在 styles 数组第一个对象中 |
| styles.condiKey | String | 否 | - | 单元格条件样式判断条件 |
| styles.backgroundColor | String | 否 | - | 单元格背景颜色 |
| styles.width | Number | 否 | - | 单元格宽度，单位px，自适应可不填，最大值99999，最小值1 |
| styles.height | Number | 否 | - | 单元格高度，单位px，自适应可不填，最大值99999，最小值1 |
| styles.border | Boolean | 否 | - | 单元格边框，可选值：无边框(false)、有边框(true) |
| styles.borderColor | String | 否 | - | 边框颜色 |
| styles.borderRadius | Number | 否 | - | 边框圆角，单位px，最大值99999，最小值0 |
| styles.borderWidth | Number | 否 | - | 描边宽度，单位px，最大值99999，最小值0 |
| styles.borderStyle | String | 否 | "solid" | 边框类型，可选值：实线(solid)、点线(dotted)、虚线(dashed) |
| styles.borderVisibility.topFlag | Boolean | 否 | true | 单元格上边框是否可见 |
| styles.borderVisibility.bottomFlag | Boolean | 否 | true | 单元格下边框是否可见 |
| styles.borderVisibility.leftFlag | Boolean | 否 | true | 单元格左边框是否可见 |
| styles.borderVisibility.rightFlag | Boolean | 否 | true | 单元格右边框是否可见 |
| styles.marginTop | Number | 否 | - | 外边距-上，单位px |
| styles.marginRight | Number | 否 | - | 外边距-右，单位px |
| styles.marginBottom | Number | 否 | - | 外边距-下，单位px |
| styles.marginLeft | Number | 否 | - | 外边距-左，单位px |
| styles.paddingTop | Number | 否 | - | 内边距-上，单位px |
| styles.paddingRight | Number | 否 | - | 内边距-右，单位px |
| styles.paddingBottom | Number | 否 | - | 内边距-下，单位px |
| styles.paddingLeft | Number | 否 | - | 内边距-左，单位px |
| styles.styleCode | String | 否 | "default" | 样式模板编码，默认样式的值为default |


## 聚合列完整示例
```json
[
  {
    "structureCode": "tableBodyCodeXx",
    "structureType": "TABLE_BODY",
    "parentStructureCode": "tableCodeXx",
    "orderSeq": 0,
    "attributeJson": {
      "rowHeightAutoFlag": false,
      "customSortHiddenFlag": true,
      "virtualScrollFlag": false,
      "batchDataProcessingModeFlag": false,
      "totalCountFlag": true,
      "pageSize": 10,
      "maxPageSize": 100,
      "pageSizeOptions": [10, 20, 50, 100],
      "borderShowFlag": true
    }
  },
  {
    "structureCode": "aggregateColParentXx",
    "structureType": "AGGREGATE_COLUMN",
    "parentStructureCode": "tableBodyCodeXx",
    "orderSeq": 1,
    "hiddenFlag": false,
    "virtualFlag": false,
    "attributeJson": {
      "title": { "zh_CN": "商品汇总", "en_US": "Product Aggregate" },
      "help": { "zh_CN": "展示商品汇总信息" },
      "lockMode": "left",
      "initCellRowNum": 3,
      "textAlign": "left",
      "width": 300,
      "align": "center",
      "justify": "start",
      "useColonFlag": true,
      "labelLayout": "horizontalRight",
      "textOverflow": "overflow",
      "cols": 3,
      "rows": 2,
      "styles": [
        {
          "styleCode": "default",
          "labelFontSize": 14,
          "labelBold": true,
          "labelColor": "#333333",
          "columnBackgroundColor": "#F5F5F5",
          "lineCellBackgroundColor": "#FFFFFF"
        }
      ]
    }
  },
  {
    "structureCode": "aggregateColCellXx",
    "structureType": "AGGREGATE_COLUMN_CELL",
    "parentStructureCode": "aggregateColParentXx",
    "orderSeq": 0,
    "hiddenFlag": false,
    "attributeJson": {
      "colSpan": 1,
      "rowSpan": 1,
      "align": "center",
      "justify": "start",
      "styles": [
        {
          "styleCode": "default",
          "backgroundColor": "#FAFAFA",
          "width": 100,
          "height": 40,
          "border": true,
          "borderColor": "#D9D9D9",
          "borderRadius": 4,
          "borderWidth": 1,
          "borderStyle": "solid",
          "borderVisibility": {
            "topFlag": true,
            "bottomFlag": true,
            "leftFlag": true,
            "rightFlag": true
          },
          "marginTop": 4,
          "marginRight": 4,
          "marginBottom": 4,
          "marginLeft": 4,
          "paddingTop": 8,
          "paddingRight": 8,
          "paddingBottom": 8,
          "paddingLeft": 8
        }
      ]
    }
  }
]
```

## 决策检查点
- [ ] `parentStructureCode` 是否有效引用，必须指向 `TABLE_BODY` 或上级 `COMBINE_COLUMN` 编码
- [ ] `displayJson.parentVisData` 是否有效，必须按挂载组件设为 `TABLE_BODY.field` 或 `COMBINE_COLUMN.field`
- [ ] 所有子组件的 `parentStructureCode` 是否有效级联引用，并且没有生成中间 DOM 容器 `AGGREGATE_COLUMN_BODY`
- [ ] 聚合列是否正确配置了 `cols` 和 `rows` 栅格行列数，且子单元格配置了有效的 `colSpan` 和 `rowSpan` 网格定位数据
- [ ] 是否遵循一室一灯原则，每个单元格（`AGGREGATE_COLUMN_CELL`）下至多只能承载一个基础组件
- [ ] 聚合列中是否生成了至少一个单元格，且单元格总数补全，确保没有字段直接挂在聚合列主体下
- [ ] 所有布尔值（如 `hiddenFlag`、`virtualFlag`、`labelBold`、`border` 等）是否成功映射且未保留 `props.` 前缀
- [ ] 所有的样式属性是否均放入了第一个 `styles` 对象中并完成了扁平化物理展开
- [ ] 内外边距属性（针对 `margin&padding`）是否已正确物理展开为 8 个独立的 `styles.marginTop` 等属性
- [ ] 边框可见性属性（针对 `borderVisibility`）是否已正确物理展开为 4 个独立的 `styles.borderVisibility.*Flag` 属性
- [ ] 根结构字段中的 `hiddenFlag` 是否已正确剥离到最外层，且在 `attributeJson` 内部无冗余的 `hiddenFlag` 与 `type` 字段
- [ ] 聚合列挂载在组合列下时，固定位置 `lockMode` 只能是不固定（`none`）
