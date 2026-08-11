{
  "midJson": {
    "code": "8685f1bf783f496399669afc422bf7b5",
      "name": "收款核销记录",
        "type": "PC",
          "status": "NEW",
            "descList": [],
              "containers": [],
                "structures": [
                  {
                    "code": "1a352ba4aca34c188e5e360a320cd3ea",
                    "name": "收款核销记录列表",
                    "type": "TABLE",
                    "order": 1,
                    "status": "NEW",
                    "parentCode": "8685f1bf783f496399669afc422bf7b5",
                    "businessObjectCode": "",
                    "customComponentCode": "",
                    "descList": [
                      "详细配置说明: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                    ]
                  },
                  {
                    "code": "373176ff137349d78358e3bf8cae4aba",
                    "name": "收款核销记录列表数据域",
                    "type": "TABLE_BODY",
                    "order": 1,
                    "status": "NEW",
                    "parentCode": "1a352ba4aca34c188e5e360a320cd3ea",
                    "businessObjectCode": "",
                    "customComponentCode": "",
                    "descList": [
                      "详细配置说明: 表头字段从左至右水平排列；首列为全选复选框；各业务列标题右侧显示排序图标；当前列表为空，空状态插图与“暂无数据”文案在表格内容区居中展示；表格数据行在有数据时按列展示。"
                    ]
                  },
                  {
                    "code": "129b2582f9314650b6747ab2c582763d",
                    "name": "收款核销记录分页汇总操作区",
                    "type": "CUSTOM_COMPONENT",
                    "order": 2,
                    "status": "NEW",
                    "parentCode": "1a352ba4aca34c188e5e360a320cd3ea",
                    "businessObjectCode": "",
                    "customComponentCode": "ListPaginationFooter",
                    "descList": [
                      "详细配置说明: [引用已有组件：ListPaginationFooter] 位于列表底部；左侧显示“每页 10 条”下拉选择器及“共0条”总数文案；右侧显示上一页、下一页箭头；当前空数据状态下分页箭头为不可用视觉状态。识别依据：截图底部左侧可见“每页 10 条”“共0条”，右侧可见左右翻页箭头。组件内部包含每页条数调整、总数展示、当前页控制、上一页及下一页操作逻辑。"
                    ]
                  }
                ],
                  "components": [
                    {
                      "code": "394168e96859407cbfd318577d9fbc09",
                      "title": "应收单据",
                      "type": "关联关系",
                      "order": 1,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示应收单据名称或标识；字段标题右侧显示排序图标。",
                        "数据绑定: receivableDocument"
                      ]
                    },
                    {
                      "code": "bf62725cb89e4901a3535173f8e3d251",
                      "title": "发生金额",
                      "type": "金额",
                      "order": 2,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示该核销记录对应的发生金额；字段标题右侧显示排序图标。",
                        "数据绑定: occurredAmount"
                      ]
                    },
                    {
                      "code": "9f0b6f3fc46b4803a463e772d5dbb023",
                      "title": "状态",
                      "type": "下拉单选",
                      "order": 3,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示收款核销记录状态；图片仅能证明存在“状态”列，具体状态枚举值待确认；字段标题右侧显示排序图标。",
                        "数据绑定: status"
                      ]
                    },
                    {
                      "code": "35bc89d413cf4bbaa1ff4df6f8d4dd61",
                      "title": "应收单业务类型",
                      "type": "下拉单选",
                      "order": 4,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示应收单据所属业务类型；字段标题右侧显示排序图标。",
                        "数据绑定: receivableBusinessType"
                      ]
                    },
                    {
                      "code": "57e9718cc4ee49128750374b5536e8c5",
                      "title": "应收单据号",
                      "type": "文本",
                      "order": 5,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示应收单据号码；字段标题右侧显示排序图标。",
                        "数据绑定: receivableDocumentNo"
                      ]
                    },
                    {
                      "code": "cbd44f240d5a4f02928df06a09ffd96c",
                      "title": "是否预收款",
                      "type": "下拉单选",
                      "order": 6,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示是否属于预收款；可选值待确认；字段标题右侧显示排序图标。",
                        "数据绑定: isAdvanceReceipt"
                      ]
                    },
                    {
                      "code": "665c09f2386748d49ef6b6c9be221eed",
                      "title": "预收款方式",
                      "type": "下拉单选",
                      "order": 7,
                      "status": "NEW",
                      "parentCode": "373176ff137349d78358e3bf8cae4aba",
                      "descList": [
                        "详细配置说明: 展示预收款方式；字段标题右侧显示排序图标。",
                        "数据绑定: advanceReceiptMethod"
                      ]
                    }
                  ],
                    "conditionHeaders": [
                      {
                        "code": "351d4d3510fc4f809937a78d74e57a5b",
                        "title": "当前页无收款核销记录",
                        "status": "NEW",
                        "descList": []
                      },
                      {
                        "code": "907ce4522e804320b2ce43fd506dd8fb",
                        "title": "当前处于首页或末页",
                        "status": "NEW",
                        "descList": []
                      }
                    ],
                      "interactions": [
                        {
                          "code": "6b507786e6ea40509e1040b3eee60dd8",
                          "title": "页面初始化",
                          "status": "NEW",
                          "descList": [
                            "关联脚本依赖: 无",
                            "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                          ]
                        },
                        {
                          "code": "4cbc87e21ab446deb265eedf809d93f2",
                          "title": "全选勾选",
                          "status": "NEW",
                          "descList": [
                            "关联脚本依赖: 无",
                            "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                          ]
                        },
                        {
                          "code": "cfeaec8e41134a44891006322dffa571",
                          "title": "列排序",
                          "status": "NEW",
                          "descList": [
                            "关联脚本依赖: 无",
                            "引用对象关键配置: 表头字段从左至右水平排列；首列为全选复选框；各业务列标题右侧显示排序图标；当前列表为空，空状态插图与“暂无数据”文案在表格内容区居中展示；表格数据行在有数据时按列展示。"
                          ]
                        },
                        {
                          "code": "a4955a8fcf0f4e5093ba758fd0253ce9",
                          "title": "加载异常",
                          "status": "NEW",
                          "descList": [
                            "关联脚本依赖: 无",
                            "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                          ]
                        }
                      ],
                        "relations": [
                          {
                            "fromType": "condition",
                            "fromCode": "351d4d3510fc4f809937a78d74e57a5b",
                            "toType": "structure",
                            "toCode": "373176ff137349d78358e3bf8cae4aba",
                            "status": "NEW",
                            "descList": [
                              "原文描述: 当未查询到数据时，在列表内容区域居中显示空状态插图及文案“暂无数据”。当前页无收款核销记录时展示“暂无数据”，不渲染数据行。",
                              "引用对象关键配置: 表头字段从左至右水平排列；首列为全选复选框；各业务列标题右侧显示排序图标；当前列表为空，空状态插图与“暂无数据”文案在表格内容区居中展示；表格数据行在有数据时按列展示。"
                            ]
                          },
                          {
                            "fromType": "condition",
                            "fromCode": "907ce4522e804320b2ce43fd506dd8fb",
                            "toType": "structure",
                            "toCode": "129b2582f9314650b6747ab2c582763d",
                            "status": "NEW",
                            "descList": [
                              "原文描述: 当前处于首页或末页时，对应翻页按钮不可用。",
                              "引用对象关键配置: [引用已有组件：ListPaginationFooter] 位于列表底部；左侧显示“每页 10 条”下拉选择器及“共0条”总数文案；右侧显示上一页、下一页箭头；当前空数据状态下分页箭头为不可用视觉状态。识别依据：截图底部左侧可见“每页 10 条”“共0条”，右侧可见左右翻页箭头。组件内部包含每页条数调整、总数展示、当前页控制、上一页及下一页操作逻辑。"
                            ]
                          },
                          {
                            "fromType": "interaction",
                            "fromCode": "6b507786e6ea40509e1040b3eee60dd8",
                            "toType": "structure",
                            "toCode": "1a352ba4aca34c188e5e360a320cd3ea",
                            "status": "NEW",
                            "descList": [
                              "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                            ]
                          },
                          {
                            "fromType": "interaction",
                            "fromCode": "4cbc87e21ab446deb265eedf809d93f2",
                            "toType": "structure",
                            "toCode": "1a352ba4aca34c188e5e360a320cd3ea",
                            "status": "NEW",
                            "descList": [
                              "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                            ]
                          },
                          {
                            "fromType": "interaction",
                            "fromCode": "cfeaec8e41134a44891006322dffa571",
                            "toType": "structure",
                            "toCode": "373176ff137349d78358e3bf8cae4aba",
                            "status": "NEW",
                            "descList": [
                              "引用对象关键配置: 表头字段从左至右水平排列；首列为全选复选框；各业务列标题右侧显示排序图标；当前列表为空，空状态插图与“暂无数据”文案在表格内容区居中展示；表格数据行在有数据时按列展示。"
                            ]
                          },
                          {
                            "fromType": "interaction",
                            "fromCode": "a4955a8fcf0f4e5093ba758fd0253ce9",
                            "toType": "structure",
                            "toCode": "1a352ba4aca34c188e5e360a320cd3ea",
                            "status": "NEW",
                            "descList": [
                              "引用对象关键配置: 页面主体位于标题下方；列表表头横向铺满内容区域，浅灰色背景；数据区域位于表头下方；列表标题“收款核销记录”作为页面属性展示，不单独生成区块；查询/筛选区：不设置；图片未显示查询或筛选控件。识别依据：截图中可见表头、数据空状态、全选框、排序图标及底部分页栏，未出现搜索框、筛选项或筛选入口。[行选择模式：多选]"
                            ]
                          }
                        ],
                          "componentRelations": []
  },
  "customComponents": {
    "129b2582f9314650b6747ab2c582763d": {
      "structureCode": "129b2582f9314650b6747ab2c582763d",
        "structureType": "CUSTOM_COMPONENT",
          "orderSeq": 2,
            "hiddenFlag": false,
              "attributeJson": {
        "title": {
          "zh_CN": "列表底部分页操作区",
            "en_US": "列表底部分页操作区"
        },
        "customComponentCode": "ListPaginationFooter",
          "remoteEntryUrl": "https://hzerodevoss.saas.hand-china.com/hlod-public/0/FEIDA-CUSTOM-COMPONENT-TEST/hlod-custom-comp/ListPaginationFooter/3fa80f1e311a447196e1c27e116e9759/remoteEntry.js",
            "inputParamList": [
              {
                "paramName": "pageSize",
                "remark": "固定值 10，当前每页展示条数；下拉可选值暂按 10、20、50、100",
                "paramType": "valuePath",
                "pathType": "fix",
                "pathValue": "10"
              },
              {
                "paramName": "totalCount",
                "remark": "固定值 0，列表数据总数，只读展示为“共{totalCount}条”",
                "paramType": "valuePath",
                "pathType": "fix",
                "pathValue": "0"
              },
              {
                "paramName": "currentPage",
                "remark": "固定值 1，当前页码，用于控制列表分页加载",
                "paramType": "valuePath",
                "pathType": "fix",
                "pathValue": "1"
              },
              {
                "paramName": "pageChangeEvent",
                "remark": "调整每页条数或点击上一页、下一页时，触发事件流，事件流执行为按最新分页参数重新加载列表数据",
                "paramType": "flowInstance",
                "evtFlowType": "custom",
                "evtFlowIns": {
                  "flowCode": "",
                  "flowName": "分页变更事件流"
                },
                "status": "NEW"
              }
            ]
      },
      "displayJson": { },
      "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
        "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
          "status": "NEW",
            "inputParamList": [
              {
                "paramName": "pageChangeEvent",
                "remark": "调整每页条数或点击上一页、下一页时，触发事件流，事件流执行为按最新分页参数重新加载列表数据",
                "paramType": "flowInstance",
                "evtFlowType": "custom",
                "evtFlowIns": {
                  "flowCode": "",
                  "flowName": "分页变更事件流"
                },
                "status": "NEW"
              }
            ]
    }
  },
  "pageData": {
    "creationDate": "2026-07-31 17:39:14",
      "createdBy": 652098729756463104,
        "lastUpdateDate": "2026-07-31 17:40:30",
          "lastUpdatedBy": 652098729756463104,
            "objectVersionNumber": 2,
              "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwFqIUZDeOcH7a8qdTTY1wmut9tAa5ikhZwUUyiqVk5AQdQR8VKQiwpE42FmTRQ7kZ",
                "creator": "超级管理员299",
                  "updater": "超级管理员299",
                    "creatorLoginName": "48299",
                      "updaterLoginName": "48299",
                        "pageId": "871084608953913344",
                          "pageCode": "8685f1bf783f496399669afc422bf7b5",
                            "pageName": "收款核销记录",
                              "pageMode": "LOW_CODE",
                                "pageType": "STANDARD",
                                  "enabledFlag": true,
                                    "publishStatus": "UNPUBLISHED",
                                      "lockedFlag": false,
                                        "orderSeq": 10000,
                                          "sourceType": "FEIDA",
                                            "attributeJson": {
      "conditionHeaderCodes": [],
        "valuePathCodes": [
          "TENANT_ID",
          "USER_ID",
          "LOGIN_NAME",
          "ROLE_CODE",
          "ROLE_NAME",
          "ROLE_ID",
          "ORGANIZATION_ID",
          "LANGUAGE",
          "CURRENT_DATE",
          "CURRENT_DATETIME",
          "USER_REAL_NAME",
          "TIME_ZONE",
          "TENANT_NUMBER",
          "EMPLOYEE_ID",
          "EMPLOYEE_CODE",
          "EMPLOYEE_NAME",
          "EMPLOYEE_POSITION_ID",
          "EMPLOYEE_POSITION_CODE",
          "EMPLOYEE_POSITION_NAME",
          "UNIT_ID",
          "UNIT_CODE",
          "UNIT_NAME",
          "MERGE_ROLE_CODES",
          "CURRENT_PAGE_ROUTE"
        ],
          "styles": [
            {
              "border": false,
              "styleCode": "default",
              "pageHeight": "default",
              "fillMode": "adapt"
            }
          ]
    },
    "formPageFlag": true,
      "grayPublishFlag": false,
        "ignoreUserConflictFlag": false,
          "version": 1,
            "functionId": "871084599101493248",
              "domainId": "862272438823718912",
                "tenantId": 0,
                  "customFlag": false,
                    "pageCategory": "STANDARD_COMPONENT",
                      "keyencryptFlag": false,
                        "platform": "PC",
                          "functionName": "超级管理员299-收款核销记录-2026-07-31 17:39:12-f8f17d5ec2534f5286b9beb029841c7a",
                            "domainCode": "AI299",
                              "domainName": "AI测试",
                                "functionCode": "771b5177879b4c689368f0fee2cc15bd",
                                  "initCreateFlag": true,
                                    "fieldDefaults": [],
                                      "appCode": "L299",
                                        "appName": "299",
                                          "layouts": [
                                            {
                                              "creationDate": "2026-07-31 17:39:14",
                                              "createdBy": 652098729756463104,
                                              "lastUpdateDate": "2026-07-31 17:39:14",
                                              "lastUpdatedBy": 652098729756463104,
                                              "objectVersionNumber": 1,
                                              "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIw7tLRuaVicHzvpOV5/hpc/Srcxxz39vbVJ/KV9a37iv8cI1lA5pk+2sFLydnB1N1Z",
                                              "layoutId": "871084608547065856",
                                              "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                              "layoutType": "FLOW",
                                              "x": 0,
                                              "y": 0,
                                              "w": 12,
                                              "h": 0,
                                              "version": 1,
                                              "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                              "orderSeq": 0,
                                              "tenantId": 0,
                                              "code": "9864dbbb782a4089a70b10df7ed0df0d"
                                            }
                                          ],
                                            "containers": [],
                                              "structures": [
                                                {
                                                  "creationDate": "2026-07-31 17:39:14",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:39:14",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObKqfAAH8vGXuMxz3TDL7P8Lxl0yMGHacXMzf7toSSZyw==",
                                                  "structureId": "871084608597397504",
                                                  "structureCode": "c8fd34e712f542518e1d2c8e2a8f338c",
                                                  "structureType": "PAGE_BUTTON_GROUP",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {
                                                    "maxButtonCount": 3,
                                                    "buttonGroupVerticalAlign": "top",
                                                    "buttonHorizontalAlign": "flex-end",
                                                    "suspensionFlag": false,
                                                    "forbiddenFlag": false,
                                                    "titleHiddenFlag": false,
                                                    "event": {
                                                      "conditions": []
                                                    },
                                                    "title": {
                                                      "zh_CN": "收款核销记录",
                                                      "en_US": "收款核销记录"
                                                    }
                                                  },
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "c8fd34e712f542518e1d2c8e2a8f338c",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "PAGE_BUTTON_GROUP"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:39:14",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:39:14",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROY3d0wQtroAYS9gdy65GmLF0oMzXItTS/iugkBViR/NjQ==",
                                                  "structureId": "871084608853250048",
                                                  "structureCode": "f4838457a8be4d2d979d8a6fc902d592",
                                                  "structureType": "PAGE_FIELD_GROUP",
                                                  "parentStructureCode": "c8fd34e712f542518e1d2c8e2a8f338c",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {
                                                    "labelLayout": "none"
                                                  },
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "f4838457a8be4d2d979d8a6fc902d592",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "PAGE_FIELD_GROUP"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObGa6hAWMo5Tnc97ztkPVPrV6hs/ta5D9Lz34V2DD2G8A==",
                                                  "structureId": "871084925292515328",
                                                  "structureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "structureType": "TABLE",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 1,
                                                  "attributeJson": {
                                                    "tableType": "APAAS",
                                                    "enableQueryFieldFlag": false,
                                                    "rowSelectionMode": "multiple",
                                                    "styles": [
                                                      {
                                                        "styleCode": "default"
                                                      }
                                                    ],
                                                    "title": {
                                                      "en_US": "收款核销记录",
                                                      "zh_CN": "收款核销记录"
                                                    }
                                                  },
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "APAAS"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObFRwSBgX2Hdt/y1DA2zMzmwK0XWVlTn3jEK87nP0CnMA==",
                                                  "structureId": "871084925321875456",
                                                  "structureCode": "3fc14a5853a2417fb394508b43e6f0e1",
                                                  "structureType": "TABLE_QUERY_FORM",
                                                  "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {},
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "3fc14a5853a2417fb394508b43e6f0e1",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_QUERY_FORM"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObGIDNvm2YWwablETjJXfNQ9oPRZzzflUTQg/ARxALoEQ==",
                                                  "structureId": "871084925342846976",
                                                  "structureCode": "4e814db7745b428689f0801f03b2668b",
                                                  "structureType": "TABLE_FILTER_BAR",
                                                  "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {},
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "4e814db7745b428689f0801f03b2668b",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_FILTER_BAR"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObd+1Q569JV2Qo3qoo0TgD8H1EDv5wy/4lXsIexv7XhIQ==",
                                                  "structureId": "871084925368012800",
                                                  "structureCode": "ca93b03d2a274dbcbbae79a87e82c758",
                                                  "structureType": "TABLE_BUTTON_GROUP",
                                                  "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {
                                                    "styles": [
                                                      {
                                                        "styleCode": "default"
                                                      }
                                                    ]
                                                  },
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "ca93b03d2a274dbcbbae79a87e82c758",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_BUTTON_GROUP"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObPACZTFSM58OzLuXUwIwJryYQFNetgWZ+G/l05JYFZYA==",
                                                  "structureId": "871084925388984320",
                                                  "structureCode": "373176ff137349d78358e3bf8cae4aba",
                                                  "structureType": "TABLE_BODY",
                                                  "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {},
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "373176ff137349d78358e3bf8cae4aba",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_BODY"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObqmzPHS+76bZC5P6C1ZS4P6kyoKe4hsykiFSHLI+TGPg==",
                                                  "structureId": "871084925409955840",
                                                  "structureCode": "b6e904a0010d4e71aac6c83bfcb6d20f",
                                                  "structureType": "TABLE_BODY_ORDER",
                                                  "parentStructureCode": "373176ff137349d78358e3bf8cae4aba",
                                                  "hiddenFlag": true,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {
                                                    "styles": [
                                                      {
                                                        "styleCode": "default"
                                                      }
                                                    ],
                                                    "title": {
                                                      "en_US": "序号",
                                                      "zh_CN": "序号"
                                                    }
                                                  },
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "b6e904a0010d4e71aac6c83bfcb6d20f",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_BODY_ORDER"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObdze49abZpN52GTchSlgVx5Gak6FG9po52fXiv+jPWHg==",
                                                  "structureId": "871084925430927360",
                                                  "structureCode": "cfc1d7aa08fd400290ce75c2d8abebe7",
                                                  "structureType": "TABLE_LINE_BUTTON_GROUP",
                                                  "parentStructureCode": "373176ff137349d78358e3bf8cae4aba",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 0,
                                                  "attributeJson": {
                                                    "styles": [
                                                      {
                                                        "styleCode": "default"
                                                      }
                                                    ]
                                                  },
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "code": "cfc1d7aa08fd400290ce75c2d8abebe7",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "TABLE_LINE_BUTTON_GROUP"
                                                },
                                                {
                                                  "creationDate": "2026-07-31 17:40:30",
                                                  "createdBy": 652098729756463104,
                                                  "lastUpdateDate": "2026-07-31 17:40:30",
                                                  "lastUpdatedBy": 652098729756463104,
                                                  "objectVersionNumber": 1,
                                                  "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROb50utzeljlDr55yxTiagBm9oPRZzzflUTQg/ARxALoEQ==",
                                                  "structureId": "871084925447704576",
                                                  "structureCode": "129b2582f9314650b6747ab2c582763d",
                                                  "structureType": "CUSTOM_COMPONENT",
                                                  "parentStructureCode": "1a352ba4aca34c188e5e360a320cd3ea",
                                                  "hiddenFlag": false,
                                                  "createBusinessObjectFlag": false,
                                                  "createBusinessObjectSuccessFlag": false,
                                                  "orderSeq": 2,
                                                  "attributeJson": {
                                                    "remoteEntryUrl": "https://hzerodevoss.saas.hand-china.com/hlod-public/0/FEIDA-CUSTOM-COMPONENT-TEST/hlod-custom-comp/ListPaginationFooter/3fa80f1e311a447196e1c27e116e9759/remoteEntry.js",
                                                    "title": {
                                                      "en_US": "列表底部分页操作区",
                                                      "zh_CN": "列表底部分页操作区"
                                                    },
                                                    "inputParamList": [
                                                      {
                                                        "paramType": "valuePath",
                                                        "remark": "固定值 10，当前每页展示条数；下拉可选值暂按 10、20、50、100",
                                                        "paramName": "pageSize",
                                                        "pathValue": "10",
                                                        "pathType": "fix"
                                                      },
                                                      {
                                                        "paramType": "valuePath",
                                                        "remark": "固定值 0，列表数据总数，只读展示为“共{totalCount}条”",
                                                        "paramName": "totalCount",
                                                        "pathValue": "0",
                                                        "pathType": "fix"
                                                      },
                                                      {
                                                        "paramType": "valuePath",
                                                        "remark": "固定值 1，当前页码，用于控制列表分页加载",
                                                        "paramName": "currentPage",
                                                        "pathValue": "1",
                                                        "pathType": "fix"
                                                      },
                                                      {
                                                        "paramType": "flowInstance",
                                                        "evtFlowType": "custom",
                                                        "remark": "调整每页条数或点击上一页、下一页时，触发事件流，事件流执行为按最新分页参数重新加载列表数据",
                                                        "paramName": "pageChangeEvent",
                                                        "evtFlowIns": {
                                                          "flowCode": "",
                                                          "flowName": "分页变更事件流"
                                                        }
                                                      }
                                                    ],
                                                    "customComponentCode": "ListPaginationFooter"
                                                  },
                                                  "displayJson": {},
                                                  "version": 1,
                                                  "layoutCode": "9864dbbb782a4089a70b10df7ed0df0d",
                                                  "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                  "virtualFlag": false,
                                                  "tenantId": 0,
                                                  "customComponentId": "871083380777816064",
                                                  "customComponentName": "列表底部分页操作区",
                                                  "customComponentCode": "ListPaginationFooter",
                                                  "code": "129b2582f9314650b6747ab2c582763d",
                                                  "extendsStructure": false,
                                                  "actualStructureType": "CUSTOM_COMPONENT"
                                                }
                                              ],
                                                "components": [
                                                  {
                                                    "creationDate": "2026-07-31 17:39:14",
                                                    "createdBy": 652098729756463104,
                                                    "lastUpdateDate": "2026-07-31 17:39:14",
                                                    "lastUpdatedBy": 652098729756463104,
                                                    "objectVersionNumber": 1,
                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QrCP0Shxhe5JgjpKkIJ8vaLmaWEx3R2yGeP7FiRpxTiWw==",
                                                    "componentId": "871084608752586752",
                                                    "componentCode": "a6c50a4e6d15418aa17775c3068141ef",
                                                    "componentType": "PAGE_BUTTON",
                                                    "abstractComponentType": "BackButton",
                                                    "hiddenFlag": true,
                                                    "forbiddenFlag": false,
                                                    "readonlyFlag": false,
                                                    "requiredFlag": false,
                                                    "createBusinessObjectFieldFlag": false,
                                                    "createBusinessObjectFieldSuccessFlag": false,
                                                    "orderSeq": 1,
                                                    "attributeJson": {
                                                      "label": {
                                                        "zh_CN": "返回",
                                                        "en_US": "Back"
                                                      },
                                                      "toolTipText": {
                                                        "zh_CN": "返回",
                                                        "en_US": "Back"
                                                      }
                                                    },
                                                    "displayJson": {
                                                      "parentVisData": "PAGE_BUTTON_GROUP.leftSlot"
                                                    },
                                                    "structureCode": "c8fd34e712f542518e1d2c8e2a8f338c",
                                                    "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                    "virtualFlag": false,
                                                    "tenantId": 0,
                                                    "structureType": "PAGE_BUTTON_GROUP",
                                                    "code": "a6c50a4e6d15418aa17775c3068141ef"
                                                  },
                                                  {
                                                    "creationDate": "2026-07-31 17:40:30",
                                                    "createdBy": 652098729756463104,
                                                    "lastUpdateDate": "2026-07-31 17:40:30",
                                                    "lastUpdatedBy": 652098729756463104,
                                                    "objectVersionNumber": 1,
                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qq7S/6t4HOtRves1UDPo6PfENCIdjpOoKCuks0Iqv9MGA==",
                                                    "componentId": "871084925586116608",
                                                    "componentCode": "bf62725cb89e4901a3535173f8e3d251",
                                                    "componentType": "MONEY",
                                                    "abstractComponentType": "Currency",
                                                    "businessObjectFieldCode": "occurredAmount",
                                                    "hiddenFlag": false,
                                                    "forbiddenFlag": false,
                                                    "readonlyFlag": false,
                                                    "requiredFlag": false,
                                                    "createBusinessObjectFieldFlag": false,
                                                    "createBusinessObjectFieldSuccessFlag": false,
                                                    "orderSeq": 2,
                                                    "attributeJson": {
                                                      "showMark": false,
                                                      "lockMode": "none",
                                                      "textAlign": "right",
                                                      "paddedZeroFlag": true,
                                                      "precision": 2,
                                                      "numberRoundMode": "round",
                                                      "tooltip": "overflow",
                                                      "label": {
                                                        "en_US": "Occurred Amount",
                                                        "zh_CN": "发生金额"
                                                      },
                                                      "allowLinkFlag": false,
                                                      "contentTextAlign": "default",
                                                      "width": 150,
                                                      "nonStrictStepFlag": false,
                                                      "step": 1,
                                                      "styles": [
                                                        {
                                                          "styleCode": "default"
                                                        }
                                                      ],
                                                      "sortableFlag": true,
                                                      "thousandsFlag": true
                                                    },
                                                    "displayJson": {},
                                                    "structureCode": "373176ff137349d78358e3bf8cae4aba",
                                                    "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                    "virtualFlag": true,
                                                    "tenantId": 0,
                                                    "structureType": "TABLE_BODY",
                                                    "code": "bf62725cb89e4901a3535173f8e3d251"
                                                  },
                                                  {
                                                    "creationDate": "2026-07-31 17:40:30",
                                                    "createdBy": 652098729756463104,
                                                    "lastUpdateDate": "2026-07-31 17:40:30",
                                                    "lastUpdatedBy": 652098729756463104,
                                                    "objectVersionNumber": 1,
                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QoBQYf6L9L6UY5ASTiZtvFfV6hs/ta5D9Lz34V2DD2G8A==",
                                                    "componentId": "871084925607088128",
                                                    "componentCode": "57e9718cc4ee49128750374b5536e8c5",
                                                    "componentType": "TEXT_FIELD",
                                                    "abstractComponentType": "Input",
                                                    "businessObjectFieldCode": "receivableDocumentNo",
                                                    "hiddenFlag": false,
                                                    "forbiddenFlag": false,
                                                    "readonlyFlag": false,
                                                    "requiredFlag": false,
                                                    "createBusinessObjectFieldFlag": false,
                                                    "createBusinessObjectFieldSuccessFlag": false,
                                                    "orderSeq": 5,
                                                    "attributeJson": {
                                                      "showMark": false,
                                                      "allowLinkFlag": false,
                                                      "lockMode": "none",
                                                      "textAlign": "default",
                                                      "contentTextAlign": "default",
                                                      "tooltip": "overflow",
                                                      "width": 150,
                                                      "styles": [
                                                        {
                                                          "styleCode": "default"
                                                        }
                                                      ],
                                                      "sortableFlag": true,
                                                      "label": {
                                                        "en_US": "Receivable Document No.",
                                                        "zh_CN": "应收单据号"
                                                      }
                                                    },
                                                    "displayJson": {},
                                                    "structureCode": "373176ff137349d78358e3bf8cae4aba",
                                                    "pageCode": "8685f1bf783f496399669afc422bf7b5",
                                                    "virtualFlag": true,
                                                    "tenantId": 0,
                                                    "structureType": "TABLE_BODY",
                                                    "code": "57e9718cc4ee49128750374b5536e8c5"
                                                  }
                                                ],
                                                  "buttons": [],
                                                    "pageRelations": [],
                                                      "valuePaths": [
                                                        {
                                                          "creationDate": "2025-09-16 18:50:12",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-09-16 18:50:12",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi6T/Wm9J81EVeDBmpBGKg5g=",
                                                          "pathId": "101",
                                                          "pathCode": "CURRENT_PAGE_ROUTE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentRoute",
                                                          "pathDesc": "当前页面路由-currentPageRoute",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-22 17:07:29",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-22 17:07:29",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORixh0lpR3DfeACiHn7v/fHPU=",
                                                          "pathId": "81",
                                                          "pathCode": "MERGE_ROLE_CODES",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getMergeRoleCodes",
                                                          "pathDesc": "合并角色编码集合-mergeRoleCodes",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:05",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:05",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi4MgAAuCRNNUzuvPth7iXkU=",
                                                          "pathId": "56",
                                                          "pathCode": "UNIT_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getUnitName",
                                                          "pathDesc": "所属部门名称-unitName",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:05",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:05",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi0DDOoN8sliBb4DeO1uN6rs=",
                                                          "pathId": "55",
                                                          "pathCode": "UNIT_CODE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getUnitCode",
                                                          "pathDesc": "所属部门编码-unitCode",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:05",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:05",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi3V/j6V6P1R8eh0/WS6eAsw=",
                                                          "pathId": "54",
                                                          "pathCode": "UNIT_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getUnitId",
                                                          "pathDesc": "所属部门ID-unitId",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:05",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:05",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi0IpM+ZfTcsVgH26Tm3EDeo=",
                                                          "pathId": "53",
                                                          "pathCode": "EMPLOYEE_POSITION_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeePositionName",
                                                          "pathDesc": "当前员工主岗位名称-employeePositionName",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:05",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:05",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi7e7rP1A0lVUnWgWWm236VM=",
                                                          "pathId": "52",
                                                          "pathCode": "EMPLOYEE_POSITION_CODE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeePositionCode",
                                                          "pathDesc": "当前员工主岗位编码-employeePositionCode",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:04",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:04",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi7Hs0qj1Rt5Snc7lO+1kV7Y=",
                                                          "pathId": "51",
                                                          "pathCode": "EMPLOYEE_POSITION_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeePositionId",
                                                          "pathDesc": "当前员工主岗位ID-employeePositionId",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:04",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:04",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi5OVp5hySOa5/7Q3xI+wVDs=",
                                                          "pathId": "50",
                                                          "pathCode": "EMPLOYEE_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeeName",
                                                          "pathDesc": "当前员工名称-employeeName",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:04",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:04",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORix9+qPxwIlhQpfSippCtuTk=",
                                                          "pathId": "49",
                                                          "pathCode": "EMPLOYEE_CODE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeeCode",
                                                          "pathDesc": "当前员工编码-employeeCode",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:04",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:04",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi5e+sSmChbd39yaDISEiZ9s=",
                                                          "pathId": "48",
                                                          "pathCode": "EMPLOYEE_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getEmployeeId",
                                                          "pathDesc": "当前员工ID-employeeId",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:04",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:04",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi33KKtrbft667u/xj/SaFHI=",
                                                          "pathId": "47",
                                                          "pathCode": "ROLE_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentRoleName",
                                                          "pathDesc": "当前角色名称-currentRoleName",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi3CC+aHf6GzX5ie3dDNJQu4=",
                                                          "pathId": "32",
                                                          "pathCode": "TENANT_NUMBER",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getTenantNumber",
                                                          "pathDesc": "当前租户编码-tenantNumber",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORizE/WZE2zv/eUVyPK4ZkVfs=",
                                                          "pathId": "31",
                                                          "pathCode": "TIME_ZONE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getTimeZone",
                                                          "pathDesc": "当前时区-timeZone",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi0dx5H2hwCCFDEWBKJdGaMI=",
                                                          "pathId": "30",
                                                          "pathCode": "USER_REAL_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getRealName",
                                                          "pathDesc": "当前用户真实名称-realName",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi7sfj5Aj3Ok8xSNl8wtrZ68=",
                                                          "pathId": "29",
                                                          "pathCode": "CURRENT_DATETIME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentDateTime",
                                                          "pathDesc": "当前日期时间-currentDateTime",
                                                          "dataType": "ZonedDateTime",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi4FEyD1BXsjdIYakafm2i50=",
                                                          "pathId": "28",
                                                          "pathCode": "CURRENT_DATE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentDate",
                                                          "pathDesc": "当前日期-currentDate",
                                                          "dataType": "LocalDate",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:02",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:02",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi6buABXS7VFjMeewWzG4e+c=",
                                                          "pathId": "27",
                                                          "pathCode": "LANGUAGE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentLanguage",
                                                          "pathDesc": "当前系统语言-language",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi49y5mN2yjJPSLi8AuobAW4=",
                                                          "pathId": "26",
                                                          "pathCode": "ORGANIZATION_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getUserOrganizationId",
                                                          "pathDesc": "当前用户所属租户ID-organizationId",
                                                          "dataType": "Long",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi5Jk+1AVUJ6iV6FD6urEs1U=",
                                                          "pathId": "25",
                                                          "pathCode": "ROLE_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentRoleId",
                                                          "pathDesc": "当前角色ID-roleId",
                                                          "dataType": "Long",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORizvyDHmRa2/IfmemLB+TlBA=",
                                                          "pathId": "24",
                                                          "pathCode": "ROLE_CODE",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentRoleCode",
                                                          "pathDesc": "当前角色编码-currentRoleCode",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORizVi/PSBoLTn00ZlQGU15/k=",
                                                          "pathId": "23",
                                                          "pathCode": "LOGIN_NAME",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getLoginName",
                                                          "pathDesc": "当前用户名-loginName",
                                                          "dataType": "String",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi/TXQvGxvVOvwJEuAwnJQvw=",
                                                          "pathId": "22",
                                                          "pathCode": "USER_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentUserId",
                                                          "pathDesc": "当前用户ID-userId",
                                                          "dataType": "Long",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "creationDate": "2025-01-10 10:40:01",
                                                          "createdBy": -1,
                                                          "lastUpdateDate": "2025-01-10 10:40:01",
                                                          "lastUpdatedBy": -1,
                                                          "objectVersionNumber": 1,
                                                          "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QINpu/dCr5Pysa96x5ZnORi3O0SgeZUI/2BIgbiA+oDF4=",
                                                          "pathId": "21",
                                                          "pathCode": "TENANT_ID",
                                                          "pathType": "hzeroValueFields",
                                                          "value": "utils.getCurrentOrganizationId",
                                                          "pathDesc": "当前租户ID-tenantId",
                                                          "dataType": "Long",
                                                          "tenantId": 0,
                                                          "version": 1,
                                                          "relFlag": false
                                                        },
                                                        {
                                                          "pathCode": "a8e6def228694ecd85c06af94a162d74",
                                                          "pathType": "systemContextValue",
                                                          "value": "let userInfo = getUserInfo()",
                                                          "pathDesc": "测试前端",
                                                          "systemContextCode": "TESTFRONT"
                                                        },
                                                        {
                                                          "pathCode": "70506e381260648ca0e11be8d4935b7b",
                                                          "pathType": "systemContextValue",
                                                          "value": "let userInfo = getUserInfo();const { additionInfo, userThemeConfig, tenantId, currentRoleLevel } = userInfo;\nreturn userInfo.realName",
                                                          "pathDesc": "ZQ-用户名",
                                                          "systemContextCode": "ZQ_USER_NAME"
                                                        },
                                                        {
                                                          "pathCode": "486de5cc9917bd9e532cce3450ba1f30",
                                                          "pathType": "systemContextValue",
                                                          "value": "5",
                                                          "pathDesc": "cy测试",
                                                          "systemContextCode": "BIANMA"
                                                        },
                                                        {
                                                          "pathCode": "0d61f8370cad1d412f80b84d143e1257",
                                                          "pathType": "systemContextValue",
                                                          "value": "CCC",
                                                          "pathDesc": "C",
                                                          "systemContextCode": "C"
                                                        },
                                                        {
                                                          "pathCode": "f6da93c175a8f6f96adf0b0f8e375eb7",
                                                          "pathType": "systemContextValue",
                                                          "value": "return 0;",
                                                          "pathDesc": "LJJ上下文1",
                                                          "systemContextCode": "LJJ01"
                                                        },
                                                        {
                                                          "pathCode": "a68dc10eec6eb2be68178385120fdf4a",
                                                          "pathType": "systemContextValue",
                                                          "value": "return \"ceil\";",
                                                          "pathDesc": "LJJ上下文2",
                                                          "systemContextCode": "LJJ02"
                                                        },
                                                        {
                                                          "pathCode": "41762c2a9c6301376e148338b3b90f0b",
                                                          "pathType": "systemContextValue",
                                                          "value": "let userInfo = getUserInfo();const { additionInfo, userThemeConfig, tenantId, currentRoleLevel } = userInfo; return userInfo.email",
                                                          "pathDesc": "勿动-获取用户邮箱",
                                                          "systemContextCode": "GETEMAIL",
                                                          "systemContextRemark": "勿动-获取用户邮箱"
                                                        }
                                                      ],
                                                        "componentRelationHeads": [],
                                                          "businessObjectValidateRules": [],
                                                            "eventFlows": [
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jdmaBdaWT1JugS2FL+CaMwk=",
                                                                "flowId": "310",
                                                                "flowCode": "CLOSE_HZERO_TAB_V2",
                                                                "flowName": "平台标签页关闭",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "PAGE_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jur3yxf6zGInjaCr6GaCo4OQ=",
                                                                    "id": "746",
                                                                    "nodeCode": "ROOT-CLOSE_HZERO_TAB_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "CLOSE_HZERO_TAB-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "CLOSE_HZERO_TAB_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juiObcbMkVIaU7QUPjXMGZPU=",
                                                                    "id": "747",
                                                                    "nodeCode": "CLOSE_HZERO_TAB-1_V2",
                                                                    "nodeName": "平台标签页关闭",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "CLOSE_HZERO_TAB",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-CLOSE_HZERO_TAB_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "CLOSE_HZERO_TAB_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juqjeofRJqhBq9D25N6+AmNI=",
                                                                    "id": "748",
                                                                    "nodeCode": "END-CLOSE_HZERO_TAB_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "CLOSE_HZERO_TAB_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "d7bb66fa-e4db-40bb-b9fc-dda53487af4d",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "616cdd5d-f5b7-467d-89af-4b1a7ef5bde8",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "48388a7a-4cdd-4086-9a47-31bb97309cda",
                                                                        "port": "71512338-aa02-4525-88d9-b6a7de7e9a15"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "b8b77c97-70a5-4467-a277-b45f6df374fa",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "48388a7a-4cdd-4086-9a47-31bb97309cda",
                                                                        "port": "924b5990-80a7-49fa-ab89-be7d2b2af8b7"
                                                                      },
                                                                      "target": {
                                                                        "cell": "ce09a252-93d4-4fad-8961-086119a3a73b",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "616cdd5d-f5b7-467d-89af-4b1a7ef5bde8",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-CLOSE_HZERO_TAB_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 33
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 327
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "ce09a252-93d4-4fad-8961-086119a3a73b",
                                                                      "data": {
                                                                        "nodeCode": "END-CLOSE_HZERO_TAB_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 33
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 648,
                                                                        "y": 233
                                                                      },
                                                                      "size": {
                                                                        "width": 150,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "HZERO标签页关闭",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12,
                                                                          "textWrap": {
                                                                            "width": -36,
                                                                            "height": "75%",
                                                                            "ellipsis": true,
                                                                            "breakWord": true
                                                                          }
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+SFpFUk9ndWFuYmk8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0Y5Q0Q4NSIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjZCNzREIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTc1Mi4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0zNCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA3NDQuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iSFpFUk9ndWFuYmkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik04LjgzMzMzMzMzLDEgTDguODMzMzMzMzMsNS4xMzMzMzMzMyBDOC44MzMzMzMzMyw1LjQyNDkzOTY4IDkuMDY3MzYzMDUsNS42NjE4ODU0NiA5LjM1Nzg0NzAyLDUuNjY2NTk1MjIgTDkuMzY2NjY2NjcsNS42NjY2NjY2NyBMMTMuNSw1LjY2NjY2NjY3IEwxMy41LDE0LjQ2NjY2NjcgQzEzLjUsMTQuNzYxMjE4NSAxMy4yNjEyMTg1LDE1IDEyLjk2NjY2NjcsMTUgTDMuMDMzMzMzMzMsMTUgQzIuNzM4NzgxNDcsMTUgMi41LDE0Ljc2MTIxODUgMi41LDE0LjQ2NjY2NjcgTDIuNSwxLjUzMzMzMzMzIEMyLjUsMS4yMzg3ODE0NyAyLjczODc4MTQ3LDEgMy4wMzMzMzMzMywxIEw4LjgzMzMzMzMzLDEgWiBNOC41NDIyNjI0LDguODAyOTE5NyBDOS4wODQ2NDA5OSw4LjI3NzY3OTU1IDkuOTQ2ODY4NzksOC4yNzc2MjU5NyAxMC40ODkzMTI2LDguODAyNzU4OTQgTDEwLjQ4OTMxMjYsOC44MDI3NTg5NCBMMTAuNTA1ODAzMyw4LjgxOTAwOTMyIEw4Ljk4OTk2MjEsMTAuMzM0ODQ1NiBMMTAuNTA1ODAzMywxMS44NTA2ODE5IEwxMC40ODkzMTI2LDExLjg2NjkzMjIgQzkuOTQxMzg5NTYsMTIuMzk3MzY5NiA5LjA2NzE4OTYyLDEyLjM5MTk1NjkgOC41MjU5MjUyNSwxMS44NTA2OTQ0IEw4LjUyNTkyNTI1LDExLjg1MDY5NDQgTDguMDAwMDE2ODIsMTEuMzI0Nzg3NiBMNy40NzQxMDgzOSwxMS44NTA2OTQ0IEw3LjQ1Nzc3MTI0LDExLjg2Njc3MTUgQzYuOTE1MzkyNjYsMTIuMzkyMDExNiA2LjA1MzE2NDg2LDEyLjM5MjA2NTIgNS41MTA3MjEwMSwxMS44NjY5MzIyIEw1LjUxMDcyMTAxLDExLjg2NjkzMjIgTDUuNDk0MjEzNTEsMTEuODUwNjk4NyBMNy4wMTAwNzE1NCwxMC4zMzQ4NDU2IEw1LjQ5NDIxMzUxLDguODE4OTkyNSBMNS41MTA3MjEwMSw4LjgwMjc1ODk0IEM2LjA1ODY0NDA5LDguMjcyMzIxNiA2LjkzMjg0NDAzLDguMjc3NzM0MjIgNy40NzQxMDgzOSw4LjgxODk5NjgyIEw3LjQ3NDEwODM5LDguODE4OTk2ODIgTDguMDAwMDE2ODIsOS4zNDQ5MDM1MyBMOC41MjU5MjUyNSw4LjgxODk5NjgyIFogTTkuOSwxLjAwODUgTDEzLjQ5MTUxNjcsNC42IEw5LjksNC42IEw5LjksMS4wMDg1IFoiIGlkPSLlvaLnirYiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "48388a7a-4cdd-4086-9a47-31bb97309cda",
                                                                      "data": {
                                                                        "basicEventCode": "CLOSE_HZERO_TAB",
                                                                        "nodeName": "HZERO标签页关闭",
                                                                        "nodeCode": "CLOSE_HZERO_TAB-1_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "71512338-aa02-4525-88d9-b6a7de7e9a15"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "924b5990-80a7-49fa-ab89-be7d2b2af8b7"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "d2441d1e-a048-49f8-a562-f59d79c23f62"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ec1edbb6-28d6-4192-9826-25f69cb2e969"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 34
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jet1wpmcTXdMSmH6XF2F8sg=",
                                                                "flowId": "311",
                                                                "flowCode": "FRONT_TABLE_CREATE_V2",
                                                                "flowName": "新增行",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juhg+ZCCogcuJTeMIqYwjQ80=",
                                                                    "id": "702",
                                                                    "nodeCode": "ROOT-FRONT_TABLE_CREATE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "FRONT_TABLE_CREATE-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "FRONT_TABLE_CREATE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujSdN6otqJrx/7tzsSsTH8E=",
                                                                    "id": "703",
                                                                    "nodeCode": "FRONT_TABLE_CREATE-1_V2",
                                                                    "nodeName": "新增行",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "FRONT_TABLE_CREATE",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-FRONT_TABLE_CREATE_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-FRONT_TABLE_CREATE_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "FRONT_TABLE_CREATE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jukagBAw6J4/KQQJxs+C8tuM=",
                                                                    "id": "704",
                                                                    "nodeCode": "END-FRONT_TABLE_CREATE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "FRONT_TABLE_CREATE-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "FRONT_TABLE_CREATE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "693ea4f0-14c1-437a-802b-c0bc2a72bd16",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "77004be9-15df-464f-95c3-9d225f191c8c",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "5f54a740-a9c7-4017-9c3f-11d590aa8758",
                                                                        "port": "f5067e14-70d2-4977-a17c-63c22a52eb9a"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "29a503ef-6a62-4916-a1b2-9bfea77e6327",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "5f54a740-a9c7-4017-9c3f-11d590aa8758",
                                                                        "port": "793b766f-15d7-4895-98d9-cb5b7652d419"
                                                                      },
                                                                      "target": {
                                                                        "cell": "fc0476b1-45dc-4dcf-bec9-56bb32372b38",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "77004be9-15df-464f-95c3-9d225f191c8c",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-FRONT_TABLE_CREATE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 3
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 459
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "fc0476b1-45dc-4dcf-bec9-56bb32372b38",
                                                                      "data": {
                                                                        "nodeCode": "END-FRONT_TABLE_CREATE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 3
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 280
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "新增行",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+eGluemhlbjE2PC90aXRsZT4KICAgIDxkZWZzPgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iNTAlIiB5MT0iMCUiIHgyPSI1MCUiIHkyPSIxMDAlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMxRThBRkYiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzA5NDBGOCIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLkuovku7bmtYEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLoioLngrkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMS4wMDAwMDAsIC04Ni4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0xNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA3OC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJ4aW56aGVuMTYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsLW9wYWNpdHk9IjAuMDEiIGZpbGw9IiNGRkZGRkYiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMS41LDEgQzExLjc3NjE0MjQsMSAxMiwxLjIyMzg1NzYzIDEyLDEuNSBMMTIuMDAwNzA3NCw3LjAyNzU0MjY1IEMxMS44MzYzMTI0LDcuMDA5MzQzNDQgMTEuNjY5MjQ3Myw3IDExLjUsNyBDOS4wMTQ3MTg2Myw3IDcsOS4wMTQ3MTg2MyA3LDExLjUgQzcsMTIuOTE0MDQ3NSA3LjY1MjIxNTc0LDE0LjE3NTc2MTkgOC42NzIyMjk2MywxNS4wMDA3MjU1IEwyLjUsMTUgQzIuMjIzODU3NjMsMTUgMiwxNC43NzYxNDI0IDIsMTQuNSBMMiw3IEwyLDcgTDYuNSw3IEM3LjMyODQyNzEyLDcgOCw2LjMyODQyNzEyIDgsNS41IEw4LDEgTDExLjUsMSBaIE0xMS41LDggQzEzLjQzMjk5NjYsOCAxNSw5LjU2NzAwMzM4IDE1LDExLjUgQzE1LDEzLjQzMjk5NjYgMTMuNDMyOTk2NiwxNSAxMS41LDE1IEM5LjU2NzAwMzM4LDE1IDgsMTMuNDMyOTk2NiA4LDExLjUgQzgsOS41NjcwMDMzOCA5LjU2NzAwMzM4LDggMTEuNSw4IFogTTExLjUsOS41IEMxMS4yNzkwODYxLDkuNSAxMS4xLDkuNjc5MDg2MSAxMS4xLDkuOSBMMTEuMSw5LjkgTDExLjEsMTEuMDk5IEw5LjksMTEuMSBDOS42NzkwODYxLDExLjEgOS41LDExLjI3OTA4NjEgOS41LDExLjUgQzkuNSwxMS43MjA5MTM5IDkuNjc5MDg2MSwxMS45IDkuOSwxMS45IEw5LjksMTEuOSBMMTEuMSwxMS45IEwxMS4xLDEzLjEgQzExLjEsMTMuMzIwOTEzOSAxMS4yNzkwODYxLDEzLjUgMTEuNSwxMy41IEMxMS43MjA5MTM5LDEzLjUgMTEuOSwxMy4zMjA5MTM5IDExLjksMTMuMSBMMTEuOSwxMy4xIEwxMS45LDExLjkgTDEzLjEsMTEuOSBDMTMuMzIwOTEzOSwxMS45IDEzLjUsMTEuNzIwOTEzOSAxMy41LDExLjUgQzEzLjUsMTEuMjc5MDg2MSAxMy4zMjA5MTM5LDExLjEgMTMuMSwxMS4xIEwxMy4xLDExLjEgTDExLjksMTEuMDk5IEwxMS45LDkuOSBDMTEuOSw5LjY3OTA4NjEgMTEuNzIwOTEzOSw5LjUgMTEuNSw5LjUgWiBNNywxIEw3LDUuNSBDNyw1Ljc3NjE0MjM3IDYuNzc2MTQyMzcsNiA2LjUsNiBMMiw2IEw3LDEgWiIgaWQ9IuefqeW9oi0zIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "5f54a740-a9c7-4017-9c3f-11d590aa8758",
                                                                      "data": {
                                                                        "basicEventCode": "FRONT_TABLE_CREATE",
                                                                        "nodeName": "新增行",
                                                                        "nodeCode": "FRONT_TABLE_CREATE-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "f5067e14-70d2-4977-a17c-63c22a52eb9a"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "793b766f-15d7-4895-98d9-cb5b7652d419"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "bd2aef46-b821-415c-a279-f1a8637685c1"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "009ff015-04dc-4410-937f-79216c7f4bf5"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 4
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jUrEEwcv8uTEMvMeDL2cdMw=",
                                                                "flowId": "312",
                                                                "flowCode": "SAVE_V2",
                                                                "flowName": "保存记录",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juv+OeBsAc8/bx6Eyz/w7+H0=",
                                                                    "id": "742",
                                                                    "nodeCode": "ROOT-SAVE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "SAVE-2_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujNfv/rH5pQN8t0EAzd8MJs=",
                                                                    "id": "744",
                                                                    "nodeCode": "SAVE-2_V2",
                                                                    "nodeName": "保存记录",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_SAVE",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-SAVE_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juhHOOi0V3Aa9cWNt4CzGHnE=",
                                                                    "id": "745",
                                                                    "nodeCode": "END-SAVE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "SAVE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "9a8d1c2c-33fb-43d4-9b08-1fd6c82bd010",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "b98e3c0d-ac9c-4252-829b-637b1c9d1398",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "d85e7993-14fa-4a44-b0ac-1e679f01b1fb",
                                                                        "port": "90a865fd-66e3-4f7a-94eb-39d0160ae98e"
                                                                      }
                                                                    },
                                                                    {
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "shape": "edge",
                                                                      "id": "fcb2386b-6ad7-4d1f-935b-078b25ceebdc",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "d85e7993-14fa-4a44-b0ac-1e679f01b1fb",
                                                                        "port": "c3858255-9cce-494e-bde0-93f8d964dcb9"
                                                                      },
                                                                      "target": {
                                                                        "cell": "ac7d3ea2-291e-40c4-a9cc-c707edf0f13a",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "b98e3c0d-ac9c-4252-829b-637b1c9d1398",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-SAVE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "zIndex": 5,
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 468
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "ac7d3ea2-291e-40c4-a9cc-c707edf0f13a",
                                                                      "data": {
                                                                        "nodeCode": "END-SAVE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "zIndex": 5,
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "end"
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 350
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "保存记录",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+YmFvY2h1bjE2PC90aXRsZT4KICAgIDxkZWZzPgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iNTAlIiB5MT0iMCUiIHgyPSI1MCUiIHkyPSIxMDAlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiM3OEUwQUMiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzFFRDI4OCIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLkuovku7bmtYEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLoioLngrkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMS4wMDAwMDAsIC0yMDYuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtMTflpIfku70tMjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyLjAwMDAwMCwgMTk4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9ImJhb2NodW4xNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCA4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGwtb3BhY2l0eT0iMC4wMSIgZmlsbD0iI0ZGRkZGRiIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTExLjUsMSBDMTEuNzc2MTQyNCwxIDEyLDEuMjIzODU3NjMgMTIsMS41IEwxMiw3LjAxOSBMMTEuNzkxNDE4NSw3LjAxODgzOTg2IEMxMS43NzQ2ODcyLDcuMDE0MjA1NzIgMTEuNzU3NTA0Miw3LjAxMDY1MDA4IDExLjczOTk1LDcuMDA4MjUyOTcgTDExLjY4NjI1MzksNy4wMDQ2MTcyOSBMOS4wNjE5NTE3MSw3LjAwNDYxNzI5IEM5LjAyNTUxOTA4LDcuMDA0NjE3MjkgOC45OTAyNDk2Niw3LjAwOTU3MTU4IDguOTU2Nzg3MTQsNy4wMTg4Mzk4NiBMOC45NTY3ODcxNCw3LjAxODgzOTg2IEw3Ljc4MjQwMDY1LDcuMDIwODMyMSBDNy4zNTAyOTI3LDcuMDIwODMyMSA3LDcuMzY5MjkzNzQgNyw3Ljc5OTE0Mjk1IEw3LDcuNzk5MTQyOTUgTDYuOTk5LDE1IEwyLjUsMTUgQzIuMjIzODU3NjMsMTUgMiwxNC43NzYxNDI0IDIsMTQuNSBMMiw3IEwyLDcgTDYuNSw3IEM3LjMyODQyNzEyLDcgOCw2LjMyODQyNzEyIDgsNS41IEw4LDEgTDExLjUsMSBaIE0xMS42NDQ2MzcxLDggQzExLjY3Mjk4MTEsOCAxMS43MDA0MjAxLDguMDAzODU0MzYgMTEuNzI2NDUzNSw4LjAxMTA2NDk0IEwxMi4wOTMzMTMxLDguMDEyNjE0ODcgTDE0Ljk5ODgwMzcsMTAuOTM3OTk4NCBMMTQuOTk4ODAzNywxNC4zNzA1MTAzIEMxNC45OTg4MDM3LDE0LjcwNDkyNjQgMTQuNzI2MjgxNCwxNC45NzYwMjQyIDE0LjM5MDEwODEsMTQuOTc2MDI0MiBMOC42MDc0OTkzOCwxNC45NzYwMjQyIEM4LjI3MTMyNjA1LDE0Ljk3NjAyNDIgNy45OTg4MDM3MywxNC43MDQ5MjY0IDcuOTk4ODAzNzMsMTQuMzcwNTEwMyBMNy45OTg4MDM3Myw4LjYxODEyODcyIEM3Ljk5ODgwMzczLDguMjgzNzEyNjYgOC4yNzEzMjYwNSw4LjAxMjYxNDg3IDguNjA3NDk5MzgsOC4wMTI2MTQ4NyBMOS41MjExNTM5OCw4LjAxMTA2NDk0IEM5LjU0NzE4NzMxLDguMDAzODU0MzYgOS41NzQ2MjYzNyw4IDkuNjAyOTcwMzksOCBMMTEuNjQ0NjM3MSw4IFogTTEyLjc4NTk0MTQsMTMuMjU5MTQ3NyBMMTAuMjExNjY2LDEzLjI1OTE0NzcgQzEwLjA0MzU3OTQsMTMuMjU5MTQ3NyA5LjkwNzMxODIyLDEzLjM5NDY5NjYgOS45MDczMTgyMiwxMy41NjE5MDQ2IEw5LjkwNzA2NDYsMTQuMzcwMDA1NyBMMTMuMDg5OTM0MiwxNC4zNzAwMDU3IEwxMy4wOTAyODkyLDEzLjU2MTkwNDYgQzEzLjA5MDI4OTIsMTMuMzk0Njk2NiAxMi45NTQwMjgxLDEzLjI1OTE0NzcgMTIuNzg1OTQxNCwxMy4yNTkxNDc3IFogTTExLjYzMDYwODIsOC42MTc2MjQxMSBMOS4xNjkyNzc3NCw4LjYxNzYyNDExIEM5LjAyNzI2MTY3LDguNjE3NTcwNzEgOC45MDgyOTM1Niw4LjcxNjI0MzE4IDguODc3MjAwOTYsOC44NDg3NzQ3NCBMOC44NjkzNDAwNyw4LjkxNzYyNDEyIEw4Ljg2OTU2OTM0LDEwLjAyMTEzNjQgQzguODY5NjY2MDksMTAuMTg2Nzk3NSA5LjAwMzk3MDU4LDEwLjMyMTA3NDEgOS4xNjk2MzE2NiwxMC4zMjExMzY0IEwxMS42MzExMDM2LDEwLjMyMTEzNjQgTDExLjYzMDYwODIsOC42MTc2MjQxMSBaIE0xMC45MTU0NzA0LDguODcwNDI2MTYgQzExLjA2NDg4MDgsOC44NzA0MjYxNiAxMS4xODkxNDUxLDguOTc3NTI2NTIgMTEuMjE0OTE0OCw5LjExODc2MjE1IEwxMS4yMTk4MTgyLDkuMTczMTgzMDkgTDExLjIxOTgxODIsOS43NTM0NjcyIEMxMS4yMTk4MTgyLDkuOTIwNjc1MjMgMTEuMDgzNTU3MSwxMC4wNTYyMjQxIDEwLjkxNTQ3MDQsMTAuMDU2MjI0MSBDMTAuNzY2MDYsMTAuMDU2MjI0MSAxMC42NDE3OTU3LDkuOTQ5MTIzNzYgMTAuNjE2MDI2LDkuODA3ODg4MTQgTDEwLjYxMTEyMjYsOS43NTM0NjcyIEwxMC42MTExMjI2LDkuMTczMTgzMDkgQzEwLjYxMTEyMjYsOS4wMDU5NzUwNiAxMC43NDczODM3LDguODcwNDI2MTYgMTAuOTE1NDcwNCw4Ljg3MDQyNjE2IFogTTcsMSBMNyw1LjUgQzcsNS43NzYxNDIzNyA2Ljc3NjE0MjM3LDYgNi41LDYgTDIsNiBMNywxIFoiIGlkPSLnn6nlvaItMiIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "d85e7993-14fa-4a44-b0ac-1e679f01b1fb",
                                                                      "data": {
                                                                        "basicEventCode": "SERVICE_SAVE",
                                                                        "nodeName": "保存记录",
                                                                        "nodeCode": "SAVE-2_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "90a865fd-66e3-4f7a-94eb-39d0160ae98e"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "c3858255-9cce-494e-bde0-93f8d964dcb9"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "e9f313f0-1d40-460c-99bc-7137a1779746"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "4ee1657a-750c-4b25-9547-5dc6e52b21fc"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 7
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jQ9HmHBXDEYoaIQtXZvz+Ns=",
                                                                "flowId": "313",
                                                                "flowCode": "DELETE_V2",
                                                                "flowName": "单行删除",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3julCidCvZ6jbjVuCUxWJRKDc=",
                                                                    "id": "726",
                                                                    "nodeCode": "ROOT-DELETE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "DELETE-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juuMyRxr4JHhAzOdlJEk/vBQ=",
                                                                    "id": "727",
                                                                    "nodeCode": "DELETE-1_V2",
                                                                    "nodeName": "单行删除",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "DELETE_FRONT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-DELETE_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3julra66CdT5u7wnFBhh+RMJ0=",
                                                                    "id": "728",
                                                                    "nodeCode": "END-DELETE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "2df23c4a-c8d3-45e3-9591-754b98f8e396",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "4fb4809d-2b90-45df-8d87-b2372b69f717",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                        "port": "ff56ba00-1a3f-4f3d-adda-46afa1fa3d66"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "56929003-94bd-47eb-8728-a13f4998f352",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                        "port": "fbb587de-35c5-4db3-a696-80daec5b101f"
                                                                      },
                                                                      "target": {
                                                                        "cell": "8c4a8a23-b4d6-468c-a193-064d161911c0",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "4fb4809d-2b90-45df-8d87-b2372b69f717",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-DELETE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 9
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 357
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "8c4a8a23-b4d6-468c-a193-064d161911c0",
                                                                      "data": {
                                                                        "nodeCode": "END-DELETE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 9
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 244
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "单行删除",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZGFuaGFuZ3NoYW5jaHVAdjQuMDwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjUwJSIgeTE9IjAlIiB4Mj0iNTAlIiB5Mj0iMTAwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjA4MjhEIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNGNDUwNjMiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5LqL5Lu25rWBIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i6IqC54K5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEuMDAwMDAwLCAtMTI2LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0i57yW57uELTE35aSH5Lu9LTI4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMi4wMDAwMDAsIDExOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJkYW5oYW5nc2hhbmNodSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCA4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgb3BhY2l0eT0iMC4wMSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPGNpcmNsZSBpZD0i5qSt5ZyG5b2iIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIiBjeD0iOCIgY3k9IjgiIHI9IjciPjwvY2lyY2xlPgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik04LjYwMDQ1NTg2LDcuNDAwMTYwODkgTDguNjAwNDU1ODYsNC41OTk5MTk1NSBDOC42MDA0NTU4Niw0LjI2ODU5MzEzIDguMzMxODYyNzIsNCA4LjAwMDUzNjMsNCBDNy42NjkyMDk4OCw0IDcuNDAwNjE2NzUsNC4yNjg1OTMxMyA3LjQwMDYxNjc1LDQuNTk5OTE5NTUgTDcuNDAwNjE2NzUsNy40MDAxNjA4OSBMNy40MDA2MTY3NSw3LjQwMDE2MDg5IEw0LjU5OTkwNjE1LDcuNDAwMTYwODkgQzQuMjY4NTg3MTMsNy40MDAxNjA4OSA0LDcuNjY4NzQ4MDIgNCw4LjAwMDA2NzA0IEM0LDguMzMxMzg2MDUgNC4yNjg1ODcxMyw4LjU5OTk3MzE5IDQuNTk5OTA2MTUsOC41OTk5NzMxOSBMNy40MDAwODA0NSw4LjU5OTk3MzE5IEw3LjQwMDA4MDQ1LDguNTk5OTczMTkgTDcuNDAwMDgwNDUsMTEuNDAwMDgwNCBDNy40MDAwODA0NSwxMS43MzE0MDY5IDcuNjY4NjczNTgsMTIgOCwxMiBDOC4zMzEzMjY0MiwxMiA4LjU5OTkxOTU1LDExLjczMTQwNjkgOC41OTk5MTk1NSwxMS40MDAwODA0IEw4LjU5OTkxOTU1LDguNTk5OTczMTkgTDguNTk5OTE5NTUsOC41OTk5NzMxOSBMMTEuNDAwMDkzOSw4LjU5OTk3MzE5IEMxMS43MzE0MTI5LDguNTk5OTczMTkgMTIsOC4zMzEzODYwNSAxMiw4LjAwMDA2NzA0IEMxMiw3LjY2ODc0ODAyIDExLjczMTQxMjksNy40MDAxNjA4OSAxMS40MDAwOTM5LDcuNDAwMTYwODkgTDguNjAwNDU1ODYsNy40MDAxNjA4OSBMOC42MDA0NTU4Niw3LjQwMDE2MDg5IFoiIGlkPSLot6/lvoQiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOC4wMDAwMDAsIDguMDAwMDAwKSByb3RhdGUoLTMxNS4wMDAwMDApIHRyYW5zbGF0ZSgtOC4wMDAwMDAsIC04LjAwMDAwMCkgIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                      "data": {
                                                                        "basicEventCode": "DELETE_FRONT",
                                                                        "nodeName": "单行删除",
                                                                        "nodeCode": "DELETE-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ff56ba00-1a3f-4f3d-adda-46afa1fa3d66"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "fbb587de-35c5-4db3-a696-80daec5b101f"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "76a9e682-a887-4181-9ee5-ea80ea4dab0f"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "b48383bd-da5e-4b45-945c-2ad39099991e"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 10
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": true
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jcgKC3FBtqrLHyH2AFX1H7I=",
                                                                "flowId": "314",
                                                                "flowCode": "TABLE_LINES_DELETE_V2",
                                                                "flowName": "多行删除",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jur7BlyhvmVIbTg8h3OxTIxM=",
                                                                    "id": "729",
                                                                    "nodeCode": "ROOT-TABLE_LINES_DELETE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "TABLE_LINES_DELETE-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "TABLE_LINES_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juu0QSRW4ZfH077vL0HJYpJg=",
                                                                    "id": "730",
                                                                    "nodeCode": "TABLE_LINES_DELETE-1_V2",
                                                                    "nodeName": "多行删除",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "LIST_DELETE_FRONT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-TABLE_LINES_DELETE_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "TABLE_LINES_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jui3gLDxKHlw2xhS/6Fcnb8c=",
                                                                    "id": "731",
                                                                    "nodeCode": "END-TABLE_LINES_DELETE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "TABLE_LINES_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "3da67650-e269-4884-a7e5-b3af5a5e6087",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "a355afdc-305b-4b81-bdea-ab30fd12a439",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "4ae1923e-fae9-49c3-9baf-827c446acfa6",
                                                                        "port": "01a472b8-72aa-4ae3-8148-c27309755afa"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "76a9ad9d-55a1-4e9c-9d53-3345513a6811",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "4ae1923e-fae9-49c3-9baf-827c446acfa6",
                                                                        "port": "14faea47-a50d-4204-86c4-52b746465425"
                                                                      },
                                                                      "target": {
                                                                        "cell": "00b87258-0b27-4e41-a260-fc7fc3686320",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "a355afdc-305b-4b81-bdea-ab30fd12a439",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-TABLE_LINES_DELETE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 11
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 354
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "00b87258-0b27-4e41-a260-fc7fc3686320",
                                                                      "data": {
                                                                        "nodeCode": "END-TABLE_LINES_DELETE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 11
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 243
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "多行删除",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZHVvaGFuZ3NoYW5jaHU8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0Y5Q0Q4NSIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjZCNzREIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTE2Ni4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0zMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCAxNTguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZHVvaGFuZ3NoYW5jaHUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMC4wMDQ1NDU1LDEgQzEwLjU2Njg3MTcsMSAxMS4wMjI3MjczLDEuNDQ3NzE1MjUgMTEuMDIyNzI3MywyIEwxMS4wMjI3MjczLDIuOTM3NSBMMTIuOTYzNjM2NCwyLjkzNzUgQzE0LjA3NzA0MjQsMi45Mzc1IDE0Ljk4MTc0NDUsMy44MTUxMTE0MyAxNC45OTk3MjcyLDQuOTA0NDI2MzQgTDE1LDQuOTM3NSBMMTMuMDkwOTA5MSw0LjkzNzUgTDEzLjA5MDkwOTEsMTQgQzEzLjA5MDkwOTEsMTQuNTUyMjg0NyAxMi42MzUwNTM2LDE1IDEyLjA3MjcyNzMsMTUgTDMuOTI3MjcyNzMsMTUgQzMuMzY0OTQ2NDQsMTUgMi45MDkwOTA5MSwxNC41NTIyODQ3IDIuOTA5MDkwOTEsMTQgTDIuOTA5MDkwOTEsNC45Mzc1IEwxLDQuOTM3NSBDMSwzLjgzMjkzMDUgMS45MTE3MTEwNSwyLjkzNzUgMy4wMzYzNjM2NCwyLjkzNzUgTDQuOTc3MjcyNzMsMi45Mzc1IEw0Ljk3NzI3MjczLDIgQzQuOTc3MjcyNzMsMS40NDc3MTUyNSA1LjQzMzEyODI1LDEgNS45OTU0NTQ1NSwxIEwxMC4wMDQ1NDU1LDEgWiBNNi43MjcyNzI3Myw2LjQ2ODc1IEw2LjY5NzgwNzExLDYuNDY4OTg0NDUgQzUuNzM3MDMxMzYsNi40ODQyODM3OSA0Ljk2MTExMDg1LDcuMjQ2NDQzMzEgNC45NDU2ODg1MSw4LjE5MDA5OTM5IEw0Ljk0NTQ1NDU1LDguMjE4NzUgTDQuOTQ1NDU0NTUsMTIuMDkzNzUgTDQuOTc0OTIwMTcsMTIuMDkzNTE1NSBDNS45MzU2OTU5MiwxMi4wNzgyMTYyIDYuNzExNjE2NDMsMTEuMzE2MDU2NyA2LjcyNzAzODc2LDEwLjM3MjQwMDYgTDYuNzI3MjcyNzMsMTAuMzQzNzUgTDYuNzI3MjcyNzMsNi40Njg3NSBaIE0xMC44LDYuMTI1IEwxMC43NzA1MzQ0LDYuMTI1MjM0NDUgQzkuODA5NzU4NjMsNi4xNDA1MzM3OSA5LjAzMzgzODEyLDYuOTAyNjkzMzEgOS4wMTg0MTU3OSw3Ljg0NjM0OTM5IEw5LjAxODE4MTgyLDcuODc1IEw5LjAxODE4MTgyLDExLjc1IEw5LjA0NzY0NzQ0LDExLjc0OTc2NTUgQzEwLjAwODQyMzIsMTEuNzM0NDY2MiAxMC43ODQzNDM3LDEwLjk3MjMwNjcgMTAuNzk5NzY2LDEwLjAyODY1MDYgTDEwLjgsMTAgTDEwLjgsNi4xMjUgWiIgaWQ9IuW9oueKtiIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "4ae1923e-fae9-49c3-9baf-827c446acfa6",
                                                                      "data": {
                                                                        "basicEventCode": "LIST_DELETE_FRONT",
                                                                        "nodeName": "多行删除",
                                                                        "nodeCode": "TABLE_LINES_DELETE-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "01a472b8-72aa-4ae3-8148-c27309755afa"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "14faea47-a50d-4204-86c4-52b746465425"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "9bda3b33-9441-4fc6-b891-135f7f7d305f"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "8918961f-d16a-4e50-b133-f5d2ff319a47"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 12
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": true
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jZwRjb5tvM6h0gjPhFqb24I=",
                                                                "flowId": "315",
                                                                "flowCode": "SINGLE_PAGE_SELECT_V2",
                                                                "flowName": "多行查询",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juq2oZsI5K3AwH+GYjkpUu6A=",
                                                                    "id": "720",
                                                                    "nodeCode": "ROOT-SINGLE_PAGE_SELECT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "SINGLE_PAGE_SELECT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jupNNR7ceZbSov6VNTAQRquk=",
                                                                    "id": "721",
                                                                    "nodeCode": "SINGLE_PAGE_SELECT-1_V2",
                                                                    "nodeName": "多行查询",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_PAGE_QUERY_V2",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-SINGLE_PAGE_SELECT_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-SINGLE_PAGE_SELECT_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": [
                                                                      {
                                                                        "objectVersionNumber": 4,
                                                                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juiCCiBe9ryUEmz7GUzfwgV4=",
                                                                        "id": "96",
                                                                        "nodeCode": "SINGLE_PAGE_SELECT-1_V2",
                                                                        "paramCode": "fc5e5bf0aab4450c87b481aa3a25fafe",
                                                                        "paramType": "Form-queryInfo",
                                                                        "paramKey": "queryWithNoParam",
                                                                        "flowCode": "SINGLE_PAGE_SELECT_V2",
                                                                        "paramValue": "true",
                                                                        "tenantId": "0"
                                                                      }
                                                                    ]
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jutXaLU06hjJV5XKMLU2t0Xo=",
                                                                    "id": "722",
                                                                    "nodeCode": "END-SINGLE_PAGE_SELECT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "SINGLE_PAGE_SELECT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "962b2a8f-0ad1-4ba8-a30f-7c7e585e3988",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "d7220fcd-47b9-4e4b-ae21-442eb2a705f6",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "70e95730-9999-4d02-8806-39fdda125366",
                                                                        "port": "333f6466-db2d-4fe1-8b03-797be1040729"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "c2447ea7-e55a-417e-9ace-cf82d59d56bf",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "70e95730-9999-4d02-8806-39fdda125366",
                                                                        "port": "b6cc1266-8794-4bc5-9d3d-acefa34dcc99"
                                                                      },
                                                                      "target": {
                                                                        "cell": "30fe2580-cdff-42f7-8072-02e1661d1924",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "d7220fcd-47b9-4e4b-ae21-442eb2a705f6",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-SINGLE_PAGE_SELECT_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 29
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 372
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "30fe2580-cdff-42f7-8072-02e1661d1924",
                                                                      "data": {
                                                                        "nodeCode": "END-SINGLE_PAGE_SELECT_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 29
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 260
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "多行查询",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZmVueWVjaGF4dW48L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0Y5Q0Q4NSIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjZCNzREIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTI4Ni4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0yMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCAyNzguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZmVueWVjaGF4dW4iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsLW9wYWNpdHk9IjAuMDEiIGZpbGw9IiNGRkZGRkYiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LjQ3MDczNzg0LDEgQzExLjA0NDQyNzcsMSAxMy45NDE0NzU3LDMuODk2MTQ3NzggMTMuOTQxNDc1Nyw3LjQ2ODcyNzEyIEMxMy45NDE0NzU3LDguNzIzNjIzNjIgMTMuNTg0MDMxOSw5Ljg5NTA2MDYgMTIuOTY1Mzc0MywxMC44ODY4Mzc5IEwxNC41NjkyNjQ3LDEyLjQ5MDI3MDkgQzE1LjE0MzU3ODQsMTMuMDY0NDA2MiAxNS4xNDM1Nzg0LDEzLjk5NTI2MzMgMTQuNTY5MjY0NywxNC41NjkzOTg2IEMxNC4wMDA2OTQxLDE1LjEzNzc5MjUgMTMuMDgyMzkxOCwxNS4xNDM0NzY0IDEyLjUwNjgyNjYsMTQuNTg2NDUwNCBMMTIuNDg5NDkwOCwxNC41NjkzOTg2IEwxMC44ODQ1NjU3LDEyLjk2NDk4NDkgQzkuODkzNjE3NDQsMTMuNTgxNDAzNSA4LjcyMzc3MDYyLDEzLjkzNzQ1NDIgNy40NzA3Mzc4NCwxMy45Mzc0NTQyIEMzLjg5NzA0ODAxLDEzLjkzNzQ1NDIgMSwxMS4wNDEzMDY1IDEsNy40Njg3MjcxMiBDMSwzLjg5NjE0Nzc4IDMuODk3MDQ4MDEsMSA3LjQ3MDczNzg0LDEgWiBNNy40NzA3Mzc4NCwzLjk0MDMzMDUxIEM1LjUyMTQ1MjQ4LDMuOTQwMzMwNTEgMy45NDEyNDQ0Nyw1LjUyMDA0NzQ4IDMuOTQxMjQ0NDcsNy40Njg3MjcxMiBDMy45NDEyNDQ0Nyw5LjQxNzQwNjc2IDUuNTIxNDUyNDgsMTAuOTk3MTIzNyA3LjQ3MDczNzg0LDEwLjk5NzEyMzcgQzkuNDIwMDIzMiwxMC45OTcxMjM3IDExLjAwMDIzMTIsOS40MTc0MDY3NiAxMS4wMDAyMzEyLDcuNDY4NzI3MTIgQzExLjAwMDIzMTIsNS41MjAwNDc0OCA5LjQyMDAyMzIsMy45NDAzMzA1MSA3LjQ3MDczNzg0LDMuOTQwMzMwNTEgWiIgaWQ9IuW9oueKtiIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "70e95730-9999-4d02-8806-39fdda125366",
                                                                      "data": {
                                                                        "basicEventCode": "SERVICE_PAGE_QUERY_V2",
                                                                        "nodeName": "多行查询",
                                                                        "nodeCode": "SINGLE_PAGE_SELECT-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "333f6466-db2d-4fe1-8b03-797be1040729"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "b6cc1266-8794-4bc5-9d3d-acefa34dcc99"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "8940448c-65c9-4a9d-9e73-79ca76a9b579"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "68dc1755-6400-44fb-ba53-fab1d3c2420d"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 30
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jTJC/Yheo4dOiZPJFRRbZXo=",
                                                                "flowId": "316",
                                                                "flowCode": "DETAIL_SELECT_V2",
                                                                "flowName": "详情查询",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jukNO+f9lpgp9IKE5MiFguKw=",
                                                                    "id": "705",
                                                                    "nodeCode": "ROOT-DETAIL_SELECT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "DETAIL_SELECT-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "DETAIL_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujTDNAdrQQkwcbRFWVsWfcY=",
                                                                    "id": "706",
                                                                    "nodeCode": "DETAIL_SELECT-1_V2",
                                                                    "nodeName": "详情查询",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_QUERY_V2",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-DETAIL_SELECT_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-DETAIL_SELECT_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "DETAIL_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": [
                                                                      {
                                                                        "objectVersionNumber": 1,
                                                                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juuS059l3zgQZMqqtja7nd2Y=",
                                                                        "id": "79",
                                                                        "nodeCode": "DETAIL_SELECT-1_V2",
                                                                        "paramCode": "9d7d9e927a19468c9d3525ef116b16ee",
                                                                        "paramType": "Form-queryInfo",
                                                                        "paramKey": "queryWithNoParam",
                                                                        "flowCode": "DETAIL_SELECT_V2",
                                                                        "paramValue": "false",
                                                                        "tenantId": "0"
                                                                      }
                                                                    ]
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juvsif2SRQpSv4nrKRbYE5nw=",
                                                                    "id": "707",
                                                                    "nodeCode": "END-DETAIL_SELECT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "DETAIL_SELECT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "DETAIL_SELECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "b47c0265-4d08-47d9-83c8-b33e336da584",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "03b17b41-0348-403e-96bd-d49f8eede9b2",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "3676fd3f-a6fd-4248-b9f4-dad26e49397e",
                                                                        "port": "e8deadeb-67e9-4e36-b340-b094826d11c8"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "15b7732d-03e2-40f3-b1c7-b2d66b234779",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "3676fd3f-a6fd-4248-b9f4-dad26e49397e",
                                                                        "port": "9c0f2bfa-75dc-49fc-9a48-efcd63d33727"
                                                                      },
                                                                      "target": {
                                                                        "cell": "d7512d77-7bb7-4725-9ed8-31febe37efd8",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "03b17b41-0348-403e-96bd-d49f8eede9b2",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-DETAIL_SELECT_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 7
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 342
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "d7512d77-7bb7-4725-9ed8-31febe37efd8",
                                                                      "data": {
                                                                        "nodeCode": "END-DETAIL_SELECT_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 7
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 231
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "详情查询",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+eGlhbmdxaW5jaGF4dW48L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0YwODI4RCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjQ1MDYzIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTI0Ni4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0yMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCAyMzguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0ieGlhbmdxaW5jaGF4dW4iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsLW9wYWNpdHk9IjAuMDEiIGZpbGw9IiNGRkZGRkYiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik05Ljk3OTE3NjA0LDcuNTYxNTAyNjUgQzExLjg4NzYyMDQsNy41NjE1MDI2NSAxMy40MzQ3MjAyLDkuMTAwMjg3NDggMTMuNDM0NzIwMiwxMC45OTg0NzQ4IEMxMy40MzQ3MjAyLDExLjY2NTIyNzkgMTMuMjQzODM1OCwxMi4yODc2MzczIDEyLjkxMzQ1NjQsMTIuODE0NTg5NiBMMTMuNzY5OTc2LDEzLjY2NjUyNzYgQzE0LjA3NjY3NDcsMTMuOTcxNTc3OSAxNC4wNzY2NzQ3LDE0LjQ2NjE2MjEgMTMuNzY5OTc2LDE0Ljc3MTIxMjMgQzEzLjQ2NjM0NDQsMTUuMDczMjEyMSAxMi45NzU5NDY4LDE1LjA3NjIzMjEgMTIuNjY4NTc5OCwxNC43ODAyNzIzIEwxMi42NTkzMjIxLDE0Ljc3MTIxMjMgTDExLjgwMjI0OTksMTMuOTE4NzUzMyBDMTEuMjczMDU3NSwxNC4yNDYyNjk2IDEwLjY0ODMyODUsMTQuNDM1NDQ2OSA5Ljk3OTE3NjA0LDE0LjQzNTQ0NjkgQzguMDcwNzMxNzEsMTQuNDM1NDQ2OSA2LjUyMzYzMTkxLDEyLjg5NjY2MiA2LjUyMzYzMTkxLDEwLjk5ODQ3NDggQzYuNTIzNjMxOTEsOS4xMDAyODc0OCA4LjA3MDczMTcxLDcuNTYxNTAyNjUgOS45NzkxNzYwNCw3LjU2MTUwMjY1IFogTTExLjU0OTg3NzksMSBDMTEuODI3NDY5OCwxIDEyLjA1MjU1ODQsMS4yMjM4MzM2OCAxMi4wNTI1NTg0LDEuNDk5OTMzNjUgTDEyLjA1MjU1ODQsNy4wNjkwMzMwOCBDMTEuNDMzMTA1Nyw2Ljc0NTAxMzg4IDEwLjcyNzY2OTMsNi41NjE2NTYyMiA5Ljk3OTE3NjA0LDYuNTYxNjU2MjIgQzcuNTE1NTQ3OTEsNi41NjE2NTYyMiA1LjUxODM4MjcsOC41NDgwODc1NCA1LjUxODM4MjcsMTAuOTk4NDc0OCBDNS41MTgzODI3LDEyLjc1OTc5NTggNi41NTAyNDQ2MiwxNC4yODE0MDc4IDguMDQ1NTA1NTYsMTQuOTk3OTAzMiBMMi41MDI2MzUwOSwxNC45OTc5MDMyIEMyLjIyNTA0MzE5LDE0Ljk5NzkwMzIgMiwxNC43NzQwMzcyIDIsMTQuNDk3OTM3MyBMMiw2LjY4NjYyNjU4IEw2LjIwOTQ5MTUzLDYuNjg2NjM3MDIgQzcuMDQyMjY3MjQsNi42ODY2MzcwMiA3LjcxNzM2NTM0LDYuMDE1MTY3MjggNy43MTczNjUzNCw1LjE4Njg2NzM3IEw3LjcxNzM1NDg0LDEgTDExLjU0OTg3NzksMSBaIE05Ljk3OTE3NjA0LDkuMTIzNzYyNyBDOC45MzgyMDY0MSw5LjEyMzc2MjcgOC4wOTQzMzM3OSw5Ljk2MzA5OTg4IDguMDk0MzMzNzksMTAuOTk4NDc0OCBDOC4wOTQzMzM3OSwxMi4wMzM4NDk2IDguOTM4MjA2NDEsMTIuODczMTg2OCA5Ljk3OTE3NjA0LDEyLjg3MzE4NjggQzExLjAyMDE0NTcsMTIuODczMTg2OCAxMS44NjQwMTgzLDEyLjAzMzg0OTYgMTEuODY0MDE4MywxMC45OTg0NzQ4IEMxMS44NjQwMTgzLDkuOTYzMDk5ODggMTEuMDIwMTQ1Nyw5LjEyMzc2MjcgOS45NzkxNzYwNCw5LjEyMzc2MjcgWiBNNi43MTIxMTYxMywxLjAwMDAxMDQ0IEw2LjcxMjExNjEzLDUuMTg2ODY3MzcgQzYuNzEyMTE2MTMsNS40NjI5NjczNCA2LjQ4NzA4MzQzLDUuNjg2NzkwNTkgNi4yMDk0OTE1Myw1LjY4Njc5MDU5IEwyLjAwMDAxMDQ5LDUuNjg2NzkwNTkgTDYuNzEyMTE2MTMsMS4wMDAwMTA0NCBaIiBpZD0i5b2i54q2IiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "3676fd3f-a6fd-4248-b9f4-dad26e49397e",
                                                                      "data": {
                                                                        "basicEventCode": "SERVICE_QUERY_V2",
                                                                        "nodeName": "详情查询",
                                                                        "nodeCode": "DETAIL_SELECT-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "e8deadeb-67e9-4e36-b340-b094826d11c8"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "9c0f2bfa-75dc-49fc-9a48-efcd63d33727"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ce106f44-0e1a-41cd-84bf-f75669cdfa96"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "8f759686-10ff-41ca-8690-33c26a6a9c1a"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 8
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jYnLdjYQKPG/XQVFacophD0=",
                                                                "flowId": "317",
                                                                "flowCode": "TRANSACTION_FLOW_V2",
                                                                "flowName": "事务处理流",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juov0FqeoyQhta1xnWtnl+yo=",
                                                                    "id": "723",
                                                                    "nodeCode": "ROOT-TRANSACTION_FLOW_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "TRANSACTION_FLOW-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "TRANSACTION_FLOW_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujx91U1jcVeTItWHRQAHahw=",
                                                                    "id": "724",
                                                                    "nodeCode": "TRANSACTION_FLOW-1_V2",
                                                                    "nodeName": "事务处理流",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "TRANSACTION_FLOW",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-TRANSACTION_FLOW_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "TRANSACTION_FLOW_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juvwZ46890ScKFvDpXL8uf+8=",
                                                                    "id": "725",
                                                                    "nodeCode": "END-TRANSACTION_FLOW_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "TRANSACTION_FLOW_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "9bcc319d-83d6-4e96-8279-439e88c8e5ce",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "c3f65a31-7b04-4cdd-bc00-0997f65e7412",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "3df404e4-86c7-477a-8e2c-e2cbbeb18da4",
                                                                        "port": "48a639f6-8894-443f-84a3-6d4e04b41f1e"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "d70eaa7c-00d8-4b96-adfd-2053b399c89d",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "3df404e4-86c7-477a-8e2c-e2cbbeb18da4",
                                                                        "port": "46f1ebd4-ba7c-4642-b10c-e65266848522"
                                                                      },
                                                                      "target": {
                                                                        "cell": "08bc7a50-65d4-4870-bf72-abb948d6a845",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "c3f65a31-7b04-4cdd-bc00-0997f65e7412",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-TRANSACTION_FLOW_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 31
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 361
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "08bc7a50-65d4-4870-bf72-abb948d6a845",
                                                                      "data": {
                                                                        "nodeCode": "END-TRANSACTION_FLOW_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 31
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 247
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "事务处理流",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+Y2h1bGlsaXUxNjwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjUwJSIgeTE9IjAlIiB4Mj0iNTAlIiB5Mj0iMTAwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMUU4QUZGIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwOTQwRjgiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5LqL5Lu25rWBIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i6IqC54K5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEuMDAwMDAwLCAtMzI2LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0i57yW57uELTE35aSH5Lu9LTI5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMi4wMDAwMDAsIDMxOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJjaHVsaWxpdTE2IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS4wMDAwMDAsIDguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgaWQ9IuefqeW9oiIgZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJub256ZXJvIiBvcGFjaXR5PSIwIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjwvcmVjdD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTIuNjA2MDQ4LDQuNjA0Mzk1MzcgQzEzLjQ0MTI4MDQsNC41OTk3MDQ2MiAxNC4xMjI4NjgyLDUuMjU3NzQxMjUgMTQuMTI5ODI4OCw2LjA3NTU0OTQ1IEMxNC42NTU1NjczLDYuNDQ4OTAxMSAxNS4wMDA1MDQ0LDcuMDA1NzE0MjkgMTUsNy42NDc1ODI0MiBDMTUsOC44MDEyNjM3NCAxMy45MDg2MjQ2LDkuNzAxNzU4MjQgMTIuNTk3NTYwOSw5LjcwMTc1ODI0IEwxMi41OTc1NjA5LDkuNzAxNzU4MjQgTDUuMDI0NjAyMSw5LjcwMTc1ODI0IEM0Ljk0NzQxMTM0LDEwLjQ1NjM1MjggNC4yOTk2NzM3NiwxMS4wMzE0MTY1IDMuNTI1MTYxMzEsMTEuMDMyOTY3IEMzLjAyNTE1OTI4LDExLjAzMzA1MzMgMi41NTc0NDI3NiwxMC43OTExMTE2IDIuMjc1NzExNDksMTAuMzg2NjQ4NCBDMi4wNjM1OTc5NCwxMC41ODY0Mjg2IDEuOTMyMjg5NTYsMTAuODM4MTMxOSAxLjkzMjI4OTU2LDExLjEwODYyNjQgQzEuOTMyMjg5NTYsMTEuNzE5ODM1MiAyLjU3NDY5MDU5LDEyLjI0OTk0NTEgMy40MDI0Mzg0NywxMi4yNDk5NDUxIEwzLjQwMjQzODQ3LDEyLjI0OTk0NTEgTDcuMDg3NjU4ODksMTIuMjQ5OTQ1MSBDNy4yMTgzOTU3NSwxMS41NDU3MTYxIDcuODQ0NDc4MTksMTEuMDMzNjA3MSA4LjU3NTQ4MzkzLDExLjAzMjk2NyBDOS40MTIyNDg3OCwxMS4wMzI5NjcgMTAuMDkwNTgwNywxMS42OTcxNiAxMC4wOTA1ODA3LDEyLjUxNjQ4MzUgQzEwLjA5MDU4MDcsMTMuMzM1ODA3IDkuNDEyMjQ4NzgsMTQgOC41NzU0ODM5MywxNCBDNy45OTY1NDY3NiwxMy45OTg2NTkzIDcuNDY5MjEzNTIsMTMuNjczNzYxNSA3LjIxNzQ1MjE4LDEzLjE2MzI5NjcgTDcuMjE3NDUyMTgsMTMuMTYzMjk2NyBMMy40MDI0Mzg0NywxMy4xNjMyOTY3IEMyLjA5MTg3OTc1LDEzLjE2MzI5NjcgMSwxMi4yNjI4MDIyIDEsMTEuMTA5MTIwOSBDMSwxMC40MDU5MzQxIDEuNDA4NTcxMSw5LjgwMDE2NDg0IDIuMDIyMTg1Myw5LjQzMTI2Mzc0IEMyLjA4MjU0Mzk1LDguNjYxODUyNjcgMi43MzcwNTc4OSw4LjA2NzI4MDc3IDMuNTI1MTYxMzEsOC4wNjU5MzQwNyBDNC4wNTY1NTg1NCw4LjA2Njg3MDY2IDQuNTQ4MjU2ODUsOC4zNDE1MDE2MSA0LjgxOTU1OSw4Ljc4ODkwMTEgTDQuODE5NTU5LDguNzg4OTAxMSBMMTIuNTk4MDY1OSw4Ljc4ODkwMTEgQzEzLjQyNTgxMzgsOC43ODg5MDExIDE0LjA2ODIxNDgsOC4yNTg3OTEyMSAxNC4wNjgyMTQ4LDcuNjQ3NTgyNDIgQzE0LjA2ODIxNDgsNy40MTAyMTk3OCAxMy45NjkyMjg1LDcuMTg2MjA4NzkgMTMuODAyNTY3OCw2Ljk5OTc4MDIyIEMxMy41MjUzMDUxLDcuMzQ1NDM5NTYgMTMuMDk5NTYyOSw3LjU3MTQyODU3IDEyLjYxNTc0Miw3LjU3MTQyODU3IEMxMS43ODA0OTU5LDcuNTcxOTQ1NCAxMS4xMDIzNjc2LDYuOTEwNDkwODIgMTEuMDk5Njk1NSw2LjA5MjY1ODQgQzExLjA5NzAyMzUsNS4yNzQ4MjU5OCAxMS43NzA4MTU2LDQuNjA5MTM2NTEgMTIuNjA2MDQ4LDQuNjA0Mzk1MzcgWiBNOC4wNzA0NTE2NywyIEM4LjcyOTAxMzc0LDIgOS4yODQwNDQyLDIuNDEzOTAxMSA5LjQ5MzEyNzU1LDIuOTg5MDEwOTkgTDkuNDkzMTI3NTUsMi45ODkwMTA5OSBMMTIuMzI3MzY4NiwyLjk4OTAxMDk5IEMxMi41ODQ4MTMzLDIuOTg5MDEwOTkgMTIuNzkzNTEzNCwzLjE5MzM2MTAyIDEyLjc5MzUxMzQsMy40NDU0Mzk1NiBDMTIuNzkzNTEzNCwzLjY5NzUxODEgMTIuNTg0ODEzMywzLjkwMTg2ODEzIDEyLjMyNzM2ODYsMy45MDE4NjgxMyBMMTIuMzI3MzY4NiwzLjkwMTg2ODEzIEw5LjUxNjg2NDA3LDMuOTAxODY4MTMgQzkuMzMxNTE3MjMsNC41MTYwNDM5NiA4Ljc1NzgwMDU4LDQuOTY3MDMyOTcgOC4wNzA0NTE2Nyw0Ljk2NzAzMjk3IEM3LjM4MzEwMjc2LDQuOTY3MDMyOTcgNi44MDkzODYxMSw0LjUxNjA0Mzk2IDYuNjI0MDM5MjcsMy45MDE4NjgxMyBMNi42MjQwMzkyNywzLjkwMTg2ODEzIEw0LjQxMjUwMywzLjkwMTg2ODEzIEMzLjU4NDc1NTEyLDMuOTAxODY4MTMgMi45NDIzNTQwOCw0LjQzMTk3ODAyIDIuOTQyMzU0MDgsNS4wNDMxODY4MSBDMi45NDIzNTQwOCw1LjY1NDM5NTYgMy41ODQ3NTUxMiw2LjE4NDUwNTQ5IDQuNDEyNTAzLDYuMTg0NTA1NDkgTDQuNDEyNTAzLDYuMTg0NTA1NDkgTDkuOTE0MzI0NDYsNi4xODQ1MDU0OSBDMTAuMTcxNzY5MSw2LjE4NDUwNTQ5IDEwLjM4MDQ2OTIsNi4zODg4NTU1MyAxMC4zODA0NjkyLDYuNjQwOTM0MDcgQzEwLjM4MDQ2OTIsNi44OTMwMTI2MSAxMC4xNzE3NjkxLDcuMDk3MzYyNjQgOS45MTQzMjQ0Niw3LjA5NzM2MjY0IEw5LjkxNDMyNDQ2LDcuMDk3MzYyNjQgTDQuNDEyNTAzLDcuMDk3MzYyNjQgQzMuMTAxOTQ0MjgsNy4wOTczNjI2NCAyLjAxMDA2NDUyLDYuMTk2ODY4MTMgMi4wMTAwNjQ1Miw1LjA0MzE4NjgxIEMyLjAxMDA2NDUyLDMuODg5NTA1NDkgMy4xMDE5NDQyOCwyLjk4OTAxMDk5IDQuNDEyNTAzLDIuOTg5MDEwOTkgTDQuNDEyNTAzLDIuOTg5MDEwOTkgTDYuNjQ4MjgwODIsMi45ODkwMTA5OSBDNi44NTY4NTkxNCwyLjQxMzkwMTEgNy40MTE4ODk2LDIgOC4wNzA0NTE2NywyIFoiIGlkPSLlvaLnirbnu5PlkIgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "3df404e4-86c7-477a-8e2c-e2cbbeb18da4",
                                                                      "data": {
                                                                        "basicEventCode": "TRANSACTION_FLOW",
                                                                        "nodeName": "事务处理流",
                                                                        "nodeCode": "TRANSACTION_FLOW-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "48a639f6-8894-443f-84a3-6d4e04b41f1e"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "46f1ebd4-ba7c-4642-b10c-e65266848522"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ba3459e6-d62e-4647-89ce-96993443f59e"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "c6a0a8c4-e26b-4464-9f87-132fe4776959"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 32
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jeS+q5kegyR7fnhO+tq1QX0=",
                                                                "flowId": "318",
                                                                "flowCode": "SAVE_AND_PAGE_REDIRECT_V2",
                                                                "flowName": "保存并跳转低代码页面",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jumxfrw0FMkir8hbbYnvQWww=",
                                                                    "id": "732",
                                                                    "nodeCode": "ROOT-SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juhovo5KBdfCfyzIW0kHmicc=",
                                                                    "id": "734",
                                                                    "nodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2",
                                                                    "nodeName": "保存",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_SAVE",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-SAVE_AND_PAGE_REDIRECT_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jupTYLORm1KWIF7LPvL52fW8=",
                                                                    "id": "735",
                                                                    "nodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2",
                                                                    "nodeName": "低代码页面跳转",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "PAGE_REDIRECT",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-SAVE_AND_PAGE_REDIRECT_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jupAVyHxvzvlSt8hw5AWG5N4=",
                                                                    "id": "736",
                                                                    "nodeCode": "END-SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "SAVE_AND_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "697ae8d6-d294-48ca-a578-19b1a6ba430d",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "e3ad3b36-c5b0-4617-8345-e969a71d755f",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "5bd9a7d2-342f-49b8-abe3-7f24c72c2101",
                                                                        "port": "94b67386-cad7-4056-9b04-fc139ff2d1de"
                                                                      }
                                                                    },
                                                                    {
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "shape": "edge",
                                                                      "id": "94df1b41-885e-4d33-9f11-749d11cf0b53",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "5bd9a7d2-342f-49b8-abe3-7f24c72c2101",
                                                                        "port": "4c82e0c9-6d1f-42ff-a3f2-ff8a2f6aa5d3"
                                                                      },
                                                                      "target": {
                                                                        "cell": "f66d3126-2ef1-4cad-ba66-82539242843e",
                                                                        "port": "de9e0b1c-98c7-4968-a78d-bed7b2c01cff"
                                                                      }
                                                                    },
                                                                    {
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "shape": "edge",
                                                                      "id": "2613e828-89fe-449d-a61c-eb6db3faef8a",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "f66d3126-2ef1-4cad-ba66-82539242843e",
                                                                        "port": "2a7758ab-6ba7-4ab8-828a-97cf33d958f7"
                                                                      },
                                                                      "target": {
                                                                        "cell": "3409fb7a-eee9-4959-b89d-4e1cdb6ac58a",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "e3ad3b36-c5b0-4617-8345-e969a71d755f",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-SAVE_AND_PAGE_REDIRECT_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "zIndex": 13,
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 537
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "3409fb7a-eee9-4959-b89d-4e1cdb6ac58a",
                                                                      "data": {
                                                                        "nodeCode": "END-SAVE_AND_PAGE_REDIRECT_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "zIndex": 13,
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "end"
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 344
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "保存记录",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+YmFvY2h1bjE2PC90aXRsZT4KICAgIDxkZWZzPgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iNTAlIiB5MT0iMCUiIHgyPSI1MCUiIHkyPSIxMDAlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiM3OEUwQUMiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzFFRDI4OCIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLkuovku7bmtYEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLoioLngrkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMS4wMDAwMDAsIC0yMDYuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtMTflpIfku70tMjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyLjAwMDAwMCwgMTk4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9ImJhb2NodW4xNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCA4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGwtb3BhY2l0eT0iMC4wMSIgZmlsbD0iI0ZGRkZGRiIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTExLjUsMSBDMTEuNzc2MTQyNCwxIDEyLDEuMjIzODU3NjMgMTIsMS41IEwxMiw3LjAxOSBMMTEuNzkxNDE4NSw3LjAxODgzOTg2IEMxMS43NzQ2ODcyLDcuMDE0MjA1NzIgMTEuNzU3NTA0Miw3LjAxMDY1MDA4IDExLjczOTk1LDcuMDA4MjUyOTcgTDExLjY4NjI1MzksNy4wMDQ2MTcyOSBMOS4wNjE5NTE3MSw3LjAwNDYxNzI5IEM5LjAyNTUxOTA4LDcuMDA0NjE3MjkgOC45OTAyNDk2Niw3LjAwOTU3MTU4IDguOTU2Nzg3MTQsNy4wMTg4Mzk4NiBMOC45NTY3ODcxNCw3LjAxODgzOTg2IEw3Ljc4MjQwMDY1LDcuMDIwODMyMSBDNy4zNTAyOTI3LDcuMDIwODMyMSA3LDcuMzY5MjkzNzQgNyw3Ljc5OTE0Mjk1IEw3LDcuNzk5MTQyOTUgTDYuOTk5LDE1IEwyLjUsMTUgQzIuMjIzODU3NjMsMTUgMiwxNC43NzYxNDI0IDIsMTQuNSBMMiw3IEwyLDcgTDYuNSw3IEM3LjMyODQyNzEyLDcgOCw2LjMyODQyNzEyIDgsNS41IEw4LDEgTDExLjUsMSBaIE0xMS42NDQ2MzcxLDggQzExLjY3Mjk4MTEsOCAxMS43MDA0MjAxLDguMDAzODU0MzYgMTEuNzI2NDUzNSw4LjAxMTA2NDk0IEwxMi4wOTMzMTMxLDguMDEyNjE0ODcgTDE0Ljk5ODgwMzcsMTAuOTM3OTk4NCBMMTQuOTk4ODAzNywxNC4zNzA1MTAzIEMxNC45OTg4MDM3LDE0LjcwNDkyNjQgMTQuNzI2MjgxNCwxNC45NzYwMjQyIDE0LjM5MDEwODEsMTQuOTc2MDI0MiBMOC42MDc0OTkzOCwxNC45NzYwMjQyIEM4LjI3MTMyNjA1LDE0Ljk3NjAyNDIgNy45OTg4MDM3MywxNC43MDQ5MjY0IDcuOTk4ODAzNzMsMTQuMzcwNTEwMyBMNy45OTg4MDM3Myw4LjYxODEyODcyIEM3Ljk5ODgwMzczLDguMjgzNzEyNjYgOC4yNzEzMjYwNSw4LjAxMjYxNDg3IDguNjA3NDk5MzgsOC4wMTI2MTQ4NyBMOS41MjExNTM5OCw4LjAxMTA2NDk0IEM5LjU0NzE4NzMxLDguMDAzODU0MzYgOS41NzQ2MjYzNyw4IDkuNjAyOTcwMzksOCBMMTEuNjQ0NjM3MSw4IFogTTEyLjc4NTk0MTQsMTMuMjU5MTQ3NyBMMTAuMjExNjY2LDEzLjI1OTE0NzcgQzEwLjA0MzU3OTQsMTMuMjU5MTQ3NyA5LjkwNzMxODIyLDEzLjM5NDY5NjYgOS45MDczMTgyMiwxMy41NjE5MDQ2IEw5LjkwNzA2NDYsMTQuMzcwMDA1NyBMMTMuMDg5OTM0MiwxNC4zNzAwMDU3IEwxMy4wOTAyODkyLDEzLjU2MTkwNDYgQzEzLjA5MDI4OTIsMTMuMzk0Njk2NiAxMi45NTQwMjgxLDEzLjI1OTE0NzcgMTIuNzg1OTQxNCwxMy4yNTkxNDc3IFogTTExLjYzMDYwODIsOC42MTc2MjQxMSBMOS4xNjkyNzc3NCw4LjYxNzYyNDExIEM5LjAyNzI2MTY3LDguNjE3NTcwNzEgOC45MDgyOTM1Niw4LjcxNjI0MzE4IDguODc3MjAwOTYsOC44NDg3NzQ3NCBMOC44NjkzNDAwNyw4LjkxNzYyNDEyIEw4Ljg2OTU2OTM0LDEwLjAyMTEzNjQgQzguODY5NjY2MDksMTAuMTg2Nzk3NSA5LjAwMzk3MDU4LDEwLjMyMTA3NDEgOS4xNjk2MzE2NiwxMC4zMjExMzY0IEwxMS42MzExMDM2LDEwLjMyMTEzNjQgTDExLjYzMDYwODIsOC42MTc2MjQxMSBaIE0xMC45MTU0NzA0LDguODcwNDI2MTYgQzExLjA2NDg4MDgsOC44NzA0MjYxNiAxMS4xODkxNDUxLDguOTc3NTI2NTIgMTEuMjE0OTE0OCw5LjExODc2MjE1IEwxMS4yMTk4MTgyLDkuMTczMTgzMDkgTDExLjIxOTgxODIsOS43NTM0NjcyIEMxMS4yMTk4MTgyLDkuOTIwNjc1MjMgMTEuMDgzNTU3MSwxMC4wNTYyMjQxIDEwLjkxNTQ3MDQsMTAuMDU2MjI0MSBDMTAuNzY2MDYsMTAuMDU2MjI0MSAxMC42NDE3OTU3LDkuOTQ5MTIzNzYgMTAuNjE2MDI2LDkuODA3ODg4MTQgTDEwLjYxMTEyMjYsOS43NTM0NjcyIEwxMC42MTExMjI2LDkuMTczMTgzMDkgQzEwLjYxMTEyMjYsOS4wMDU5NzUwNiAxMC43NDczODM3LDguODcwNDI2MTYgMTAuOTE1NDcwNCw4Ljg3MDQyNjE2IFogTTcsMSBMNyw1LjUgQzcsNS43NzYxNDIzNyA2Ljc3NjE0MjM3LDYgNi41LDYgTDIsNiBMNywxIFoiIGlkPSLnn6nlvaItMiIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "5bd9a7d2-342f-49b8-abe3-7f24c72c2101",
                                                                      "data": {
                                                                        "basicEventCode": "SERVICE_SAVE",
                                                                        "nodeName": "保存记录",
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "94b67386-cad7-4056-9b04-fc139ff2d1de"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "4c82e0c9-6d1f-42ff-a3f2-ff8a2f6aa5d3"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "09a4396e-0b0b-4380-8c4c-5131a24e010b"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "d1b028a4-e001-4225-ae66-4c9515b0273c"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 15
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 652,
                                                                        "y": 433
                                                                      },
                                                                      "size": {
                                                                        "width": 112,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "飞搭页面跳转",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZmVpZGE8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0YwODI4RCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjQ1MDYzIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTU1NC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0yNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA1NDYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZmVpZGEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LjczMTc2NzYxLDEuNTM2NDY0NzcgQzguMTA0NTA4NjIsMS41MzY0NjQ3NyA4LjQwNjY3NDkxLDEuODM4NjMxMDYgOC40MDY2NzQ5MSwyLjIxMTM3MjA2IEM4LjQwNjY3NDkxLDIuNTg0MTEzMDcgOC4xMDQ1MDg2MiwyLjg4NjI3OTM2IDcuNzMxNzY3NjEsMi44ODYyNzkzNiBDNC43NTkzOTcwMywyLjg4NjI3OTM2IDIuMzQ5ODE0NTksNS4yOTU4NjE4IDIuMzQ5ODE0NTksOC4yNjgyMzIzOSBDMi4zNDk4MTQ1OSwxMS4yNDA2MDMgNC43NTkzOTcwMywxMy42NTAxODU0IDcuNzMxNzY3NjEsMTMuNjUwMTg1NCBDMTAuNzA0MTM4MiwxMy42NTAxODU0IDEzLjExMzcyMDYsMTEuMjQwNjAzIDEzLjExMzcyMDYsOC4yNjgyMzIzOSBDMTMuMTEzNzIwNiw3Ljg5NTQ5MTM4IDEzLjQxNTg4NjksNy41OTMzMjUwOSAxMy43ODg2Mjc5LDcuNTkzMzI1MDkgQzE0LjE2MTM2ODksNy41OTMzMjUwOSAxNC40NjM1MzUyLDcuODk1NDkxMzggMTQuNDYzNTM1Miw4LjI2ODIzMjM5IEMxNC40NjM1MzUyLDExLjk4NjA4NSAxMS40NDk2MjAyLDE1IDcuNzMxNzY3NjEsMTUgQzQuMDEzOTE1MDIsMTUgMSwxMS45ODYwODUgMSw4LjI2ODIzMjM5IEMxLDQuNTUwMzc5NzkgNC4wMTM5MTUwMiwxLjUzNjQ2NDc3IDcuNzMxNzY3NjEsMS41MzY0NjQ3NyBaIE0xNC4zOTQzMTQsMSBMMTQuNDIyODk5MiwxLjAwMDY3MDczIEMxNC40MzYzMjAyLDEuMDAxMzAwOTMgMTQuNDQ5NzI0MSwxLjAwMjM3NTIxIDE0LjQ2MzA4NzIsMS4wMDM4OTM1OCBMMTQuMzk0MzE0LDEgQzE0LjQ0MDM1NDIsMSAxNC40ODUxOTQ3LDEuMDA1MTM2OTMgMTQuNTI4MjkzNCwxLjAxNDg2ODkgQzE0LjUzOTkwMTIsMS4wMTc1NDE4NiAxNC41NTE1NzI3LDEuMDIwNTQxNzQgMTQuNTYzMTYzOCwxLjAyMzg5NDQ1IEMxNC41ODI3Njc3LDEuMDI5NTMwMSAxNC42MDE4ODMsMS4wMzYxNDQzIDE0LjYyMDUzODEsMS4wNDM2NjAzNyBDMTQuNjMzNDU3MSwxLjA0ODg0NDY2IDE0LjY0NjczNjksMS4wNTQ3MzEwMSAxNC42NTk4MzQyLDEuMDYxMTE3OTQgQzE0LjY4MzMzMzUsMS4wNzI2NDQzNSAxNC43MDU3MDksMS4wODU0MzgxNCAxNC43MjcxMzQ5LDEuMDk5NTU1OSBDMTQuNzMxNzAzMywxLjEwMjUwMjU4IDE0LjczNjI3OCwxLjEwNTYwNzUxIDE0Ljc0MDgxOSwxLjEwODc4MTkxIEMxNC44MjQ3NjM3LDEuMTY3NDUzMDggMTQuODkzMjcxOCwxLjI0Njk5MTg2IDE0LjkzODcwOSwxLjMzOTg3NTIgQzE0Ljk0NTI2OSwxLjM1MzI2MzA3IDE0Ljk1MTE1NTMsMS4zNjY1NDI4OSAxNC45NTY1NDExLDEuMzc5OTc2NjUgQzE0Ljk2Mzg1NTcsMS4zOTgxMTY5NSAxNC45NzA0Njk5LDEuNDE3MjMyMjggMTQuOTc2MTI4MiwxLjQzNjc1Mzg0IEMxNC45Nzk0NTgzLDEuNDQ4NDI3MyAxNC45ODI0NTgxLDEuNDYwMDk4ODIgMTQuOTg1MTA1MiwxLjQ3MTgzMzg3IEMxNC45ODk4ODQ2LDEuNDkyNzU3NzYgMTQuOTkzNTQxOCwxLjUxNDIyNDQ3IDE0Ljk5NjAzOTYsMS41MzYwNDM1NiBDMTQuOTk3MTEwMiwxLjU0NTYxMDI2IDE0Ljk5Nzk5NSwxLjU1NTMzNzM4IDE0Ljk5ODY0NTUsMS41NjUwNzcyMyBDMTQuOTk5NTQ4MiwxLjU3ODQ4NDUyIDE1LDEuNTkyMDMyNTIgMTUsMS42MDU2ODYwMyBMMTUsNS4yMzk4MDIyMiBDMTUsNS41NzQzMTMzOCAxNC43Mjg4MjUxLDUuODQ1NDg4MjYgMTQuMzk0MzE0LDUuODQ1NDg4MjYgQzE0LjA1OTgwMjgsNS44NDU0ODgyNiAxMy43ODg2Mjc5LDUuNTc0MzEzMzggMTMuNzg4NjI3OSw1LjIzOTgwMjIyIEwxMy43ODgsMy4wNjcgTDkuODE4NzkxOTIsNy4wMzcwMjU1MyBDMTAuMDA2NzAwNiw3LjM1NDg2NDM5IDEwLjEyNDA3MTgsNy43MTkzNTAzIDEwLjE0OTM1ODQsOC4xMDg5MzYyOSBMMTAuMTU0NTExNyw4LjI2ODIzMjM5IEMxMC4xNTQ1MTE3LDkuNjA2Mjc3MDIgOS4wNjk4MTIyNSwxMC42OTA5NzY1IDcuNzMxNzY3NjEsMTAuNjkwOTc2NSBDNi4zOTM3MjI5OCwxMC42OTA5NzY1IDUuMzA5MDIzNDksOS42MDYyNzcwMiA1LjMwOTAyMzQ5LDguMjY4MjMyMzkgQzUuMzA5MDIzNDksNi45MzAxODc3NSA2LjM5MzcyMjk4LDUuODQ1NDg4MjYgNy43MzE3Njc2MSw1Ljg0NTQ4ODI2IEM4LjE4MTI2Njk4LDUuODQ1NDg4MjYgOC42MDIxNzUzNCw1Ljk2NzkwMDk0IDguOTYyOTc0NDcsNi4xODEyMDgwOCBMMTIuOTMyLDIuMjExIEwxMC43NjAxOTc4LDIuMjExMzcyMDYgQzEwLjQyNTY4NjYsMi4yMTEzNzIwNiAxMC4xNTQ1MTE3LDEuOTQwMTk3MTkgMTAuMTU0NTExNywxLjYwNTY4NjAzIEMxMC4xNTQ1MTE3LDEuMjcxMTc0ODcgMTAuNDI1Njg2NiwxIDEwLjc2MDE5NzgsMSBMMTQuMzk0MzE0LDEgTDE0LjM5NDMxNCwxIFoiIGlkPSLlvaLnirbnu5PlkIgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "f66d3126-2ef1-4cad-ba66-82539242843e",
                                                                      "data": {
                                                                        "basicEventCode": "PAGE_REDIRECT",
                                                                        "nodeName": "飞搭页面跳转",
                                                                        "nodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "de9e0b1c-98c7-4968-a78d-bed7b2c01cff"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "2a7758ab-6ba7-4ab8-828a-97cf33d958f7"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "f25a8911-dc92-4926-9080-aa7d5e713359"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "05ef9505-bd70-4579-8efc-1729f9c7a3b1"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 16
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jYYBHDPgMlA2B21qs4i7urk=",
                                                                "flowId": "319",
                                                                "flowCode": "PAGE_OPEN_SAVE_CLOSE_V2",
                                                                "flowName": "弹窗保存并关闭",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3junbqgkDQVHtfgflU8dgMFBM=",
                                                                    "id": "737",
                                                                    "nodeCode": "ROOT-PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jus0jdBkkj9oO0ndJGj5f7zA=",
                                                                    "id": "739",
                                                                    "nodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2",
                                                                    "nodeName": "保存",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_SAVE",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_SAVE_CLOSE_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juv0smcYJw/x+Txfh3KTulB4=",
                                                                    "id": "740",
                                                                    "nodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2",
                                                                    "nodeName": "弹窗关闭",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "PAGE_OPEN_CLOSE",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-PAGE_OPEN_SAVE_CLOSE_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jumgmRW358//q4b6ErEBYbP8=",
                                                                    "id": "741",
                                                                    "nodeCode": "END-PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_SAVE_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "4c033764-27ed-4a69-ba36-f116df2a48b9",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "1d93596b-d5a3-4d13-8deb-731eace92eae",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "f063b61d-8875-439e-af2d-79f7eea075ed",
                                                                        "port": "5435e9cd-d0c6-4962-8a8d-4e53a028c78e"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "1127602b-f231-46ba-b71a-5c1f46cef1f9",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "f063b61d-8875-439e-af2d-79f7eea075ed",
                                                                        "port": "cc08a18c-7955-4d40-b004-ab163427edae"
                                                                      },
                                                                      "target": {
                                                                        "cell": "27953ce9-71d7-42d2-9c94-51a6b12f39b5",
                                                                        "port": "f980ab21-815b-4b72-a3b0-b2ad021b77f2"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "53a53e0c-ad81-4d89-9e1b-fec38ea2a435",
                                                                      "shape": "edge",
                                                                      "zIndex": 0,
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "27953ce9-71d7-42d2-9c94-51a6b12f39b5",
                                                                        "port": "7a3bb360-e44c-48a0-b436-248ea3c629f4"
                                                                      },
                                                                      "target": {
                                                                        "cell": "2950d992-3dd9-46c3-a6a2-280c9c0b3d4e",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "1d93596b-d5a3-4d13-8deb-731eace92eae",
                                                                      "shape": "circle",
                                                                      "zIndex": 25,
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_SAVE_CLOSE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "start",
                                                                            "id": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "2950d992-3dd9-46c3-a6a2-280c9c0b3d4e",
                                                                      "shape": "circle",
                                                                      "zIndex": 25,
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 489
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeCode": "END-PAGE_OPEN_SAVE_CLOSE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "id": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 316
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "保存记录",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+YmFvY2h1bjE2PC90aXRsZT4KICAgIDxkZWZzPgogICAgICAgIDxsaW5lYXJHcmFkaWVudCB4MT0iNTAlIiB5MT0iMCUiIHgyPSI1MCUiIHkyPSIxMDAlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiM3OEUwQUMiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzFFRDI4OCIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLkuovku7bmtYEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLoioLngrkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMS4wMDAwMDAsIC0yMDYuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSLnvJbnu4QtMTflpIfku70tMjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyLjAwMDAwMCwgMTk4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9ImJhb2NodW4xNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCA4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGwtb3BhY2l0eT0iMC4wMSIgZmlsbD0iI0ZGRkZGRiIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTExLjUsMSBDMTEuNzc2MTQyNCwxIDEyLDEuMjIzODU3NjMgMTIsMS41IEwxMiw3LjAxOSBMMTEuNzkxNDE4NSw3LjAxODgzOTg2IEMxMS43NzQ2ODcyLDcuMDE0MjA1NzIgMTEuNzU3NTA0Miw3LjAxMDY1MDA4IDExLjczOTk1LDcuMDA4MjUyOTcgTDExLjY4NjI1MzksNy4wMDQ2MTcyOSBMOS4wNjE5NTE3MSw3LjAwNDYxNzI5IEM5LjAyNTUxOTA4LDcuMDA0NjE3MjkgOC45OTAyNDk2Niw3LjAwOTU3MTU4IDguOTU2Nzg3MTQsNy4wMTg4Mzk4NiBMOC45NTY3ODcxNCw3LjAxODgzOTg2IEw3Ljc4MjQwMDY1LDcuMDIwODMyMSBDNy4zNTAyOTI3LDcuMDIwODMyMSA3LDcuMzY5MjkzNzQgNyw3Ljc5OTE0Mjk1IEw3LDcuNzk5MTQyOTUgTDYuOTk5LDE1IEwyLjUsMTUgQzIuMjIzODU3NjMsMTUgMiwxNC43NzYxNDI0IDIsMTQuNSBMMiw3IEwyLDcgTDYuNSw3IEM3LjMyODQyNzEyLDcgOCw2LjMyODQyNzEyIDgsNS41IEw4LDEgTDExLjUsMSBaIE0xMS42NDQ2MzcxLDggQzExLjY3Mjk4MTEsOCAxMS43MDA0MjAxLDguMDAzODU0MzYgMTEuNzI2NDUzNSw4LjAxMTA2NDk0IEwxMi4wOTMzMTMxLDguMDEyNjE0ODcgTDE0Ljk5ODgwMzcsMTAuOTM3OTk4NCBMMTQuOTk4ODAzNywxNC4zNzA1MTAzIEMxNC45OTg4MDM3LDE0LjcwNDkyNjQgMTQuNzI2MjgxNCwxNC45NzYwMjQyIDE0LjM5MDEwODEsMTQuOTc2MDI0MiBMOC42MDc0OTkzOCwxNC45NzYwMjQyIEM4LjI3MTMyNjA1LDE0Ljk3NjAyNDIgNy45OTg4MDM3MywxNC43MDQ5MjY0IDcuOTk4ODAzNzMsMTQuMzcwNTEwMyBMNy45OTg4MDM3Myw4LjYxODEyODcyIEM3Ljk5ODgwMzczLDguMjgzNzEyNjYgOC4yNzEzMjYwNSw4LjAxMjYxNDg3IDguNjA3NDk5MzgsOC4wMTI2MTQ4NyBMOS41MjExNTM5OCw4LjAxMTA2NDk0IEM5LjU0NzE4NzMxLDguMDAzODU0MzYgOS41NzQ2MjYzNyw4IDkuNjAyOTcwMzksOCBMMTEuNjQ0NjM3MSw4IFogTTEyLjc4NTk0MTQsMTMuMjU5MTQ3NyBMMTAuMjExNjY2LDEzLjI1OTE0NzcgQzEwLjA0MzU3OTQsMTMuMjU5MTQ3NyA5LjkwNzMxODIyLDEzLjM5NDY5NjYgOS45MDczMTgyMiwxMy41NjE5MDQ2IEw5LjkwNzA2NDYsMTQuMzcwMDA1NyBMMTMuMDg5OTM0MiwxNC4zNzAwMDU3IEwxMy4wOTAyODkyLDEzLjU2MTkwNDYgQzEzLjA5MDI4OTIsMTMuMzk0Njk2NiAxMi45NTQwMjgxLDEzLjI1OTE0NzcgMTIuNzg1OTQxNCwxMy4yNTkxNDc3IFogTTExLjYzMDYwODIsOC42MTc2MjQxMSBMOS4xNjkyNzc3NCw4LjYxNzYyNDExIEM5LjAyNzI2MTY3LDguNjE3NTcwNzEgOC45MDgyOTM1Niw4LjcxNjI0MzE4IDguODc3MjAwOTYsOC44NDg3NzQ3NCBMOC44NjkzNDAwNyw4LjkxNzYyNDEyIEw4Ljg2OTU2OTM0LDEwLjAyMTEzNjQgQzguODY5NjY2MDksMTAuMTg2Nzk3NSA5LjAwMzk3MDU4LDEwLjMyMTA3NDEgOS4xNjk2MzE2NiwxMC4zMjExMzY0IEwxMS42MzExMDM2LDEwLjMyMTEzNjQgTDExLjYzMDYwODIsOC42MTc2MjQxMSBaIE0xMC45MTU0NzA0LDguODcwNDI2MTYgQzExLjA2NDg4MDgsOC44NzA0MjYxNiAxMS4xODkxNDUxLDguOTc3NTI2NTIgMTEuMjE0OTE0OCw5LjExODc2MjE1IEwxMS4yMTk4MTgyLDkuMTczMTgzMDkgTDExLjIxOTgxODIsOS43NTM0NjcyIEMxMS4yMTk4MTgyLDkuOTIwNjc1MjMgMTEuMDgzNTU3MSwxMC4wNTYyMjQxIDEwLjkxNTQ3MDQsMTAuMDU2MjI0MSBDMTAuNzY2MDYsMTAuMDU2MjI0MSAxMC42NDE3OTU3LDkuOTQ5MTIzNzYgMTAuNjE2MDI2LDkuODA3ODg4MTQgTDEwLjYxMTEyMjYsOS43NTM0NjcyIEwxMC42MTExMjI2LDkuMTczMTgzMDkgQzEwLjYxMTEyMjYsOS4wMDU5NzUwNiAxMC43NDczODM3LDguODcwNDI2MTYgMTAuOTE1NDcwNCw4Ljg3MDQyNjE2IFogTTcsMSBMNyw1LjUgQzcsNS43NzYxNDIzNyA2Ljc3NjE0MjM3LDYgNi41LDYgTDIsNiBMNywxIFoiIGlkPSLnn6nlvaItMiIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "f063b61d-8875-439e-af2d-79f7eea075ed",
                                                                      "data": {
                                                                        "basicEventCode": "SERVICE_SAVE",
                                                                        "nodeName": "保存记录",
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "5435e9cd-d0c6-4962-8a8d-4e53a028c78e"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "cc08a18c-7955-4d40-b004-ab163427edae"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "bac0813e-9ee6-4586-b998-7d8ba8e767b4"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "2e4b94ad-e364-4a41-8735-bd0f6fbec0fa"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 27
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 401
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "弹窗关闭",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+Z3VhbmJpMTY8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0YwODI4RCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjQ1MDYzIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTcxNC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0zMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA3MDYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZ3VhbmJpMTYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNC4xMjUsMiBDMTQuNjA3NjE3MiwyIDE1LDIuMzY3OTI4NiAxNSwyLjgyMzMzNjc0IEwxNSwyLjgyMzMzNjc0IEwxNS4wMDA5NTYxLDguMzU1MjU5MjcgQzE0LjI2Nzk4ODMsNy41MjQyMTA1NyAxMy4xOTUyMTIxLDcgMTIsNyBDOS43OTA4NjEsNyA4LDguNzkwODYxIDgsMTEgQzgsMTIuMTk1MjEyMSA4LjUyNDIxMDU3LDEzLjI2Nzk4ODMgOS4zNTUyNTkyNywxNC4wMDA5NTYxIEwxLjg3NSwxNCBDMS4zOTIzODI4MSwxNCAxLDEzLjYzMDc4NDkgMSwxMy4xNzY2NjMzIEwxLDEzLjE3NjY2MzMgTDEsMi44MjMzMzY3NCBDMSwyLjM2NzkyODYgMS4zOTIzODI4MSwyIDEuODc1LDIgTDEuODc1LDIgWiBNMTIsOCBDMTMuNjU2ODU0Miw4IDE1LDkuMzQzMTQ1NzUgMTUsMTEgQzE1LDEyLjY1Njg1NDIgMTMuNjU2ODU0MiwxNCAxMiwxNCBDMTAuMzQzMTQ1OCwxNCA5LDEyLjY1Njg1NDIgOSwxMSBDOSw5LjM0MzE0NTc1IDEwLjM0MzE0NTgsOCAxMiw4IFogTTEzLjQxNDIxMzYsOS41ODU3ODY0NCBDMTMuMjU4MDAzOCw5LjQyOTU3NjcyIDEzLjAwNDczNzksOS40Mjk1NzY3MiAxMi44NDg1MjgxLDkuNTg1Nzg2NDQgTDEyLjg0ODUyODEsOS41ODU3ODY0NCBMMTIuMDAwNzA3MSwxMC40MzM2MDc1IEwxMS4xNTE0NzE5LDkuNTg1Nzg2NDQgQzEwLjk5NTI2MjEsOS40Mjk1NzY3MiAxMC43NDE5OTYyLDkuNDI5NTc2NzIgMTAuNTg1Nzg2NCw5LjU4NTc4NjQ0IEMxMC40Mjk1NzY3LDkuNzQxOTk2MTUgMTAuNDI5NTc2Nyw5Ljk5NTI2MjE1IDEwLjU4NTc4NjQsMTAuMTUxNDcxOSBMMTAuNTg1Nzg2NCwxMC4xNTE0NzE5IEwxMS40MzQzMTQ2LDExIEwxMC41ODU3ODY0LDExLjg0ODUyODEgQzEwLjQyOTU3NjcsMTIuMDA0NzM3OSAxMC40Mjk1NzY3LDEyLjI1ODAwMzggMTAuNTg1Nzg2NCwxMi40MTQyMTM2IEMxMC43NDE5OTYyLDEyLjU3MDQyMzMgMTAuOTk1MjYyMSwxMi41NzA0MjMzIDExLjE1MTQ3MTksMTIuNDE0MjEzNiBMMTEuMTUxNDcxOSwxMi40MTQyMTM2IEwxMiwxMS41NjU2ODU0IEwxMi44NDg1MjgxLDEyLjQxNDIxMzYgQzEzLjAwNDczNzksMTIuNTcwNDIzMyAxMy4yNTgwMDM4LDEyLjU3MDQyMzMgMTMuNDE0MjEzNiwxMi40MTQyMTM2IEMxMy41NzA0MjMzLDEyLjI1ODAwMzggMTMuNTcwNDIzMywxMi4wMDQ3Mzc5IDEzLjQxNDIxMzYsMTEuODQ4NTI4MSBMMTMuNDE0MjEzNiwxMS44NDg1MjgxIEwxMi41NjYzOTI1LDEwLjk5OTI5MjkgTDEzLjQxNDIxMzYsMTAuMTUxNDcxOSBDMTMuNTcwNDIzMyw5Ljk5NTI2MjE1IDEzLjU3MDQyMzMsOS43NDE5OTYxNSAxMy40MTQyMTM2LDkuNTg1Nzg2NDQgWiBNMTIuNSw1IEwyLjUsNSBDMi4yMjM4NTc2Myw1IDIsNS4yMjM4NTc2MyAyLDUuNSBDMiw1Ljc3NjE0MjM3IDIuMjIzODU3NjMsNiAyLjUsNiBMMi41LDYgTDEyLjUsNiBDMTIuNzc2MTQyNCw2IDEzLDUuNzc2MTQyMzcgMTMsNS41IEMxMyw1LjIyMzg1NzYzIDEyLjc3NjE0MjQsNSAxMi41LDUgTDEyLjUsNSBaIE02LjUsMyBDNi4zNjI1LDMgNi4yMzc1LDMuMDU2MjUgNi4xNDY4NzUsMy4xNDY4NzUgQzYuMDU2MjUsMy4yMzc1IDYsMy4zNjI1IDYsMy41IEM2LDMuNzc2NTYyNSA2LjIyMzQzNzUsNCA2LjUsNCBDNi42Mzc1LDQgNi43NjI1LDMuOTQzNzUgNi44NTMxMjUsMy44NTMxMjUgQzYuOTQzNzUsMy43NjI1IDcsMy42Mzc1IDcsMy41IEM3LDMuMzYyNSA2Ljk0Mzc1LDMuMjM3NSA2Ljg1MzEyNSwzLjE0Njg3NSBDNi43NjI1LDMuMDU2MjUgNi42Mzc1LDMgNi41LDMgWiBNNC41LDMgQzQuMzYyNSwzIDQuMjM3NSwzLjA1NjI1IDQuMTQ2ODc1LDMuMTQ2ODc1IEM0LjA1NjI1LDMuMjM3NSA0LDMuMzYyNSA0LDMuNSBDNCwzLjc3NjU2MjUgNC4yMjM0Mzc1LDQgNC41LDQgQzQuNjM3NSw0IDQuNzYyNSwzLjk0Mzc1IDQuODUzMTI1LDMuODUzMTI1IEM0Ljk0Mzc1LDMuNzYyNSA1LDMuNjM3NSA1LDMuNSBDNSwzLjM2MjUgNC45NDM3NSwzLjIzNzUgNC44NTMxMjUsMy4xNDY4NzUgQzQuNzYyNSwzLjA1NjI1IDQuNjM3NSwzIDQuNSwzIFogTTIuNSwzIEMyLjM2MjUsMyAyLjIzNzUsMy4wNTYyNSAyLjE0Njg3NSwzLjE0Njg3NSBDMi4wNTYyNSwzLjIzNzUgMiwzLjM2MjUgMiwzLjUgQzIsMy43NzY1NjI1IDIuMjIzNDM3NSw0IDIuNSw0IEMyLjYzNzUsNCAyLjc2MjUsMy45NDM3NSAyLjg1MzEyNSwzLjg1MzEyNSBDMi45NDM3NSwzLjc2MjUgMywzLjYzNzUgMywzLjUgQzMsMy4zNjI1IDIuOTQzNzUsMy4yMzc1IDIuODUzMTI1LDMuMTQ2ODc1IEMyLjc2MjUsMy4wNTYyNSAyLjYzNzUsMyAyLjUsMyBaIiBpZD0i5b2i54q257uT5ZCIIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "27953ce9-71d7-42d2-9c94-51a6b12f39b5",
                                                                      "data": {
                                                                        "basicEventCode": "PAGE_OPEN_CLOSE",
                                                                        "nodeName": "弹窗关闭",
                                                                        "nodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "f980ab21-815b-4b72-a3b0-b2ad021b77f2"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "7a3bb360-e44c-48a0-b436-248ea3c629f4"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "04cca866-dec8-44a9-9314-366d869b0691"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "bba6aa34-e072-4702-82d6-f173fd740e97"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 28
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jcwEsuer+FYugG7ribBfhu4=",
                                                                "flowId": "320",
                                                                "flowCode": "PAGE_REDIRECT_V2",
                                                                "flowName": "低代码页面跳转",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "PAGE_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juuCED/dekkyIBkZXN0UPSfw=",
                                                                    "id": "711",
                                                                    "nodeCode": "ROOT-PAGE_REDIRECT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_REDIRECT-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juhvozF+8dgq8n/z8Gjm3GY4=",
                                                                    "id": "712",
                                                                    "nodeCode": "PAGE_REDIRECT-1_V2",
                                                                    "nodeName": "低代码页面跳转",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "PAGE_REDIRECT",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-PAGE_REDIRECT_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-PAGE_REDIRECT_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jupc5Fy2ciPlL21JFCnhXxtM=",
                                                                    "id": "713",
                                                                    "nodeCode": "END-PAGE_REDIRECT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_REDIRECT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "4860ae2a-701e-4edd-ac8e-2660b11f39a4",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "44abc1c2-b784-4693-9874-0dc9e45e180b",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "8f925134-e5ed-4dd9-b98e-e751b4150810",
                                                                        "port": "20b4ad5c-963e-4342-8f0c-bf3b39bf9bc4"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "31b6d84a-ffd2-4714-b11d-a3d24b5f1961",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "8f925134-e5ed-4dd9-b98e-e751b4150810",
                                                                        "port": "a79f14bd-175b-4dc5-9e86-f8415cae5c54"
                                                                      },
                                                                      "target": {
                                                                        "cell": "cdb662c9-1a29-4bd6-b9d0-b57c332149c8",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "44abc1c2-b784-4693-9874-0dc9e45e180b",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-PAGE_REDIRECT_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 17
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 327
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "cdb662c9-1a29-4bd6-b9d0-b57c332149c8",
                                                                      "data": {
                                                                        "nodeCode": "END-PAGE_REDIRECT_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 17
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 652,
                                                                        "y": 233
                                                                      },
                                                                      "size": {
                                                                        "width": 112,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "飞搭页面跳转",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZmVpZGE8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0YwODI4RCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjQ1MDYzIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTU1NC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0yNiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA1NDYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZmVpZGEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LjczMTc2NzYxLDEuNTM2NDY0NzcgQzguMTA0NTA4NjIsMS41MzY0NjQ3NyA4LjQwNjY3NDkxLDEuODM4NjMxMDYgOC40MDY2NzQ5MSwyLjIxMTM3MjA2IEM4LjQwNjY3NDkxLDIuNTg0MTEzMDcgOC4xMDQ1MDg2MiwyLjg4NjI3OTM2IDcuNzMxNzY3NjEsMi44ODYyNzkzNiBDNC43NTkzOTcwMywyLjg4NjI3OTM2IDIuMzQ5ODE0NTksNS4yOTU4NjE4IDIuMzQ5ODE0NTksOC4yNjgyMzIzOSBDMi4zNDk4MTQ1OSwxMS4yNDA2MDMgNC43NTkzOTcwMywxMy42NTAxODU0IDcuNzMxNzY3NjEsMTMuNjUwMTg1NCBDMTAuNzA0MTM4MiwxMy42NTAxODU0IDEzLjExMzcyMDYsMTEuMjQwNjAzIDEzLjExMzcyMDYsOC4yNjgyMzIzOSBDMTMuMTEzNzIwNiw3Ljg5NTQ5MTM4IDEzLjQxNTg4NjksNy41OTMzMjUwOSAxMy43ODg2Mjc5LDcuNTkzMzI1MDkgQzE0LjE2MTM2ODksNy41OTMzMjUwOSAxNC40NjM1MzUyLDcuODk1NDkxMzggMTQuNDYzNTM1Miw4LjI2ODIzMjM5IEMxNC40NjM1MzUyLDExLjk4NjA4NSAxMS40NDk2MjAyLDE1IDcuNzMxNzY3NjEsMTUgQzQuMDEzOTE1MDIsMTUgMSwxMS45ODYwODUgMSw4LjI2ODIzMjM5IEMxLDQuNTUwMzc5NzkgNC4wMTM5MTUwMiwxLjUzNjQ2NDc3IDcuNzMxNzY3NjEsMS41MzY0NjQ3NyBaIE0xNC4zOTQzMTQsMSBMMTQuNDIyODk5MiwxLjAwMDY3MDczIEMxNC40MzYzMjAyLDEuMDAxMzAwOTMgMTQuNDQ5NzI0MSwxLjAwMjM3NTIxIDE0LjQ2MzA4NzIsMS4wMDM4OTM1OCBMMTQuMzk0MzE0LDEgQzE0LjQ0MDM1NDIsMSAxNC40ODUxOTQ3LDEuMDA1MTM2OTMgMTQuNTI4MjkzNCwxLjAxNDg2ODkgQzE0LjUzOTkwMTIsMS4wMTc1NDE4NiAxNC41NTE1NzI3LDEuMDIwNTQxNzQgMTQuNTYzMTYzOCwxLjAyMzg5NDQ1IEMxNC41ODI3Njc3LDEuMDI5NTMwMSAxNC42MDE4ODMsMS4wMzYxNDQzIDE0LjYyMDUzODEsMS4wNDM2NjAzNyBDMTQuNjMzNDU3MSwxLjA0ODg0NDY2IDE0LjY0NjczNjksMS4wNTQ3MzEwMSAxNC42NTk4MzQyLDEuMDYxMTE3OTQgQzE0LjY4MzMzMzUsMS4wNzI2NDQzNSAxNC43MDU3MDksMS4wODU0MzgxNCAxNC43MjcxMzQ5LDEuMDk5NTU1OSBDMTQuNzMxNzAzMywxLjEwMjUwMjU4IDE0LjczNjI3OCwxLjEwNTYwNzUxIDE0Ljc0MDgxOSwxLjEwODc4MTkxIEMxNC44MjQ3NjM3LDEuMTY3NDUzMDggMTQuODkzMjcxOCwxLjI0Njk5MTg2IDE0LjkzODcwOSwxLjMzOTg3NTIgQzE0Ljk0NTI2OSwxLjM1MzI2MzA3IDE0Ljk1MTE1NTMsMS4zNjY1NDI4OSAxNC45NTY1NDExLDEuMzc5OTc2NjUgQzE0Ljk2Mzg1NTcsMS4zOTgxMTY5NSAxNC45NzA0Njk5LDEuNDE3MjMyMjggMTQuOTc2MTI4MiwxLjQzNjc1Mzg0IEMxNC45Nzk0NTgzLDEuNDQ4NDI3MyAxNC45ODI0NTgxLDEuNDYwMDk4ODIgMTQuOTg1MTA1MiwxLjQ3MTgzMzg3IEMxNC45ODk4ODQ2LDEuNDkyNzU3NzYgMTQuOTkzNTQxOCwxLjUxNDIyNDQ3IDE0Ljk5NjAzOTYsMS41MzYwNDM1NiBDMTQuOTk3MTEwMiwxLjU0NTYxMDI2IDE0Ljk5Nzk5NSwxLjU1NTMzNzM4IDE0Ljk5ODY0NTUsMS41NjUwNzcyMyBDMTQuOTk5NTQ4MiwxLjU3ODQ4NDUyIDE1LDEuNTkyMDMyNTIgMTUsMS42MDU2ODYwMyBMMTUsNS4yMzk4MDIyMiBDMTUsNS41NzQzMTMzOCAxNC43Mjg4MjUxLDUuODQ1NDg4MjYgMTQuMzk0MzE0LDUuODQ1NDg4MjYgQzE0LjA1OTgwMjgsNS44NDU0ODgyNiAxMy43ODg2Mjc5LDUuNTc0MzEzMzggMTMuNzg4NjI3OSw1LjIzOTgwMjIyIEwxMy43ODgsMy4wNjcgTDkuODE4NzkxOTIsNy4wMzcwMjU1MyBDMTAuMDA2NzAwNiw3LjM1NDg2NDM5IDEwLjEyNDA3MTgsNy43MTkzNTAzIDEwLjE0OTM1ODQsOC4xMDg5MzYyOSBMMTAuMTU0NTExNyw4LjI2ODIzMjM5IEMxMC4xNTQ1MTE3LDkuNjA2Mjc3MDIgOS4wNjk4MTIyNSwxMC42OTA5NzY1IDcuNzMxNzY3NjEsMTAuNjkwOTc2NSBDNi4zOTM3MjI5OCwxMC42OTA5NzY1IDUuMzA5MDIzNDksOS42MDYyNzcwMiA1LjMwOTAyMzQ5LDguMjY4MjMyMzkgQzUuMzA5MDIzNDksNi45MzAxODc3NSA2LjM5MzcyMjk4LDUuODQ1NDg4MjYgNy43MzE3Njc2MSw1Ljg0NTQ4ODI2IEM4LjE4MTI2Njk4LDUuODQ1NDg4MjYgOC42MDIxNzUzNCw1Ljk2NzkwMDk0IDguOTYyOTc0NDcsNi4xODEyMDgwOCBMMTIuOTMyLDIuMjExIEwxMC43NjAxOTc4LDIuMjExMzcyMDYgQzEwLjQyNTY4NjYsMi4yMTEzNzIwNiAxMC4xNTQ1MTE3LDEuOTQwMTk3MTkgMTAuMTU0NTExNywxLjYwNTY4NjAzIEMxMC4xNTQ1MTE3LDEuMjcxMTc0ODcgMTAuNDI1Njg2NiwxIDEwLjc2MDE5NzgsMSBMMTQuMzk0MzE0LDEgTDE0LjM5NDMxNCwxIFoiIGlkPSLlvaLnirbnu5PlkIgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "8f925134-e5ed-4dd9-b98e-e751b4150810",
                                                                      "data": {
                                                                        "basicEventCode": "PAGE_REDIRECT",
                                                                        "nodeName": "飞搭页面跳转",
                                                                        "nodeCode": "PAGE_REDIRECT-1_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "20b4ad5c-963e-4342-8f0c-bf3b39bf9bc4"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "a79f14bd-175b-4dc5-9e86-f8415cae5c54"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "0080fc33-bd3a-45ff-bea8-f6cc4707340c"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "2bc1533d-cfa0-426e-8616-7d6b1a4f0d94"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 18
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jUsjik6FEEDM8PhWYHfYdzY=",
                                                                "flowId": "321",
                                                                "flowCode": "OUT_PAGE_REDIRECT_V2",
                                                                "flowName": "平台页面跳转",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "PAGE_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3junWIHzc7B6gYn7E2qS9IYFc=",
                                                                    "id": "714",
                                                                    "nodeCode": "ROOT-OUT_PAGE_REDIRECT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "OUT_PAGE_REDIRECT-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "OUT_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juiNNQLZc69zsxSDv9l1+U/8=",
                                                                    "id": "715",
                                                                    "nodeCode": "OUT_PAGE_REDIRECT-1_V2",
                                                                    "nodeName": "平台页面跳转",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "OUT_PAGE_REDIRECT",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-OUT_PAGE_REDIRECT_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-OUT_PAGE_REDIRECT_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "OUT_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jumB9gPUipVyXl7UeI0VfT+E=",
                                                                    "id": "716",
                                                                    "nodeCode": "END-OUT_PAGE_REDIRECT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "OUT_PAGE_REDIRECT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "OUT_PAGE_REDIRECT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "8a596b13-c8a3-43b3-bbd1-de643eb7f4b5",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "c9bd3a7c-32e5-4cf3-addc-2d6162dc64eb",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "354508b9-0ed7-45c1-84be-554ba14ee308",
                                                                        "port": "5c30d14d-cb85-4da9-9a0c-35291a26e8cb"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "13961913-f157-4b84-bf21-c7ad411796a2",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "354508b9-0ed7-45c1-84be-554ba14ee308",
                                                                        "port": "6577afb4-9967-438b-abff-da6327b9e760"
                                                                      },
                                                                      "target": {
                                                                        "cell": "3c9dea6b-9828-43e8-91ed-2d80d98d2d49",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "c9bd3a7c-32e5-4cf3-addc-2d6162dc64eb",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-OUT_PAGE_REDIRECT_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 19
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 327
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "3c9dea6b-9828-43e8-91ed-2d80d98d2d49",
                                                                      "data": {
                                                                        "nodeCode": "END-OUT_PAGE_REDIRECT_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 19
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 648,
                                                                        "y": 227
                                                                      },
                                                                      "size": {
                                                                        "width": 130,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "HZERO页面跳转",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+aHplcm90aWFvemh1YW4xNjwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjUwJSIgeTE9IjAlIiB4Mj0iNTAlIiB5Mj0iMTAwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjNzhFMEFDIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMxRUQyODgiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5LqL5Lu25rWBIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i6IqC54K5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEuMDAwMDAwLCAtNTk0LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0i57yW57uELTE35aSH5Lu9LTI3IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMi4wMDAwMDAsIDU4Ni4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJoemVyb3RpYW96aHVhbjE2IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS4wMDAwMDAsIDguMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgaWQ9IuefqeW9oiIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJub256ZXJvIiBvcGFjaXR5PSIwLjAxIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjwvcmVjdD4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTQuMTMwNDY4OCw2LjU5NDUzMTI1IEwxMS42NjQwNjI1LDkuMDU3MjkxNjcgQzExLjAyNDIxODgsOS42OTcxMzU0MiA5Ljk4NTE1NjI1LDkuNjk3MTM1NDIgOS4zNDUzMTI1LDkuMDU3MjkxNjcgTDguNjUwNzgxMjUsOC4zNjI3NjA0MiBMMTAuNzM2MTk3OSw2LjI3NzM0Mzc1IEMxMC45OTE0MDYzLDYuMDE4NDg5NTggMTAuOTkxNDA2Myw1LjYwNDY4NzUgMTAuNzM2MTk3OSw1LjM0OTQ3OTE3IEMxMC40ODA5ODk2LDUuMDk0MjcwODMgMTAuMDYzNTQxNyw1LjA5NDI3MDgzIDkuODA4MzMzMzMsNS4zNDk0NzkxNyBMNy43MjEwOTM3NSw3LjQzNDg5NTgzIEw3LjAyNjU2MjUsNi43NDAzNjQ1OCBDNi4zODY3MTg3NSw2LjEwMDUyMDgzIDYuMzg2NzE4NzUsNS4wNjE0NTgzMyA3LjAyNjU2MjUsNC40MjE2MTQ1OCBMOS40ODkzMjI5MiwxLjk1NTIwODMzIEMxMC4xMzI4MTI1LDEuMzE1MzY0NTggMTEuMTY4MjI5MiwxLjMxNTM2NDU4IDExLjgwODA3MjksMS45NTUyMDgzMyBMMTQuMTMwNDY4OCw0LjI3NzYwNDE3IEMxNC43NzAzMTI1LDQuOTE1NjI1IDE0Ljc3MDMxMjUsNS45NTEwNDE2NyAxNC4xMzA0Njg4LDYuNTk0NTMxMjUgWiBNOC40MTc0NDc5MiwxMi4zMDU3MjkyIEw1Ljk1Mjg2NDU4LDE0Ljc3MjEzNTQgQzUuMzA5Mzc1LDE1LjQxMTk3OTIgNC4yNzM5NTgzMywxNS40MTE5NzkyIDMuNjM0MTE0NTgsMTQuNzcyMTM1NCBMMS4zMTE3MTg3NSwxMi40NDk3Mzk2IEMwLjY3MTg3NSwxMS44MDk4OTU4IDAuNjcxODc1LDEwLjc3MjY1NjMgMS4zMTE3MTg3NSwxMC4xMzA5ODk2IEwzLjc3ODEyNSw3LjY2ODIyOTE3IEM0LjQxNzk2ODc1LDcuMDI4Mzg1NDIgNS40NTcwMzEyNSw3LjAyODM4NTQyIDYuMDk2ODc1LDcuNjY4MjI5MTcgTDYuNzkxNDA2MjUsOC4zNjI3NjA0MiBMNC43MDU5ODk1OCwxMC40NDgxNzcxIEM0LjQ1MDc4MTI1LDEwLjcwNzAzMTMgNC40NTA3ODEyNSwxMS4xMjA4MzMzIDQuNzA1OTg5NTgsMTEuMzc2MDQxNyBDNC44MzM1OTM3NSwxMS41MDM2NDU4IDUuMDAxMzAyMDgsMTEuNTY5MjcwOCA1LjE2OTAxMDQyLDExLjU2OTI3MDggQzUuMzM2NzE4NzUsMTEuNTY5MjcwOCA1LjUwNjI1LDExLjUwMzY0NTggNS42MzU2NzcwOCwxMS4zNzYwNDE3IEw3LjcyMTA5Mzc1LDkuMjg4ODAyMDggTDguNDE1NjI1LDkuOTg1MTU2MjUgQzkuMDU3MjkxNjcsMTAuNjI2ODIyOSA5LjA1NzI5MTY3LDExLjY2NTg4NTQgOC40MTc0NDc5MiwxMi4zMDU3MjkyIFoiIGlkPSLlvaLnirYiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "354508b9-0ed7-45c1-84be-554ba14ee308",
                                                                      "data": {
                                                                        "basicEventCode": "OUT_PAGE_REDIRECT",
                                                                        "nodeName": "HZERO页面跳转",
                                                                        "nodeCode": "OUT_PAGE_REDIRECT-1_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "5c30d14d-cb85-4da9-9a0c-35291a26e8cb"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "6577afb4-9967-438b-abff-da6327b9e760"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "68d160f3-fe54-4612-bae0-b802fdbbead8"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "7599a094-05a3-47db-a975-2587d1b5dac0"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 20
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jZBUc0gWlMyBx95Q+5uL/hU=",
                                                                "flowId": "322",
                                                                "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                "flowName": "页面弹窗",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "PAGE_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jusf+49NBTZ7MlR4iIh8SYGI=",
                                                                    "id": "710",
                                                                    "nodeCode": "END-PAGE_OPEN_MODAL_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_MODAL-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jukFCJUVypiaqPVRu8F+4CP8=",
                                                                    "id": "708",
                                                                    "nodeCode": "ROOT-PAGE_OPEN_MODAL_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juh2jEK/sDwcLm3fc/EYdFUE=",
                                                                    "id": "709",
                                                                    "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                                                    "nodeName": "页面弹窗",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "PAGE_OPEN_MODAL",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_MODAL_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-PAGE_OPEN_MODAL_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": [
                                                                      {
                                                                        "objectVersionNumber": 1,
                                                                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jugCv1ywZ38qdxrw2P9COZNc=",
                                                                        "id": "101",
                                                                        "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                                                        "paramCode": "FlowParamInst-cf5d5ee0-724c-479b-a09d-7eeda9e57879",
                                                                        "paramType": "Form-targetInfo",
                                                                        "paramKey": "modalType",
                                                                        "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                        "paramValue": "normal",
                                                                        "tenantId": "0"
                                                                      },
                                                                      {
                                                                        "objectVersionNumber": 1,
                                                                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jugskQOU8/iAIb+pOXyzy43Q=",
                                                                        "id": "102",
                                                                        "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                                                        "paramCode": "FlowParamInst-6ea4964c-577c-41c7-a948-830c6a450899",
                                                                        "paramType": "Form-targetInfo",
                                                                        "paramKey": "modalWidth",
                                                                        "flowCode": "PAGE_OPEN_MODAL_V2",
                                                                        "paramValue": "800",
                                                                        "tenantId": "0"
                                                                      }
                                                                    ]
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "345cd89b-e8b4-4d6d-865a-0750973dd5bd",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "946db797-fccb-455e-aa21-5bfd93daee4d",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "fb6d1179-62dc-4c5a-a0ed-96ace2892886",
                                                                        "port": "2ec31b49-6ad9-4f90-b71d-c6e41b5d3f33"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "fe45de5b-33a7-4e48-88f9-fbf3a6909f3b",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "fb6d1179-62dc-4c5a-a0ed-96ace2892886",
                                                                        "port": "b034ecb3-9564-4ffc-8d1d-5724d2c8420f"
                                                                      },
                                                                      "target": {
                                                                        "cell": "ad4e5c4c-4322-46e9-85eb-7494980df2df",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "946db797-fccb-455e-aa21-5bfd93daee4d",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_MODAL_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 21
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 360
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "ad4e5c4c-4322-46e9-85eb-7494980df2df",
                                                                      "data": {
                                                                        "nodeCode": "END-PAGE_OPEN_MODAL_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 21
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 240
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "页面弹窗",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+dGFuY2h1YW5nMTY8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0Y5Q0Q4NSIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjZCNzREIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTYzNC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0zMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA2MjYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0idGFuY2h1YW5nMTYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNC4xMjUsMiBDMTQuNjA3NjE3MiwyIDE1LDIuMzY3OTI4NiAxNSwyLjgyMzMzNjc0IEwxNSwyLjgyMzMzNjc0IEwxNSwxMy4xNzY2NjMzIEMxNSwxMy42MzA3ODQ5IDE0LjYwNzYxNzIsMTQgMTQuMTI1LDE0IEwxNC4xMjUsMTQgTDEuODc1LDE0IEMxLjM5MjM4MjgxLDE0IDEsMTMuNjMwNzg0OSAxLDEzLjE3NjY2MzMgTDEsMTMuMTc2NjYzMyBMMSwyLjgyMzMzNjc0IEMxLDIuMzY3OTI4NiAxLjM5MjM4MjgxLDIgMS44NzUsMiBMMS44NzUsMiBaIE0xMy41LDUgTDIuNSw1IEMyLjIyMzg1NzYzLDUgMiw1LjIyMzg1NzYzIDIsNS41IEMyLDUuNzc2MTQyMzcgMi4yMjM4NTc2Myw2IDIuNSw2IEwyLjUsNiBMMTMuNSw2IEMxMy43NzYxNDI0LDYgMTQsNS43NzYxNDIzNyAxNCw1LjUgQzE0LDUuMjIzODU3NjMgMTMuNzc2MTQyNCw1IDEzLjUsNSBMMTMuNSw1IFogTTYuNSwzIEM2LjM2MjUsMyA2LjIzNzUsMy4wNTYyNSA2LjE0Njg3NSwzLjE0Njg3NSBDNi4wNTYyNSwzLjIzNzUgNiwzLjM2MjUgNiwzLjUgQzYsMy43NzY1NjI1IDYuMjIzNDM3NSw0IDYuNSw0IEM2LjYzNzUsNCA2Ljc2MjUsMy45NDM3NSA2Ljg1MzEyNSwzLjg1MzEyNSBDNi45NDM3NSwzLjc2MjUgNywzLjYzNzUgNywzLjUgQzcsMy4zNjI1IDYuOTQzNzUsMy4yMzc1IDYuODUzMTI1LDMuMTQ2ODc1IEM2Ljc2MjUsMy4wNTYyNSA2LjYzNzUsMyA2LjUsMyBaIE00LjUsMyBDNC4zNjI1LDMgNC4yMzc1LDMuMDU2MjUgNC4xNDY4NzUsMy4xNDY4NzUgQzQuMDU2MjUsMy4yMzc1IDQsMy4zNjI1IDQsMy41IEM0LDMuNzc2NTYyNSA0LjIyMzQzNzUsNCA0LjUsNCBDNC42Mzc1LDQgNC43NjI1LDMuOTQzNzUgNC44NTMxMjUsMy44NTMxMjUgQzQuOTQzNzUsMy43NjI1IDUsMy42Mzc1IDUsMy41IEM1LDMuMzYyNSA0Ljk0Mzc1LDMuMjM3NSA0Ljg1MzEyNSwzLjE0Njg3NSBDNC43NjI1LDMuMDU2MjUgNC42Mzc1LDMgNC41LDMgWiBNMi41LDMgQzIuMzYyNSwzIDIuMjM3NSwzLjA1NjI1IDIuMTQ2ODc1LDMuMTQ2ODc1IEMyLjA1NjI1LDMuMjM3NSAyLDMuMzYyNSAyLDMuNSBDMiwzLjc3NjU2MjUgMi4yMjM0Mzc1LDQgMi41LDQgQzIuNjM3NSw0IDIuNzYyNSwzLjk0Mzc1IDIuODUzMTI1LDMuODUzMTI1IEMyLjk0Mzc1LDMuNzYyNSAzLDMuNjM3NSAzLDMuNSBDMywzLjM2MjUgMi45NDM3NSwzLjIzNzUgMi44NTMxMjUsMy4xNDY4NzUgQzIuNzYyNSwzLjA1NjI1IDIuNjM3NSwzIDIuNSwzIFoiIGlkPSLlvaLnirbnu5PlkIgiIGZpbGw9InVybCgjbGluZWFyR3JhZGllbnQtMSkiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "fb6d1179-62dc-4c5a-a0ed-96ace2892886",
                                                                      "data": {
                                                                        "basicEventCode": "PAGE_OPEN_MODAL",
                                                                        "nodeName": "页面弹窗",
                                                                        "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "2ec31b49-6ad9-4f90-b71d-c6e41b5d3f33"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "b034ecb3-9564-4ffc-8d1d-5724d2c8420f"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "52e72e26-1329-4f0c-8f35-a31832725cbc"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "d49991a9-0321-479a-9677-92c58349ee95"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 22
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-01-15 15:09:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-01-15 15:09:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jZyTzIocXHXbbtGPmPWp/rs=",
                                                                "flowId": "323",
                                                                "flowCode": "PAGE_OPEN_CLOSE_V2",
                                                                "flowName": "弹窗关闭",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "PAGE_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juqgVskVJQNA7+q2gqo8V7o0=",
                                                                    "id": "717",
                                                                    "nodeCode": "ROOT-PAGE_OPEN_CLOSE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_CLOSE-1_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jut5t1J0xIN2VgmFkoH+pYgY=",
                                                                    "id": "718",
                                                                    "nodeCode": "PAGE_OPEN_CLOSE-1_V2",
                                                                    "nodeName": "页面弹窗关闭",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "PAGE_OPEN_CLOSE",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_CLOSE_V2"
                                                                      }
                                                                    ],
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-PAGE_OPEN_CLOSE_V2",
                                                                        "conditionResult": true
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juiWdUPGQSjztRLmk1yFJlNs=",
                                                                    "id": "719",
                                                                    "nodeCode": "END-PAGE_OPEN_CLOSE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "parentsNodeCode": [
                                                                      {
                                                                        "nodeCode": "PAGE_OPEN_CLOSE-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "PAGE_OPEN_CLOSE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "7f4ce1cf-3a50-4fb9-b913-1df60b2a1469",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "19e1f4df-24de-4086-89cd-fc918b203539",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "e7d18219-b308-4060-81bf-e1e0c990bb82",
                                                                        "port": "ce665c72-af10-4617-9adb-da053173e0b9"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "id": "12bb7763-4d91-484f-b627-9115dc80cd9e",
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "e7d18219-b308-4060-81bf-e1e0c990bb82",
                                                                        "port": "47f5a5e6-966e-46c6-ad31-f68548eaac9d"
                                                                      },
                                                                      "target": {
                                                                        "cell": "cb857ad4-e91f-48d3-a4c4-ea6d00fb6a79",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "19e1f4df-24de-4086-89cd-fc918b203539",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-PAGE_OPEN_CLOSE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 23
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 380
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "cb857ad4-e91f-48d3-a4c4-ea6d00fb6a79",
                                                                      "data": {
                                                                        "nodeCode": "END-PAGE_OPEN_CLOSE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 23
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 260
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "弹窗关闭",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+Z3VhbmJpMTY8L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0YwODI4RCIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjQ1MDYzIiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPC9kZWZzPgogICAgPGcgaWQ9IuS6i+S7tua1gSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IuiKgueCuSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMxLjAwMDAwMCwgLTcxNC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9Iue8lue7hC0xN+Wkh+S7vS0zMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIuMDAwMDAwLCA3MDYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iZ3VhbmJpMTYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5LjAwMDAwMCwgOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCBpZD0i55+p5b2iIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9IjAuMDEiIHg9IjAiIHk9IjAiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PC9yZWN0PgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNC4xMjUsMiBDMTQuNjA3NjE3MiwyIDE1LDIuMzY3OTI4NiAxNSwyLjgyMzMzNjc0IEwxNSwyLjgyMzMzNjc0IEwxNS4wMDA5NTYxLDguMzU1MjU5MjcgQzE0LjI2Nzk4ODMsNy41MjQyMTA1NyAxMy4xOTUyMTIxLDcgMTIsNyBDOS43OTA4NjEsNyA4LDguNzkwODYxIDgsMTEgQzgsMTIuMTk1MjEyMSA4LjUyNDIxMDU3LDEzLjI2Nzk4ODMgOS4zNTUyNTkyNywxNC4wMDA5NTYxIEwxLjg3NSwxNCBDMS4zOTIzODI4MSwxNCAxLDEzLjYzMDc4NDkgMSwxMy4xNzY2NjMzIEwxLDEzLjE3NjY2MzMgTDEsMi44MjMzMzY3NCBDMSwyLjM2NzkyODYgMS4zOTIzODI4MSwyIDEuODc1LDIgTDEuODc1LDIgWiBNMTIsOCBDMTMuNjU2ODU0Miw4IDE1LDkuMzQzMTQ1NzUgMTUsMTEgQzE1LDEyLjY1Njg1NDIgMTMuNjU2ODU0MiwxNCAxMiwxNCBDMTAuMzQzMTQ1OCwxNCA5LDEyLjY1Njg1NDIgOSwxMSBDOSw5LjM0MzE0NTc1IDEwLjM0MzE0NTgsOCAxMiw4IFogTTEzLjQxNDIxMzYsOS41ODU3ODY0NCBDMTMuMjU4MDAzOCw5LjQyOTU3NjcyIDEzLjAwNDczNzksOS40Mjk1NzY3MiAxMi44NDg1MjgxLDkuNTg1Nzg2NDQgTDEyLjg0ODUyODEsOS41ODU3ODY0NCBMMTIuMDAwNzA3MSwxMC40MzM2MDc1IEwxMS4xNTE0NzE5LDkuNTg1Nzg2NDQgQzEwLjk5NTI2MjEsOS40Mjk1NzY3MiAxMC43NDE5OTYyLDkuNDI5NTc2NzIgMTAuNTg1Nzg2NCw5LjU4NTc4NjQ0IEMxMC40Mjk1NzY3LDkuNzQxOTk2MTUgMTAuNDI5NTc2Nyw5Ljk5NTI2MjE1IDEwLjU4NTc4NjQsMTAuMTUxNDcxOSBMMTAuNTg1Nzg2NCwxMC4xNTE0NzE5IEwxMS40MzQzMTQ2LDExIEwxMC41ODU3ODY0LDExLjg0ODUyODEgQzEwLjQyOTU3NjcsMTIuMDA0NzM3OSAxMC40Mjk1NzY3LDEyLjI1ODAwMzggMTAuNTg1Nzg2NCwxMi40MTQyMTM2IEMxMC43NDE5OTYyLDEyLjU3MDQyMzMgMTAuOTk1MjYyMSwxMi41NzA0MjMzIDExLjE1MTQ3MTksMTIuNDE0MjEzNiBMMTEuMTUxNDcxOSwxMi40MTQyMTM2IEwxMiwxMS41NjU2ODU0IEwxMi44NDg1MjgxLDEyLjQxNDIxMzYgQzEzLjAwNDczNzksMTIuNTcwNDIzMyAxMy4yNTgwMDM4LDEyLjU3MDQyMzMgMTMuNDE0MjEzNiwxMi40MTQyMTM2IEMxMy41NzA0MjMzLDEyLjI1ODAwMzggMTMuNTcwNDIzMywxMi4wMDQ3Mzc5IDEzLjQxNDIxMzYsMTEuODQ4NTI4MSBMMTMuNDE0MjEzNiwxMS44NDg1MjgxIEwxMi41NjYzOTI1LDEwLjk5OTI5MjkgTDEzLjQxNDIxMzYsMTAuMTUxNDcxOSBDMTMuNTcwNDIzMyw5Ljk5NTI2MjE1IDEzLjU3MDQyMzMsOS43NDE5OTYxNSAxMy40MTQyMTM2LDkuNTg1Nzg2NDQgWiBNMTIuNSw1IEwyLjUsNSBDMi4yMjM4NTc2Myw1IDIsNS4yMjM4NTc2MyAyLDUuNSBDMiw1Ljc3NjE0MjM3IDIuMjIzODU3NjMsNiAyLjUsNiBMMi41LDYgTDEyLjUsNiBDMTIuNzc2MTQyNCw2IDEzLDUuNzc2MTQyMzcgMTMsNS41IEMxMyw1LjIyMzg1NzYzIDEyLjc3NjE0MjQsNSAxMi41LDUgTDEyLjUsNSBaIE02LjUsMyBDNi4zNjI1LDMgNi4yMzc1LDMuMDU2MjUgNi4xNDY4NzUsMy4xNDY4NzUgQzYuMDU2MjUsMy4yMzc1IDYsMy4zNjI1IDYsMy41IEM2LDMuNzc2NTYyNSA2LjIyMzQzNzUsNCA2LjUsNCBDNi42Mzc1LDQgNi43NjI1LDMuOTQzNzUgNi44NTMxMjUsMy44NTMxMjUgQzYuOTQzNzUsMy43NjI1IDcsMy42Mzc1IDcsMy41IEM3LDMuMzYyNSA2Ljk0Mzc1LDMuMjM3NSA2Ljg1MzEyNSwzLjE0Njg3NSBDNi43NjI1LDMuMDU2MjUgNi42Mzc1LDMgNi41LDMgWiBNNC41LDMgQzQuMzYyNSwzIDQuMjM3NSwzLjA1NjI1IDQuMTQ2ODc1LDMuMTQ2ODc1IEM0LjA1NjI1LDMuMjM3NSA0LDMuMzYyNSA0LDMuNSBDNCwzLjc3NjU2MjUgNC4yMjM0Mzc1LDQgNC41LDQgQzQuNjM3NSw0IDQuNzYyNSwzLjk0Mzc1IDQuODUzMTI1LDMuODUzMTI1IEM0Ljk0Mzc1LDMuNzYyNSA1LDMuNjM3NSA1LDMuNSBDNSwzLjM2MjUgNC45NDM3NSwzLjIzNzUgNC44NTMxMjUsMy4xNDY4NzUgQzQuNzYyNSwzLjA1NjI1IDQuNjM3NSwzIDQuNSwzIFogTTIuNSwzIEMyLjM2MjUsMyAyLjIzNzUsMy4wNTYyNSAyLjE0Njg3NSwzLjE0Njg3NSBDMi4wNTYyNSwzLjIzNzUgMiwzLjM2MjUgMiwzLjUgQzIsMy43NzY1NjI1IDIuMjIzNDM3NSw0IDIuNSw0IEMyLjYzNzUsNCAyLjc2MjUsMy45NDM3NSAyLjg1MzEyNSwzLjg1MzEyNSBDMi45NDM3NSwzLjc2MjUgMywzLjYzNzUgMywzLjUgQzMsMy4zNjI1IDIuOTQzNzUsMy4yMzc1IDIuODUzMTI1LDMuMTQ2ODc1IEMyLjc2MjUsMy4wNTYyNSAyLjYzNzUsMyAyLjUsMyBaIiBpZD0i5b2i54q257uT5ZCIIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "e7d18219-b308-4060-81bf-e1e0c990bb82",
                                                                      "data": {
                                                                        "basicEventCode": "PAGE_OPEN_CLOSE",
                                                                        "nodeName": "弹窗关闭",
                                                                        "nodeCode": "PAGE_OPEN_CLOSE-1_V2",
                                                                        "category": "PAGE_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ce665c72-af10-4617-9adb-da053173e0b9"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "47f5a5e6-966e-46c6-ad31-f68548eaac9d"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "bd588d93-aeb9-4bd6-a4f7-daabb7012960"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "3740b61a-ca46-4715-bf38-519b53e2ced1"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 24
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-07-07 19:53:52",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-07-07 19:53:52",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jVJGVhcUFZyfWOtcSLMSBm0=",
                                                                "flowId": "596",
                                                                "flowCode": "MODEL_EXPORT_V2",
                                                                "flowName": "低代码模板导出",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujF2+zZwXEJuaIwx5ln4nO0=",
                                                                    "id": "1643",
                                                                    "nodeCode": "ROOT-MODEL_EXPORT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "MODEL_EXPORT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "MODEL_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3julzpenKN12GEqbgB9wo+qmQ=",
                                                                    "id": "1644",
                                                                    "nodeCode": "MODEL_EXPORT-1_V2",
                                                                    "nodeName": "低代码导出模版",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "MODEL_EXPORT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-MODEL_EXPORT_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "MODEL_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jul7Y/yFJzASMmkHtzsrHgus=",
                                                                    "id": "1645",
                                                                    "nodeCode": "END-MODEL_EXPORT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "childrenNodeCode": null,
                                                                    "flowCode": "MODEL_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "89eec7d77aa24a1ab620ebf1c3233290",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "ecb2c80a8b4f4ea8b09c7dd335a39d86",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "a9c6b232d8174612b5a13c0cdc9da142",
                                                                        "port": "cd6cb05d2fed4f04a16d509fad181620"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "0dbf7277ef6941f49385161e1700ff3b",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "a9c6b232d8174612b5a13c0cdc9da142",
                                                                        "port": "5686e57686964470aa83403b4d83827f"
                                                                      },
                                                                      "target": {
                                                                        "cell": "ba2dc6c0093b468c82faf4ba9455b700",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "ecb2c80a8b4f4ea8b09c7dd335a39d86",
                                                                      "shape": "circle",
                                                                      "zIndex": 1,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 100
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "开始",
                                                                        "nodeCode": "ROOT-MODEL_EXPORT_V2",
                                                                        "nodeType": "ROOT",
                                                                        "basicEventCode": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "start",
                                                                            "id": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "a9c6b232d8174612b5a13c0cdc9da142",
                                                                      "shape": "rect",
                                                                      "zIndex": 2,
                                                                      "position": {
                                                                        "x": 458,
                                                                        "y": 210
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "自定义导出",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16,
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZGFvY2h1MTblpIfku708L3RpdGxlPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9IjEwMCUiIGlkPSJsaW5lYXJHcmFkaWVudC0xIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzFFOEFGRiIgb2Zmc2V0PSIwJSI+PC9zdG9wPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDk0MEY4IiBvZmZzZXQ9IjEwMCUiPjwvc3RvcD4KICAgICAgICA8L2xpbmVhckdyYWRpZW50PgogICAgICAgIDxwYXRoIGQ9Ik0xNS45NjM5OTcsMy4xMDE0NTk0OCBDMTUuOTYzOTk3LDEuODg2NjQ4ODQgMTQuODU4MzUxMiwyLjAwMDQ5MTY2IDE0Ljg1ODM1MTIsMi4wMDA0OTE2NiBDMTQuODU4MzUxMiwyLjAwMDQ5MTY2IDguMjU0MTE1NzEsMi4wMDgyOTQzOCA4LjYwMzQyODU5LDIuMDAwNDkxNjYgQzguMjI0NDc2MzgsMi4wMDgyOTQzOCA4LjAzNzM1NzU0LDEuODAyNDQ1MzYgOC4wMzczNTc1NCwxLjgwMjQ0NTM2IEM4LjAzNzM1NzU0LDEuODAyNDQ1MzYgNy43NzM4MTk2NCwxLjM1MDE5ODg0IDcuMzAxMzA4LDAuNjM0NDMyNjk3IEM2LjgwNTQwNjUsLTAuMTE1NjUwNzUgNi4yMzE1MzI3MywwLjAwNzUyOTczMjM1IDYuMjMxNTMyNzMsMC4wMDc1Mjk3MzIzNSBMMS4zNjQ1MDU3MSwwLjAwNzUyOTcxNDUgQzAuMDE1NTg3MTQyOSwwLjAwNzUyOTcxNDUgMi42MzkxNTg3M2UtMTQsMS4zMDQ5OTA2MSAyLjYzOTE1ODczZS0xNCwxLjMwNDk5MDYxIEMyLjYzOTE1ODczZS0xNCwxLjMwNDk5MDYxIDIuNjM5MTU4NzNlLTE0LDEyLjEwMDk5ODkgMi42MzkxNTg3M2UtMTQsMTMuMDM1MTEzIEMyLjYzOTE1ODczZS0xNCwxNC40ODIyNjkgMS4wOTMxNjUxMywxNC4zMDI5MzQ2IDEuMDkzMTY1MTMsMTQuMzAyOTM0NiBDMS4wOTMxNjUxMywxNC4zMDI5MzQ2IDE0LjEzNDc4MjMsMTQuMzAyOTM0NiAxNC45NTgxNjAxLDE0LjMwMjkzNDYgQzE2LjEyNzc0NDMsMTQuMzAyOTE2MyAxNS45NjM5OTcsMTMuMTAyMTU3OSAxNS45NjM5OTcsMTMuMTAyMTU3OSBDMTUuOTYzOTk3LDEzLjEwMjE1NzkgMTUuOTYzOTk3LDMuOTk2NTc4MyAxNS45NjM5OTcsMy4xMDE0NTk0OCBaIiBpZD0icGF0aC0yIj48L3BhdGg+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5LqL5Lu25rWBIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i6Ieq5a6a5LmJ5a+85YWlJmFtcDvlr7zlh7oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01MDguMDAwMDAwLCAtMTE0LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iZGFvY2h1MTblpIfku70iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwOC4wMDAwMDAsIDExNC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgb3BhY2l0eT0iMC4wMSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICA8ZyBpZD0i6Lev5b6EIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgMC44NDQ5OTUpIj4KICAgICAgICAgICAgICAgICAgICA8bWFzayBpZD0ibWFzay0zIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMiI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgPC9tYXNrPgogICAgICAgICAgICAgICAgICAgIDx1c2UgaWQ9IuiSmeeJiCIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSIgeGxpbms6aHJlZj0iI3BhdGgtMiI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTExLjkzOTY5OTMsMTAuOTU4ODI3NCBDMTIuMDA0ODQzMiwxMC44NzU1ODgxIDEyLjAxODQxOTgsMTAuNzU5ODU5NCAxMS45NzQ0ODk5LDEwLjY2MjI2NjYgQzExLjkzMDU2MDEsMTAuNTY0NjczOCAxMS44MzcxMTk5LDEwLjUwMjk4MDggMTEuNzM1MDQ0NiwxMC41MDQxNzUgTDkuOTUwOTkwMjksMTAuNTA0MTc1IEM5Ljk1MDk5MDI5LDUuODI1NDgzODggNi40NDY0NjgyMSw0Ljk5MDE5MjEzIDQuMzI3NTQzNTUsNC44NzkxNzIzNCBDNC4xODk3MDQ5NCw0LjgzOTAyNTkzIDQuMDQ3MjM2MSw0LjkyNDgyNjY2IDQuMDA5MzMwNDksNS4wNzA4MTM2NSBDMy45NzE0MjQ4Nyw1LjIxNjgwMDYzIDQuMDUyNDM2NTYsNS4zNjc2OTE1NyA0LjE5MDI3NTE3LDUuNDA3ODM4IEM1Ljc2NTExNzg3LDYuMzAzOTI2MyA2Ljg0NDA4MTE3LDcuODI2NDgzMzkgNi45MjY0NDIyMSwxMC4yMTM0MDg4IEM2LjkyNzEwODI3LDEwLjI4NzQ3NjUgNi44OTk3OTMwMSwxMC4zNTg3NTMyIDYuODUwNTc1MjUsMTAuNDExMzc3IEM2LjgwMTM1NzUsMTAuNDY0MDAwNyA2LjczNDMyMTAzLDEwLjQ5MzYwNSA2LjY2NDM4NDM4LDEwLjQ5MzYwMTYgTDUuMTkxMDg2NDYsMTAuNDkzNjAxNiBDNS4wODU0Nzg4OCwxMC40ODk2NTM5IDQuOTg3OTY1ODIsMTAuNTUzMjcxOSA0Ljk0Mzc4NjM0LDEwLjY1NDk0MTYgQzQuODk5NjA2ODUsMTAuNzU2NjExMyA0LjkxNzQwNjUyLDEwLjg3NjQzNjcgNC45ODg5Mjc1OCwxMC45NTg4Mjc0IEw4LjA4NjIwMTQzLDE0Ljk3NjY4NjQgQzguMTgyNDY4MzcsMTUuMDkxOTAzNSA4LjMyMTM0OTY4LDE1LjE1Njk4OTMgOC40NjY2MDEzOSwxNS4xNTUwMDQ2IEM4LjYxMTg1MzExLDE1LjE1MjkyNzYgOC43NDkwNjM3NywxNS4wODM5ODE1IDguODQyNDI1NDMsMTQuOTY2MTEzMSBMMTEuOTM5Njk5MywxMC45NTg4Mjc0IFoiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgbWFzaz0idXJsKCNtYXNrLTMpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4LjAwMDAwMCwgMTAuMDEyMTQ3KSBzY2FsZSgtMSwgLTEpIHRyYW5zbGF0ZSgtOC4wMDAwMDAsIC0xMC4wMTIxNDcpICI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4="
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "自定义导出",
                                                                        "nodeCode": "MODEL_EXPORT-1_V2",
                                                                        "nodeType": "EVENT",
                                                                        "basicEventCode": "MODEL_EXPORT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "id": "cd6cb05d2fed4f04a16d509fad181620",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "id": "5686e57686964470aa83403b4d83827f",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "id": "e62bb5af1dc24292a4eb0a6f5cd76536",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "id": "62c0bbf19fa34af08f4fa873e3518269",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "ba2dc6c0093b468c82faf4ba9455b700",
                                                                      "shape": "circle",
                                                                      "zIndex": 3,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 320
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "结束",
                                                                        "nodeCode": "END-MODEL_EXPORT_V2",
                                                                        "nodeType": "END",
                                                                        "basicEventCode": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "id": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-07-07 19:53:52",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-07-07 19:53:52",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jU/PB/J4Mr5LVXugCFLIjMY=",
                                                                "flowId": "597",
                                                                "flowCode": "MODEL_IMPORT_V2",
                                                                "flowName": "低代码模板导入",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jugQJH9iWJL1BCBkS1pVp/HE=",
                                                                    "id": "1646",
                                                                    "nodeCode": "ROOT-MODEL_IMPORT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "MODEL_IMPORT-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "MODEL_IMPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jumMcucbyLDj+n0HidOsW2lg=",
                                                                    "id": "1647",
                                                                    "nodeCode": "MODEL_IMPORT-1_V2",
                                                                    "nodeName": "低代码导入模版",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "MODEL_IMPORT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-MODEL_IMPORT_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "MODEL_IMPORT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juuMqSGFv5fLWj/X2jCwKadA=",
                                                                    "id": "1648",
                                                                    "nodeCode": "END-MODEL_IMPORT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "childrenNodeCode": null,
                                                                    "flowCode": "MODEL_IMPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "6087581a0ad247fbb6e944cdb324be67",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "2c54c877a21646a1b8aa70c4309e59e2",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "0291aefa197840e4830e717e051ef392",
                                                                        "port": "63aa6647f3c64605bfd528a49f06b367"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "3d010483d70a4c47b08af05e62b2f3c9",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "0291aefa197840e4830e717e051ef392",
                                                                        "port": "cf21ab3ed44d47fcafc834be8499782a"
                                                                      },
                                                                      "target": {
                                                                        "cell": "5e3751cad2374655b1d8473604cb6e54",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "2c54c877a21646a1b8aa70c4309e59e2",
                                                                      "shape": "circle",
                                                                      "zIndex": 1,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 100
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "开始",
                                                                        "nodeCode": "ROOT-MODEL_IMPORT_V2",
                                                                        "nodeType": "ROOT",
                                                                        "basicEventCode": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "start",
                                                                            "id": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "0291aefa197840e4830e717e051ef392",
                                                                      "shape": "rect",
                                                                      "zIndex": 2,
                                                                      "position": {
                                                                        "x": 458,
                                                                        "y": 210
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "自定义导入",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16,
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZGFvcnUxNuWkh+S7vTwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjUwJSIgeTE9IjAlIiB4Mj0iNTAlIiB5Mj0iMTAwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjlDRDg1IiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNGNkI3NEQiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICAgICAgPHBhdGggZD0iTTE1Ljk2Mzk5NywzLjEwMTQ1OTQ4IEMxNS45NjM5OTcsMS44ODY2NDg4NCAxNC44NTgzNTEyLDIuMDAwNDkxNjYgMTQuODU4MzUxMiwyLjAwMDQ5MTY2IEMxNC44NTgzNTEyLDIuMDAwNDkxNjYgOC4yNTQxMTU3MSwyLjAwODI5NDM4IDguNjAzNDI4NTksMi4wMDA0OTE2NiBDOC4yMjQ0NzYzOCwyLjAwODI5NDM4IDguMDM3MzU3NTQsMS44MDI0NDUzNiA4LjAzNzM1NzU0LDEuODAyNDQ1MzYgQzguMDM3MzU3NTQsMS44MDI0NDUzNiA3Ljc3MzgxOTY0LDEuMzUwMTk4ODQgNy4zMDEzMDgsMC42MzQ0MzI2OTcgQzYuODA1NDA2NSwtMC4xMTU2NTA3NSA2LjIzMTUzMjczLDAuMDA3NTI5NzMyMzUgNi4yMzE1MzI3MywwLjAwNzUyOTczMjM1IEwxLjM2NDUwNTcxLDAuMDA3NTI5NzE0NSBDMC4wMTU1ODcxNDI5LDAuMDA3NTI5NzE0NSAyLjYzOTE1ODczZS0xNCwxLjMwNDk5MDYxIDIuNjM5MTU4NzNlLTE0LDEuMzA0OTkwNjEgQzIuNjM5MTU4NzNlLTE0LDEuMzA0OTkwNjEgMi42MzkxNTg3M2UtMTQsMTIuMTAwOTk4OSAyLjYzOTE1ODczZS0xNCwxMy4wMzUxMTMgQzIuNjM5MTU4NzNlLTE0LDE0LjQ4MjI2OSAxLjA5MzE2NTEzLDE0LjMwMjkzNDYgMS4wOTMxNjUxMywxNC4zMDI5MzQ2IEMxLjA5MzE2NTEzLDE0LjMwMjkzNDYgMTQuMTM0NzgyMywxNC4zMDI5MzQ2IDE0Ljk1ODE2MDEsMTQuMzAyOTM0NiBDMTYuMTI3NzQ0MywxNC4zMDI5MTYzIDE1Ljk2Mzk5NywxMy4xMDIxNTc5IDE1Ljk2Mzk5NywxMy4xMDIxNTc5IEMxNS45NjM5OTcsMTMuMTAyMTU3OSAxNS45NjM5OTcsMy45OTY1NzgzIDE1Ljk2Mzk5NywzLjEwMTQ1OTQ4IFoiIGlkPSJwYXRoLTIiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSLkuovku7bmtYEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSLoh6rlrprkuYnlr7zlhaUmYW1wO+WvvOWHuiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTg1LjAwMDAwMCwgLTExMC4wMDAwMDApIj4KICAgICAgICAgICAgPGcgaWQ9ImRhb3J1MTblpIfku70iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDg1LjAwMDAwMCwgMTEwLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPHJlY3QgaWQ9IuefqeW9oiIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJub256ZXJvIiBvcGFjaXR5PSIwLjAxIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjwvcmVjdD4KICAgICAgICAgICAgICAgIDxnIGlkPSLot6/lvoQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMDAwMDAwLCAwLjg0NDk5NSkiPgogICAgICAgICAgICAgICAgICAgIDxtYXNrIGlkPSJtYXNrLTMiIGZpbGw9IndoaXRlIj4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSB4bGluazpocmVmPSIjcGF0aC0yIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICA8L21hc2s+CiAgICAgICAgICAgICAgICAgICAgPHVzZSBpZD0i6JKZ54mIIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIiB4bGluazpocmVmPSIjcGF0aC0yIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTIuMzI5NzQ3Miw3LjMwNDE3Nzg1IEMxMi4zOTQ4OTExLDcuMjIwOTM4NDkgMTIuNDA4NDY3Nyw3LjEwNTIwOTgzIDEyLjM2NDUzNzgsNy4wMDc2MTcwMyBDMTIuMzIwNjA3OSw2LjkxMDAyNDIzIDEyLjIyNzE2NzgsNi44NDgzMzEyMSAxMi4xMjUwOTI1LDYuODQ5NTI1NCBMMTAuMzQxMDM4Miw2Ljg0OTUyNTQgQzEwLjM0MTAzODIsMi4xNzA4MzQzMSA2LjgzNjUxNjEsMS4zMzU1NDI1NiA0LjcxNzU5MTQzLDEuMjI0NTIyNzcgQzQuNTc5NzUyODMsMS4xODQzNzYzNiA0LjQzNzI4Mzk5LDEuMjcwMTc3MDkgNC4zOTkzNzgzOCwxLjQxNjE2NDA4IEM0LjM2MTQ3Mjc2LDEuNTYyMTUxMDYgNC40NDI0ODQ0NSwxLjcxMzA0MiA0LjU4MDMyMzA2LDEuNzUzMTg4NDMgQzYuMTU1MTY1NzYsMi42NDkyNzY3MyA3LjIzNDEyOTA2LDQuMTcxODMzODIgNy4zMTY0OTAxLDYuNTU4NzU5MjcgQzcuMzE3MTU2MTYsNi42MzI4MjY5IDcuMjg5ODQwODksNi43MDQxMDM2NyA3LjI0MDYyMzE0LDYuNzU2NzI3NCBDNy4xOTE0MDUzOSw2LjgwOTM1MTEzIDcuMTI0MzY4OTIsNi44Mzg5NTU0NCA3LjA1NDQzMjI3LDYuODM4OTUyMDggTDUuNTgxMTM0MzUsNi44Mzg5NTIwOCBDNS40NzU1MjY3Nyw2LjgzNTAwNDI4IDUuMzc4MDEzNzEsNi44OTg2MjIzNSA1LjMzMzgzNDIyLDcuMDAwMjkyMDYgQzUuMjg5NjU0NzQsNy4xMDE5NjE3OCA1LjMwNzQ1NDQxLDcuMjIxNzg3MTYgNS4zNzg5NzU0Nyw3LjMwNDE3Nzg1IEw4LjQ3NjI0OTMyLDExLjMyMjAzNjkgQzguNTcyNTE2MjYsMTEuNDM3MjUzOSA4LjcxMTM5NzU3LDExLjUwMjMzOTcgOC44NTY2NDkyOCwxMS41MDAzNTUgQzkuMDAxOTAwOTksMTEuNDk4Mjc4IDkuMTM5MTExNjYsMTEuNDI5MzMxOSA5LjIzMjQ3MzMyLDExLjMxMTQ2MzYgTDEyLjMyOTc0NzIsNy4zMDQxNzc4NSBaIiBmaWxsPSIjRkZGRkZGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG1hc2s9InVybCgjbWFzay0zKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOC4zOTAwNDgsIDYuMzU3NDk4KSBzY2FsZSgtMSwgMSkgdHJhbnNsYXRlKC04LjM5MDA0OCwgLTYuMzU3NDk4KSAiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "自定义导入",
                                                                        "nodeCode": "MODEL_IMPORT-1_V2",
                                                                        "nodeType": "EVENT",
                                                                        "basicEventCode": "MODEL_IMPORT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "id": "63aa6647f3c64605bfd528a49f06b367",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "id": "cf21ab3ed44d47fcafc834be8499782a",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "id": "9979a1813dfc4d8bb5c22ffe6f540d7f",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "id": "697dcdaa676a425e80c5393dfb84ddb8",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "5e3751cad2374655b1d8473604cb6e54",
                                                                      "shape": "circle",
                                                                      "zIndex": 3,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 320
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "结束",
                                                                        "nodeCode": "END-MODEL_IMPORT_V2",
                                                                        "nodeType": "END",
                                                                        "basicEventCode": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "id": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2022-11-25 17:46:17",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2022-11-25 17:46:17",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jeicW57M2NCIzu3Xt8VOzZo=",
                                                                "flowId": "903",
                                                                "flowCode": "DATA_DELETE_V2",
                                                                "flowName": "删除",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3junP31t6tbPAWA3caoNIcSJY=",
                                                                    "id": "2751",
                                                                    "nodeCode": "ROOT-DATA_DELETE_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "DATA_DELETE-1_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "DATA_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jutq5MlrmYY5PyNokm5V27zo=",
                                                                    "id": "2752",
                                                                    "nodeCode": "DATA_DELETE-1_V2",
                                                                    "nodeName": "删除",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "DELETE_V2",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-DATA_DELETE_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "DATA_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jugJ1ELnN2hsSpSPt/D+idUI=",
                                                                    "id": "2753",
                                                                    "nodeCode": "END-DATA_DELETE_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "DATA_DELETE_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "4fb4809d-2b90-45df-8d87-b2372b69f717",
                                                                      "shape": "circle",
                                                                      "zIndex": 9,
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeCode": "ROOT-DATA_DELETE_V2",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "8c4a8a23-b4d6-468c-a193-064d161911c0",
                                                                      "shape": "circle",
                                                                      "zIndex": 9,
                                                                      "position": {
                                                                        "x": 695,
                                                                        "y": 357
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeCode": "END-DATA_DELETE_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                      "shape": "rect",
                                                                      "zIndex": 10,
                                                                      "position": {
                                                                        "x": 658,
                                                                        "y": 244
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "删除",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12,
                                                                          "textWrap": {
                                                                            "width": -36,
                                                                            "height": "50%",
                                                                            "ellipsis": true,
                                                                            "breakWord": true
                                                                          }
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTZweCIgaGVpZ2h0PSIxNnB4IiB2aWV3Qm94PSIwIDAgMTYgMTYiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8dGl0bGU+ZGFuaGFuZ3NoYW5jaHVAdjQuMDwvdGl0bGU+CiAgICA8ZGVmcz4KICAgICAgICA8bGluZWFyR3JhZGllbnQgeDE9IjUwJSIgeTE9IjAlIiB4Mj0iNTAlIiB5Mj0iMTAwJSIgaWQ9ImxpbmVhckdyYWRpZW50LTEiPgogICAgICAgICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjRjA4MjhEIiBvZmZzZXQ9IjAlIj48L3N0b3A+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNGNDUwNjMiIG9mZnNldD0iMTAwJSI+PC9zdG9wPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0i5LqL5Lu25rWBIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0i6IqC54K5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEuMDAwMDAwLCAtMTI2LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0i57yW57uELTE35aSH5Lu9LTI4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMi4wMDAwMDAsIDExOC4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJkYW5oYW5nc2hhbmNodSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkuMDAwMDAwLCA4LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxyZWN0IGlkPSLnn6nlvaIiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgb3BhY2l0eT0iMC4wMSIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPGNpcmNsZSBpZD0i5qSt5ZyG5b2iIiBmaWxsPSJ1cmwoI2xpbmVhckdyYWRpZW50LTEpIiBjeD0iOCIgY3k9IjgiIHI9IjciPjwvY2lyY2xlPgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik04LjYwMDQ1NTg2LDcuNDAwMTYwODkgTDguNjAwNDU1ODYsNC41OTk5MTk1NSBDOC42MDA0NTU4Niw0LjI2ODU5MzEzIDguMzMxODYyNzIsNCA4LjAwMDUzNjMsNCBDNy42NjkyMDk4OCw0IDcuNDAwNjE2NzUsNC4yNjg1OTMxMyA3LjQwMDYxNjc1LDQuNTk5OTE5NTUgTDcuNDAwNjE2NzUsNy40MDAxNjA4OSBMNy40MDA2MTY3NSw3LjQwMDE2MDg5IEw0LjU5OTkwNjE1LDcuNDAwMTYwODkgQzQuMjY4NTg3MTMsNy40MDAxNjA4OSA0LDcuNjY4NzQ4MDIgNCw4LjAwMDA2NzA0IEM0LDguMzMxMzg2MDUgNC4yNjg1ODcxMyw4LjU5OTk3MzE5IDQuNTk5OTA2MTUsOC41OTk5NzMxOSBMNy40MDAwODA0NSw4LjU5OTk3MzE5IEw3LjQwMDA4MDQ1LDguNTk5OTczMTkgTDcuNDAwMDgwNDUsMTEuNDAwMDgwNCBDNy40MDAwODA0NSwxMS43MzE0MDY5IDcuNjY4NjczNTgsMTIgOCwxMiBDOC4zMzEzMjY0MiwxMiA4LjU5OTkxOTU1LDExLjczMTQwNjkgOC41OTk5MTk1NSwxMS40MDAwODA0IEw4LjU5OTkxOTU1LDguNTk5OTczMTkgTDguNTk5OTE5NTUsOC41OTk5NzMxOSBMMTEuNDAwMDkzOSw4LjU5OTk3MzE5IEMxMS43MzE0MTI5LDguNTk5OTczMTkgMTIsOC4zMzEzODYwNSAxMiw4LjAwMDA2NzA0IEMxMiw3LjY2ODc0ODAyIDExLjczMTQxMjksNy40MDAxNjA4OSAxMS40MDAwOTM5LDcuNDAwMTYwODkgTDguNjAwNDU1ODYsNy40MDAxNjA4OSBMOC42MDA0NTU4Niw3LjQwMDE2MDg5IFoiIGlkPSLot6/lvoQiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOC4wMDAwMDAsIDguMDAwMDAwKSByb3RhdGUoLTMxNS4wMDAwMDApIHRyYW5zbGF0ZSgtOC4wMDAwMDAsIC04LjAwMDAwMCkgIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "basicEventCode": "DELETE_V2",
                                                                        "nodeName": "单行删除",
                                                                        "nodeCode": "DATA_DELETE-1_V2",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "ff56ba00-1a3f-4f3d-adda-46afa1fa3d66"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "fbb587de-35c5-4db3-a696-80daec5b101f"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "76a9e682-a887-4181-9ee5-ea80ea4dab0f"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "b48383bd-da5e-4b45-945c-2ad39099991e"
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "2df23c4a-c8d3-45e3-9591-754b98f8e396",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "4fb4809d-2b90-45df-8d87-b2372b69f717",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                        "port": "ff56ba00-1a3f-4f3d-adda-46afa1fa3d66"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "56929003-94bd-47eb-8728-a13f4998f352",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "2a497f2c-767c-4fc4-9ab9-5dadb26fd738",
                                                                        "port": "fbb587de-35c5-4db3-a696-80daec5b101f"
                                                                      },
                                                                      "target": {
                                                                        "cell": "8c4a8a23-b4d6-468c-a193-064d161911c0",
                                                                        "port": "end"
                                                                      }
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2023-03-31 16:10:51",
                                                                "createdBy": 203882174721036288,
                                                                "lastUpdateDate": "2023-03-31 16:10:51",
                                                                "lastUpdatedBy": 203882174721036288,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jY3aSigy08HCpbIf8aDqGSMb6Lq4CE5pKRKaIEc1uAeA",
                                                                "flowId": "429673944321232896",
                                                                "flowCode": "LIST_EXPORT_V2",
                                                                "flowName": "列表导出",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3julmXq9poyFQdlD9aVkAEIbk=",
                                                                    "id": "2831",
                                                                    "nodeCode": "ROOT-LIST_EXPORT_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "LIST_EXPORT_V2-1"
                                                                      }
                                                                    ],
                                                                    "flowCode": "LIST_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jumR4PmP3u8hDw9s52Y3WjWU=",
                                                                    "id": "2832",
                                                                    "nodeCode": "LIST_EXPORT_V2-1",
                                                                    "nodeName": "列表导出",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "SERVICE_EXCEL_EXPORT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-LIST_EXPORT_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "LIST_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "BACK",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jukz21MAJORBaAvHkDjh4W0c=",
                                                                    "id": "2833",
                                                                    "nodeCode": "END-LIST_EXPORT_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "childrenNodeCode": null,
                                                                    "flowCode": "LIST_EXPORT_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "cedaa990c0a647caa80ae3039eaa5dba",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "796486c746444b60aca4cefdf64b6db9",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "5a4e2e2412c04a3682267e4cdc1a3260",
                                                                        "port": "a7d4136aa77e4d80a33b823749df9a9c"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "dfb9d4da740949c995644320ad41512a",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "5a4e2e2412c04a3682267e4cdc1a3260",
                                                                        "port": "e1e1750c96ec48e484c95dc8f759cf6a"
                                                                      },
                                                                      "target": {
                                                                        "cell": "b2514fa9396c4178bf8704990de03dd2",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "796486c746444b60aca4cefdf64b6db9",
                                                                      "shape": "circle",
                                                                      "zIndex": 1,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 100
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "开始",
                                                                        "nodeCode": "ROOT-LIST_EXPORT_V2",
                                                                        "nodeType": "ROOT",
                                                                        "basicEventCode": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "start",
                                                                            "id": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "5a4e2e2412c04a3682267e4cdc1a3260",
                                                                      "shape": "rect",
                                                                      "zIndex": 2,
                                                                      "position": {
                                                                        "x": 458,
                                                                        "y": 210
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "列表导出",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16,
                                                                          "xlink:href": null
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "列表导出",
                                                                        "nodeCode": "LIST_EXPORT_V2-1",
                                                                        "nodeType": "EVENT",
                                                                        "basicEventCode": "SERVICE_EXCEL_EXPORT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "id": "a7d4136aa77e4d80a33b823749df9a9c",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "id": "e1e1750c96ec48e484c95dc8f759cf6a",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "id": "ae409d90efe040dca206f692c95b95f0",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "id": "185e372b7bf54c339baddf7e9d19d5db",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "b2514fa9396c4178bf8704990de03dd2",
                                                                      "shape": "circle",
                                                                      "zIndex": 3,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 320
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeName": "结束",
                                                                        "nodeCode": "END-LIST_EXPORT_V2",
                                                                        "nodeType": "END",
                                                                        "basicEventCode": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "id": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2023-03-22 15:46:27",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2023-03-22 15:46:27",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jbeSgzklMOwhvIEg0UWerI4=",
                                                                "flowId": "983",
                                                                "flowCode": "RECORD_RESET_V2",
                                                                "flowName": "记录重置",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": true,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juqheOYOLt4Wpd7FySARwTNM=",
                                                                    "id": "2813",
                                                                    "nodeCode": "RECORD_RESET_V2-2",
                                                                    "nodeName": "重置",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "RECORD_RESET",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-RECORD_RESET_V2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "RECORD_RESET_V2",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3juuRozp/LlE2//TVhtOl5/4k=",
                                                                    "id": "2814",
                                                                    "nodeCode": "END-RECORD_RESET_V2",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "childrenNodeCode": null,
                                                                    "flowCode": "RECORD_RESET_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jusiyKDm+2mDxlahFnmhvnGM=",
                                                                    "id": "2811",
                                                                    "nodeCode": "ROOT-RECORD_RESET_V2",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "RECORD_RESET_V2-2"
                                                                      }
                                                                    ],
                                                                    "flowCode": "RECORD_RESET_V2",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "id": "2c50e0799e054525b5e4de0d1f73a36d",
                                                                      "zIndex": 0,
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "f87cc18b07994fbf9b73a1a3f29a7156",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "cd2af48f470b45b8883c9f8b378142ae",
                                                                        "port": "07bca6a842b943f986045be56c451ffc"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "b94d171423784db49bfb7c9cce3660c1",
                                                                      "shape": "edge",
                                                                      "zIndex": 0,
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        }
                                                                      },
                                                                      "source": {
                                                                        "cell": "cd2af48f470b45b8883c9f8b378142ae",
                                                                        "port": "5f35becbaecf48b480b112afbcddf14d"
                                                                      },
                                                                      "target": {
                                                                        "cell": "55391cb07ff9489abecd281bbc5c73f7",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "id": "f87cc18b07994fbf9b73a1a3f29a7156",
                                                                      "shape": "circle",
                                                                      "zIndex": 1,
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 100
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "data": {
                                                                        "nodeCode": "ROOT-RECORD_RESET_V2",
                                                                        "nodeType": "ROOT",
                                                                        "nodeName": "开始",
                                                                        "basicEventCode": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "start",
                                                                            "id": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 458,
                                                                        "y": 320
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "重置",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16
                                                                        }
                                                                      },
                                                                      "shape": "rect",
                                                                      "id": "cd2af48f470b45b8883c9f8b378142ae",
                                                                      "data": {
                                                                        "basicEventCode": "RECORD_RESET",
                                                                        "nodeName": "重置",
                                                                        "nodeCode": "RECORD_RESET_V2-2",
                                                                        "nodeType": "EVENT"
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "07bca6a842b943f986045be56c451ffc"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "5f35becbaecf48b480b112afbcddf14d"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "9a0fcd16beaf4f60bab31c7585e43df1"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "705035fba13749fbb88bf2eb1598eb1a"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 3
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 495,
                                                                        "y": 430
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "shape": "circle",
                                                                      "id": "55391cb07ff9489abecd281bbc5c73f7",
                                                                      "data": {
                                                                        "basicEventCode": "END",
                                                                        "nodeName": "结束",
                                                                        "nodeCode": "END-RECORD_RESET_V2",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "end"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 4
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              },
                                                              {
                                                                "creationDate": "2025-09-28 15:55:59",
                                                                "createdBy": -1,
                                                                "lastUpdateDate": "2025-09-28 15:55:59",
                                                                "lastUpdatedBy": -1,
                                                                "objectVersionNumber": 1,
                                                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jUFu6237UfRLgqRM88bVKQs=",
                                                                "flowId": "1123",
                                                                "flowCode": "VISUAL_CHART_QUERY",
                                                                "flowName": "图表查询",
                                                                "tenantId": "0",
                                                                "customizeFlag": 0,
                                                                "flowCategory": "DATA_OPERATE",
                                                                "eventFlowPlatform": "PC",
                                                                "eventEngineVersion": 2,
                                                                "showNotificationFlag": false,
                                                                "eventFlowNodes": [
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jugi1WCdjFWwTViIbMROibJY=",
                                                                    "id": "2953",
                                                                    "nodeCode": "VISUAL_CHART_QUERY-1",
                                                                    "nodeName": "图表查询",
                                                                    "nodeType": "EVENT",
                                                                    "basicEventCode": "HZERO_CHARTS",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "END-VISUAL_CHART_QUERY"
                                                                      }
                                                                    ],
                                                                    "flowCode": "VISUAL_CHART_QUERY",
                                                                    "tenantId": "0",
                                                                    "basicEventTypeCode": "FRONT",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jup0We0HRnBKvUrLrM83NDdE=",
                                                                    "id": "2951",
                                                                    "nodeCode": "ROOT-VISUAL_CHART_QUERY",
                                                                    "nodeName": "开始",
                                                                    "nodeType": "ROOT",
                                                                    "childrenNodeCode": [
                                                                      {
                                                                        "nodeCode": "VISUAL_CHART_QUERY-1"
                                                                      }
                                                                    ],
                                                                    "flowCode": "VISUAL_CHART_QUERY",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  },
                                                                  {
                                                                    "objectVersionNumber": 1,
                                                                    "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jupPAAMG9J3AiveSi5f+QFwk=",
                                                                    "id": "2952",
                                                                    "nodeCode": "END-VISUAL_CHART_QUERY",
                                                                    "nodeName": "结束",
                                                                    "nodeType": "END",
                                                                    "flowCode": "VISUAL_CHART_QUERY",
                                                                    "tenantId": "0",
                                                                    "params": []
                                                                  }
                                                                ],
                                                                "displayJson": {
                                                                  "cells": [
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "strokeWidth": 1,
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        },
                                                                        "text": {
                                                                          "fill": "#000"
                                                                        }
                                                                      },
                                                                      "id": "0ecbd3ea-5b78-46c7-8088-d8bf4235d331",
                                                                      "defaultLabel": {
                                                                        "markup": {
                                                                          "tagName": "foreignObject",
                                                                          "selector": "fo",
                                                                          "children": [
                                                                            {
                                                                              "ns": "http://www.w3.org/1999/xhtml",
                                                                              "tagName": "body",
                                                                              "selector": "foBody",
                                                                              "attrs": {
                                                                                "xmlns": "http://www.w3.org/1999/xhtml"
                                                                              },
                                                                              "style": {
                                                                                "width": "100%",
                                                                                "height": "100%",
                                                                                "background": "transparent"
                                                                              },
                                                                              "children": [
                                                                                {
                                                                                  "tagName": "div",
                                                                                  "selector": "foContent",
                                                                                  "style": {
                                                                                    "width": "100%",
                                                                                    "height": "100%"
                                                                                  }
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        "attrs": {
                                                                          "fo": {
                                                                            "overflow": "visible",
                                                                            "width": 1,
                                                                            "height": 1,
                                                                            "x": -1,
                                                                            "y": -1
                                                                          },
                                                                          "foContent": {
                                                                            "style": {
                                                                              "whiteSpace": "nowrap",
                                                                              "textAlign": "center",
                                                                              "lineHeight": "20px"
                                                                            }
                                                                          }
                                                                        },
                                                                        "position": 0.5
                                                                      },
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "563def5d-49e8-4184-b2dd-b854e228eae7",
                                                                        "port": "start"
                                                                      },
                                                                      "target": {
                                                                        "cell": "f9e23cb6-288f-46ca-8452-203eb5c67627",
                                                                        "port": "fd4dd939-78fb-41a6-9482-2906be6fbf3a"
                                                                      }
                                                                    },
                                                                    {
                                                                      "shape": "edge",
                                                                      "attrs": {
                                                                        "line": {
                                                                          "stroke": "#ccd0db",
                                                                          "strokeWidth": 1,
                                                                          "targetMarker": {
                                                                            "name": "block",
                                                                            "width": 10,
                                                                            "height": 12
                                                                          }
                                                                        },
                                                                        "text": {
                                                                          "fill": "#000"
                                                                        }
                                                                      },
                                                                      "id": "cfd2741c-9600-41b9-8ed8-9e8fa137020e",
                                                                      "defaultLabel": {
                                                                        "markup": {
                                                                          "tagName": "foreignObject",
                                                                          "selector": "fo",
                                                                          "children": [
                                                                            {
                                                                              "ns": "http://www.w3.org/1999/xhtml",
                                                                              "tagName": "body",
                                                                              "selector": "foBody",
                                                                              "attrs": {
                                                                                "xmlns": "http://www.w3.org/1999/xhtml"
                                                                              },
                                                                              "style": {
                                                                                "width": "100%",
                                                                                "height": "100%",
                                                                                "background": "transparent"
                                                                              },
                                                                              "children": [
                                                                                {
                                                                                  "tagName": "div",
                                                                                  "selector": "foContent",
                                                                                  "style": {
                                                                                    "width": "100%",
                                                                                    "height": "100%"
                                                                                  }
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        "attrs": {
                                                                          "fo": {
                                                                            "overflow": "visible",
                                                                            "width": 1,
                                                                            "height": 1,
                                                                            "x": -1,
                                                                            "y": -1
                                                                          },
                                                                          "foContent": {
                                                                            "style": {
                                                                              "whiteSpace": "nowrap",
                                                                              "textAlign": "center",
                                                                              "lineHeight": "20px"
                                                                            }
                                                                          }
                                                                        },
                                                                        "position": 0.5
                                                                      },
                                                                      "zIndex": 0,
                                                                      "source": {
                                                                        "cell": "f9e23cb6-288f-46ca-8452-203eb5c67627",
                                                                        "port": "d7aca1ed-9f7d-4dab-aa8d-c2d7fc225825"
                                                                      },
                                                                      "target": {
                                                                        "cell": "1294ba2c-ac5a-4757-b39f-45882bd31860",
                                                                        "port": "end"
                                                                      }
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 1013,
                                                                        "y": 150
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#C8EBE0",
                                                                          "stroke": "#59CFAA",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "visible": true,
                                                                      "shape": "circle",
                                                                      "id": "563def5d-49e8-4184-b2dd-b854e228eae7",
                                                                      "data": {
                                                                        "nodeCode": "ROOT-VISUAL_CHART_QUERY",
                                                                        "nodeType": "ROOT"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "start": {
                                                                            "position": "bottom"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "start",
                                                                            "group": "start",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 33
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 1013,
                                                                        "y": 1017
                                                                      },
                                                                      "size": {
                                                                        "width": 26,
                                                                        "height": 26
                                                                      },
                                                                      "attrs": {
                                                                        "body": {
                                                                          "fill": "#FAC4C4",
                                                                          "stroke": "#FF4C4C",
                                                                          "strokeWidth": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "cursor": {
                                                                          "0": "p",
                                                                          "1": "o",
                                                                          "2": "i",
                                                                          "3": "n",
                                                                          "4": "t",
                                                                          "5": "e",
                                                                          "6": "r"
                                                                        }
                                                                      },
                                                                      "visible": true,
                                                                      "shape": "circle",
                                                                      "id": "1294ba2c-ac5a-4757-b39f-45882bd31860",
                                                                      "data": {
                                                                        "nodeCode": "END-VISUAL_CHART_QUERY",
                                                                        "nodeType": "END"
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "end": {
                                                                            "position": "top"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "id": "end",
                                                                            "group": "end",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            }
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 33
                                                                    },
                                                                    {
                                                                      "position": {
                                                                        "x": 976,
                                                                        "y": 526
                                                                      },
                                                                      "size": {
                                                                        "width": 100,
                                                                        "height": 40
                                                                      },
                                                                      "attrs": {
                                                                        "text": {
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "body": {
                                                                          "fill": "#FFF",
                                                                          "stroke": "#D9D9D9",
                                                                          "strokeWidth": 1,
                                                                          "rx": 2,
                                                                          "cursor": "pointer"
                                                                        },
                                                                        "label": {
                                                                          "x": 10,
                                                                          "text": "图表查询",
                                                                          "fill": "#1C1C1C",
                                                                          "fontSize": 12,
                                                                          "textWrap": {
                                                                            "width": -36,
                                                                            "height": "75%",
                                                                            "ellipsis": true,
                                                                            "breakWord": true
                                                                          }
                                                                        },
                                                                        "image": {
                                                                          "xlink:href": "http://172.23.16.169/micro-lowcode/packages/hzero_front_hlod/static/chart-query.15947583.svg",
                                                                          "x": 10,
                                                                          "refY": "50%",
                                                                          "refY2": -1,
                                                                          "yAlign": "middle",
                                                                          "width": 16,
                                                                          "height": 16,
                                                                          "cursor": "pointer"
                                                                        }
                                                                      },
                                                                      "visible": true,
                                                                      "shape": "rect",
                                                                      "id": "f9e23cb6-288f-46ca-8452-203eb5c67627",
                                                                      "data": {
                                                                        "nodeName": "图表查询",
                                                                        "nodeCode": "VISUAL_CHART_QUERY-1",
                                                                        "category": "DATA_OPERATE",
                                                                        "nodeType": "EVENT",
                                                                        "basicEventCode": "HZERO_CHARTS",
                                                                        "basicEventTypeCode": "FRONT",
                                                                        "isHidden": false,
                                                                        "tooltip": "查询图表数据，支持配置查询参数",
                                                                        "tenantId": 0,
                                                                        "readOnly": false
                                                                      },
                                                                      "markup": [
                                                                        {
                                                                          "tagName": "rect",
                                                                          "selector": "body"
                                                                        },
                                                                        {
                                                                          "tagName": "image",
                                                                          "selector": "image"
                                                                        },
                                                                        {
                                                                          "tagName": "text",
                                                                          "selector": "label"
                                                                        }
                                                                      ],
                                                                      "tools": {
                                                                        "items": [
                                                                          {
                                                                            "name": "tooltip",
                                                                            "args": {
                                                                              "tooltip": "图表查询"
                                                                            }
                                                                          }
                                                                        ],
                                                                        "name": null
                                                                      },
                                                                      "ports": {
                                                                        "groups": {
                                                                          "top": {
                                                                            "position": "top"
                                                                          },
                                                                          "bottom": {
                                                                            "position": "bottom"
                                                                          },
                                                                          "left": {
                                                                            "position": "left"
                                                                          },
                                                                          "right": {
                                                                            "position": "right"
                                                                          }
                                                                        },
                                                                        "items": [
                                                                          {
                                                                            "group": "top",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "fd4dd939-78fb-41a6-9482-2906be6fbf3a"
                                                                          },
                                                                          {
                                                                            "group": "bottom",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "d7aca1ed-9f7d-4dab-aa8d-c2d7fc225825"
                                                                          },
                                                                          {
                                                                            "group": "left",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "2a28dcdd-9d95-4e08-b632-7997ab4961bc"
                                                                          },
                                                                          {
                                                                            "group": "right",
                                                                            "attrs": {
                                                                              "circle": {
                                                                                "r": 5,
                                                                                "magnet": true,
                                                                                "stroke": "#0840F8",
                                                                                "strokeWidth": 1,
                                                                                "fill": "#fff"
                                                                              }
                                                                            },
                                                                            "id": "51c1ec97-dd72-4022-a227-194f65afe822"
                                                                          }
                                                                        ]
                                                                      },
                                                                      "zIndex": 34
                                                                    }
                                                                  ]
                                                                },
                                                                "eventFlowParams": [],
                                                                "conditionHeaders": [],
                                                                "relFlag": false,
                                                                "predefineHiddenFlag": false
                                                              }
                                                            ],
                                                              "debugLogPermissionFlag": true,
                                                                "permissionFlag": true,
                                                                  "globalStyleEnabledFlag": true,
                                                                    "globalStyles": [
                                                                      {
                                                                        "componentType": "PAGE",
                                                                        "styleConfig": {}
                                                                      },
                                                                      {
                                                                        "componentType": "TREE_TABLE",
                                                                        "styleConfig": {
                                                                          "treeTableStyle": {
                                                                            "fontSize": 20,
                                                                            "color": "#5B9BD5",
                                                                            "border": true,
                                                                            "borderColor": "#DD3612"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "TABLE",
                                                                        "styleConfig": {
                                                                          "tableBaseComp": {
                                                                            "lineCellBackgroundColor": "#DEEAF7"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "FORM",
                                                                        "styleConfig": {
                                                                          "formStyle": {
                                                                            "color": "#5B9BD5",
                                                                            "border": true,
                                                                            "borderColor": "#DD3612"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "BUTTON_CLASS",
                                                                        "styleConfig": {}
                                                                      },
                                                                      {
                                                                        "componentType": "CARD_GROUP",
                                                                        "styleConfig": {
                                                                          "cardGroupStyle": {
                                                                            "border": true,
                                                                            "borderColor": "#DD3612",
                                                                            "color": "#5B9BD5",
                                                                            "backgroundColor": "#DEEAF7"
                                                                          },
                                                                          "cardStyle": {
                                                                            "cardBackgroundColor": "#FDE0DB"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "TREE",
                                                                        "styleConfig": {
                                                                          "treeStyle": {
                                                                            "border": true,
                                                                            "fontSize": 20,
                                                                            "color": "#5B9BD5",
                                                                            "fieldColor": "#DD3612"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "CARD",
                                                                        "styleConfig": {
                                                                          "cardSelfStyle": {
                                                                            "border": true,
                                                                            "borderColor": "#DD3612",
                                                                            "color": "#5B9BD5"
                                                                          }
                                                                        }
                                                                      },
                                                                      {
                                                                        "componentType": "TIME_LINE",
                                                                        "styleConfig": {
                                                                          "timeLineStyle": {
                                                                            "border": true,
                                                                            "borderColor": "#DD3611",
                                                                            "fontSize": 20,
                                                                            "color": "#3F5BB6"
                                                                          }
                                                                        }
                                                                      }
                                                                    ]
  },
  "scripts": [],
    "otherPageData": [
      {
        "domainCode": "AI299",
        "functionCode": "771b5177879b4c689368f0fee2cc15bd",
        "pageCode": "8685f1bf783f496399669afc422bf7b5",
        "pageName": "收款核销记录",
        "valuePaths": []
      }
    ]
}
