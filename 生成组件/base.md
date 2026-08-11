# 全局通用规则（GLOBAL）
本文定义**基础组件**在生成 JSON 时必须共同遵守的规则。任何分类型规则与本文冲突时，以本文为准（除非分类型规则显式声明“覆盖本条”且不破坏 JSON 合法性与引用一致性）。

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
4. **输出完整 JSON 结构**：输出应用修复后的**完整阶段 JSON 报文**（如本阶段应输出的完整 `{ "components": [...] }`），禁止只输出修改的部分片段或 Patch。

---

## 7. 参数值来源枚举（通用，LOV 组件数据范围控制除外）
以下枚举值适用于**所有涉及"参数值来源"字段的配置**，包括但不限于：选项类字段的 `dataScopeParam`、取值与条件中的参数配置等。

> **注意**：值列表（Lov）组件的 `dataScopeParam[].pathType` 固定值枚举为 `FIXED`（大写），与本节不同，**不适用本节规则**。
>

| 枚举值 | 含义 |
| --- | --- |
| `pageField` | 页面字段 |
| `pageParamFields` | 页面参数 |
| `profileValue` | 系统配置值 |
| `hzeroValueField` | 系统值 |
| `customValueField` | 自定义取值 |
| `combineValue` | 复合取值 |
| `globalVarField` | 全局变量 |
| `FLOW_VAR` | 流程变量 |
| `isNull` | 为空 |
| `defaultValue` | 默认值 |
| `fix` | 固定值 |
| `intl` | 固定值多语言 |
| `customVarField` | 自定义组件变量 |
| `pagination` | 分页参数 |
| `systemContextValue` | 系统上下文 |


---

# 基础组件通用规则（COMPONENTS）
**前置要求**：生成任何基础组件前，必须先遵守 [`全局通用规则`]。

本文件约束**基础组件阶段**输出的 JSON 片段（`components`）。

---

## 1. 输出结构（必须）
最终只输出一个 JSON 对象：

+ 默认情况下仅包含以下键：`{"components":[]}`。
+ 当且仅当存在按条件分组的样式（即非默认样式且 styleCode 值为模板占位符）时，允许且必须额外输出顶层键 `"styleConditionMappings"` 用于映射条件描述，结构为：`{"components":[], "styleConditionMappings":[]}`。

即使本次没有新增任何基础组件，也必须输出上述结构（空数组），禁止输出空对象 `{}`。

---

## 2. 基础组件对象必填字段（必须）
每个基础组件对象必须包含以下一级字段（字段/按钮/纯展示组件存在差异，见下文互斥规则）：

+ `componentCode`：32位字符串
+ `abstractComponentType`：抽象组件类型（只能取示例/规范出现过的值）
+ `hiddenFlag`：布尔，默认 `false`
+ `forbiddenFlag`：布尔，默认 `false`
+ `readonlyFlag`：布尔，默认 `false`
+ `requiredFlag`：布尔，默认 `false`
+ `orderSeq`：数字，表示组件在当前区域内的排序
+ `structureCode`：32位字符串（必须可解析，指向已生成的结构组件）
+ `virtualFlag`：布尔（规则见 3）
+ `displayJson`：对象
+ `attributeJson`：对象（字段/按钮/展示组件所需字段以各组件技能示例/规范为准）
+ `status`：字符串，枚举值 `NEW`（默认）或 `MODIFY`。用于标识当前组件是新增还是修改。

### 2.1 互斥字段规则（必须）
基础组件的“业务绑定字段”存在互斥关系，必须按组件类型选择其一：

1. **字段类组件**（如 TEXT_FIELD/NUMBER_FIELD 等）：必须包含
    - `componentType`：业务字段类型（只能取示例/规范出现过的值）
    - `businessObjectFieldCode`：字段编码（不得为空字符串）
    - 且禁止生成 `businessObjectButtonCode`
2. **按钮类组件**（BUTTON）：必须包含
    - `componentType`：按钮类型
    - `businessObjectButtonCode`：按钮编码（不得为空字符串）
    - 且禁止生成 `businessObjectFieldCode`
3. **纯展示/虚拟组件**（如 TextShow/Picture 等）：是否包含 `componentType`、是否包含 `businessObjectFieldCode` 以各自技能文档的示例/规范为准；但必须满足该技能文档声明的必填属性。

### 2.2 `orderSeq` 排序规则（必须）
1. `orderSeq` 不是可省略字段，基础组件必须生成。
2. `orderSeq` 表示**同一区域内**的排序，默认从 `0` 开始递增。
3. 若设计原文已经明确给出组件顺序（如 `order` / `orderSeq` / 明确的排列顺序），必须优先按设计原文赋值，禁止自行重排。
4. 若同一父区域下存在多个组件共享同一顺序值，按原文保留，禁止为了“连续编号”擅自改写。

### 2.3 顶层状态字段规则（必须）
1. `hiddenFlag`、`forbiddenFlag`、`readonlyFlag`、`requiredFlag` 属于基础组件顶层公共字段，不得错误下沉到 `attributeJson`。
2. 除非设计或组件规则明确要求，否则默认：
    - `hiddenFlag = false`
    - `forbiddenFlag = false`
    - `readonlyFlag = false`
    - `requiredFlag = false`
3. 某些组件技能若明确要求把部分能力同时写入 `attributeJson`，只能按该技能文档执行；但顶层公共字段本身仍需保留。

### 2.4 字段基础组件公共配置说明以及示例（必须理解其结构，TABLE_QUERY_FORM区域下的字段无需遵守该配置）
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 基础组件编码，随机uuid |
| componentType | String | 是 | - | 业务字段类型 |
| abstractComponentType | String | 是 | - | 抽象组件类型 |
| businessObjectFieldCode | String | 是 | - | 字段编码 |
| hiddenFlag | Boolean | 否 | false | 是否隐藏 |
| forbiddenFlag | Boolean | 否 | false | 是否禁用 |
| readonlyFlag | Boolean | 否 | false | 是否只读 |
| requiredFlag | Boolean | 否 | false | 是否必输 |
| orderSeq | Number | 否 | 0 | 组件区域内的排序，默认从0开始 |
| structureCode | String | 是 | - | 所属结构组件编码 |
| bindBusinessObjectCode | String | 否 | - | 同所属结构组件绑定的bindBusinessObjectCode，如果同一个业务对象下根据字段编码找不到匹配的业务对象字段(businessObjectField)则为null |
| virtualFlag | Boolean | 否 | false | 是否为虚拟组件，所属结构组件绑定的业务对象下根据字段编码能找到匹配的业务对象字段(businessObjectField)则为false |
| displayJson | Object | 否 | {} | 画布展示属性配置，默认值为空对象 |
| `基础组件属性配置` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言 |
| help | Object | 否 | - | 输入提示-多语言 |
| placeholder | Object | 否 | - | 占位提示文本-多语言 |
| emptyRender | Object | 否 | - | 空值占位符-多语言 |
| patternRule | String | 否 | custom | 正则规则类型，枚举值有通用(common)、自定义(custom), 默认值为custom，componentType值为"PHONE_NUMBER"、"EMAIL"等值时默认值为"common" |
| pattern | String | 否 | - | 正则表达式内容(非必输)，如果componentType为"PHONE_NUMBER"则默认赋值pattern为^((13[0-9]) |
| patternErrorMessage | Object | 否 | - | 正则表达式错误提示-多语言 |


示例如下：

```json
{
  "componentCode": "commonFieldCodeXx",
  "componentType": "TEXT_FIELD",
  "abstractComponentType": "Input",
  "businessObjectFieldCode": "orderCode",
  "hiddenFlag": false,
  "forbiddenFlag": false,
  "readonlyFlag": false,
  "requiredFlag": false,
  "orderSeq": 0,
  "structureCode": "fbc974bd-c223-4473-80fc-d75cc9dbcec3",
  "bindBusinessObjectCode": "ZQAI2_PURCHASE_ORDER_HEADER",
  "virtualFlag": false,
  "displayJson": {},
  "attributeJson": {
    "label": { "en_US": "Text", "zh_CN": "文本" },
    "help": { "zh_CN": "请输入文本！", "en_US": "请输入文本！" },
    "placeholder": {
      "zh_CN": "这是文本的占位提示文本",
      "en_US": "这是文本占位提示文本"
    },
    "emptyRender": { "zh_CN": "文本的空值占位符", "en_US": "文本" },
    "patternRule": "custom",
    "pattern": "-9]*$",
    "patternErrorMessage": {
      "zh_CN": "请输入正确的文本内容",
      "en_US": "请输入正确的内容"
    }
  }
}
```

注意：

1. 字段类基础组件除各自技能特有属性外，至少要有：
    - 顶层公共字段
    - `attributeJson.label`
    - `attributeJson.styles`
2. `bindBusinessObjectCode` 对字段类组件属于公共字段：
    - 默认与所属结构组件的 `bindBusinessObjectCode` 一致
    - 若该字段找不到同一业务对象下的匹配字段，可为 `null`
3. `attributeJson` 只生成该区域和该组件类型支持的属性；不能因为公共示例里出现，就对所有字段一律生成。

### 2.5 区域级字段公共配置（必须）
**定位说明**：本节定义的区域级公共配置，是字段在挂载到特定区域时支持的**额外可配置属性**。模型在生成组件时，**必须先完整保留**组件自身技能及其公共逻辑要求的核心属性，**再在此基础上叠加**本节对应区域的额外配置。绝不允许以本节未列出某属性为由，裁剪掉组件原有的核心属性。

#### 2.5.1 表单分组及类表单区域（`FORM_GROUP`、`PAGE_FIELD_GROUP`、`TIME_LINE_BODY`）下的字段：
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `attributeJson相关字段` |  |  |  |  |
| rowSpan | Number | 否 | 1 | 跨行，默认值为1，仅表单分组区域(FORM_GROUP)支持该属性 |
| colSpan | Number | 否 | 1 | 跨列，默认值为1，仅表单分组区域(FORM_GROUP)支持该属性 |
| showLabelFlag | Boolean | 否 | true | 是否显示字段名称, 默认值为true，仅表单分组区域(FORM_GROUP)支持该属性 |
| showHelp | String | 否 | "label" | 输入提示样式(非必输)，枚举有浮层提示(label)、固定提示(newLine)，默认值为"label" |
| showMark | Boolean | 否 | false | 是否显示标题标记, 默认值为false |
| allowLinkFlag | Boolean | 否 | false | 是否配置超链接(非必输)，默认值为false |
| labelIcon | String | 否 | - | 输入框左侧图标 |
| labelIconColor | String | 否 | - | 输入框左侧图标颜色 |


示例如下：

```json
{
  "attributeJson": {
    "rowSpan": 1,
    "colSpan": 1,
    "showLabelFlag": true,
    "showHelp": "label",
    "showMark": false,
    "allowLinkFlag": false,
    "labelIcon": "password",
    "labelIconColor": "#ED7D31"
  }
}
```

#### 2.5.2 列表及类列表数据域区域（`TABLE_BODY`、`COMBINE_COLUMN`）下的字段：
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `attributeJson相关字段` |  |  |  |  |
| textAlign | String | 否 | - | 标题对齐方式，枚举值有跟随主题(default)、左对齐(left)、居中(center)、右对齐(right)，如果abstractComponentType类型为"NumberField"、"Currency"则默认值为right，其他类型字段默认值为default |
| contentTextAlign | String | 否 | "default" | 输入框对齐方式，枚举值有跟随主题(default)、左对齐(left)、居中(center)、右对齐(right)，默认值为default |
| tooltip | String | 否 | "overflow" | 数据悬浮提示，枚举值有无(none)、溢出显示(overflow)、总是显示(always)，默认值为overflow |
| sortableFlag | Boolean | 否 | - | 数据是否可排序，如果componentType为"MULTIPLE_RELATION"则默认值为false, 否则默认值为true |
| lockMode | String | 否 | "none" | 固定位置，枚举值有不固定(none)、左固定(left)、右固定(right)，默认值为none |
| width | Number | 否 | 150 | 单列宽度，默认值为150 |
| showMark | Boolean | 否 | false | 是否显示标题标记，默认值为false |
| allowLinkFlag | Boolean | 否 | false | 是否配置超链接(非必输)，默认值为false |
| labelIcon | String | 否 | - | 输入框左侧图标，仅abstractComponentType为`Input`、`NumberField`、`Currency`、`DatePicker`、`DateTimePicker`、`Lov`、`Map`、`Range`类型的组件支持配置 |
| labelIconColor | String | 否 | - | 输入框左侧图标颜色，仅abstractComponentType为`Input`、`NumberField`、`Currency`、`DatePicker`、`DateTimePicker`、`Lov`、`Map`、`Range`类型的组件支持配置 |


示例如下：

```json
{
  "attributeJson": {
    "textAlign": "default",
    "contentTextAlign": "default",
    "tooltip": "overflow",
    "sortableFlag": false,
    "lockMode": "none",
    "width": 150,
    "showMark": false,
    "allowLinkFlag": false,
    "labelIcon": "password",
    "labelIconColor": "#ED7D31"
  }
}
```

#### 2.5.3 列表及类列表筛选域区域（`TABLE_FILTER_BAR`）下的字段：
| 字段名 | 类型 | 必填 | 默认值 | 详细说明 |
| --- | --- | --- | --- | --- |
| `attributeJson相关字段` |  |  |  |  |
| comparator | String | 否 | - | ‌比较符配置‌：用于指定字段值的比较规则，支持多种枚举值，具体包括： + ‌等于相关‌：EQUAL(等于)、EQUAL_CASE_IGNORE(等于忽略大小写) + ‌不等于相关‌：NOT_EQUAL(不等于)、NOT_EQUAL_CASE_IGNORE(不等于忽略大小写) + ‌大小比较相关‌：GREATER_THAN(大于)、GREATER_THAN_OR_EQUAL_TO(大于等于)、LESS_THAN(小于)、LESS_THAN_OR_EQUAL_TO(小于等于) + ‌模糊匹配相关‌：FULLY_FUZZY(全模糊匹配)、FULLY_FUZZY_CASE_IGNORE(全模糊匹配忽略大小写)、NOT_FULLY_FUZZY(文本不包含)、NOT_FULLY_FUZZY_CASE_IGNORE(文本不包含忽略大小写) + ‌前后缀匹配相关‌：AFTER_FUZZY(开始为)、AFTER_FUZZY_CASE_IGNORE(开始为忽略大小写)、NOT_AFTER_FUZZY(不开始为)、NOT_AFTER_FUZZY_CASE_IGNORE(不开始为忽略大小写)、BEFORE_FUZZY(结束为)、BEFORE_FUZZY_CASE_IGNORE(结束为忽略大小写)、NOT_BEFORE_FUZZY(不结束为)、NOT_BEFORE_FUZZY_CASE_IGNORE(不结束为忽略大小写) + ‌集合相关‌：IN(在其中)、NOT_IN(不在其中) + ‌区间匹配‌：RANGE(区间匹配) + ‌包含关系相关‌：CONTAIN_ALL(同时包含所有指定值)、CONTAIN_NOT_ALL(不同时包含所有指定值)、CONTAIN_ANY(包含其中任意一个指定值)、CONTAIN_NONE(不包含任何一个指定值) |
| labelIcon | String | 否 | - | 输入框左侧图，仅abstractComponentType为`Input`、`NumberField`、`Currency`、`DatePicker`、`DateTimePicker`、`Lov`、`Map`、`Range`类型的组件支持配置标 |
| labelIconColor | String | 否 | - | 输入框左侧图标颜色，仅abstractComponentType为`Input`、`NumberField`、`Currency`、`DatePicker`、`DateTimePicker`、`Lov`、`Map`、`Range`类型的组件支持配置 |


示例如下：

```json
{
  "attributeJson": {
    "label": { "en_US": "Text", "zh_CN": "文本" },
    "comparator": "EQUAL",
    "labelIcon": "password",
    "labelIconColor": "#ED7D31"
  }
}
```

#### 2.5.4 列表及类列表查询域区域（TABLE_QUERY_FORM）下的字段：
当字段组件位于 `TABLE_QUERY_FORM` 时：

+ 列表查询域仅支持componentType值为"TEXT_FIELD"、"PHONE_NUMBER"、"EMAIL"、"CODE_RULE"、"TEXT_AREA"类型的字段
+ 列表查询域仅支持abstractComponentType值为"Input"、"TextArea"类型的字段
+ 列表查询域字段必须能根据字段编码找到同一个businessObject下对应的业务对象字段
+ 列表查询域字段仅支持配置字段名称(label)属性，以及在对应组件技能明确要求时保留 `refComponentType`、`dataComponentType`,其他属性不允许生成
+ 其他不被该区域支持的字段必须不生成

#### 2.5.5 单元格区域（`CARD_CELL`、`SINGLE_CARD_CELL、``AGGREGATE_COLUMN_CELL`）下的字段：
| 字段名 | 类型 | 必填 | 默认值 | 详细说明 |
| --- | --- | --- | --- | --- |
| `attributeJson相关字段` |  |  |  |  |
| useColonFlag | String | 否 | default | 字段标签使用冒号：true(是), false(否), default(跟随主题)，仅存在label属性时支持配置 |
| labelLayout | String | 否 | horizontalLeft | 字段标签布局：horizontalLeft/Right/Center, vertical, placeholder, float, none, default，仅存在label属性时支持配置 |
| textOverflow | String | 否 | overflow | 字段值超长显示方式，枚举值有overflow、wrap，仅abstractComponentType为`Input`、`NumberField`、`Currency`、`DatePicker`、`DateTimePicker`、`Select`、`Lov`、`Map`、`Range`类型的组件支持配置 |


示例如下：

```json
{
  "attributeJson": {
    "label": { "en_US": "Text", "zh_CN": "文本" },
    "useColonFlag": "default",
    "labelLayout": "horizontalLeft"
  }
}
```

### 2.6 选项类字段公共逻辑（必须）
适用范围包括`Select`、`Radio`、`CheckBox`、`Switch`**选项显示控制生成规则（**`dataScope`**）**：

1. **触发条件**：当业务需求或设计描述中存在“某个选项在特定条件下才显示/可见/置灰隐藏”等逻辑时（例如：“选项‘已关闭’仅在当前订单状态为‘已审批’时可见”），**必须**在该字段的 `attributeJson` 中生成 `dataScope` 属性。
2. **强制生成绑定**：
    - 即使过滤条件依赖的是字段自身的值（例如“订单状态”的选项显示依赖于“订单状态”自身的值），**也必须强制生成绑定**，不得以循环依赖或逻辑死锁为由忽略该配置。
    - `dataScope.cascadeClearFlag`：默认为 `true`（是），控制条件值变更时清空或联动变更值。
    - `dataScope.optionList` 数组中必须包含对应的选项对象，其中：
        * `optionKey` 必须精确对应该选项的唯一键（例如 `"CLOSED"`）。
        * `condition` 必须赋值为一个随机生成的条件编码，且**强制加上固定前缀** `Condition-`（格式如 `Condition-` + 随机 UUID），用于后续阶段关联具体的条件表达式。

3. **默认值配置判定**：

+ **若需求中的默认值正好是固定选项之一**（即在 `content` 数组中能找到对应选项）：
    - 必须将该选项下的 `defaultOptionFlag` 设为 `true`。
    - **禁止**在 `attributeJson` 根级配置 `defaultValue`。
+ **若需求中的默认值不是具体的固定选项**（例如为动态取值、全局变量、公式等，如“当前用户所属部门”、“当前用户”；或者当选项来源为值集 `contentType: "API"`，没有明确的固定选项 `content` 数组时）：
    - 必须在 `attributeJson` 根级配置 `defaultValue` 字段（如 `"defaultValue": "xxx"`）。
    - 若存在 `content` 选项列表，则所有选项下的 `defaultOptionFlag` 必须为 `false` 或不配置。

| 预置选项颜色样式 | 对应的文字颜色 | 对应的背景颜色 |
| --- | --- | --- |
| default（黑色标签） | #595959 | #5959591a |
| primary（蓝色标签） | #0840f8 | #0840f81a |
| warning（黄色标签） | #fbad00 | #fbad001a |
| danger（红色标签） | #f23a50 | #f23a501a |
| success（绿色标签） | #11d954 | #11d9541a |
| pink（粉色标签） | #eb2f96 | #fff0f6 |
| magenta（洋红色标签） | #e62ea3 | #fff0f7 |
| valcano（朱红色标签） | #fa541c | #fff2e8 |
| orange（橙色标签） | #f07630 | #fff8f0 |
| gold（金色标签） | #f6b74d | #fef7ed |
| cyan（孔雀蓝标签） | #18ccf0 | #e6ffff |
| lime（草绿色标签） | #a0d911 | #fcffe6 |
| geekblue（深蓝色标签） | #2f54eb | #f0f5ff |
| purple（紫色标签） | #5438e6 | #f5f0ff |
| gray（灰色标签） | #8c8c8c | #8c8c8c1a |


#### 2.6.1 选项类字段-选项来源为固定选项的生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | - | 业务字段类型 |
| abstractComponentType | String | 是 | - | 组件抽象类型 |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言配置 |
| defaultValue | String | 否 | - | 选项默认值，若有多个默认选项则用英文逗号拼接 |
| contentType | String | 是 | "fixedValue" | 选项来源类型，固定选项时值为 fixedValue |
| content | Array | 是 | - | 固定选项配置列表，仅当 contentType 为 fixedValue 时生效 |
| content[].key | String | 是 | - | 选项的唯一键，通常与 optionCode 保持一致 |
| content[].optionCode | String | 是 | - | 选项的具体值/编码 |
| content[].defaultOptionFlag | Boolean | 否 | false | 是否为默认选中项 |
| content[].optionColorType | String | 否 | - | 选项颜色样式类型，若不满足预置枚举则为 custom；仅 optionStyle 为 labelStyle 时支持；仅`TABLE_BODY`和`FORM_GROUP`区域支持该属性 |
| content[].optionTextColor | String | 否 | - | 选项文字颜色，若为预置样式则赋值对应文本色；仅 optionStyle 为 labelStyle 时支持 |
| content[].optionBgColor | String | 否 | - | 选项背景颜色，若为预置样式则赋值对应背景色；仅 optionStyle 为 labelStyle 时支持 |
| content[].optionSignColor | String | 否 | - | 选项标记颜色；仅 optionStyle 为 signStyle 时支持 |
| content[].optionName | Object | 是 | - | 选项含义-多语言 |
| dataScope | Object | 否 | - | 数据范围控制，给选项绑上条件编码，条件通过才显示，未绑定条件编码的也显示 |
| dataScope.cascadeClearFlag | Boolean | 否 | - | 级联清空，若为开（true），则控制条件值变更时，联动清空或变更当前字段的值（需按顺序进行字段赋值，否则可能会无效）；若为关（false），当前字段仍为已选值，不受影响 |
| dataScope.optionList | Array | 否 | - | 数据范围选项配置列表 |
| dataScope.optionList[].optionKey | String | 否 | - | 选项的唯一键 |
| dataScope.optionList[].condition | String | 否 | - | 控制选项显示的条件编码，格式为固定前缀 Condition- 的随机 uuid |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


示例如下：

```json
{
  "componentCode": "optionCodeXx1",
  "componentType": "SINGLE_SELECT",
  "abstractComponentType": "Select",
  "businessObjectFieldCode": "select1",
  "attributeJson": {
    "label": { "en_US": "Dropdown Single Selection", "zh_CN": "下拉单选" },
    "contentType": "fixedValue",
    "content": [
      {
        "key": "A",
        "optionCode": "A",
        "defaultOptionFlag": false,
        "optionColorType": null,
        "optionTextColor": null,
        "optionBgColor": null,
        "optionSignColor": null,
        "optionName": { "zh_CN": "选项A", "en_US": "Option A" }
      },
      {
        "key": "B",
        "optionCode": "B",
        "defaultOptionFlag": true,
        "optionColorType": null,
        "optionTextColor": null,
        "optionBgColor": null,
        "optionSignColor": null,
        "optionName": { "zh_CN": "选项B", "en_US": "Option B" }
      }
    ],
    "dataScope": {
      "cascadeClearFlag": true,
      "optionList": [
        {
          "optionKey": "A",
          "condition": "Condition-9bef29fb-40cb-43b0-8db1-14aba1fbd6aa"
        }
      ]
    },
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

#### 2.6.2 选项类字段-选项来源为值集的生成规则
**触发与赋值规则**：

1. 当业务对象字段数据中包含 `lovCode`，且组件类型为选项类时，必须走本节（2.6.2）规则，强制输出 `contentType: "API"` 并生成 `lookupData` 对象（其中 `lookupCode` 取 `lovCode` 的值，`lovTypeCode`就取对应值集的 `lovTypeCode`）。
2. **数据范围过滤**：`dataScopeParam` 仅在选项来源为值集（`contentType: "API"`）且为**独立值集**（即 `lovTypeCode` 等于 `IDP`）时才允许配置。当满足此前提条件，且需求描述中明确提出了“数据过滤/条件过滤”时，**必须**在 `attributeJson` 中生成 `dataScopeParam` 数组；若 `lovTypeCode` 不等于 `IDP`，则**禁止**生成 `dataScopeParam`。

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | - | 业务字段类型 |
| abstractComponentType | String | 是 | - | 组件抽象类型 |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  | 组件的详细属性配置 |
| label | Object | 否 | - | 字段名称-多语言配置 |
| defaultValue | String | 否 | - | 默认值，若有多个默认选项则用英文逗号拼接 |
| contentType | String | 是 | - | 选项来源类型，值集时值为 API |
| lookupData | Object | 是 | - | 值集配置对象 |
| lookupData.textField | String | 是 | - | 值集的含义字段 |
| lookupData.valueField | String | 是 | - | 值集的值字段 |
| lookupData.lookupCode | String | 是 | - | 值集的编码 |
| lookupData.lovTypeCode | String | 是 | - | 值集类型编码，取对应值集的 `lovTypeCode`（如独立值集为 `IDP`）；该字段决定是否允许配置 `dataScopeParam` |
| lookupData.cacheFlag | Boolean | 否 | true | 是否缓存选项数据 |
| lookupData.optionStyles | Array | 否 | - | 选项样式配置列表 |
| lookupData.optionStyles[].key | String | 是 | - | 选项值 |
| lookupData.optionStyles[].optionColorType | String | 否 | - | 选项颜色样式类型，若不满足预置枚举则为 custom；仅 optionStyle 为 labelStyle 时支持配置 |
| lookupData.optionStyles[].optionTextColor | String | 否 | - | 选项文字颜色；仅 optionStyle 为 labelStyle 时支持配置 |
| lookupData.optionStyles[].optionBgColor | String | 否 | - | 选项背景颜色；仅 optionStyle 为 labelStyle 时支持配置 |
| lookupData.optionStyles[].optionSignColor | String | 否 | - | 选项标记颜色；仅 optionStyle 为 signStyle 时支持配置 |
| dataScopeParam | Array | 否 | - | 数据范围参数配置，用于选择值集的查询参数，并为此查询参数传入参数值，作为数据源请求的筛选参数；**仅当 lovTypeCode 为 IDP（独立值集）时才允许配置，其他值集类型禁止生成此属性** |
| dataScopeParam[].aliasName | String | 否 | - | 查询参数别名，如含义对应 `meaning`，值对应 `value` |
| dataScopeParam[].pathType | String | 否 | - | 参数值来源类型，枚举值见全局规则第 6 节；固定值为 `fix`，**禁止混用 Lov 组件数据范围控制专属的 **`FIXED` |
| dataScopeParam[].pathCode | String | 否 | - | 参数值 |
| dataScope | Object | 否 | - | 数据范围控制，给选项绑上条件编码，条件通过才显示，未绑定条件编码的也显示 |
| dataScope.cascadeClearFlag | Boolean | 否 | - | 级联清空，若为开（true），则控制条件值变更时，联动清空或变更当前字段的值（需按顺序进行字段赋值，否则可能会无效）；若为关（false），当前字段仍为已选值，不受影响 |
| dataScope.optionList | Array | 否 | - | 数据范围选项配置列表 |
| dataScope.optionList[].optionKey | String | 否 | - | 选项的唯一键 |
| dataScope.optionList[].condition | String | 否 | - | 控制选项显示的条件编码，格式为固定前缀 Condition- 的随机 uuid |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


示例如下：

```json
{
  "componentCode": "optionCodeXx2",
  "componentType": "MULTIPLE_SELECT",
  "abstractComponentType": "Select",
  "businessObjectFieldCode": "multiSelect1",
  "attributeJson": {
    "label": { "en_US": "Dropdown Multiple Selection", "zh_CN": "下拉多选" },
    "defaultValue": "A",
    "contentType": "API",
    "lookupData": {
      "textField": "meaning",
      "valueField": "value",
      "lookupCode": "HIAM.DATE_FORMAT",
      "cacheFlag": true,
      "optionStyles": [
        {
          "key": "YYYY-MM-DD",
          "optionColorType": "custom",
          "optionTextColor": null,
          "optionBgColor": null,
          "optionSignColor": null
        },
        { "key": "YYYY/MM/DD", "optionSignColor": null }
      ]
    },
    "dataScopeParam": [
      {
        "aliasName": "tag",
        "pathType": "pageField",
        "pathCode": "field-ba582137-6797-4b04-affb-1912996cb86e-f-contactName-s"
      }
    ],
    "dataScope": {
      "cascadeClearFlag": true,
      "optionList": [
        {
          "optionKey": "InstantRepair",
          "condition": "Condition-9bef29fb-40cb-43b0-8db1-14aba1fbd6aa"
        }
      ]
    },
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 3. 业务对象字段匹配与 virtualFlag（必须）
本节规则仅适用于**包含 **`businessObjectFieldCode`** 的字段类组件**。

1. 基础组件通过 `structureCode` 找到所属结构组件，并据此确定该结构组件绑定的业务对象（若结构技能输出了 `bindBusinessObjectCode`，则以其为准）。
2. 根据 `businessObjectFieldCode` 在业务对象信息中查找是否存在匹配字段：
    - **存在匹配字段**：按业务对象字段的组件映射生成基础组件；`virtualFlag = false`
    - **不存在匹配字段**：必须选择一个合适的抽象组件类型生成“虚拟组件”；`virtualFlag = true`
3. 以下固定字段必须强制 `virtualFlag = false`（即使未在对象信息中匹配到也不允许置为 true）：
    - `creationDate`、`lastUpdateDate`、`createdBy`、`lastUpdatedBy`、`tenantId`、`objectVersionNumber`

---

## 4. 区域/父结构限制（必须）
1. 基础组件必须能根据 `structureCode` 定位到所属结构组件区域。
2. 若该区域不支持配置某字段/属性/样式，则必须跳过该字段/属性/样式的生成；若该组件在该区域整体不支持，则跳过该组件生成。

### 4.1 筛选域与数据域字段属性同步规则（必须）
如果同一列表|树列表|卡片组的筛选域( `TABLE_FILTER_BAR`)和数据域( `TABLE_BODY`或`CARD_BODY`) 同时存在相同编码的字段，且该字段为选项类字段或值列表类型字段，则筛选域字段以下属性的生成逻辑默认与数据域对应字段保持一致：

+ 选项来源：`contentType`
+ 固定选项配置：`content`
+ 值集配置：`lookupData`
+ 值列表来源：`lovType`
+ 值列表配置：`lovObj`

### 4.2 RADIO和CHECKBOX组件类型转换规则（必须）
1. 当componentType值为"RADIO"的字段生成在`TABLE_BODY`时：
    - 转换为componentType为"SINGLE_SELECT"的生成逻辑,
    - 追加一个属性originComponentType等于"RADIO"
2. 当componentType值为"CHECKBOX"的字段生成在`TABLE_BODY`时：
    - 转换为componentType为"MULTIPLE_SELECT"的生成逻辑,
    - 追加一个属性originComponentType等于"CHECKBOX"

### 4.3查询域和筛选域字段互斥规则（必须）
+ 如果`TABLE_QUERY_FORM`区域已经生成某个字段则`TABLE_FILTER_BAR`区域不允许再生成相同字段编码的字段（直接跳过字段生成），反之同理

### 4.4 其他字段限制
+ 表单字段一定是生成在表单分组(structureType为FORM_GROUP)下的，不允许生成到表单下(structureType为FORM)
+ 标签组件（LabelOption）一定是生成在标签组（LABEL_OPTIONS）下的，不允许生成到其他结构组件下
+ 卡片组(CARD)的字段和按钮一定是生成在卡片组单元格(CARD_CELL)下的，且一个卡片单元格只允许生成一个基础组件，卡片组的第一个字段如果支持标题字号则默认标题字号为14且标题默认加粗。**详细独占性规则与强制分配流程见 **[4.6](#46-卡片单元格独占性规则single_card_cell-与-card_cell-通用必须违反即生成失败)**，必须严格遵守，违反即生成失败。**
+ 单卡片(SINGLE_CARD)的字段和按钮一定是生成在卡片单元格(SINGLE_CARD_CELL)下的，且一个卡片单元格只允许生成一个基础组件。**详细独占性规则与强制分配流程见 **[4.6](#46-卡片单元格独占性规则single_card_cell-与-card_cell-通用必须违反即生成失败)**，必须严格遵守，违反即生成失败。**
+ 时间轴轴点区只允许生成一个字段，如果有多个字段则默认取第一个字段，其他字段都生成在时间轴数据域
+ 聚合列（AGGREGATE_COLUMN，对应其下挂载的单元格 AGGREGATE_COLUMN_CELL）下只能有一个基础组件，且该组件属性-只读（`readonlyFlag`）必须强制为 `true`（是），且该基础组件类型不能是按钮（即不能生成 `componentType` 为 `BUTTON` 的组件，`abstractComponentType` 不能为 `Button`）

### 4.5 按钮组件限制
+ 按钮必须在按钮区、按钮组、单元格（卡片组单元格（CARD_CELL）、卡片单元格(SINGLE_CARD_CELL)）、相邻切换器（ADJACENT_SWITCHER）内，不允许出现在其他区域；聚合列（AGGREGATE_COLUMN）及其单元格（AGGREGATE_COLUMN_CELL）下禁止生成按钮组件

### 4.6 单元格独占性规则（SINGLE_CARD_CELL 与 CARD_CELL 通用，必须，违反即生成失败）
本规则是**硬约束**，适用于所有绑定到 `SINGLE_CARD_CELL` 或 `CARD_CELL` 的字段组件和按钮组件。**任何一个单元格被绑定超过 1 个组件即视为生成失败，必须回溯重生成。**

#### 4.6.1 前置统计与补全（生成任何组件前必须逐容器完成）
对每个 `SINGLE_CARD` 或 `CARD` 容器，按以下步骤逐容器执行：

1. **统计需求数 N**：`N = 该容器下待生成的字段数 + 按钮数`。仅统计需要绑定到 CELL 的字段组件和按钮组件。
2. **统计已有 CELL 数 M**：`M = structures 数组中属于该容器的 SINGLE_CARD_CELL（或 CARD_CELL）数量`（按 `parentStructureCode` 归属关系判断）。
3. **补全判定**：
    - 若 `M >= N`：无需补全，进入 4.6.2。
    - 若 `M < N`：**必须**先在 `structures` 数组中追加 `N - M` 个新的 CELL 结构组件（`structureType` 为 `SINGLE_CARD_CELL` 或 `CARD_CELL`，`parentStructureCode` 指向当前容器），**禁止**跳过此步直接绑定组件。
4. **Grid 完整性填充**：根据容器定义的 `rows` 和 `cols`，CELL 总数必须 = `rows × cols`。若补全后仍不足，继续追加空 CELL 直至满足网格空间，确保网格无留白。空 CELL 仍计入占用表，后续补全的组件优先使用已有空 CELL。

#### 4.6.2 逐组件分配：占用登记 + 一对一强制绑定（每生成一个组件必须执行）
**禁止**在未完成 4.6.1 的情况下直接生成组件。对每个待生成的字段或按钮组件，**必须逐组件**按以下流程执行：

1. **建立占用表**：创建一个映射表（Map），key 为所有归属于该容器的 `SINGLE_CARD_CELL`（或 `CARD_CELL`）的 `structureCode`，value 初始为 `false`（未占用）。
2. **逐个分配组件** — 对每个待生成的字段或按钮组件：  
a. 从占用表中取出**第一个** value 为 `false` 的 `structureCode` 作为目标 CELL。  
b. 若占用表中**所有** CELL 的 value 均为 `true`（即无可用单元格）：**必须**先在 `structures` 数组中追加 1 个新 CELL（`structureType` 为对应的 `SINGLE_CARD_CELL` 或 `CARD_CELL`，`parentStructureCode` 指向当前容器），将其 `structureCode` 加入占用表并标记为 `false`，然后取用该新 CELL。  
c. 将当前组件的 `structureCode` 赋值为所选 CELL 的 `structureCode`。  
d. **立即**将该 CELL 在占用表中标记为 `true`（已占用）。  
e. 按组件排序规则为当前组件赋值 `orderSeq`。
3. **禁止复用**：同一个 CELL 的 `structureCode` **禁止**出现在两个或两个以上组件的 `structureCode` 字段中。任何复用行为均视为生成失败，必须回溯重生成。

#### 4.6.3 生成后强制自检（输出前必须逐容器通过）
在 `components` 数组输出前，必须逐容器执行以下校验，任意一条不满足即标记为生成失败并回溯：

1. 收集所有 `structureCode` 指向 `SINGLE_CARD_CELL` 或 `CARD_CELL` 的组件。
2. 校验这些组件的 `structureCode` **必须两两互不相同**（无重复绑定）。
3. 校验容器下 CELL 总数 ≥ 已绑定组件数。
4. 校验容器下 CELL 总数 = `rows × cols`（网格完整性）。
5. 任意一条不满足 → 标记为生成失败，回溯到 4.6.1 重新执行全部流程。

---

## 5. 赋值策略（必须）
在满足“类型/字段白名单”“不支持不生成”“区域限制”的前提下：

1. 示例/规范中提供了**默认值**且无前置联动条件的字段：必须赋默认值（对支持该字段的类型）。
2. 示例/规范中标注为**必输**的字段：必须赋值。
3. 示例/规范中标注为**非必输**的字段：除非用户明确提出，否则不得赋值、不得输出。
4. “默认值/最大最小值/输入提示”等非必需配置：除非用户明确提出，否则不得赋值、不得输出。
5. 基础组件的属性/样式：除非用户的逻辑说明或样式说明中明确提出，否则不得赋值、不得输出。
6. 字段基础组件的businessObjectFieldCode：必须为小驼峰数据格式，如果是下划线或大驼峰等其他数据格式，统一转换为小驼峰数据格式且必须满足以小写字母开头，中间支持大写字母、小写字母、数字组合的限制

### 5.1 WHO字段规则（必须）
当字段` businessObjectFieldCode == creationDate|lastUpdateDate|createdBy|lastUpdatedBy|tenantId|objectVersionNumber`，且不是位于以下区域时，必须强制非必输且只读：

+ `TABLE_FILTER_BAR`

即：`requiredFlag = false`且`readonlyFlag = true`

### 5.2 自动编号字段规则（必须）
当字段 `componentType == CODE_RULE`，且不是位于以下区域时，必须强制非必输：

+ `TABLE_FILTER_BAR`

即：`requiredFlag = false`

### 5.3 筛选域默认属性（必须）
当字段生成在 `TABLE_FILTER_BAR`，除非用户明确指定，否则默认：

+ `requiredFlag = false`
+ `readonlyFlag = false`
+ `forbiddenFlag = false`

### 5.4 按钮默认属性&样式规则（必须）
#### 5.4.1. 列表行编辑按钮（`componentType` 为 `LIST_LINE_BUTTON`，行内编辑场景且非跳转或打开弹窗编辑且不是跳转或新开标签页编辑）
+ `businessObjectButtonCode` 字段固定为 `"LIST_ROW_EDIT"`
+ `attributeJson` 字段中的 `defaultTypeOverwrite` 固定为 `"edit"`

#### 5.4.2. 非列表头/行按钮（`componentType` 既不是 `LIST_HEAD_BUTTON` 也不是 `LIST_LINE_BUTTON`）
+ 按钮填充方式默认为填充

#### 5.4.3. 列表头按钮（`componentType` 为 `LIST_HEAD_BUTTON`）
+ 名称含&zwnj;**新建/新增**&zwnj;：默认图标`"add"`，按钮类型`"textAndIcon"`
+ 名称含&zwnj;**保存**&zwnj;：默认图标`"save-o"`，按钮类型`"textAndIcon"`
+ 名称含&zwnj;**删除**&zwnj;：默认图标`"delete_black-o"`，按钮类型`"textAndIcon"`，字体颜色`"#DD3612"`
+ 名称含&zwnj;**导出**&zwnj;：默认图标`"launch"`，按钮类型`"textAndIcon"`
+ 名称含&zwnj;**导入**&zwnj;：默认图标`"input"`，按钮类型`"textAndIcon"`

#### 5.4.4. 列表行按钮（`componentType` 为 `LIST_LINE_BUTTON`）
+ 名称含&zwnj;**删除**&zwnj;：默认字体颜色`"#DD3612"`
+ 默认无图标，需用户明确指定才添加

#### 5.4.5. 页面/表单/按钮区按钮（`componentType` 为 `PAGE_BUTTON`/`FORM_BUTTON`/`BUTTON_AREA_BUTTON`）
+ 按钮样式：最右侧为&zwnj;**主按钮**&zwnj;，其余为&zwnj;**次按钮**&zwnj;
+ 名称含&zwnj;**提交**&zwnj;：默认图标`"tijiao-o"`，按钮类型`"textAndIcon"`
+ 名称含&zwnj;**保存**&zwnj;：默认图标`"save-o"`，按钮类型`"textAndIcon"`
+ 名称含&zwnj;**取消/关闭**&zwnj;：默认图标`"close"`，按钮类型`"textAndIcon"`

#### 5.4.6. 步骤条按钮预置逻辑（仅简单点击切换步骤，没有额外的保存或查询操作）
+ 默认预置&zwnj;**上一步**&zwnj;（`businessObjectButtonCode`为`STEPS_PREVIOUS`）、&zwnj;**下一步**&zwnj;（`businessObjectButtonCode`为`STEPS_NEXT`）按钮

#### 5.4.7. 树列表按钮预置逻辑（TREE_TABLE）
+ 默认预置&zwnj;**添加子节点**&zwnj;（`businessObjectButtonCode`为`LIST_ADD_CHILD_NODE_V2`且`componentType`为`LIST_LINE_BUTTON`）、&zwnj

#### 5.4.8. 相邻切换器按钮预置逻辑（ADJACENT_SWITCHER）（必须）
+ 默认预置&zwnj;**上一条**&zwnj;（`businessObjectButtonCode`固定为`"SWITCH_PREVIOUS_ITEM"`，图标默认值为`"arrow_upward"`）与&zwnj;**下一步**&zwnj;（`businessObjectButtonCode`固定为`"SWITCH_NEXT_ITEM"`，图标默认值为`"arrow_downward"`）按钮。
+ 这两个派生按钮的 `displayJson` 必须固定赋值为：`{"parentVisData": "pcButtons.defaultRegion"}`。

---

## 6. 测试数据禁止规则（必须）
示例中的测试数据仅用于说明结构与字段约束：

+ **禁止**把示例里的固定文案、编码、样式值直接当作正式数据输出（除非示例明确标注为“固定值/必须固定”）。

---

## 7. P0 自检（必须）
输出前必须满足：

+ 仅输出 `components` 数组
+ 满足用户明确需求且无遗漏
+ 不包含无依据的推断字段/推断值
+ **卡片单元格独占性**：所有 `structureCode` 指向 `SINGLE_CARD_CELL` 或 `CARD_CELL` 的组件，其 `structureCode` 值必须两两互不相同（一个单元格最多一个组件，禁止复用）。任意一个 CELL 被绑定超过 1 个组件即视为生成失败。

---

## 8. 条件样式分组与占位符规则（STYLE_GROUPS）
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
  "components": [
    {
      "componentCode": "btnCode12345678901234567890123456",
      "componentType": "STEPS_BUTTON",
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

+ 当生成了含有条件样式模板编码的组件时，必须在顶层 JSON 中输出 `styleConditionMappings` 数组。
    - 每个映射对象必须包含以下字段：
        * `templateCode`：String，即上面生成的模板编码（如 `xxBtnCodeStyle1`）。
        * `conditionDesc`：String，该条件样式的自然语言业务条件描述（如 `"当订单状态为'草稿'时"`）。

---

## 9. 组件数据状态与修改模式规则（必须）
### 9.1 模式判定与默认值
1. 当用户指令针对已有页面组件进行属性修改/编辑时，必须输出 `status: "MODIFY"`。
2. 当用户指令为新增基础组件时，输出`status: "NEW"`或缺省该字段（缺省视为 NEW）。
3. 同一次输出的 `components` 数组中，允许同时存在 `NEW` 和 `MODIFY` 的组件。

### 9.2 `NEW` 模式规则（全量生成）
严格遵守前文所有规则（必填字段必须有值、编码随机生成、引用关系建立等），与原有逻辑完全一致。

### 9.3 `MODIFY` 模式规则（增量 Patch 生成）
当组件 `status = "MODIFY"` 时，必须遵循以下增量输出规则：

1. **标识字段强一致（必须）**：
    - `componentCode`、`componentType`、`abstractComponentType`、`businessObjectFieldCode`/`businessObjectButtonCode` 必须与用户输入的已有数据**完全一致**，**禁止重新生成 UUID 或修改**。
2. **最小输出集（必须）**：
    - 仅输出用户明确要求修改的字段，未提及的字段**禁止输出**（下游合并时将默认保留原值）。
    - 原“必填字段必须有值”及“默认值生成”规则在 MODIFY 模式下**不适用**于未修改字段。
3. **显式 **`null`** 清空（必须）**：
    - 若用户的修改意图是“清空/删除”某个原有属性，必须显式输出该字段并赋值为 `null`。
    - **严禁**通过直接省略该字段来表示删除（省略代表不修改，保留原值）。
4. **数组整体覆盖原则（必须）**：
    - 对于 `attributeJson.styles`、`content`（选项列表）、`lookupData.optionStyles` 等数组类型字段，只要修改了数组内的任意元素，**必须输出完整的数组结构**。
    - 输出的完整数组中，未修改的元素必须原样输出（防止丢失条件样式等配置）。如果未修改数组内的任何元素，则禁止输出该数组字段。
5. **跨区域移动（必须）**：
    - 当基础组件从一个结构（如表单分组1）移动到另一个结构（如表单分组2）时，必须输出 `status: "MODIFY"`，且 `structureCode` **必须**赋值为目标结构的编码。
    - 若目标结构为本次 NEW 生成，则使用其生成的设计编码；若为页面已有结构，则使用其原始编码。下游脚本会自动完成真实 UUID 的映射替换。

# BUTTON 按钮基础组件技能
**前置要求**：生成按钮组前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BUTTON |
| 技能名称 | 按钮组件 |
| 触发关键词 | 按钮、Button |
| 业务字段类型 | LIST_HEAD_BUTTON / LIST_LINE_BUTTON / PAGE_BUTTON / FORM_BUTTON / BUTTON_AREA_BUTTON / TIME_LINE_BUTTON / TREE_BUTTON / CARD_HEAD_BUTTON / CARD_CELL_BUTTON / STEPS_BUTTON |
| 抽象组件类型 | Button |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 基础组件编码，随机uuid |
| componentType | String | 是 | - | 按钮类型，枚举值：列表头按钮(LIST_HEAD_BUTTON)、列表行按钮(LIST_LINE_BUTTON)、页面级按钮(PAGE_BUTTON)、表单按钮(FORM_BUTTON)、按钮区按钮(BUTTON_AREA_BUTTON)、时间轴按钮(TIME_LINE_BUTTON)、树按钮区按钮(TREE_BUTTON)、卡片头按钮区按钮(CARD_HEAD_BUTTON)、卡片单元格按钮(CARD_CELL_BUTTON)、步骤条按钮区按钮(STEPS_BUTTON)。【特殊逻辑】：新增按钮可以在相邻切换器下面，如果按钮在相邻切换器组件下级，则取相邻切换器所在的区域作为该按钮的 componentType |
| abstractComponentType | String | 是 | "Button" | 固定值 |
| businessObjectButtonCode | String | 是 | - | 按钮编码，随机uuid |
| hiddenFlag | Boolean | 否 | false | 是否隐藏 |
| forbiddenFlag | Boolean | 否 | false | 是否禁用 |
| readonlyFlag | Boolean | 否 | false | 固定值 |
| requiredFlag | Boolean | 否 | false | 固定值 |
| orderSeq | Number | 否 | 0 | 组件区域内的排序，默认从0开始，从左往右排序的值逐级递增；如果用户明确指定了按钮的排序规则如从左往右或从右往左则按用户指定顺序排序；否则除了列表行按钮区域(LIST_LINE_BUTTON)的按钮，其他区域的按钮默认按照用户输入的按钮数组顺序倒序排序 |
| structureCode | String | 是 | - | 所属结构组件编码 |
| bindBusinessObjectCode | String | 是 | - | 同所属结构组件绑定的bindBusinessObjectCode |
| virtualFlag | Boolean | 否 | false | 固定为false |
| `画布展示属性字段` |  |  |  |  |
| displayJson.parentVisData | String | 否 | "pcButtons.defaultRegion" | 按钮在画布的区域，枚举值：显示区域(pcButtons.defaultRegion)、更多区域(pcButtons.moreRegion)；如果按钮区有最大显示按钮数量限制且当前按钮已经超过了最大显示按钮数量则设置为pcButtons.moreRegion，否则默值认为pcButtons.defaultRegion |
| `基础组件属性字段` |  |  |  |  |
| label | Object | 是 | - | 按钮名称-多语言 |
| toolTipText | Object | 否 | - | 悬浮提示文本-多语言 |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.type | String | 否 | - | 按钮类型，枚举值：文字(text)、文字+图标(textAndIcon)、图标(icon)；如果按钮未设置icon则按钮类型默认为text，如果同时设置了label和icon则默认为textAndIcon，否则默认为icon |
| styles.fontSize | Number | 否 | - | 按钮文字大小，单位为px |
| styles.bold | Boolean | 否 | - | 按钮文字是否加粗 |
| styles.colorType | String | 否 | - | 按钮样式，枚举值：主按钮(primary)、次按钮(default)、次按钮2(default2)、危险按钮(red)、文本按钮(linkPrimary)、黄色按钮(yellow)、绿色按钮(green)、蓝色按钮(blue)、黑色按钮(dark)、紫色按钮(purple) |
| styles.funcType | String | 否 | - | 按钮填充方式，枚举值：非填充(flat)、填充(raised) |
| styles.color | String | 否 | - | 按钮图标/文字颜色 |
| styles.icon | String | 否 | - | 按钮图标，例如：新建(add)、保存(save-o)、删除(delete_black-o)、导出(launch) |
| styles.backgroundColor | String | 否 | - | 按钮背景色 |
| styles.borderColor | String | 否 | - | 按钮边框色 |
| styles.borderRadius | Number | 否 | - | 描边宽度 |
| styles.borderWidth | Number | 否 | - | 边框圆角 |
| styles.width | Number | 否 | - | 按钮宽度 |
| styles.height | Number | 否 | - | 按钮高度 |
| styles.styleCode | String | 否 | "default" | 样式编码 |


## 完整示例
```json
{
  "componentCode": "commonButtonCodeXx",
  "componentType": "LIST_HEAD_BUTTON",
  "abstractComponentType": "Button",
  "businessObjectButtonCode": "da4b634c-ad1d-4cb2-b0f4-73219b102886",
  "hiddenFlag": false,
  "forbiddenFlag": false,
  "readonlyFlag": false,
  "requiredFlag": false,
  "orderSeq": 0,
  "structureCode": "fbc974bd-c223-4473-80fc-d75cc9dbcec3",
  "bindBusinessObjectCode": "ZQAI2_PURCHASE_ORDER_HEADER",
  "virtualFlag": false,
  "displayJson": { "parentVisData": "pcButtons.defaultRegion" },
  "attributeJson": {
    "label": { "en_US": "Export", "zh_CN": "导出" },
    "toolTipText": { "zh_CN": "导出列表数据", "en_US": "Export List Data" },
    "styles": [
      {
        "type": "text",
        "fontSize": 12,
        "bold": false,
        "colorType": "linkPrimary",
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
  }
}
```

## 决策检查点
- [ ] structureCode 是否指向正确的按钮区
- [ ] displayJson.parentVisData 是否正确生成

# INPUT 文本输入框基础组件技能
**前置要求**：生成文本输入框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | INPUT |
| 技能名称 | 文本输入框组件 |
| 触发关键词 | 文本、文本输入、Input、TEXT_FIELD |
| 业务字段类型 | TEXT_FIELD / PHONE_NUMBER / EMAIL / CODE_RULE |
| 抽象组件类型 | Input |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| TEXT_FIELD | Input | 文本 |
| PHONE_NUMBER | Input | 手机号码 |
| EMAIL | Input | 电子邮箱 |
| CODE_RULE | Input | 自动编号 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  | 文本输入框组件定义 |
| componentCode | String | 是 | - | 组件唯一标识编码，通常为随机UUID |
| componentType | String | 是 | "TEXT_FIELD" | 业务字段类型，此处为文本类型 |
| abstractComponentType | String | 是 | "Input" | 抽象组件类型，表示文本输入框 |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| 基础属性字段 |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| maxLength | Number | 否 | - | 最大文本长度，null表示无限制 |
| multiValueFlag | Boolean | 否 | false | 是否支持多值输入 |
| multiLanguageFlag | Boolean | 否 | false | 是否支持多语言内容 |
| defaultValue | Object | 否 | - | 默认值-多语言 |
| passwordInputFlag | Boolean | 否 | false | 是否切换为密码输入框 |
| passwordRevealedFlag | Boolean | 否 | true | 密码框是否可揭示，仅passwordInputFlag为true时支持配置 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框背景颜色值 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.color | String | 否 | - | 输入框文本颜色值 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，用于快速应用预设样式 |


## 完整示例
```json
{
  "componentCode": "textCodeXx",
  "componentType": "TEXT_FIELD",
  "abstractComponentType": "Input",
  "businessObjectFieldCode": "text1",
  "attributeJson": {
    "label": { "en_US": "Text", "zh_CN": "文本" },
    "maxLength": null,
    "multiValueFlag": false,
    "multiLanguageFlag": false,
    "defaultValue": { "zh_CN": "这是文本的默认值", "en_US": "这是文本默认值" },
    "passwordInputFlag": false,
    "passwordRevealedFlag": true,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配
- [ ] PHONE_NUMBER/EMAIL 是否有正确的 pattern

# TEXTAREA 多行文本输入框基础组件技能
**前置要求**：生成多行文本输入框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TEXT_AREA |
| 技能名称 | 多行文本输入框组件 |
| 触发关键词 | 多行文本、文本域、TextArea、TEXT_AREA |
| 业务字段类型 | TEXT_AREA |
| 抽象组件类型 | TextArea |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| TEXT_AREA | TextArea | 多行文本 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  | 多行文本输入框组件定义 |
| componentCode | String | 是 | - | 组件唯一标识编码，通常为随机UUID |
| componentType | String | 是 | "TEXT_AREA" | 业务字段类型，固定为"TEXT_AREA" |
| abstractComponentType | String | 是 | "TextArea" | 抽象组件类型，表示多行文本输入框 |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| 基础属性字段 |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| maxLength | Number | 否 | - | 最大文本长度，null表示无限制 |
| multiLanguageFlag | Boolean | 否 | false | 是否支持多语言内容 |
| defaultValue | Object | 否 | - | 默认值-多语言 |
| resizeMode | String | 否 | "vertical" | 是否允许拖拽调整大小，枚举值有允许(none)、不允许(vertical)，默认值为vertical，仅表单分组区域(FORM_GROUP)支持该属性 |
| textAreaAutoSize | String | 否 | "fixed" | 自适应内容高度，枚举值有关闭(fixed)、开启(auto)、自定义(custom)，默认值为fixed |
| textAreaMinRows | Number | 否 | - | 内容高度最小值，当textAreaAutoSize为custom时设置该值，仅表单分组区域(FORM_GROUP)支持该属性 |
| textAreaMaxRows | Number | 否 | - | 内容高度最大值，当textAreaAutoSize为custom时设置该值，仅表单分组区域(FORM_GROUP)支持该属性 |
| rows | Number | 否 | 2 | 内容高度固定值，当textAreaAutoSize为fixed时设置该值，默认值为2，仅表单分组区域(FORM_GROUP)支持该属性 |
| rowSpan | Number | 否 | 1 | 文本域跨越行数，仅表单分组区域(FORM_GROUP)支持该属性 |
| colSpan | Number | 否 | 1 | 文本域跨越列数，仅表单分组区域(FORM_GROUP)支持该属性 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.color | String | 否 | - | 输入框文本颜色 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 完整示例
```json
{
  "componentCode": "textAreaCodeXx",
  "componentType": "TEXT_AREA",
  "abstractComponentType": "TextArea",
  "businessObjectFieldCode": "textArea1",
  "attributeJson": {
    "label": { "en_US": "Multiline Text", "zh_CN": "多行文本" },
    "maxLength": null,
    "multiLanguageFlag": false,
    "defaultValue": {
      "zh_CN": "这是多行文本的默认值",
      "en_US": "这是多行文本默认值"
    },
    "resizeMode": "vertical",
    "textAreaAutoSize": "fixed",
    "textAreaMinRows": 3,
    "textAreaMaxRows": 5,
    "rows": 2,
    "rowSpan": 1,
    "colSpan": 1,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配

# RICH_TEXT 富文本输入框基础组件技能
**前置要求**：生成富文本输入框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | RICH_TEXT |
| 技能名称 | 富文本输入框组件 |
| 触发关键词 | 富文本、RichText、RICH_TEXT |
| 业务字段类型 | RICH_TEXT |
| 抽象组件类型 | RichText |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| RICH_TEXT | RichText | 多行文本 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  | 富文本组件定义 |
| componentCode | String | 是 | - | 组件唯一标识编码，通常为随机UUID |
| componentType | String | 是 | "RICH_TEXT" | 业务字段类型，固定为"RICH_TEXT" |
| abstractComponentType | String | 是 | "RichText" | 抽象组件类型，表示富文本输入框 |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| 基础属性字段 |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| defaultValue | String | 否 | - | 默认值，富文本内容，如" # 这是富文本 " |
| rows | Number | 否 | - | 文本域高，单位为px，仅表单分组区域(FORM_GROUP)支持该属性 |
| rowSpan | Number | 否 | - | 文本域跨越行数，仅表单分组区域(FORM_GROUP)支持该属性 |
| colSpan | Number | 否 | - | 文本域跨越列数，仅表单分组区域(FORM_GROUP)支持该属性 |
| simpleModeFlag | Boolean | 否 | false | 是否为简易模式，默认值为false，仅表单分组区域(FORM_GROUP)支持该属性 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 完整示例
```json
{
  "componentCode": "richTextCodeXx",
  "componentType": "RICH_TEXT",
  "abstractComponentType": "RichText",
  "businessObjectFieldCode": "richText1",
  "attributeJson": {
    "label": { "en_US": "Rich Text", "zh_CN": "富文本" },
    "defaultValue": "<h1>这是富文本</h1>",
    "rows": 200,
    "rowSpan": 4,
    "colSpan": 3,
    "simpleModeFlag": false,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配

# NUMBER_FIELD 数字输入框基础组件技能
**前置要求**：生成数字输入框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | NUMBER_FIELD |
| 技能名称 | 数字输入框组件 |
| 触发关键词 | 数字、数字输入、整数、浮点、百分数、NumberField、NUMBER_FIELD / FLOAT / PERCENTAGE |
| 业务字段类型 | NUMBER_FIELD / FLOAT / PERCENTAGE |
| 抽象组件类型 | NumberField |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| NUMBER_FIELD | NumberField | 整数，numberFormat等于decimal |
| FLOAT | NumberField | 浮点，numberFormat等于dot |
| PERCENTAGE | NumberField | 百分数，numberFormat等于percent |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件唯一标识编码 |
| componentType | String | 是 | - | 业务字段类型，此处为整数类型 |
| abstractComponentType | String | 是 | "NumberField" | 抽象组件类型，表示数字输入框 |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| defaultValue | Number/String | 否 | - | 默认值 |
| dynamicValue | Object | 否 | - | 动态值来源配置 |
| addonAfter | Object | 否 | - | 单位-多语言，例如：`{"zh_CN": "千克", "en_US": "kg"}` |
| numberFormat | String | 否 | "decimal" | 数字格式，枚举值：整数(decimal)、浮点(dot)、百分数(percent) |
| precision | Number | 否 | 2 | 小数位数，仅当numberFormat为"dot"或"percent"时有效 |
| numberRoundMode | String | 否 | "round" | 尾数处理方式，枚举值：四舍五入(round)、去尾(floor)、进一(ceil) |
| paddedZeroFlag | Boolean | 否 | true | 是否补足小数位数，仅当numberFormat为"dot"或"percent"时有效 |
| thousandsFlag | Boolean | 否 | true | 是否开启千分位 |
| step | Number | 否 | 1 | 步长值 |
| nonStrictStepFlag | Boolean | 否 | false | 是否非严格步距 |
| min | Number | 否 | - | 最小值，百分数需转化为小数 |
| max | Number | 否 | - | 最大值，百分数需转化为小数 |
| comparatorMin | String | 否 | "GREATER_THAN_OR_EQUAL_TO" | 最小值比较符，枚举值：大于(GREATER_THAN)、大于等于(GREATER_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| comparatorMax | String | 否 | "LESS_THAN_OR_EQUAL_TO" | 最大值比较符，枚举值：小于(LESS_THAN)、小于等于(LESS_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| displayStyle | String | 否 | "numberField" | 显示样式，枚举值：数字输入框(numberField)、进度条(progress) |
| progressType | String | 否 | "line" | 进度条类型，枚举值：条形(line)、圆形(circle)、仪表盘(dashboard) |
| showInfoFlag | Boolean | 否 | true | 是否显示进度值或状态 |
| exceptionValueType | String | 否 | "fixedValue" | 异常状态值类型，枚举值：固定值(fixedValue)、区间(interval) |
| exceptionPercentRange | Array | 否 | - | 异常状态进度值-区间，例如：[50,85]，百分数需转化为小数 |
| exceptionPercent | Number | 否 | - | 异常状态进度值-固定值，百分数需转化为小数 |
| successPercent | Number | 否 | - | 完成状态进度值-固定值，百分数需转化为小数 |
| exceptionText | String | 否 | - | 异常状态文字 |
| successText | String | 否 | - | 完成状态文字 |
| showPointerFlag | Boolean | 否 | false | 是否显示指针 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | null | 标题字号 |
| styles.labelBold | Boolean | 否 | null | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | null | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | null | 标题是否加下划线 |
| styles.labelColor | String | 否 | null | 标题颜色 |
| styles.markSize | Number | 否 | null | 标记大小 |
| styles.markColor | String | 否 | null | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "numberCodeXx",
  "componentType": "NUMBER_FIELD",
  "abstractComponentType": "NumberField",
  "businessObjectFieldCode": "number1",
  "attributeJson": {
    "label": { "en_US": "Number", "zh_CN": "数字" },
    "defaultValue": null,
    "dynamicValue": null,
    "addonAfter": { "zh_CN": "千克", "en_US": "kg" },
    "numberFormat": "decimal",
    "precision": 2,
    "numberRoundMode": "round",
    "paddedZeroFlag": true,
    "thousandsFlag": true,
    "step": 1,
    "nonStrictStepFlag": false,
    "min": null,
    "max": null,
    "comparatorMin": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorMax": "LESS_THAN_OR_EQUAL_TO",
    "displayStyle": "numberField",
    "progressType": "line",
    "showInfoFlag": true,
    "exceptionValueType": "fixedValue",
    "exceptionPercentRange": null,
    "exceptionPercent": null,
    "successPercent": null,
    "exceptionText": null,
    "successText": null,
    "showPointerFlag": false,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与numberFormat匹配
- [ ] precision 是否与字段类型匹配

# CURRENCY 金额输入框基础组件技能
**前置要求**：生成金额输入框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | CURRENCY |
| 技能名称 | 金额输入框组件 |
| 触发关键词 | 金额、货币、Currency、MONEY |
| 业务字段类型 | MONEY |
| 抽象组件类型 | Currency |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| MONEY | Currency | 金额 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件唯一标识编码 |
| componentType | String | 是 | "MONEY" | 业务字段类型，固定为"MONEY" |
| abstractComponentType | String | 是 | "Currency" | 抽象组件类型，固定为"Currency" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| defaultValue | Number | 否 | - | 默认值 |
| uom | String | 否 | - | 币种符号，例如："HKD"，币种符号遵循ISO4217标准，支持录入币种编码，录入格式为3位大写字母。币种符号将编码按照标准进行识别，如果用户设计提供的是类似¥的币种符号则自动转换为符合ISO4217标准的币种符号，如果不符合ISO4217标准则直接置空 |
| precision | Number | 否 | 2 | 小数位数 |
| numberRoundMode | String | 否 | "round" | 尾数处理方式，枚举值：四舍五入(round)、去尾(floor)、进一(ceil) |
| paddedZeroFlag | Boolean | 否 | true | 是否补足小数位数 |
| thousandsFlag | Boolean | 否 | true | 是否开启千分位 |
| step | Number | 否 | 1 | 步长值 |
| nonStrictStepFlag | Boolean | 否 | false | 是否非严格步距 |
| min | Number | 否 | - | 最小值 |
| max | Number | 否 | - | 最大值 |
| comparatorMin | String | 否 | "GREATER_THAN_OR_EQUAL_TO" | 最小值比较符，枚举值：大于(GREATER_THAN)、大于等于(GREATER_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| comparatorMax | String | 否 | "LESS_THAN_OR_EQUAL_TO" | 最大值比较符，枚举值：小于(LESS_THAN)、小于等于(LESS_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | null | 标题字号 |
| styles.labelBold | Boolean | 否 | null | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | null | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | null | 标题是否加下划线 |
| styles.labelColor | String | 否 | null | 标题颜色 |
| styles.markSize | Number | 否 | null | 标记大小 |
| styles.markColor | String | 否 | null | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "currencyCodeXx",
  "componentType": "MONEY",
  "abstractComponentType": "Currency",
  "businessObjectFieldCode": "amount1",
  "attributeJson": {
    "label": { "en_US": "Amount", "zh_CN": "金额" },
    "defaultValue": null,
    "uom": "HKD",
    "precision": 2,
    "numberRoundMode": "round",
    "paddedZeroFlag": true,
    "thousandsFlag": true,
    "step": 1,
    "nonStrictStepFlag": false,
    "min": null,
    "max": null,
    "comparatorMin": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorMax": "LESS_THAN_OR_EQUAL_TO",
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配

# DATE_PICKER 日期选择框基础组件技能
**前置要求**：生成日期选择框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | DATE_PICKER |
| 技能名称 | 日期选择框组件 |
| 触发关键词 | 日期、日期选择、DatePicker、DATE_SELECTION_BOX |
| 业务字段类型 | DATE_SELECTION_BOX |
| 抽象组件类型 | DatePicker |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| DATE_SELECTION_BOX | DatePicker | 日期 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件唯一标识编码 |
| componentType | String | 是 | - | 业务字段类型，固定为"DATE_SELECTION_BOX" |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"DatePicker" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言 |
| defaultValue | String | 否 | - | 默认值 |
| dateRenderType | String | 否 | "date" | 日期类型，枚举值有年-月-日(date)、年-月(month)、年(year) |
| format | String | 否 | "YYYY-MM-DD" | 日期格式掩码，当dateRenderType为date时固定为YYYY-MM-DD，当dateRenderType为month时固定为YYYY-MM，当dateRenderType为year时固定为YYYY |
| startDate | String | 否 | - | 最早日期 |
| endDate | String | 否 | - | 最晚日期 |
| comparatorStartDate | String | 否 | "GREATER_THAN_OR_EQUAL_TO" | 最早日期比较符，枚举值有大于(GREATER_THAN)、大于等于(GREATER_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| comparatorEndDate | String | 否 | "LESS_THAN_OR_EQUAL_TO" | 最晚日期比较符，枚举值有小于(LESS_THAN)、小于等于(LESS_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | null | 标题字号 |
| styles.labelBold | Boolean | 否 | null | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | null | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | null | 标题是否加下划线 |
| styles.labelColor | String | 否 | null | 标题颜色 |
| styles.backgroundColor | String | 否 | null | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | null | 输入框文本字号 |
| styles.bold | Boolean | 否 | null | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | null | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | null | 输入框文本是否使用斜体 |
| styles.color | String | 否 | null | 输入框文本颜色 |
| styles.markSize | Number | 否 | null | 标记大小 |
| styles.markColor | String | 否 | null | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "dateCodeXx",
  "componentType": "DATE_SELECTION_BOX",
  "abstractComponentType": "DatePicker",
  "businessObjectFieldCode": "date1",
  "attributeJson": {
    "label": { "en_US": "Date", "zh_CN": "日期" },
    "defaultValue": null,
    "dateRenderType": "date",
    "format": "YYYY-MM-DD",
    "startDate": null,
    "endDate": null,
    "comparatorStartDate": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorEndDate": "LESS_THAN_OR_EQUAL_TO",
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配
- [ ] format 默认值和dateRenderType是否匹配

# DATETIME_PICKER 日期时间选择框基础组件技能
**前置要求**：生成日期时间选择框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | DATETIME_PICKER |
| 技能名称 | 日期时间选择框组件 |
| 触发关键词 | 日期时间、日期时间选择、DateTimePicker、DATETIME_SELECTION_BOX |
| 业务字段类型 | DATETIME_SELECTION_BOX |
| 抽象组件类型 | DateTimePicker |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| DATETIME_SELECTION_BOX | DateTimePicker | 日期时间 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件唯一标识编码 |
| componentType | String | 是 | - | 业务字段类型，固定为"DATETIME_SELECTION_BOX" |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"DateTimePicker" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言 |
| defaultValue | String/Date | 否 | "2026-01-18 18:00:36" | 默认值 |
| dateRenderType | String | 否 | "dateTime" | 日期时间类型，枚举值有年-月-日 时:分:秒(dateTime)、时:分:秒(time) |
| format | String | 否 | "YYYY-MM-DD HH:mm:ss" | 日期格式掩码，当dateRenderType为dateTime时固定为YYYY-MM-DD HH:mm:ss，当dateRenderType为time时固定为HH:mm:ss |
| startDate | String/Date | 否 | - | 最早日期时间 |
| endDate | String/Date | 否 | - | 最晚日期时间 |
| comparatorStartDate | String | 否 | "GREATER_THAN_OR_EQUAL_TO" | 最早日期时间比较符，枚举值有大于(GREATER_THAN)、大于等于(GREATER_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| comparatorEndDate | String | 否 | "LESS_THAN_OR_EQUAL_TO" | 最晚日期时间比较符，枚举值有小于(LESS_THAN)、小于等于(LESS_THAN_OR_EQUAL_TO)，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | null | 标题字号 |
| styles.labelBold | Boolean | 否 | null | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | null | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | null | 标题是否加下划线 |
| styles.labelColor | String | 否 | null | 标题颜色 |
| styles.backgroundColor | String | 否 | null | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | null | 输入框文本字号 |
| styles.bold | Boolean | 否 | null | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | null | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | null | 输入框文本是否使用斜体 |
| styles.color | String | 否 | null | 输入框文本颜色 |
| styles.markSize | Number | 否 | null | 标记大小 |
| styles.markColor | String | 否 | null | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "dateTimeCodeXx",
  "componentType": "DATETIME_SELECTION_BOX",
  "abstractComponentType": "DateTimePicker",
  "businessObjectFieldCode": "dateTime1",
  "attributeJson": {
    "label": { "en_US": "Date Time", "zh_CN": "日期时间" },
    "defaultValue": "2026-01-18 18:00:36",
    "dateRenderType": "dateTime",
    "format": "YYYY-MM-DD HH:mm:ss",
    "startDate": null,
    "endDate": null,
    "comparatorStartDate": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorEndDate": "LESS_THAN_OR_EQUAL_TO",
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配
- [ ] format 默认值和dateRenderType是否匹配

# SELECT 下拉框基础组件技能
**前置要求**：生成下拉框组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | SELECT |
| 技能名称 | 下拉框组件 |
| 触发关键词 | 下拉框、下拉选择、下拉单选、下拉多选、Select |
| 业务字段类型 | SINGLE_SELECT、MULTIPLE_SELECT |
| 抽象组件类型 | Select |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| SINGLE_SELECT | Select | 下拉单选 |
| MULTIPLE_SELECT | Select | 下拉多选 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | - | 业务字段类型 |
| abstractComponentType | String | 是 | "Select" | 组件抽象类型，固定为"Select" |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言配置 |
| multipleFlag | Boolean | 是 | - | 是否多选，下拉单选固定为false，下拉多选固定为true |
| displayStyle | String | 否 | "radio" | 显示样式，枚举值有下拉框(radio)、树形下拉框(tree) |
| optionStyle | String | 否 | "textStyle" | 选项样式，枚举值有文本样式(textStyle)、标签样式(labelStyle)、标记样式(signStyle)；当下拉多选时固定为"labelStyle" |


## 完整示例
```json
{
  "componentCode": "optionCodeXx5",
  "componentType": "SINGLE_SELECT",
  "abstractComponentType": "Select",
  "businessObjectFieldCode": "select1",
  "attributeJson": {
    "label": { "en_US": "Dropdown Single Selection", "zh_CN": "下拉单选" },
    "multipleFlag": true,
    "displayStyle": "radio",
    "optionStyle": "textStyle"
  }
}
```

## 决策检查点
- [ ] multipleFlag是否正确赋值
- [ ] componentType 是否与字段类型匹配

# RADIO 单选基础组件技能
**前置要求**：生成单选组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | RADIO |
| 技能名称 | 单选组件 |
| 触发关键词 | 单选、Radio |
| 业务字段类型 | RADIO |
| 抽象组件类型 | Radio |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| RADIO | Radio | 单选 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | "RADIO" | 业务字段类型，固定为"RADIO" |
| abstractComponentType | String | 是 | "Radio" | 组件抽象类型，固定为"Radio" |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言配置 |
| displayStyle | String | 否 | "radio" | 显示样式，枚举值有单选(radio)、开关(switch) |
| verticalFlag | Boolean | 否 | false | 是否垂直排列 |
| optionStyle | String | 否 | "textStyle" | 选项样式，枚举值有文本样式(textStyle)、标记样式(signStyle)；当选项来源为SQL值集或URL值集时固定为"textStyle" |


## 完整示例
```json
{
  "componentCode": "optionCodeXx6",
  "componentType": "RADIO",
  "abstractComponentType": "Radio",
  "businessObjectFieldCode": "radio1",
  "attributeJson": {
    "label": { "en_US": "Radio", "zh_CN": "单选" },
    "displayStyle": "radio",
    "verticalFlag": false,
    "optionStyle": "textStyle"
  }
}
```

## 决策检查点
- [ ] componentType 是否与字段类型匹配
- [ ] 如果RADIO类型字段是在TABLE_BODY区域下，必须转为[`SELECT 下拉框基础组件技能`]中业务字段类型`SINGLE_SELECT`的生成逻辑，不允许使用当前技能生成字段

# CHECKBOX 复选基础组件技能
**前置要求**：生成复选组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | CHECKBOX |
| 技能名称 | 复选组件 |
| 触发关键词 | 复选、CheckBox |
| 业务字段类型 | CHECKBOX |
| 抽象组件类型 | CheckBox |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| CHECKBOX | CheckBox | 复选 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | "CHECKBOX" | 业务字段类型，固定为"CHECKBOX" |
| abstractComponentType | String | 是 | "CheckBox" | 组件抽象类型，固定为"CheckBox" |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言配置 |
| verticalFlag | Boolean | 否 | false | 是否垂直排列 |


## 完整示例
```json
{
  "componentCode": "optionCodeXx7",
  "componentType": "CHECKBOX",
  "abstractComponentType": "CheckBox",
  "businessObjectFieldCode": "checkbox1",
  "attributeJson": {
    "label": { "en_US": "Checkbox", "zh_CN": "复选" },
    "verticalFlag": false
  }
}
```

## 决策检查点
- [ ] componentType 是否与字段类型匹配
- [ ] 如果CHECKBOX类型字段是在TABLE_BODY区域下，必须转为[`SELECT 下拉框基础组件技能`]中业务字段类型`MULTIPLE_SELECT`的生成逻辑，不允许使用当前技能生成字段

# SWITCH 开关基础组件技能
**前置要求**：生成开关组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | SWITCH |
| 技能名称 | 开关组件 |
| 触发关键词 | 开关、Switch、SWITCH |
| 业务字段类型 | SWITCH |
| 抽象组件类型 | Switch |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| SWITCH | Switch | 开关 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  | 组件基础配置信息 |
| componentCode | String | 是 | - | 组件唯一编码 |
| componentType | String | 是 | "SWITCH" | 业务字段类型，固定为"SWITCH" |
| abstractComponentType | String | 是 | "Switch | 组件抽象类型，固定为"Switch" |
| businessObjectFieldCode | String | 是 | - | 绑定的业务对象字段编码 |
| `基础属性字段` |  |  |  | 组件的详细属性配置 |
| label | Object | 是 | - | 字段名称-多语言配置 |
| switchStyle | String | 否 | "switch" | 开关样式，枚举值有开关样式(switch)、勾选样式(checkBox) |
| contentType | String | 是 | - | 选项来源类型，固定选项时值为 fixedValue |
| content | Array | 是 | - | 固定选项配置列表，选项值固定为0和1，仅当 contentType 为 fixedValue 时生效 |
| content[].key | String | 是 | - | 选项的唯一键，通常与 optionCode 保持一致 |
| content[].optionCode | String | 是 | - | 选项的具体值/编码 |
| content[].defaultOptionFlag | Boolean | 否 | false | 是否为默认选中项 |
| content[].optionName | Object | 是 | - | 选项含义-多语言 |


## 完整示例
```json
{
  "componentCode": "optionCodeXx8",
  "componentType": "SWITCH",
  "abstractComponentType": "Switch",
  "businessObjectFieldCode": "switch1",
  "attributeJson": {
    "label": { "en_US": "Switch", "zh_CN": "开关" },
    "switchStyle": "switch",
    "contentType": "fixedValue",
    "content": [
      {
        "key": "0",
        "optionCode": "0",
        "defaultOptionFlag": false,
        "optionName": { "zh_CN": "否", "en_US": "no" }
      },
      {
        "key": "1",
        "optionCode": "1",
        "defaultOptionFlag": true,
        "optionName": { "zh_CN": "是", "en_US": "yes" }
      }
    ]
  }
}
```

## 决策检查点
- [ ] 当 contentType 为 fixedValue 时，选项值是否固定为0和1

# UPLOAD 附件基础组件技能
**前置要求**：生成附件组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | UPLOAD |
| 技能名称 | 附件组件 |
| 触发关键词 | 附件、上传、Upload、APPENDIX |
| 业务字段类型 | APPENDIX |
| 抽象组件类型 | Upload |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| APPENDIX | Upload | 附件 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | "APPENDIX" | 业务字段类型，固定为"APPENDIX" |
| abstractComponentType | String | 是 | "Upload" | 抽象组件类型，固定为"Upload" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| fileStorageType | String | 否 | "FILE_ATTACHMENT_UUID" | 存储方式，枚举值有文件批号（FILE_ATTACHMENT_UUID）、文件地址（FILE_URL）、文件ID（FILE_ID) |
| storageCode | String | 否 | - | 存储编码 |
| bucketName | String | 否 | "public" | 桶名，默认值为public |
| storageDirectory | String | 否 | - | 上传目录 |
| uploadName | Object | 否 | - | 附件显示名-多语言，默认值zh_CN为"附件" |
| viewMode | String | 否 | "popup" | 显示模式，枚举值有气泡显示（popup）、平铺显示（list），默认值为popup；如果存储方式为FILE_URL或FILE_ID则固定为"list" |
| listType | String | 否 | "text" | 附件样式，枚举值有文本（text）、图文（picture）、照片墙（picture-card）、拖拽上传（drag-upload），默认值为"text" |
| photoWallSize | String | 否 | "scale" | 照片墙尺寸，固定此值；仅当listTyp为"picture-card"时支持配置 |
| photoWallSingleWidth | Number | 否 | - | 照片宽度限制，单位为px；仅当listTyp为"picture-card"时支持配置 |
| photoWallSingleHeight | Number | 否 | - | 照片高度限制，单位为px；仅当listTyp为"picture-card"时支持配置 |
| customUploadPromptFlag | Boolean | 否 | false | 是否自定义附件上传提示文本，默认值为false；仅当listType为"drag-upload"时支持配置 |
| uploadPromptText | Object | 否 | - | 附件上传提示文本-多语言；仅当customUploadPromptFlag为true时支持配置 |
| previewFlag | Boolean | 否 | true | 是否支持预览，默认值为true |
| downloadFlag | Boolean | 否 | true | 是否支持下载，默认值为true |
| fileSignFlag | Boolean | 否 | true | 是否开启文件签名，默认值为true |
| limitSize | Number | 否 | - | 单个文件上传限制，单位为Mb |
| fileListMaxLength | Number | 否 | - | 上传文件最大数量；如果存储方式为FILE_URL或FILE_ID则固定为1 |
| accept | Array | 否 | [] | 支持的附件格式，默认值为空数组 |
| fileNameCheckFlag | Boolean | 否 | false | 是否开启文件重名校验，默认值为false |
| customValidationMessageFlag | Boolean | 否 | false | 是否自定义校验提示文本，默认值为false |
| validationMessage | Object | 否 | - | 校验提示文本-多语言；仅当customValidationMessageFlag为true时支持配置 |
| useChunkFlag | Boolean | 否 | false | 是否开启分片上传，默认值为false |
| chunkSize | Number | 否 | 5 | 分片文件大小；仅当useChunkFlag为true时支持配置 |
| chunkThreads | Number | 否 | 3 | 分片文件并发数；仅当useChunkFlag为true时支持配置 |
| waterMarkFlag | Boolean | 否 | false | 是否开启文件水印，默认值为false |
| waterMarkConfig | Object | 否 | - | 文件水印配置；仅当waterMarkFlag为true时支持配置 |
| watermarkCode | String | 否 | - | 文件水印编码 |
| enableTemplateFlag | Boolean | 否 | false | 是否支持配置模板，默认值为false |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | 12 | 标题字号 |
| styles.labelBold | Boolean | 否 | false | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | false | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | false | 标题是否加下划线 |
| styles.labelColor | String | 否 | null | 标题颜色 |
| styles.markSize | Number | 否 | 6 | 标记大小 |
| styles.markColor | String | 否 | null | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式编码 |


## 完整示例
```json
{
  "componentCode": "uploadCodeXx",
  "componentType": "APPENDIX",
  "abstractComponentType": "Upload",
  "businessObjectFieldCode": "attachment1",
  "attributeJson": {
    "label": { "en_US": "Attachment", "zh_CN": "附件批号" },
    "fileStorageType": "FILE_ATTACHMENT_UUID",
    "storageCode": null,
    "bucketName": "public",
    "storageDirectory": null,
    "uploadName": { "en_US": "Attachment", "zh_CN": "附件" },
    "viewMode": "list",
    "listType": "text",
    "photoWallSize": "scale",
    "photoWallSingleWidth": null,
    "photoWallSingleHeight": null,
    "customUploadPromptFlag": false,
    "uploadPromptText": {
      "zh_CN": "请拖拽到指定区域上传文件",
      "en_US": "请拖拽到指定区域上传文件"
    },
    "previewFlag": true,
    "downloadFlag": true,
    "fileSignFlag": true,
    "limitSize": null,
    "fileListMaxLength": null,
    "accept": [],
    "fileNameCheckFlag": false,
    "customValidationMessageFlag": false,
    "validationMessage": {
      "en_US": "A file with the same name already exists",
      "zh_CN": "已存在相同名称的文件，请重新上传"
    },
    "useChunkFlag": false,
    "chunkSize": 5,
    "chunkThreads": 3,
    "waterMarkFlag": false,
    "waterMarkConfig": { "watermarkCode": null },
    "enableTemplateFlag": false,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配

# LOV 值列表基础组件技能
**前置要求**：生成值列表组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | LOV |
| 技能名称 | 值列表组件 |
| 触发关键词 | 值列表、LOV、Lov、关联关系 / 从主关系 / 关联关系多选、LINK_RELATION / MASTER_RELATION / MULTIPLE_RELATION |
| 业务字段类型 | LINK_RELATION / MASTER_RELATION / MULTIPLE_RELATION |
| 抽象组件类型 | Lov |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| LINK_RELATION | Lov | 关联关系 |
| MASTER_RELATION | Lov | 从主关系 |
| MULTIPLE_RELATION | Lov | 关联关系多选 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | "LINK_RELATION" | 业务字段类型，此处为"LINK_RELATION" |
| abstractComponentType | String | 是 | "Lov" | 抽象组件类型，固定为"Lov" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| 基础属性字段 |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言 |
| lovType | String | 否 | "BUSINESS_OBJECT_OPTION" | 视图来源，枚举值有业务对象值列表(BUSINESS_OBJECT_OPTION)、值集视图(LOV_VIEW) |
| lovObj | Object | 是 | - | 值列表视图配置对象，具体字段结构取决于 lovType，详见下方 lovObj 分类说明 |
| lovDisplayType | String | 否 | "modal" | 显示样式，枚举值有弹窗选择(modal)、下拉选择(dropdown) |
| multipleFlag | Boolean | 否 | false | 是否支持多选 |
| cascadeClearFlag | Boolean | 否 | true | 级联清空，若为开（true），则过滤参数值变更时，联动清空或变更当前字段的值（需按顺序进行字段赋值，否则可能会无效）；若为关（false），当前字段仍为已选值，不受影响 |
| dataScopeParam | Array | 否 | [] | 数据范围参数配置，用于值列表的过滤查询参数，具体字段结构取决于 lovType，详见下方分类说明 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.color | String | 否 | - | 输入框文本颜色 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


### 禁止属性声明（必须）
+ **禁止生成 `attributeJson.defaultValue`**：Lov 组件（LINK_RELATION / MASTER_RELATION / MULTIPLE_RELATION）不支持 `defaultValue` 属性。不得因为其他组件类型（如 Select、Input、NumberField 等）支持 `defaultValue`，就类比推断在 Lov 组件的 `attributeJson` 中生成该字段。全局参数值来源枚举中的 `defaultValue` 是 `pathType` 的枚举值，与组件属性 `attributeJson.defaultValue` 无关，不得混淆。

### lovObj 分类说明
#### 当 lovType 为 BUSINESS_OBJECT_OPTION（业务对象值列表）时
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| lovObj.businessObjectOptionCode | String | 否 | - | 业务值列表编码，如果用户未指定则默认赋值同关联业务对象编码 |
| lovObj.businessObjectCode | String | 是 | - | 关联对象或选择数据的业务对象编码 |
| lovObj.valueField | String | 否 | - | 值字段，用于标识选中数据的值 |
| lovObj.listViewType | String | 否 | "list" | 列表类型，枚举值有默认(list)、树形配置(tree) |
| lovObj.treeConfig | Object | 否 | - | 树形配置，仅当 listViewType 为 "tree" 时生效，详见下方 treeConfig 字段说明 |


#### 当 lovType 为 LOV_VIEW（值集视图）时
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| lovObj.viewCode | String | 是 | - | 值集视图编码 |
| lovObj.valueField | String | 否 | - | 值字段，用于标识选中数据的值 |
| lovObj.listViewType | String | 否 | "list" | 列表类型，枚举值有默认(list)、树形配置(tree) |
| lovObj.optionDisplayFieldAliasCode | String | 否 | - | 选项显示字段别名编码 |
| lovObj.treeConfig | Object | 否 | - | 树形配置，仅当 listViewType 为 "tree" 时生效，详见下方 treeConfig 字段说明 |


#### treeConfig 字段说明（通用，不区分 lovType）
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| treeConfig.defaultExpandAllNodesFlag | Boolean | 否 | false | 是否默认展开所有节点 |
| treeConfig.id | String | 否 | - | 树节点唯一标识字段 |
| treeConfig.parentId | String | 否 | - | 树节点父级标识字段 |
| treeConfig.onlyLeafFlag | Boolean | 否 | false | 是否仅允许选择叶子节点 |
| treeConfig.errorMsgOfNonLeafNode | Object | 否 | - | 仅选择叶子节点（onlyLeafFlag为true）时对选择非叶子节点的报错提示，格式为多语言对象：{"zh_CN": "报错提示内容", "en_US": ""} |
| treeConfig.cascadeSelectionFlag | Boolean | 否 | false | 级联选择。仅当LOV值集支持多选（multipleFlag为true）且仅选择叶子节点为否（onlyLeafFlag为false）时才可配置。级联选择为“是”（true），选择根节点则子节点全部选中，选中子节点则根节点半选中；级联选择为“否”（false），根节点、子节点可单独选中，无级联关系。 |


### dataScopeParam 分类说明
#### 当 lovType 为 BUSINESS_OBJECT_OPTION（业务对象值列表）时
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| dataScopeParam[].aliasName | String | 否 | - | 查询参数为业务对象级联字段，格式为 CASCADE(关联业务对象编码.字段编码) |
| dataScopeParam[].comparator | String | 否 | - | 比较符，枚举值同通用比较符（EQUAL、NOT_EQUAL、FULLY_FUZZY、IS_NOT_NULL 等） |
| dataScopeParam[].pathType | String | 否 | - | 参数值来源类型，仅当参数值为固定值时赋值为 "FIXED"；其它取值类型（如页面字段取值）无此字段 |
| dataScopeParam[].pathCode | Any | 否 | - | 参数值，来源为取值类型时为取值编码（字段组件编码）；固定值类型时按 aliasName 级联字段类型取字符串或数字 |
| dataScopeLogicFormula | String | 否 | - | 数据范围过滤参数间的条件关系，可使用 AND 和 OR 合并过滤参数，支持英文括号组合，如 "(1 AND 2) OR 3"；只有一个过滤条件时，也必须生成该字段，值固定为 "1"；多个条件不输入时默认以 AND 拼接各过滤参数 |


#### 当 lovType 为 LOV_VIEW（值集视图）时
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| dataScopeParam[].aliasName | String | 否 | - | 平台值集视图配置的查询参数字段编码，无特定格式，可手动输入无校验 |
| dataScopeParam[].pathType | String | 否 | - | 参数值来源类型，仅当参数值为固定值时赋值为 "FIXED"；其它取值类型（如页面字段取值）无此字段 |
| dataScopeParam[].pathCode | Any | 否 | - | 参数值，来源为取值类型时为取值编码（字段组件编码）；固定值类型时为固定的字符串或数字 |


> **注意**：当 lovType 为 LOV_VIEW 时，dataScopeParam 中**不支持** comparator 比较符和 dataScopeLogicFormula 条件关系配置。
>

## 完整示例
### 示例1：lovType 为 BUSINESS_OBJECT_OPTION
```json
{
  "componentCode": "lovCodeXx",
  "componentType": "LINK_RELATION",
  "abstractComponentType": "Lov",
  "businessObjectFieldCode": "lovFieldXx1",
  "attributeJson": {
    "label": { "en_US": "List Of Values", "zh_CN": "值列表" },
    "lovType": "BUSINESS_OBJECT_OPTION",
    "lovObj": {
      "businessObjectOptionCode": "xxBusinessObjectCode",
      "businessObjectCode": "xxBusinessObjectCode",
      "valueField": "id",
      "listViewType": "tree",
      "treeConfig": {
        "defaultExpandAllNodesFlag": false,
        "id": "id",
        "parentId": "parentId",
        "onlyLeafFlag": true,
        "errorMsgOfNonLeafNode": {
          "zh_CN": "只允许选择叶子节点",
          "en_US": "Only leaf nodes are allowed to be selected"
        },
        "cascadeSelectionFlag": false
      },
      "displayField": "xxDisplayFieldCode",
      "businessObjectOptionName": "xx业务值列表名称"
    },
    "lovDisplayType": "dropdown",
    "multipleFlag": false,
    "cascadeClearFlag": true,
    "dataScopeParam": [
      {
        "pathCode": 999999,
        "aliasName": "CASCADE(xxRelatedObjectCode.numberFieldXx)",
        "pathType": "FIXED",
        "comparator": "EQUAL"
      },
      {
        "pathCode": "固定文本值",
        "aliasName": "CASCADE(xxRelatedObjectCode.textFieldXx)",
        "pathType": "FIXED",
        "comparator": "FULLY_FUZZY"
      },
      {
        "aliasName": "CASCADE(xxRelatedObjectCode.codeFieldXx)",
        "comparator": "IS_NOT_NULL"
      },
      {
        "pathCode": "页面字段取值的组件编码",
        "aliasName": "CASCADE(xxRelatedObjectCode.typeFieldXx)",
        "comparator": "NOT_EQUAL"
      }
    ],
    "dataScopeLogicFormula": "(1 AND 2) OR 3",
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

### 示例2：lovType 为 LOV_VIEW
```json
{
  "componentCode": "lovCodeXx2",
  "componentType": "LINK_RELATION",
  "abstractComponentType": "Lov",
  "businessObjectFieldCode": "lovFieldXx2",
  "attributeJson": {
    "label": { "en_US": "LOV View", "zh_CN": "值集视图" },
    "lovType": "LOV_VIEW",
    "lovObj": {
      "viewCode": "xxViewCode",
      "valueField": "xxValueFieldCode",
      "listViewType": "list",
      "displayField": "xxDisplayFieldCode",
      "viewName": "xx值集视图名称",
      "optionDisplayFieldAliasCode": "xxDisplayFieldCode"
    },
    "lovDisplayType": "modal",
    "multipleFlag": false,
    "cascadeClearFlag": true,
    "dataScopeParam": [
      {
        "pathCode": "页面字段取值的组件编码",
        "aliasName": "queryParamFieldXx"
      },
      {
        "pathCode": "张三",
        "aliasName": "userNameXx",
        "pathType": "FIXED"
      }
    ],
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配
- [ ] lovType 和 lovObj 配置是否完整
- [ ] lovObj 的字段结构是否与 lovType 匹配（BUSINESS_OBJECT_OPTION 需 businessObjectOptionCode/businessObjectCode/valueField/displayField；LOV_VIEW 需 viewCode/valueField/displayField/viewName）
- [ ] dataScopeParam 的字段结构是否与 lovType 匹配（BUSINESS_OBJECT_OPTION 需要 comparator 和 CASCADE 格式 aliasName；LOV_VIEW 不支持 comparator 和 dataScopeLogicFormula）
- [ ] cascadeClearFlag 是否按需求正确赋值（默认为 true）
- [ ] 当 lovType 为 BUSINESS_OBJECT_OPTION 时，dataScopeLogicFormula 是否按需配置
- [ ] 当 listViewType 为 "tree" 时，是否完整且正确配置了 treeConfig 及其下属字段（id, parentId, defaultExpandAllNodesFlag, onlyLeafFlag, cascadeSelectionFlag）
- [ ] 当 onlyLeafFlag 为 true 时，是否对应配置了 errorMsgOfNonLeafNode 报错提示，且格式为多语言对象（如 `{"zh_CN": "报错", "en_US": ""}`）
- [ ] cascadeSelectionFlag 是否仅在多选（multipleFlag为true）且不限制仅选叶子节点（onlyLeafFlag为false）时才配置为 true；单选或限制仅选叶子节点时不得配置为 true（应为 false 或不配置）

# MAP 地图基础组件技能
**前置要求**：生成地图组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | MAP |
| 技能名称 | 地图组件 |
| 触发关键词 | 地图、Map、LOCATION |
| 业务字段类型 | LOCATION |
| 抽象组件类型 | Map |


## 字段类型映射
| 业务字段类型 | 抽象组件类型 | 备注 |
| --- | --- | --- |
| LOCATION | Map | 地图 |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | "LOCATION" | 业务字段类型，固定为"LOCATION" |
| abstractComponentType | String | 是 | "Map" | 抽象组件类型，固定为"Map" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| 基础属性字段 |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| placeholder | Object | 否 | - | 占位提示文本-多语言 |
| rowSpan | Number | 否 | - | 跨越行数 |
| autoLocate | Boolean | 否 | false | 是否自动获取定位 |
| previewable | Boolean | 否 | false | 是否显示地图区域，当previewable等于true时默认赋值rowSpan为4 |
| rows | Number | 否 | 120 | 地图区域高度(非必输)，仅显示地图区域为true时支持配置 |
| searchNearByRange | Number | 否 | 500 | 附近地址范围，枚举值有100米(100)、500米(500)、1000米(1000)、1500米(1500)、2000米(2000)、5000米(5000)、不限(-1) |
| positionPickCenter | Array | 否 | - | 设置定位区域(非必输)，包含经度和纬度 |
| positionPickCenterName | String | 否 | - | 定位区域名称 |
| positionPickRange | Number | 否 | - | 定位的范围 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框默认背景颜色 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.color | String | 否 | - | 输入框文本颜色 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 完整示例
```json
{
  "componentCode": "mapCodeXx",
  "componentType": "LOCATION",
  "abstractComponentType": "Map",
  "businessObjectFieldCode": "map1",
  "attributeJson": {
    "rowSpan": 4,
    "zud": { "en_US": "Please Locate", "zh_CN": "请定位" },
    "label": { "en_US": "Map", "zh_CN": "地图" },
    "autoLocate": false,
    "previewable": false,
    "rows": 120,
    "searchNearByRange": 100,
    "positionPickCenter": [104.068512, 30.538857],
    "positionPickCenterName": "天府软件园E3-1号",
    "positionPickRange": 1000,
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] componentType 是否与字段类型匹配

# REFERENCE_FIELD 引用字段基础组件技能
**前置要求**：生成引用字段组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | REFERENCE_FIELD |
| 技能名称 | 引用字段组件 |
| 触发关键词 | 引用字段、REFERENCE_FIELD |
| 业务字段类型 | REFERENCE_FIELD |
| 抽象组件类型 | 根据 dataComponentType 转换 |


## 生成规则
根据业务对象字段dataComponentType类型转换为对应抽象组件类型，按照转换的抽象组件类型生成属性和样式。

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | "REFERENCE_FIELD" | 业务字段类型，固定为"REFERENCE_FIELD" |
| abstractComponentType | String | 是 | - | 抽象组件类型，根据业务对象字段dataComponentType类型进行转换而不是普通业务对象字段的componentType |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 引用字段名称-多语言 |
| refComponentType | String | 是 | - | 引用组件类型，取业务对象字段的 dataComponentType |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "referenceFieldXx",
  "componentType": "REFERENCE_FIELD",
  "abstractComponentType": "Input",
  "businessObjectFieldCode": "refLoginName",
  "attributeJson": {
    "label": { "en_US": "引用字段", "zh_CN": "Reference field" },
    "refComponentType": "TEXT_FIELD",
    "styles": [{ "styleCode": "default" }]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] refComponentType 是否正确赋值
- [ ] abstractComponentType 是否根据 dataComponentType 正确转换

# FORMULA 公式字段基础组件技能
**前置要求**：生成公式字段组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | FORMULA |
| 技能名称 | 公式字段组件 |
| 触发关键词 | 公式字段、FORMULA |
| 业务字段类型 | FORMULA |
| 抽象组件类型 | 根据 dataComponentType 转换 |


## 生成规则
根据业务对象字段dataComponentType类型转换为对应抽象组件类型，按照转换的抽象组件类型生成属性和样式。

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | "FORMULA" | 业务字段类型，固定为"FORMULA" |
| abstractComponentType | String | 是 | - | 抽象组件类型，根据业务对象字段dataComponentType类型进行转换而不是普通业务对象字段的componentType |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码 |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 字段名称-多语言 |
| refComponentType | String | 是 | - | 引用组件类型，取业务对象字段的 dataComponentType |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "formulaFieldXx",
  "componentType": "FORMULA",
  "abstractComponentType": "Input",
  "businessObjectFieldCode": "refLoginName",
  "attributeJson": {
    "label": { "en_US": "公式字段", "zh_CN": "Formula field" },
    "refComponentType": "TEXT_FIELD",
    "styles": [{ "styleCode": "default" }]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] refComponentType 是否正确赋值
- [ ] abstractComponentType 是否根据 dataComponentType 正确转换

# RANGE 范围基础组件技能
**前置要求**：生成范围组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | RANGE |
| 技能名称 | 范围组件 |
| 触发关键词 | 范围组件、范围、左右区间、Range |
| 抽象组件类型 | Range |


## 生成规则
范围组件是特殊组件，由两个字段组成，通常表示从A到B，表示区间类型。根据fieldComponentType映射对应的抽象组件类型属性

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| componentCode | String | 是 | - | 组件唯一编码 |
| abstractComponentType | String | 是 | "Range" | 抽象组件类型，固定为"Range" |
| businessObjectFieldCode | String | 是 | - | 字段编码，默认按照range+时间戳的形式生成用于组件识别 |
| 基础属性字段 |  |  |  |  |
| label | Object | 是 | - | 字段名称-多语言 |
| fieldComponentType | String | 是 | - | 字段类型 (枚举：DATE_SELECTION_BOX, DATETIME_SELECTION_BOX, NUMBER_FIELD, FLOAT, MONEY, PERCENTAGE) |
| leftField | String | 是 | - | 左区间字段编码 |
| rightField | String | 是 | - | 右区间字段编码 |
| defaultValue | - | 否 | - | 兼容旧版本的默认值 |
| leftRequiredFlag | Boolean | 否 | - | 左区间必输 |
| leftPlaceholder | Object | 否 | - | 左区间占位提示文本-多语言，例如：{"zh_CN": "开始时间", "en_US": "Start Time"} |
| leftDefaultValue | String | 否 | - | 左区间默认值 |
| leftDynamicValue | - | 否 | - | 左区间动态值来源 |
| rightRequiredFlag | Boolean | 否 | - | 右区间必输 |
| rightPlaceholder | Object | 否 | - | 右区间占位提示文本-多语言，例如：{"zh_CN": "结束时间", "en_US": "End Time"} |
| rightDefaultValue | String | 否 | - | 右区间默认值 |
| rightDynamicValue | - | 否 | - | 右区间动态值来源 |
| format | String | 否 | - | 日期格式类型（年yyyy，年月yyyy）fieldComponentType=DATE_SELECTION_BOX/DATETIME_SELECTION_BOX时生效 |
| startDate | String | 否 | - | 最早日期/时间，当fieldComponentType=DATE_SELECTION_BOX/DATETIME_SELECTION_BOX时生效 |
| endDate | String | 否 | - | 最晚日期/时间，当fieldComponentType=DATE_SELECTION_BOX/DATETIME_SELECTION_BOX时生效 |
| comparatorStartDate | String | 否 | - | 最早日期/时间比较符, 当fieldComponentType=DATE_SELECTION_BOX/DATETIME_SELECTION_BOX时生效，例如：GREATER_THAN_OR_EQUAL_TO，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| comparatorEndDate | String | 否 | - | 最晚日期/时间比较符, 当fieldComponentType=DATE_SELECTION_BOX/DATETIME_SELECTION_BOX时生效，例如：LESS_THAN_OR_EQUAL_TO，仅筛选域区域(TABLE_FILTER_BAR)支持该属性 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字号 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题颜色 |
| styles.backgroundColor | String | 否 | - | 输入框背景颜色值 |
| styles.fontSize | Number | 否 | - | 输入框文本字号 |
| styles.bold | Boolean | 否 | - | 输入框文本是否加粗 |
| styles.underline | Boolean | 否 | - | 输入框文本是否加下划线 |
| styles.italic | Boolean | 否 | - | 输入框文本是否使用斜体 |
| styles.color | String | 否 | - | 输入框文本颜色值 |
| styles.markSize | Number | 否 | - | 标记大小 |
| styles.markColor | String | 否 | - | 标记颜色 |
| styles.styleCode | String | 否 | "default" | 样式模板编码，用于快速应用预设样式 |


## 完整示例
```json
{
  "componentCode": "rangeCodeXx",
  "abstractComponentType": "Range",
  "businessObjectFieldCode": "range202604021555371",
  "attributeJson": {
    "label": { "zh_CN": "范围", "en_US": "Range" },
    "fieldComponentType": "DATETIME_SELECTION_BOX",
    "leftField": "startTime",
    "rightField": "endTime",
    "leftRequiredFlag": true,
    "leftPlaceholder": { "zh_CN": "开始时间", "en_US": "Start Time" },
    "leftDefaultValue": "2024-01-01 00:00:00",
    "leftDynamicValue": null,
    "rightRequiredFlag": true,
    "rightPlaceholder": { "zh_CN": "结束时间", "en_US": "End Time" },
    "rightDefaultValue": "2026-01-01 00:00:00",
    "rightDynamicValue": null,
    "querySpecial": null,
    "leftQueryExpr": ">=",
    "rightQueryExpr": "<=",
    "format": "yyyy-MM-dd HH:mm:ss",
    "startDate": "2020-01-01",
    "endDate": "2030-12-31",
    "comparatorStartDate": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorEndDate": "LESS_THAN_OR_EQUAL_TO",
    "comparatorStartTime": "GREATER_THAN_OR_EQUAL_TO",
    "comparatorEndTime": "LESS_THAN_OR_EQUAL_TO",
    "styles": [
      {
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "fontSize": 12,
        "bold": false,
        "underline": false,
        "italic": false,
        "color": null,
        "markSize": 6,
        "markColor": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] 是否根据fieldComponentType映射生成对应的抽象组件类型属性

# TEXT_SHOW 文字展示基础组件技能
**前置要求**：生成文字展示组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | TEXT_SHOW |
| 技能名称 | 文字展示组件 |
| 触发关键词 | 文字展示、文本展示、TextShow |
| 抽象组件类型 | TextShow |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"TextShow" |
| businessObjectFieldCode | String | 是 | - | 字段编码，默认按照textShow+时间戳的形式生成用于组件识别 |
| virtualFlag | Boolean | 是 | true | 固定为true |
| 基础属性字段 |  |  |  |  |
| label | Object | 否 | - | 文字展示名称-多语言 |
| textShowContent | Object | 否 | - | 文字展示内容-多语言 |
| rowSpan | Number | 否 | 1 | 默认跨越行数 |
| colSpan | Number | 否 | 1 | 默认跨越列数 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | 12 | 标题字号（默认12） |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 文字展示颜色（默认 #000000, 45%） |
| styles.backgroundColor | String | 否 | - | 文字展示默认背景色（默认 #ffffff） |
| styles.labelAlign | String | 否 | "left" | 文字对齐方式 (enum: left, right, center) |
| styles.styleCode | String | 否 | "default" | 样式编码，默认样式的值为default |


## 完整示例
```json
{
  "componentCode": "3ac87f3d-9916-46f9-a602-a91f0bbc5b61",
  "abstractComponentType": "TextShow",
  "businessObjectFieldCode": "textShow202604241140978",
  "orderSeq": 5,
  "attributeJson": {
    "label": { "zh_CN": "文本展示", "en_US": "TextShow" },
    "textShowContent": {
      "en_US": "Text Display Content",
      "zh_CN": "文字展示内容"
    },
    "rowSpan": 1,
    "colSpan": 1,
    "styles": [
      {
        "styleCode": "default",
        "labelFontSize": 12,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "labelAlign": "left"
      }
    ]
  },
  "displayJson": {},
  "virtualFlag": true
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值

# PICTURE 图片基础组件技能
**前置要求**：生成图片组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | PICTURE |
| 技能名称 | 图片组件 |
| 触发关键词 | 图片、Picture、图片展示 |
| 抽象组件类型 | Picture |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 根结构字段 |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| abstractComponentType | String | 是 | "Picture" | 抽象组件类型，固定为"Picture" |
| businessObjectFieldCode | String | 是 | - | 字段编码，默认按照textShow+时间戳的形式生成用于组件识别 |
| virtualFlag | Boolean | 是 | true | 固定为true |
| 基础属性字段 |  |  |  |  |
| label | Object | 否 | - | 图片名称-多语言 |
| showLabelFlag | Boolean | 否 | true | 显示字段名称 |
| labelLayout | String | 否 | "none" | 字段标签布局 (enum: default, horizontalLeft, horizontalRight, horizontalCenter, horizontal, vertical, placeholder, float, none) |
| compLabelWrapType | String | 否 | - | 标题超长显示方式 (enum: overflow, wrap) |
| showMark | Boolean | 否 | false | 显示标记 |
| pictureUploadMode | String | 否 | "local" | 图片上传模式 (enum: local, url) |
| compLabelWidth | Number | 否 | - | 字段标题宽度 |
| storageCode | String | 否 | - | 存储编码 |
| bucketName | String | 否 | "public" | 桶名 |
| storageDirectory | String | 否 | - | 上传目录 |
| uploadPicture | Object | 否 | - | 上传图片 |
| pictureUrl | String | 否 | - | URL图片地址 |
| fillMode | String | 否 | "adapt" | 填充方案（填充、适应、拉伸） (enum: adapt, fill, stretch) |
| previewFlag | Boolean | 否 | false | 支持预览 |
| rowSpan | Number | 否 | 1 | 默认跨越行数 |
| colSpan | Number | 否 | 1 | 默认跨越列数 |
| 样式属性字段 |  |  |  | 所有样式属性字段默认不生成 |
| styles.backgroundColor | String | 否 | "#ffffff" | 图片背景颜色（默认 #ffffff） |
| styles.width | Number | 否 | 0 | 宽度（默认0） |
| styles.height | Number | 否 | 100 | 高度（默认100） |
| styles.horizontalAlign | String | 否 | "center" | 水平对齐方式 (enum: left, right, center) |
| styles.imageRadius | Number | 否 | - | 图片圆角 |
| styles.imageRadiusUnit | String | 否 | - | 图片圆角单位 (enum: px, percent) |
| styles.circle | Boolean | 否 | false | 圆形 |
| styles.compLabelWidth | Number | 否 | - | 字段标题宽度 |
| styles.styleCode | String | 否 | "default" | 样式编码 |


## 完整示例
```json
{
  "componentCode": "pictureXx",
  "abstractComponentType": "Picture",
  "businessObjectFieldCode": "image202604241140612",
  "attributeJson": {
    "label": { "zh_CN": "图片", "en_US": "Picture" },
    "showLabelFlag": true,
    "labelLayout": "none",
    "compLabelWrapType": null,
    "showMark": false,
    "pictureUploadMode": "local",
    "compLabelWidth": null,
    "storageCode": null,
    "bucketName": "public",
    "storageDirectory": null,
    "uploadPicture": {},
    "pictureUrl": null,
    "fillMode": "adapt",
    "previewFlag": false,
    "rowSpan": 1,
    "colSpan": 1,
    "styles": [
      {
        "styleCode": "default",
        "backgroundColor": "#ffffff",
        "width": 0,
        "height": 100,
        "horizontalAlign": "center",
        "imageRadius": null,
        "imageRadiusUnit": null,
        "circle": false,
        "compLabelWidth": null
      }
    ]
  },
  "displayJson": {},
  "virtualFlag": true
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值

# DIVIDER 分割线基础组件技能
**前置要求**：生成分割线组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | DIVIDER |
| 技能名称 | 分割线组件 |
| 触发关键词 | 分割线、分割、Divider |
| 抽象组件类型 | Divider |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"Divider" |
| businessObjectFieldCode | String | 否 | - | 固定为null |
| virtualFlag | Boolean | 否 | - | 固定为true |
| displayJson | Object | 否 | - | 固定为{} |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 分割线名称-多语言 |
| titleHiddenFlag | Boolean | true | - | 分割线名称是否隐藏 |
| rowSpan | Number | 否 | - | 跨越行数 |
| colSpan | Number | 否 | - | 跨越列数 |
| `样式属性字段` |  |  |  | 所有样式字段默认不生成 |
| styles.fontSize | Number | 否 | - | 标题字号 |
| styles.bold | Boolean | 否 | - | 标题是否加粗 |
| styles.color | String | 否 | - | 标题颜色 |
| styles.horizontalAlign | String | 否 | - | 标题水平位置（left/center/right） |
| styles.verticalAlign | String | 否 | - | 标题垂直位置（top/center/bottom） |
| styles.lineStyle | String | 否 | - | 分割线线段样式 |
| styles.lineWidth | Number | 否 | - | 分割线宽度 |
| styles.lineColor | String | 否 | - | 分割线颜色 |
| styles.marginTop | Number | 否 | - | 外边距-上 |
| styles.marginRight | Number | 否 | - | 外边距-右 |
| styles.marginBottom | Number | 否 | - | 外边距-下 |
| styles.marginLeft | Number | 否 | - | 外边距-左 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "dividerXxCode",
  "abstractComponentType": "Divider",
  "businessObjectFieldCode": null,
  "virtualFlag": true,
  "displayJson": {},
  "attributeJson": {
    "label": { "zh_CN": "分割线", "en_US": "Divider" },
    "titleHiddenFlag": true,
    "rowSpan": null,
    "colSpan": null,
    "styles": [
      {
        "fontSize": 16,
        "bold": true,
        "color": null,
        "horizontalAlign": "left",
        "verticalAlign": "top",
        "lineStyle": null,
        "lineWidth": null,
        "lineColor": null,
        "marginTop": null,
        "marginRight": null,
        "marginBottom": null,
        "marginLeft": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值

# BLANK_PLACEHOLDER 占位符基础组件技能
**前置要求**：生成占位符组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BLANK_PLACEHOLDER |
| 技能名称 | 占位符组件 |
| 触发关键词 | 占位符、占位、BlankPlaceholder |
| 抽象组件类型 | BlankPlaceholder |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"BlankPlaceholder" |
| businessObjectFieldCode | String | 否 | - | 业务对象字段编码，固定为null |
| virtualFlag | Boolean | 否 | false | 固定为false |
| displayJson | Object | 否 | {} | 固定为{} |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 占位符-多语言 |


## 完整示例
```json
{
  "componentCode": "blankPlaceholder",
  "abstractComponentType": "BlankPlaceholder",
  "businessObjectFieldCode": null,
  "virtualFlag": true,
  "displayJson": {},
  "attributeJson": {
    "label": { "en_US": "BlankPlaceholder", "zh_CN": "占位符" }
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值

# BAR_CODE 条码基础组件技能
**前置要求**：生成条码组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | BAR_CODE |
| 技能名称 | 条码组件 |
| 触发关键词 | 条形码、二维码、BarCode |
| 抽象组件类型 | BarCode |


## 生成规则
| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| abstractComponentType | String | 是 | "BarCode" | 抽象组件类型，固定为"BarCode" |
| businessObjectFieldCode | String | 是 | - | 业务对象字段编码，默认按照barcode+时间戳的形式生成用于组件识别 |
| virtualFlag | Boolean | 否 | true | 固定为true |
| displayJson | Object | 否 | {} | 固定为{} |
| `基础属性字段` |  |  |  |  |
| label | Object | 否 | - | 条码名称-多语言 |
| showLabelFlag | Boolean | 否 | - | 是否显示字段名称 |
| labelLayout | String | 否 | - | 字段标签布局 (enum: default, horizontalLeft, horizontalRight, horizontalCenter, horizontal, vertical, placeholder, float, none) |
| compLabelWrapType | String | 否 | - | 标题超长显示方式 (enum: overflow, wrap) |
| type | String | 否 | - | 类型 (enum: barcode, qrcode) |
| qrcodeType | String | 否 | - | 二维码类型 (enum: qrcode, datamatrix, pdf417) |
| barcodeType | String | 否 | - | 条码类型 (enum: CODE128, CODE39, CODE93, EAN13, EAN8, UPC, UPCE, ITF, ITF14, MSI10, pharmacode, codabar) |
| content | Object | 否 | - | 条码内容-多语言 |
| showTextFlag | Boolean | 否 | - | 是否显示文本 |
| textPosition | String | 否 | - | 文本位置 (enum: top, bottom) |
| textAlign | String | 否 | - | 文本对齐方式 (enum: left, center, right, default) |
| rowSpan | Number | 否 | - | 跨越行数 |
| colSpan | Number | 否 | - | 跨越列数 |
| showMark | Boolean | 否 | - | 是否显示标记 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.labelFontSize | Number | 否 | - | 标题字体大小 |
| styles.labelBold | Boolean | 否 | - | 标题是否加粗 |
| styles.labelItalic | Boolean | 否 | - | 标题是否使用斜体 |
| styles.labelUnderline | Boolean | 否 | - | 标题是否加下划线 |
| styles.labelColor | String | 否 | - | 标题字体颜色 |
| styles.backgroundColor | String | 否 | - | 背景色 |
| styles.foregroundColor | String | 否 | - | 前景色 |
| styles.textFontSize | Number | 否 | - | 显示文本字号 |
| styles.qrcodeSize | Number | 否 | - | 二维码大小 |
| styles.barcodeWidth | Number | 否 | - | 条形码单条宽度 |
| styles.barcodeHeight | Number | 否 | - | 条形码高度 |
| styles.markSize | Number | 否 | 14 | 标记大小（默认14） |
| styles.markColor | String | 否 | "#11d954" | 标记颜色（默认 #11d954） |
| styles.compLabelWidth | Number | 否 | - | 字段标题宽度 |
| styles.styleCode | String | 否 | "default" | 样式模板编码 |


## 完整示例
```json
{
  "componentCode": "barCodeXx",
  "abstractComponentType": "BarCode",
  "businessObjectFieldCode": "barcode202604241139758",
  "virtualFlag": true,
  "displayJson": {},
  "attributeJson": {
    "label": { "zh_CN": "条码", "en_US": "BarCode" },
    "showLabelFlag": true,
    "labelLayout": "none",
    "compLabelWrapType": null,
    "type": "qrcode",
    "qrcodeType": "qrcode",
    "barcodeType": "CODE128",
    "content": {},
    "showTextFlag": false,
    "textPosition": "bottom",
    "textAlign": "center",
    "rowSpan": 2,
    "colSpan": 1,
    "showMark": false,
    "styles": [
      {
        "labelFontSize": null,
        "labelBold": false,
        "labelItalic": false,
        "labelUnderline": false,
        "labelColor": null,
        "backgroundColor": null,
        "foregroundColor": null,
        "textFontSize": null,
        "qrcodeSize": null,
        "barcodeWidth": null,
        "barcodeHeight": null,
        "markSize": 14,
        "markColor": "#11d954",
        "compLabelWidth": null,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值

# LABEL_OPTIONS 标签基础组件技能
**前置要求**：生成标签组件前，必须先遵守[`基础组件通用规则`]。

## 技能定义
| 属性 | 值 |
| --- | --- |
| 技能ID | LABEL_OPTIONS |
| 技能名称 | 标签组件 |
| 触发关键词 | 标签组标签、LABEL_OPTIONS |
| 抽象组件类型 | LABEL_OPTIONS |


## 生成规则
标签组件（LabelOption）一定是生成在标签组（LABEL_OPTIONS）下的，不允许生成到其他结构组件下。  
标签基础组件的生成取决于所属标签组（LABEL_OPTIONS）结构组件的属性：当且仅当标签组结构组件的 `attributeJson.contentType` 为 `fixedValue` 时，根据其 `content` 数组的内容来生成对应的标签基础组件（即每一个 content 项对应生成一个 LabelOption 组件，其 `optionCode` 必须对应 content 的 `key` 或 `optionCode`，`label` 必须对应 content 的 `optionName`）。

| 字段名 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `根结构字段` |  |  |  |  |
| componentCode | String | 是 | - | 组件编码 |
| componentType | String | 是 | - | 业务字段类型，固定为"LabelOption" |
| abstractComponentType | String | 是 | - | 抽象组件类型，固定为"LabelOption" |
| virtualFlag | Boolean | 否 | false | 固定为false |
| `基础属性字段` |  |  |  |  |
| optionCode | String | 是 | - | 标签代码，唯一标识 |
| label | Object | 是 | - | 标签名称-多语言 |
| showMark | Boolean | 否 | false | 是否显示标记 |
| markPosition | String | 否 | "rightUpper" | 标记位置，枚举值：rightUpper（右上角）、right（右侧） |
| contentType | String | 否 | "custom" | 标记显示类型，枚举值：custom（自定义）、dot（红点标记） |
| markContent | Object | 否 | - | 标记显示内容-多语言，仅contentType为custom时存在 |
| maximum | Number | 否 | 99999 | 显示数字最大值，仅contentType为custom时存在 |
| icon | String | 否 | - | 标签图标 |
| `样式属性字段` |  |  |  | 所有样式属性字段默认不生成 |
| styles.fontSize | Number | 否 | 12 | 标题字号 |
| styles.bold | Boolean | 否 | false | 标题是否加粗 |
| styles.activeColor | String | 否 | - | 标签选中颜色 |
| styles.inactiveColor | String | 否 | - | 标签未选中颜色 |
| styles.labelBackgroundColor | String | 否 | - | 标签标题背景颜色 |
| styles.markBackgroundColor | String | 否 | - | 标签名称标记背景颜色 |
| styles.markSize | Number | 否 | 6 | 标签名称标记文字大小 |
| styles.styleCode | String | 否 | "default" | 默认样式的值为default |


## 完整示例
```json
{
  "componentCode": "labelOptionXx",
  "componentType": "LabelOption",
  "abstractComponentType": "LabelOption",
  "virtualFlag": true,
  "attributeJson": {
    "optionCode": "1",
    "label": { "en_US": "Label Group 1", "zh_CN": "标签组 1" },
    "showMark": false,
    "markPosition": "rightUpper",
    "contentType": "custom",
    "markContent": { "zh_CN": "", "en_US": "" },
    "maximum": 99999,
    "icon": "",
    "styles": [
      {
        "fontSize": 12,
        "bold": false,
        "activeColor": null,
        "inactiveColor": null,
        "labelBackgroundColor": null,
        "markBackgroundColor": null,
        "markSize": 6,
        "styleCode": "default"
      }
    ]
  }
}
```

## 决策检查点
- [ ] virtualFlag 是否正确赋值
- [ ] optionCode 是否生成
