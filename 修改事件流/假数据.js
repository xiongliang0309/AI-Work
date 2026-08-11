/**
 * @description 示例
 * @param input { } 
 * @return {void} 
 * @history
 */
function process(input) {
    // input 为传入的 json 数据
    // 从这里开始编写代码，代码可使用 javascript 编写，支持 ES6 语法，可通过右侧面板快速插入通用方法及参考字段
    // 可在外部定义其他方法，在该方法中进行调用，但主方法（process）只能有一个
    const { num1, num2, num3, num4 } = input;
    const midJson = {
        "code": "a28fce62c41c45b694c4f5f541a8f313",
        "name": "采购申请管理",
        "status": "MODIFY",
        "type": "PC",
        "descList": [
            "修改采购申请列表中【提示】按钮的事件流逻辑，将提示弹窗展示级别调整为【报错】"
        ],
        "containers": [],
        "structures": [
            {
                "code": "0f20e93ef1ab4e52aaa6bbef27779534",
                "name": "采购申请列表按钮组",
                "type": "TABLE_BUTTON_GROUP",
                "status": "MODIFY",
                "order": 0,
                "parentCode": "a28fce62c41c45b694c4f5f541a8f313",
                "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "descList": []
            }
        ],
        "components": [
            {
                "code": "98cd9aefc20c4d4fad5c830da3a861d5",
                "title": "提示",
                "type": "BUTTON",
                "status": "MODIFY",
                "order": 0,
                "parentCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "descList": [
                    "修改【提示】按钮的事件流逻辑，触发提示弹窗展示时以【报错】的弹窗级别展示"
                ]
            }
        ],
        "interactions": [
            {
                "code": "NEW-ACT-001",
                "title": "提示按钮展示报错级别弹窗",
                "status": "MODIFY",
                "descList": [
                    "点击采购申请列表中的【提示】按钮时，展示提示弹窗，并以【报错】的弹窗级别展示"
                ]
            }
        ],
        "conditionHeaders": [],
        "relations": [
            {
                "id": "",
                "fromType": "interaction",
                "fromCode": "NEW-ACT-001",
                "toType": "component",
                "toCode": "98cd9aefc20c4d4fad5c830da3a861d5",
                "status": "MODIFY",
                "descList": [
                    "将【提示】按钮的触发动作关联为展示【报错】级别的提示弹窗"
                ]
            }
        ],
        "componentRelations": []
    };
    const pageData = {
        "creationDate": "2026-06-10 15:49:13",
        "createdBy": "170949684223156224",
        "lastUpdateDate": "2026-06-10 15:49:48",
        "lastUpdatedBy": "170949684223156224",
        "objectVersionNumber": 2,
        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwFqIUZDeOcH7a8qdTTY1wmlMJpKaOap4v1j9c5SNti7fBperslZbm/NQ5GoVieLAR",
        "creator": "熊亮",
        "updater": "熊亮",
        "creatorLoginName": "22259",
        "updaterLoginName": "22259",
        "pageId": "=_nNzDokbaznF2Uj1Wld5ISiPgCmgskxHSSIgLHegYao==",
        "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
        "pageName": "采购申请管理-XL",
        "pageMode": "LOW_CODE",
        "pageType": "STANDARD",
        "enabledFlag": true,
        "publishStatus": "UNPUBLISHED",
        "lockedFlag": true,
        "lockedBy": "=iPVRCxNL7BUm5qmPxVTsfUgmcW7iK_gPUTDp1LUKpZk==",
        "orderSeq": 9800,
        "sourceType": "FEIDA",
        "attributeJson": {
            "valuePathCodes": [],
            "conditionHeaderCodes": [
                "7290b8040ca044009fdcbce6b0046cd1",
                "default"
            ]
        },
        "formPageFlag": true,
        "grayPublishFlag": false,
        "ignoreUserConflictFlag": false,
        "version": 1,
        "functionId": "=A-QstaaL9XjfP1OePZ8k5s_2zLuZPPcxY80nQEKENZc==",
        "domainId": "=APnqYQ0yY25MVpk1WjimsUJ6arTilXj-afKhQgGjHsY==",
        "tenantId": 0,
        "customFlag": false,
        "pageCategory": "STANDARD_COMPONENT",
        "keyencryptFlag": true,
        "lockedByUserName": "熊亮",
        "platform": "PC",
        "functionName": "曾强zq-采购申请管理2026-05-28 16:59:38",
        "domainCode": "ZQAI1",
        "domainName": "ZQAI领域1",
        "functionCode": "563da8d027e046218f4c1d0d7a4562da",
        "initCreateFlag": true,
        "fieldDefaults": [],
        "appCode": "ZQAPP2",
        "appName": "ZQ应用2",
        "layouts": [
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIw7tLRuaVicHzvpOV5/hpc/ecLCNfcOjoZ2c+FImNNmp3tiUvGhQGSNk/SwhzjhFYj",
                "layoutId": "=cUgC_6GyWRVL4UB7FJpQ3PX7VyUmF9Jlkehg8ruPLGI==",
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "layoutType": "FLOW",
                "x": 0,
                "y": 0,
                "w": 12,
                "h": 5,
                "version": 1,
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "orderSeq": 0,
                "tenantId": 0,
                "code": "29cf83c757d44b3dab0b89efb64cb32e"
            }
        ],
        "containers": [],
        "structures": [
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROb8UH+lQkBp0nmcLJ8bqWlc7olTLEcTwQ4mbv1tf1HlVg==",
                "structureId": "=TUKrH3Vtl3yLNpHiwg22_YeWaIaJy6APQTVP-c5AkEU==",
                "structureCode": "be9ae9ed6a2248219f60b023725e8d58",
                "structureType": "TABLE_STATISTICS_BODY",
                "parentStructureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {},
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_STATISTICS_BODY",
                "code": "be9ae9ed6a2248219f60b023725e8d58"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObH9R4O6qKv6bK6qK+JGH8l5Gak6FG9po52fXiv+jPWHg==",
                "structureId": "=dnibWPggNPsigG_A6NfsBLVZryEIiuBybaqLZ_HLeDI==",
                "structureCode": "e7d41bf508344df89d379a55ebc5c97d",
                "structureType": "PAGE_BUTTON_GROUP",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "title": {
                        "zh_CN": "采购申请管理-XL",
                        "en_US": "采购申请管理-XL"
                    },
                    "maxButtonCount": 0,
                    "event": {
                        "conditions": []
                    }
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "PAGE_BUTTON_GROUP",
                "code": "e7d41bf508344df89d379a55ebc5c97d"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROYSIAqwlOfwqKc/2AvHLPjUI8vz+jRCvpV3P18DawhswQ==",
                "structureId": "=qNu2QaQ4VZPyUrmkwlGl81MDb4ckTVdLu_zUqMyME3c==",
                "structureCode": "5518ecb5b0324077adf46f22fd1fbde9",
                "structureType": "PAGE_FIELD_GROUP",
                "parentStructureCode": "e7d41bf508344df89d379a55ebc5c97d",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "labelLayout": "none"
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "PAGE_FIELD_GROUP",
                "code": "5518ecb5b0324077adf46f22fd1fbde9"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROZUij8KC9CcqBGKyTqHTd7iH1EDv5wy/4lXsIexv7XhIQ==",
                "structureId": "=sFP-7BzZbfzeYtIdbp3PjZuhvEAoqLYZImF-AwDpesE==",
                "structureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "structureType": "TABLE",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 1,
                "attributeJson": {
                    "tableType": "APAAS",
                    "title": {
                        "en_US": "采购申请",
                        "zh_CN": "采购申请"
                    },
                    "placeholder": {
                        "zh_CN": null,
                        "en_US": null
                    },
                    "refreshBtnFlag": true,
                    "maxHeightUnit": "pixel",
                    "event": {
                        "conditions": [],
                        "defaultEvents": [],
                        "basicEventList": [],
                        "relationEvent": {},
                        "eventTrigger": [
                            {
                                "type": "defaultQuery",
                                "tabName": "默认查询",
                                "description": "默认查询",
                                "enabled": true,
                                "flowType": "predefine",
                                "flowCode": "SINGLE_PAGE_SELECT_V2"
                            },
                            {
                                "type": "searchQuery",
                                "tabName": "值更新事件",
                                "description": "值更新事件",
                                "enabled": true,
                                "flowType": "predefine",
                                "flowCode": "SINGLE_PAGE_SELECT_V2"
                            },
                            {
                                "type": "onQuery",
                                "tabName": "动态筛选",
                                "description": "静态查询",
                                "enabled": true,
                                "flowType": "predefine",
                                "flowCode": "SINGLE_PAGE_SELECT_V2"
                            },
                            {
                                "type": "afterCardDrag",
                                "tabName": "泳道数据拖拽后",
                                "description": "泳道数据拖拽后",
                                "enabled": true,
                                "flowType": "predefine",
                                "flowCode": "SAVE_V2"
                            }
                        ]
                    },
                    "styles": [
                        {
                            "icon": "summarize",
                            "iconColor": "#ABCAFF",
                            "headerBackgroundColor": "#F5F8FC",
                            "styleCode": "default"
                        }
                    ],
                    "showSearchCodeFlag": true
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObject": {
                    "_tls": {
                        "name": {
                            "en_US": "采购申请",
                            "zh_CN": "采购申请"
                        }
                    },
                    "businessObjectId": "=K_CcW2_SBh_4l01KYei-WU40h1OK2rncRrPssMCyP_g==",
                    "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                    "businessObjectName": "采购申请",
                    "sourceType": "PLATFORM",
                    "tenantId": 0,
                    "businessObjectType": "SINGLE",
                    "businessObjectCategory": "STANDARD",
                    "domainCode": "ZQAI1",
                    "domainName": "ZQAI领域1",
                    "businessObjectFields": [
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "主键",
                                    "zh_CN": "主键"
                                }
                            },
                            "businessObjectFieldId": "=oKSBk0FgMvTd9gSrmKlBk7VZryEIiuBybaqLZ_HLeDI==",
                            "businessObjectFieldCode": "id",
                            "businessObjectFieldName": "主键",
                            "originBusinessObjectFieldCode": "id",
                            "requiredFlag": false,
                            "componentType": "PRIMARY_KEY",
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": true,
                            "readOnlyFlag": false,
                            "aliasName": "id",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "id"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "申请编号",
                                    "zh_CN": "申请编号"
                                }
                            },
                            "businessObjectFieldId": "=pV3d4B3aq-1Xcb79dEnSRg1uTyCzWR7Mzk2y8fM0ByE==",
                            "businessObjectFieldCode": "requisitionNumber",
                            "businessObjectFieldName": "申请编号",
                            "originBusinessObjectFieldCode": "requisitionNumber",
                            "requiredFlag": false,
                            "maxLength": 20,
                            "componentType": "CODE_RULE",
                            "attributeJson": {
                                "componentType": "CODE_RULE",
                                "readOnlyFlag": false,
                                "codeRule": {
                                    "codeRuleAttrJsonVariableVOList": [],
                                    "isolationVariables": []
                                }
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "requisitionNumber",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "requisitionNumber"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "审批状态",
                                    "zh_CN": "审批状态"
                                }
                            },
                            "businessObjectFieldId": "=ymlVF2ugRaBRDA_vxn2n4pYqm_HVnF9aBf-acVRKOoc==",
                            "businessObjectFieldCode": "authorizationStatus",
                            "businessObjectFieldName": "审批状态",
                            "originBusinessObjectFieldCode": "authorizationStatus",
                            "requiredFlag": true,
                            "defaultValue": "NEW",
                            "maxLength": 11,
                            "componentType": "SINGLE_SELECT",
                            "attributeJson": {
                                "customOptionList": [
                                    {
                                        "orderSeq": 10,
                                        "value": "NEW",
                                        "meaning": {
                                            "zh_CN": "新建"
                                        }
                                    },
                                    {
                                        "orderSeq": 20,
                                        "value": "IN_PROGRESS",
                                        "meaning": {
                                            "zh_CN": "审批中"
                                        }
                                    },
                                    {
                                        "orderSeq": 30,
                                        "value": "APPROVED",
                                        "meaning": {
                                            "zh_CN": "审批通过"
                                        }
                                    },
                                    {
                                        "orderSeq": 40,
                                        "value": "REJECTED",
                                        "meaning": {
                                            "zh_CN": "审批拒绝"
                                        }
                                    },
                                    {
                                        "orderSeq": 50,
                                        "value": "CANCELLED",
                                        "meaning": {
                                            "zh_CN": "已取消"
                                        }
                                    }
                                ],
                                "componentType": "SINGLE_SELECT",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "authorizationStatus",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "authorizationStatus"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "说明",
                                    "zh_CN": "说明"
                                }
                            },
                            "businessObjectFieldId": "=CujAlzzIPwoCeqemOY3SJUJ6arTilXj-afKhQgGjHsY==",
                            "businessObjectFieldCode": "description",
                            "businessObjectFieldName": "说明",
                            "originBusinessObjectFieldCode": "description",
                            "requiredFlag": false,
                            "maxLength": 500,
                            "componentType": "TEXT_AREA",
                            "attributeJson": {
                                "componentType": "TEXT_AREA",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "description",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "description"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "申请部门",
                                    "zh_CN": "申请部门"
                                }
                            },
                            "businessObjectFieldId": "=znGdjbO0kEatTGrGJjiZ5MlCKuBR5W-Q3wFsyYYWtXo==",
                            "businessObjectFieldCode": "deptId",
                            "businessObjectFieldName": "申请部门",
                            "originBusinessObjectFieldCode": "deptId",
                            "requiredFlag": true,
                            "componentType": "LINK_RELATION",
                            "businessObjectOptionCode": "SYS_UNIT",
                            "attributeJson": {
                                "componentType": "LINK_RELATION"
                            },
                            "linkRelationType": "ONE_TO_MANY",
                            "exportableFlag": true,
                            "optionType": "BUSINESS_OBJECT_OPTION",
                            "optionDisplayFieldCode": "unitName",
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "businessObjectOptionName": "组织(集团/公司/部门)",
                            "sourceType": "STANDARD",
                            "masterBusinessObjectCode": "SYS_UNIT",
                            "optionDisplayFieldAliasCode": "unitName",
                            "optionCuxPkCode": "unitId",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "deptId",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "deptId"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "申请人",
                                    "zh_CN": "申请人"
                                }
                            },
                            "businessObjectFieldId": "=YFB1xsIRHBgF5twp9XWXRb5c7cTBF8PamvDnw5EgatE==",
                            "businessObjectFieldCode": "applicantId",
                            "businessObjectFieldName": "申请人",
                            "originBusinessObjectFieldCode": "applicantId",
                            "requiredFlag": true,
                            "componentType": "LINK_RELATION",
                            "businessObjectOptionCode": "SYS_USER",
                            "attributeJson": {
                                "componentType": "LINK_RELATION"
                            },
                            "linkRelationType": "ONE_TO_MANY",
                            "exportableFlag": true,
                            "optionType": "BUSINESS_OBJECT_OPTION",
                            "optionDisplayFieldCode": "realName",
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "businessObjectOptionName": "用户（仅启用）",
                            "sourceType": "STANDARD",
                            "masterBusinessObjectCode": "SYS_USER",
                            "optionDisplayFieldAliasCode": "realName",
                            "optionCuxPkCode": "id",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "applicantId",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "applicantId"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "联系手机",
                                    "zh_CN": "联系手机"
                                }
                            },
                            "businessObjectFieldId": "=aZYJMbDqGFpcCC8HmT7x7w1uTyCzWR7Mzk2y8fM0ByE==",
                            "businessObjectFieldCode": "mobile",
                            "businessObjectFieldName": "联系手机",
                            "originBusinessObjectFieldCode": "mobile",
                            "requiredFlag": false,
                            "maxLength": 15,
                            "componentType": "PHONE_NUMBER",
                            "attributeJson": {
                                "componentType": "PHONE_NUMBER",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "pattern": "^((13[0-9])|(14[0,1,4-9])|(15[0-3,5-9])|(16[2,5,6,7])|(17[0-8])|(18[0-9])|(19[0-3,5-9]))\\d{8}$",
                            "patternRule": "common",
                            "patternErrorMessage": [
                                {
                                    "code": "zh_CN",
                                    "name": "简体中文",
                                    "value": "请输入正确的手机号!"
                                },
                                {
                                    "code": "en_US",
                                    "name": "English",
                                    "value": "Please enter the correct phone number!"
                                }
                            ],
                            "aliasName": "mobile",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "mobile"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "联系邮箱",
                                    "zh_CN": "联系邮箱"
                                }
                            },
                            "businessObjectFieldId": "=tqgDr_LjJh9qcXNmj06s7ZuhvEAoqLYZImF-AwDpesE==",
                            "businessObjectFieldCode": "email",
                            "businessObjectFieldName": "联系邮箱",
                            "originBusinessObjectFieldCode": "email",
                            "requiredFlag": false,
                            "maxLength": 50,
                            "componentType": "EMAIL",
                            "attributeJson": {
                                "componentType": "EMAIL"
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "pattern": "^\\w+([-+.]\\w+)*@\\w+([-.]\\w+)*\\.\\w+([-.]\\w+)*$",
                            "patternRule": "common",
                            "patternErrorMessage": [
                                {
                                    "code": "zh_CN",
                                    "name": "简体中文",
                                    "value": "请输入正确的邮箱!"
                                },
                                {
                                    "code": "en_US",
                                    "name": "English",
                                    "value": "Please enter the correct email address!"
                                }
                            ],
                            "aliasName": "email",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "email"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "期望到货日期",
                                    "zh_CN": "期望到货日期"
                                }
                            },
                            "businessObjectFieldId": "=uTw2KCgovDcYBzd3wnGlck40B9f-b0VA-J37fEpRpt0==",
                            "businessObjectFieldCode": "expectedDate",
                            "businessObjectFieldName": "期望到货日期",
                            "originBusinessObjectFieldCode": "expectedDate",
                            "requiredFlag": false,
                            "componentType": "DATE_SELECTION_BOX",
                            "attributeJson": {
                                "componentType": "DATE_SELECTION_BOX",
                                "displayFormat": "YYYY-MM-DD"
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "LocalDate",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "expectedDate",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "expectedDate"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "紧急程度",
                                    "zh_CN": "紧急程度"
                                }
                            },
                            "businessObjectFieldId": "=uBOr1jP0q7H4pFtYxxr3oazDeMtYNDLaznh_CHS36o4==",
                            "businessObjectFieldCode": "urgency",
                            "businessObjectFieldName": "紧急程度",
                            "originBusinessObjectFieldCode": "urgency",
                            "requiredFlag": false,
                            "maxLength": 6,
                            "componentType": "SINGLE_SELECT",
                            "attributeJson": {
                                "customOptionList": [
                                    {
                                        "orderSeq": 10,
                                        "value": "LOW",
                                        "meaning": {
                                            "zh_CN": "低"
                                        }
                                    },
                                    {
                                        "orderSeq": 20,
                                        "value": "MEDIUM",
                                        "meaning": {
                                            "zh_CN": "中"
                                        }
                                    },
                                    {
                                        "orderSeq": 30,
                                        "value": "HIGH",
                                        "meaning": {
                                            "zh_CN": "高"
                                        }
                                    }
                                ],
                                "componentType": "SINGLE_SELECT",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "urgency",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "urgency"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "是否框架协议",
                                    "zh_CN": "是否框架协议"
                                }
                            },
                            "businessObjectFieldId": "=MbNEabE5NwEZXMaOM8xXS5uhvEAoqLYZImF-AwDpesE==",
                            "businessObjectFieldCode": "isFramework",
                            "businessObjectFieldName": "是否框架协议",
                            "originBusinessObjectFieldCode": "isFramework",
                            "requiredFlag": true,
                            "defaultValue": "0",
                            "componentType": "SWITCH",
                            "attributeJson": {
                                "componentType": "SWITCH",
                                "customOptionList": [
                                    {
                                        "value": "1",
                                        "orderSeq": 10,
                                        "meaning": {
                                            "zh_CN": "是"
                                        }
                                    },
                                    {
                                        "value": "0",
                                        "orderSeq": 20,
                                        "meaning": {
                                            "zh_CN": "否"
                                        }
                                    }
                                ]
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Byte",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "isFramework",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "isFramework"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "预算金额",
                                    "zh_CN": "预算金额"
                                }
                            },
                            "businessObjectFieldId": "=han3D8nGdVtztaaCzoEnFLwrnZFiPIe-Q8R8Jm2ykBA==",
                            "businessObjectFieldCode": "budgetAmount",
                            "businessObjectFieldName": "预算金额",
                            "originBusinessObjectFieldCode": "budgetAmount",
                            "requiredFlag": false,
                            "componentType": "MONEY",
                            "digitalAccuracy": 2,
                            "attributeJson": {
                                "componentType": "MONEY",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "BigDecimal",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "budgetAmount",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "budgetAmount"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "申请总金额",
                                    "zh_CN": "申请总金额"
                                }
                            },
                            "businessObjectFieldId": "=55OBCb3bgRj43wlI5q4823QVLyv4NH6ZiV2xc7_0cxU==",
                            "businessObjectFieldCode": "totalAmount",
                            "businessObjectFieldName": "申请总金额",
                            "originBusinessObjectFieldCode": "totalAmount",
                            "requiredFlag": false,
                            "componentType": "MONEY",
                            "digitalAccuracy": 2,
                            "attributeJson": {
                                "componentType": "MONEY",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "BigDecimal",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "totalAmount",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "totalAmount"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "预算占比",
                                    "zh_CN": "预算占比"
                                }
                            },
                            "businessObjectFieldId": "=-1fiB5iR51vHz8cfLs1dwqzDeMtYNDLaznh_CHS36o4==",
                            "businessObjectFieldCode": "budgetRate",
                            "businessObjectFieldName": "预算占比",
                            "originBusinessObjectFieldCode": "budgetRate",
                            "requiredFlag": false,
                            "componentType": "PERCENTAGE",
                            "digitalAccuracy": 2,
                            "attributeJson": {
                                "componentType": "PERCENTAGE",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "BigDecimal",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "budgetRate",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "budgetRate"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "采购地址",
                                    "zh_CN": "采购地址"
                                }
                            },
                            "businessObjectFieldId": "=d_DCYyo0ylxQ2hyRO8Co_bVZryEIiuBybaqLZ_HLeDI==",
                            "businessObjectFieldCode": "deliveryAddress",
                            "businessObjectFieldName": "采购地址",
                            "originBusinessObjectFieldCode": "deliveryAddress",
                            "requiredFlag": false,
                            "componentType": "LOCATION",
                            "attributeJson": {
                                "componentType": "LOCATION",
                                "readOnlyFlag": false
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "deliveryAddress",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "deliveryAddress"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "附件",
                                    "zh_CN": "附件"
                                }
                            },
                            "businessObjectFieldId": "=wdQtdwFG1a8vI--Bz7mb8VMDb4ckTVdLu_zUqMyME3c==",
                            "businessObjectFieldCode": "attachments",
                            "businessObjectFieldName": "附件",
                            "originBusinessObjectFieldCode": "attachments",
                            "requiredFlag": false,
                            "maxLength": 240,
                            "componentType": "APPENDIX",
                            "attributeJson": {
                                "componentType": "APPENDIX"
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "String",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": false,
                            "aliasName": "attachments",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "attachments"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Tenant ID",
                                    "zh_CN": "租户ID"
                                }
                            },
                            "businessObjectFieldId": "=CYj6lPyFl2gu7xUP3oUk0MlCKuBR5W-Q3wFsyYYWtXo==",
                            "businessObjectFieldCode": "tenantId",
                            "businessObjectFieldName": "租户ID",
                            "originBusinessObjectFieldCode": "tenantId",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "0",
                            "componentType": "NUMBER_FIELD",
                            "attributeJson": {
                                "componentType": "NUMBER_FIELD",
                                "readOnlyFlag": true
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "tenantId",
                            "templateCode": "SYS",
                            "fieldBehavior": "tenantId",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "tenantId"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Record Version",
                                    "zh_CN": "记录版本号"
                                }
                            },
                            "businessObjectFieldId": "=NF_owgD0oAik5PgQCvzR2XQVLyv4NH6ZiV2xc7_0cxU==",
                            "businessObjectFieldCode": "objectVersionNumber",
                            "businessObjectFieldName": "记录版本号",
                            "originBusinessObjectFieldCode": "objectVersionNumber",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "1",
                            "componentType": "NUMBER_FIELD",
                            "attributeJson": {
                                "componentType": "NUMBER_FIELD",
                                "readOnlyFlag": true
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "objectVersionNumber",
                            "templateCode": "SYS",
                            "fieldBehavior": "objectVersionNumber",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "objectVersionNumber"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Creator",
                                    "zh_CN": "创建人"
                                }
                            },
                            "businessObjectFieldId": "=o9-3NFbKfjaQYYYAFKnWj1DYjI5RaP0BWAQXhTx_7ms==",
                            "businessObjectFieldCode": "createdBy",
                            "businessObjectFieldName": "创建人",
                            "originBusinessObjectFieldCode": "createdBy",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "0",
                            "componentType": "LINK_RELATION",
                            "attributeJson": {
                                "componentType": "LINK_RELATION",
                                "readOnlyFlag": true
                            },
                            "linkRelationType": "ONE_TO_ONE",
                            "exportableFlag": true,
                            "optionType": "BUSINESS_OBJECT_OPTION",
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "sourceType": "STANDARD",
                            "masterBusinessObjectCode": "SYS_USER",
                            "optionCuxPkCode": "id",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "createdBy",
                            "templateCode": "SYS",
                            "fieldBehavior": "createdBy",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "createdBy"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Creation Time",
                                    "zh_CN": "创建时间"
                                }
                            },
                            "businessObjectFieldId": "=tBLI4BSHJw-MHqQdQHHLPOUI01wonwU1Ry9fzJ4A-RU==",
                            "businessObjectFieldCode": "creationDate",
                            "businessObjectFieldName": "创建时间",
                            "originBusinessObjectFieldCode": "creationDate",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "CURRENT_TIMESTAMP",
                            "componentType": "DATETIME_SELECTION_BOX",
                            "attributeJson": {
                                "componentType": "DATETIME_SELECTION_BOX",
                                "readOnlyFlag": true
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "ZonedDateTime",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "creationDate",
                            "templateCode": "SYS",
                            "fieldBehavior": "creationDate",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "creationDate"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Last Updated By",
                                    "zh_CN": "最后更新人"
                                }
                            },
                            "businessObjectFieldId": "=z4dI0L_rA2uFQeDtI0BL56zDeMtYNDLaznh_CHS36o4==",
                            "businessObjectFieldCode": "lastUpdatedBy",
                            "businessObjectFieldName": "最后更新人",
                            "originBusinessObjectFieldCode": "lastUpdatedBy",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "0",
                            "componentType": "LINK_RELATION",
                            "attributeJson": {
                                "componentType": "LINK_RELATION",
                                "readOnlyFlag": true
                            },
                            "linkRelationType": "ONE_TO_ONE",
                            "exportableFlag": true,
                            "optionType": "BUSINESS_OBJECT_OPTION",
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "Long",
                            "sourceType": "STANDARD",
                            "masterBusinessObjectCode": "SYS_USER",
                            "optionCuxPkCode": "id",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "lastUpdatedBy",
                            "templateCode": "SYS",
                            "fieldBehavior": "lastUpdatedBy",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "lastUpdatedBy"
                        },
                        {
                            "_tls": {
                                "name": {
                                    "en_US": "Last Update Time",
                                    "zh_CN": "最后更新时间"
                                }
                            },
                            "businessObjectFieldId": "=ERIDMuba3-cWI-_Yz5pltZYqm_HVnF9aBf-acVRKOoc==",
                            "businessObjectFieldCode": "lastUpdateDate",
                            "businessObjectFieldName": "最后更新时间",
                            "originBusinessObjectFieldCode": "lastUpdateDate",
                            "requiredFlag": false,
                            "defaultValueType": "NORMAL",
                            "defaultValue": "CURRENT_TIMESTAMP",
                            "componentType": "DATETIME_SELECTION_BOX",
                            "attributeJson": {
                                "componentType": "DATETIME_SELECTION_BOX",
                                "readOnlyFlag": true
                            },
                            "exportableFlag": true,
                            "multiLanguageFlag": false,
                            "storageEncryptFlag": false,
                            "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                            "dataType": "ZonedDateTime",
                            "sourceType": "STANDARD",
                            "primaryKeyFlag": false,
                            "readOnlyFlag": true,
                            "aliasName": "lastUpdateDate",
                            "templateCode": "SYS",
                            "fieldBehavior": "lastUpdateDate",
                            "entityFieldFlag": true,
                            "realBusinessObjectFieldCode": "lastUpdateDate"
                        }
                    ],
                    "businessObjectAssociateList": [],
                    "physicalModelType": "TABLE",
                    "aggregationFieldList": [],
                    "serviceCode": "hzero-lowcode-data",
                    "primaryKey": "id",
                    "routeId": "data",
                    "tableName": "zqai1_purchase_requisition",
                    "aliasCodes": [
                        "objectVersionNumber",
                        "lastUpdatedBy",
                        "requisitionNumber",
                        "attachments",
                        "unitName",
                        "lastUpdateDate",
                        "deptId",
                        "mobile",
                        "description",
                        "expectedDate",
                        "creationDate",
                        "authorizationStatus",
                        "realName",
                        "totalAmount",
                        "urgency",
                        "budgetAmount",
                        "deliveryAddress",
                        "createdBy",
                        "tenantId",
                        "id",
                        "budgetRate",
                        "applicantId",
                        "email",
                        "isFramework"
                    ]
                },
                "bindBusinessObjectName": "采购申请",
                "domainCode": "ZQAI1",
                "domainName": "ZQAI领域1",
                "bindBusinessObjectId": "=K_CcW2_SBh_4l01KYei-WU40h1OK2rncRrPssMCyP_g==",
                "appCategory": "STANDARD",
                "extendsStructure": false,
                "actualStructureType": "APAAS",
                "code": "ae73bc1af70b48e582c34cb8713a7f90"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROZQgR2SZUxVt8ly7FED3ukxGd7LPMP2r+i7FPJBHUOfKA==",
                "structureId": "=DtqoQmvDRZ-HPCo7Vu4350gmcW7iK_gPUTDp1LUKpZk==",
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "structureType": "TABLE_BODY",
                "parentStructureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "defaultOrder": [
                        {
                            "orderSeq": 0,
                            "orderFieldCode": "id",
                            "orderDirection": "desc"
                        }
                    ]
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_BODY",
                "code": "cadf93833b2a41188fa232c9ff55232f"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROYZ34XrU6/wM809vQnR1+UV0oMzXItTS/iugkBViR/NjQ==",
                "structureId": "=NIvvseGwN2ZP4lgRWK304eUI01wonwU1Ry9fzJ4A-RU==",
                "structureCode": "70b2894104ae4fe3871fed9cf9c288da",
                "structureType": "TABLE_BODY_ORDER",
                "parentStructureCode": "cadf93833b2a41188fa232c9ff55232f",
                "hiddenFlag": true,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {},
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_BODY_ORDER",
                "code": "70b2894104ae4fe3871fed9cf9c288da"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROZn+VsfcGQpj44NlO5WjFaWEMDkzIpPuRhCpuv6f0KAXA==",
                "structureId": "=o_UNY6UNQR3oGzd1PoLsGslCKuBR5W-Q3wFsyYYWtXo==",
                "structureCode": "d5c18012b1424e12b7cb11811f673846",
                "structureType": "TABLE_LINE_BUTTON_GROUP",
                "parentStructureCode": "cadf93833b2a41188fa232c9ff55232f",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "title": {
                        "en_US": "Action",
                        "zh_CN": "操作"
                    }
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_LINE_BUTTON_GROUP",
                "code": "d5c18012b1424e12b7cb11811f673846"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROaGtDHM4uXwd2ByGa+4/88OPnyAdTsIDh/ThDaIp98cYQ==",
                "structureId": "=UmOqZORSs2e4C9jjwBTJVJYqm_HVnF9aBf-acVRKOoc==",
                "structureCode": "59a9909692fc45c39455934068c046cd",
                "structureType": "TABLE_QUERY_FORM",
                "parentStructureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {},
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_QUERY_FORM",
                "code": "59a9909692fc45c39455934068c046cd"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZRObQKwWmuJDp4kBVC0GGyQZGH1EDv5wy/4lXsIexv7XhIQ==",
                "structureId": "=S4j2OOlzeZU_wrqNUIfK2JuhvEAoqLYZImF-AwDpesE==",
                "structureCode": "2ef6b6023f54439ebc012d2208dfbec0",
                "structureType": "TABLE_FILTER_BAR",
                "parentStructureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {},
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_FILTER_BAR",
                "code": "2ef6b6023f54439ebc012d2208dfbec0"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwIvuKboaOWjR6IMmT0LSxN0Q08YU2Guo6SpM+KMbZROYbYz89DufCpIyLpJgZjX/R1uzJHDl/Vim4g8gY2A7hlA==",
                "structureId": "=U9R9Fc_IBbRxbF4Nlg38J040B9f-b0VA-J37fEpRpt0==",
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "structureType": "TABLE_BUTTON_GROUP",
                "parentStructureCode": "ae73bc1af70b48e582c34cb8713a7f90",
                "hiddenFlag": false,
                "createBusinessObjectFlag": false,
                "createBusinessObjectSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "maxButtonCount": 5
                },
                "version": 1,
                "layoutCode": "29cf83c757d44b3dab0b89efb64cb32e",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "extendsStructure": false,
                "actualStructureType": "TABLE_BUTTON_GROUP",
                "code": "0f20e93ef1ab4e52aaa6bbef27779534"
            }
        ],
        "components": [
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QqQVyppC85kpYRWfLZtbRJ1wfck5o89cdQM6eXmUPpvQA==",
                "componentId": "=dP6Cgw6Xm9Kn2GrhRx4KVVDYjI5RaP0BWAQXhTx_7ms==",
                "componentCode": "654d2b58d94344cf9617dbd4ff5ae57f",
                "componentType": "SINGLE_SELECT",
                "abstractComponentType": "Select",
                "businessObjectFieldCode": "authorizationStatus",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "label": {
                        "en_US": "审批状态",
                        "zh_CN": "审批状态"
                    },
                    "comparator": "EQUAL",
                    "verticalFlag": false,
                    "displayStyle": "radio",
                    "contentType": "fixedValue",
                    "event": {
                        "conditions": []
                    },
                    "valuePathCodes": {},
                    "content": [
                        {
                            "key": "NEW",
                            "optionCode": "NEW",
                            "optionName": {
                                "zh_CN": "新建"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "IN_PROGRESS",
                            "optionCode": "IN_PROGRESS",
                            "optionName": {
                                "zh_CN": "审批中"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "APPROVED",
                            "optionCode": "APPROVED",
                            "optionName": {
                                "zh_CN": "审批通过"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "REJECTED",
                            "optionCode": "REJECTED",
                            "optionName": {
                                "zh_CN": "审批拒绝"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "CANCELLED",
                            "optionCode": "CANCELLED",
                            "optionName": {
                                "zh_CN": "已取消"
                            },
                            "defaultOptionFlag": false
                        }
                    ]
                },
                "structureCode": "2ef6b6023f54439ebc012d2208dfbec0",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=ymlVF2ugRaBRDA_vxn2n4pYqm_HVnF9aBf-acVRKOoc==",
                "businessObjectFieldName": "审批状态",
                "structureType": "TABLE_FILTER_BAR",
                "businessObjectFieldAliasName": "authorizationStatus",
                "code": "654d2b58d94344cf9617dbd4ff5ae57f"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QrAd8QwUprJCZ2SZUuGNhejVxo88TE+DJ+jzG+53VtlGw==",
                "componentId": "=jAx2lYAHrN0D-5Xq_xL8Tm9wDG1KGwS-AkxLxV4DB1g==",
                "componentCode": "628883b838ea4ac3bba4a25cafd9684f",
                "componentType": "LIST_LINE_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_ROW_EDIT",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "label": {
                        "zh_CN": "编辑",
                        "en_US": "Edit"
                    },
                    "relationCodes": [],
                    "defaultTypeOverwrite": "edit",
                    "eventFlow": {
                        "flowCode": "SAVE_V2",
                        "flowType": "predefine"
                    },
                    "saveBtnLabel": {
                        "en_US": "Save",
                        "zh_CN": "保存"
                    },
                    "saveBtnToolTipText": {
                        "en_US": "Save",
                        "zh_CN": "保存"
                    },
                    "cancelBtnLabel": {
                        "en_US": "Cancel",
                        "zh_CN": "取消"
                    },
                    "cancelBtnToolTipText": {
                        "en_US": "Cancel",
                        "zh_CN": "取消"
                    }
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "d5c18012b1424e12b7cb11811f673846",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_LINE_BUTTON_GROUP",
                "code": "628883b838ea4ac3bba4a25cafd9684f"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qq3BbjdKwkN7NoC0Ynm7eeSPnyAdTsIDh/ThDaIp98cYQ==",
                "componentId": "=yrEj5sMRH3w2Wr7NRp5_-pYqm_HVnF9aBf-acVRKOoc==",
                "componentCode": "938549869aa54d81b02a5c4e65e94269",
                "componentType": "LINK_RELATION",
                "abstractComponentType": "Lov",
                "businessObjectFieldCode": "deptId",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": true,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "showMark": false,
                    "label": {
                        "en_US": "Applicant Department",
                        "zh_CN": "申请部门"
                    },
                    "textAlign": "default",
                    "contentTextAlign": "default",
                    "lovType": "BUSINESS_OBJECT_OPTION",
                    "lovObj": {
                        "businessObjectOptionCode": "SYS_UNIT",
                        "businessObjectCode": "SYS_UNIT",
                        "valueField": "unitId",
                        "displayField": "unitName",
                        "businessObjectOptionName": "组织(集团/公司/部门)"
                    },
                    "styles": [
                        {
                            "styleCode": "default"
                        }
                    ]
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=znGdjbO0kEatTGrGJjiZ5MlCKuBR5W-Q3wFsyYYWtXo==",
                "businessObjectFieldName": "申请部门",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "deptId",
                "code": "938549869aa54d81b02a5c4e65e94269"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QoXKs5N9sYVXeSPtv5UymxaGd7LPMP2r+i7FPJBHUOfKA==",
                "componentId": "=gad6taWHC_rjDisyMZclMkgmcW7iK_gPUTDp1LUKpZk==",
                "componentCode": "08ac1d2212ba475494d887b5c6a8f0aa",
                "componentType": "CODE_RULE",
                "abstractComponentType": "Input",
                "businessObjectFieldCode": "requisitionNumber",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": true,
                "requiredFlag": true,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "showMark": false,
                    "maxLength": 20,
                    "multiValueFlag": false,
                    "defaultValue": {},
                    "event": {
                        "conditions": [],
                        "eventTrigger": []
                    },
                    "valuePathCodes": {},
                    "label": {
                        "en_US": "申请编号",
                        "zh_CN": "申请编号"
                    },
                    "patternRule": "custom"
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=pV3d4B3aq-1Xcb79dEnSRg1uTyCzWR7Mzk2y8fM0ByE==",
                "businessObjectFieldName": "申请编号",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "requisitionNumber",
                "code": "08ac1d2212ba475494d887b5c6a8f0aa"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qo/kgLruKJgNRQLIN2cQSLNI8vz+jRCvpV3P18DawhswQ==",
                "componentId": "=HCvvrNML6pCKYlDpwpFBBlMDb4ckTVdLu_zUqMyME3c==",
                "componentCode": "98cd9aefc20c4d4fad5c830da3a861d5",
                "componentType": "LIST_HEAD_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "067bafa6-bbd2-441c-b8d4-5e04a238306d",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "label": {
                        "en_US": "CustomButton",
                        "zh_CN": "提示"
                    },
                    "relationCodes": [
                        ""
                    ],
                    "eventFlow": {
                        "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                        "flowName": "提示弹窗",
                        "flowType": "custom",
                        "eventInParams": []
                    }
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_BUTTON_GROUP",
                "code": "98cd9aefc20c4d4fad5c830da3a861d5"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qr92Mre0lUUNS7m2gYW1kjYmaWEx3R2yGeP7FiRpxTiWw==",
                "componentId": "=gi-TS6u-TuNyjajOHsNR5Q1uTyCzWR7Mzk2y8fM0ByE==",
                "componentCode": "e7e0a6dfd83b4172996608a20630b8ab",
                "componentType": "LIST_LINE_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "b5c6d7e8f9014234ab56cd78ef901234",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 0,
                "attributeJson": {
                    "label": {
                        "en_US": "Detail",
                        "zh_CN": "详情"
                    }
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "d5c18012b1424e12b7cb11811f673846",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_LINE_BUTTON_GROUP",
                "code": "e7e0a6dfd83b4172996608a20630b8ab"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QpzT2wxGVuFl3bs0VSTBoLBGd7LPMP2r+i7FPJBHUOfKA==",
                "componentId": "=SNSMee0rD8Xj3V2GgNr4ekgmcW7iK_gPUTDp1LUKpZk==",
                "componentCode": "3a1fca0973884967bf6defbe34bf32a5",
                "componentType": "LINK_RELATION",
                "abstractComponentType": "Lov",
                "businessObjectFieldCode": "applicantId",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": true,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 1,
                "attributeJson": {
                    "showMark": false,
                    "label": {
                        "en_US": "Applicant",
                        "zh_CN": "申请人"
                    },
                    "textAlign": "default",
                    "contentTextAlign": "default",
                    "lovType": "BUSINESS_OBJECT_OPTION",
                    "lovObj": {
                        "businessObjectOptionCode": "SYS_USER",
                        "businessObjectCode": "SYS_USER",
                        "valueField": "id",
                        "displayField": "realName",
                        "businessObjectOptionName": "用户（仅启用）"
                    },
                    "styles": [
                        {
                            "styleCode": "default"
                        }
                    ]
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=YFB1xsIRHBgF5twp9XWXRb5c7cTBF8PamvDnw5EgatE==",
                "businessObjectFieldName": "申请人",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "applicantId",
                "code": "3a1fca0973884967bf6defbe34bf32a5"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qr7TLdoV9wymLtVBTZ0IIVXwK0XWVlTn3jEK87nP0CnMA==",
                "componentId": "=3iQMTAdJU_8vWG1kNJllgh4wd3aeKI4vr3AuiUQB8jY==",
                "componentCode": "775a9cd66bb84670b41f3970ea196582",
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
                "structureCode": "e7d41bf508344df89d379a55ebc5c97d",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "PAGE_BUTTON_GROUP",
                "code": "775a9cd66bb84670b41f3970ea196582"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qpo5Mjt8lCG24steqAAC7qWH1EDv5wy/4lXsIexv7XhIQ==",
                "componentId": "=1EYOzxFNsw3vh8YuNWc1upuhvEAoqLYZImF-AwDpesE==",
                "componentCode": "ec488ba51bcb4eda918621933d1985d8",
                "componentType": "SINGLE_SELECT",
                "abstractComponentType": "Select",
                "businessObjectFieldCode": "authorizationStatus",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 1,
                "attributeJson": {
                    "showMark": false,
                    "label": {
                        "en_US": "审批状态",
                        "zh_CN": "审批状态"
                    },
                    "verticalFlag": false,
                    "displayStyle": "radio",
                    "contentType": "fixedValue",
                    "optionStyle": "textStyle",
                    "event": {
                        "conditions": [],
                        "eventTrigger": []
                    },
                    "valuePathCodes": {},
                    "content": [
                        {
                            "key": "NEW",
                            "optionCode": "NEW",
                            "optionName": {
                                "zh_CN": "新建"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "IN_PROGRESS",
                            "optionCode": "IN_PROGRESS",
                            "optionName": {
                                "zh_CN": "审批中"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "APPROVED",
                            "optionCode": "APPROVED",
                            "optionName": {
                                "zh_CN": "审批通过"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "REJECTED",
                            "optionCode": "REJECTED",
                            "optionName": {
                                "zh_CN": "审批拒绝"
                            },
                            "defaultOptionFlag": false
                        },
                        {
                            "key": "CANCELLED",
                            "optionCode": "CANCELLED",
                            "optionName": {
                                "zh_CN": "已取消"
                            },
                            "defaultOptionFlag": false
                        }
                    ]
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=ymlVF2ugRaBRDA_vxn2n4pYqm_HVnF9aBf-acVRKOoc==",
                "businessObjectFieldName": "审批状态",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "authorizationStatus",
                "code": "ec488ba51bcb4eda918621933d1985d8"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QqaSYdOJkhBgtn7afwt23K21uzJHDl/Vim4g8gY2A7hlA==",
                "componentId": "=CjCKIelA4eVepHr3Wpr4ck40B9f-b0VA-J37fEpRpt0==",
                "componentCode": "2ab6e94be716420bbdac55de2eeb6faf",
                "componentType": "LIST_LINE_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_ROW_DELETE",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 1,
                "attributeJson": {
                    "label": {
                        "zh_CN": "删除",
                        "en_US": "Delete"
                    },
                    "relationCodes": [],
                    "eventFlow": {
                        "flowCode": "DATA_DELETE_V2",
                        "flowType": "predefine"
                    }
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "d5c18012b1424e12b7cb11811f673846",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_LINE_BUTTON_GROUP",
                "code": "2ab6e94be716420bbdac55de2eeb6faf"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QpCTMuQsdto6PgPbZtoBPfmmaWEx3R2yGeP7FiRpxTiWw==",
                "componentId": "=tlr3fWxY9M_QsB5RpnoIOQ1uTyCzWR7Mzk2y8fM0ByE==",
                "componentCode": "0ed517fa666548c186b2385039e5f826",
                "componentType": "LIST_HEAD_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_EXPORT",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 1,
                "attributeJson": {
                    "label": {
                        "zh_CN": "导出",
                        "en_US": "Export"
                    },
                    "relationCodes": [],
                    "eventFlow": {
                        "flowCode": "LIST_EXPORT_V2",
                        "flowType": "predefine"
                    },
                    "styles": [
                        {
                            "type": "textAndIcon",
                            "icon": "launch",
                            "styleCode": "default"
                        }
                    ]
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_BUTTON_GROUP",
                "code": "0ed517fa666548c186b2385039e5f826"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qr8kL2YvUeOh5WkpkwLqaxBI8vz+jRCvpV3P18DawhswQ==",
                "componentId": "=QF8oR1i1Li1bnzyspc3V21MDb4ckTVdLu_zUqMyME3c==",
                "componentCode": "376dad661b1e4ad8989b159fe8662384",
                "componentType": "LIST_HEAD_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_DELETE",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 2,
                "attributeJson": {
                    "label": {
                        "zh_CN": "删除",
                        "en_US": "Delete"
                    },
                    "relationCodes": [],
                    "eventFlow": {
                        "flowCode": "DATA_DELETE_V2",
                        "flowType": "predefine"
                    },
                    "styles": [
                        {
                            "type": "textAndIcon",
                            "icon": "delete_black-o",
                            "styleCode": "default",
                            "colorType": "red"
                        }
                    ]
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_BUTTON_GROUP",
                "code": "376dad661b1e4ad8989b159fe8662384"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QoJcdzvpJo/TkCVAVAm/TCPENCIdjpOoKCuks0Iqv9MGA==",
                "componentId": "=cS_8MUNAcT6vbdFpH2jyliiPgCmgskxHSSIgLHegYao==",
                "componentCode": "8acdbf0cd063434b9a7adc7a7f271400",
                "componentType": "PHONE_NUMBER",
                "abstractComponentType": "Input",
                "businessObjectFieldCode": "mobile",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": true,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 2,
                "attributeJson": {
                    "showMark": false,
                    "patternRule": "common",
                    "textAlign": "default",
                    "contentTextAlign": "default",
                    "defaultValue": {
                        "en_US": "",
                        "zh_CN": ""
                    },
                    "pattern": "^((13[0-9])|(14[0,1,4-9])|(15[0-3,5-9])|(16[2,5,6,7])|(17[0-8])|(18[0-9])|(19[0-3,5-9]))\\d{8}$",
                    "patternErrorMessage": {
                        "en_US": "Please enter the correct phone number!",
                        "zh_CN": "请输入正确的手机号!"
                    },
                    "label": {
                        "en_US": "联系手机",
                        "zh_CN": "联系手机"
                    },
                    "maxLength": 15,
                    "multiValueFlag": false
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=aZYJMbDqGFpcCC8HmT7x7w1uTyCzWR7Mzk2y8fM0ByE==",
                "businessObjectFieldName": "联系手机",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "mobile",
                "code": "8acdbf0cd063434b9a7adc7a7f271400"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qo8UvvMH9x41ucLuw0jS20AGd7LPMP2r+i7FPJBHUOfKA==",
                "componentId": "=Ed-IYJpuF_PJdM8zFFBX2UgmcW7iK_gPUTDp1LUKpZk==",
                "componentCode": "cc15b24fd8f747d686bec49226c7c33f",
                "componentType": "LIST_HEAD_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_SAVE",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 3,
                "attributeJson": {
                    "label": {
                        "zh_CN": "保存",
                        "en_US": "Save"
                    },
                    "relationCodes": [],
                    "eventFlow": {
                        "flowCode": "SAVE_V2",
                        "flowType": "predefine"
                    },
                    "styles": [
                        {
                            "type": "textAndIcon",
                            "icon": "save-o",
                            "styleCode": "default"
                        }
                    ]
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_BUTTON_GROUP",
                "code": "cc15b24fd8f747d686bec49226c7c33f"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+QoCZEjpzzt+AaxBrrTifU3c6kyoKe4hsykiFSHLI+TGPg==",
                "componentId": "=p3tRv0CL0C7VrERP5ntcR4epvO4Hj-Hcq6aIuQuwxhw==",
                "componentCode": "018db05a4ace492b98ed1d7a9df26c20",
                "componentType": "EMAIL",
                "abstractComponentType": "Input",
                "businessObjectFieldCode": "email",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": true,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 3,
                "attributeJson": {
                    "showMark": false,
                    "patternRule": "common",
                    "textAlign": "default",
                    "contentTextAlign": "default",
                    "defaultValue": {
                        "en_US": "",
                        "zh_CN": ""
                    },
                    "pattern": "^\\w+([-+.]\\w+)*@\\w+([-.]\\w+)*\\.\\w+([-.]\\w+)*$",
                    "patternErrorMessage": {
                        "en_US": "Please enter the correct email address!",
                        "zh_CN": "请输入正确的邮箱!"
                    },
                    "label": {
                        "en_US": "联系邮箱",
                        "zh_CN": "联系邮箱"
                    },
                    "maxLength": 50,
                    "multiValueFlag": false
                },
                "structureCode": "cadf93833b2a41188fa232c9ff55232f",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "businessObjectFieldId": "=tqgDr_LjJh9qcXNmj06s7ZuhvEAoqLYZImF-AwDpesE==",
                "businessObjectFieldName": "联系邮箱",
                "structureType": "TABLE_BODY",
                "businessObjectFieldAliasName": "email",
                "code": "018db05a4ace492b98ed1d7a9df26c20"
            },
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVmscdMTtGAxoqVe4vQaPeIwsrUfa2eljQjOWZwSc5vch+bGSZqKuHivWRMNcf5m+Qo12PGzpEJG41C0kVe4AL9MwK0XWVlTn3jEK87nP0CnMA==",
                "componentId": "=Xz6EmubOyemD8xAaLqtJ7B4wd3aeKI4vr3AuiUQB8jY==",
                "componentCode": "217fe385de74445a84fadae750931f5e",
                "componentType": "LIST_HEAD_BUTTON",
                "abstractComponentType": "Button",
                "businessObjectButtonCode": "LIST_CREATE",
                "hiddenFlag": false,
                "forbiddenFlag": false,
                "readonlyFlag": false,
                "requiredFlag": false,
                "createBusinessObjectFieldFlag": false,
                "createBusinessObjectFieldSuccessFlag": false,
                "orderSeq": 4,
                "attributeJson": {
                    "label": {
                        "zh_CN": "新建",
                        "en_US": "New"
                    },
                    "relationCodes": [],
                    "eventFlow": {
                        "flowCode": "FRONT_TABLE_CREATE_V2",
                        "flowType": "predefine"
                    },
                    "styles": [
                        {
                            "type": "textAndIcon",
                            "icon": "add",
                            "styleCode": "default"
                        }
                    ]
                },
                "displayJson": {
                    "parentVisData": "pcButtons.defaultRegion"
                },
                "structureCode": "0f20e93ef1ab4e52aaa6bbef27779534",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "bindBusinessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "virtualFlag": false,
                "tenantId": 0,
                "structureType": "TABLE_BUTTON_GROUP",
                "code": "217fe385de74445a84fadae750931f5e"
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
                "pathId": "=xNEGaCOMataXriLb72n96A===",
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
                "pathId": "=r0aeflWDK6_XoxnUUd535Q===",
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
                "pathId": "=HjB3dp4oji-vcC6JRAHyNg===",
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
                "pathId": "=JVCgD_RrE9ZGT2CZVHGdfg===",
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
                "pathId": "=L2dNJhOshC_FQoXQOb6R9g===",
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
                "pathId": "=DbK5IGwrM-7e3KmFMG9mCQ===",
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
                "pathId": "=DW5PILNZHszOTbLx8zQHIQ===",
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
                "pathId": "=hZB2MEzYMng5qazsEq7TCA===",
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
                "pathId": "=wKkq84pECEr5jvfUihyUXA===",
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
                "pathId": "=nRgmpBsXYCZSWcXEDTJpaw===",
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
                "pathId": "=5QjTXCifBTVHL1_MngD5FQ===",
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
                "pathId": "=4V5RkqNWRt5RQJqVKfdftA===",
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
                "pathId": "=h5ZohonLoA9BNU_5zkCQRQ===",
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
                "pathId": "=3ngxgV40iQF-QWzktf58CQ===",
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
                "pathId": "=nn9yyXFQGwIAhhV0X6IJrQ===",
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
                "pathId": "=hOOKQvCt9X7j9B3L52W4CQ===",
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
                "pathId": "=vlztxMEXw9qa8OfDkSBq0Q===",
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
                "pathId": "=Eij-7XW1t3cJHpkRRed1qg===",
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
                "pathId": "=5FeMvKobTyXjjVl3FIbC8A===",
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
                "pathId": "=f_V-mey0EYFPuOsvLE1bpA===",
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
                "pathId": "=SCZxbuIr-A9RMOnUtQqlmQ===",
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
                "pathId": "=rfftEPGn0YG2ONuYUxLn5A===",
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
                "pathId": "=8bwU9-ewlYVho_9zb8qJig===",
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
                "pathId": "=GBCxdHbsj3aUFima3xwqSw===",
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
        "conditionHeaders": [
            {
                "creationDate": "2026-06-10 15:49:13",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:13",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIaRpI/SDXukhyQfPxLV1P0yjJXV8ahkaII3PIoLZiQ5JersDIT9709LIWfJQzJM8PBg82Gw9mAWUKIhifkU0Cww==",
                "creator": "熊亮",
                "updater": "熊亮",
                "creatorLoginName": "22259",
                "updaterLoginName": "22259",
                "conditionHeaderId": "=FO-ZClTvHjXwFG3YBM25v040B9f-b0VA-J37fEpRpt0==",
                "conditionHeaderCode": "7290b8040ca044009fdcbce6b0046cd1",
                "displayName": "联系信息必输",
                "conditionExp": "_isNotEmpty(#CURRENT_PAGE_ROUTE# )",
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "tenantId": 0,
                "version": 1,
                "relFlag": false
            }
        ],
        "componentRelationHeads": [],
        "businessObjectValidateRules": [],
        "tableBusinessObjects": [
            {
                "businessObjectCode": "ZQAI1_PURCHASE_REQUISITION",
                "tableName": "zqai1_purchase_requisition",
                "extendsTableName": null
            }
        ],
        "eventFlows": [
            {
                "creationDate": "2022-01-15 15:09:27",
                "createdBy": -1,
                "lastUpdateDate": "2022-01-15 15:09:27",
                "lastUpdatedBy": -1,
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jdmaBdaWT1JugS2FL+CaMwk=",
                "flowId": "=rhKZbrbhnPD6EeAfApqu5w===",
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
                        "id": "=0b8fKxya911Sj3zNfuDMUQ===",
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
                        "id": "=pIcheGcYw_MaQFeLu9U7RQ===",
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
                        "id": "=fQe1ScKWBjwq_G2N-I-sHQ===",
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
                "flowId": "=e_vRSaqMUk7mI0q8-vHqGw===",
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
                        "id": "=LKbR6qIX2IbpIZl5-f5XQA===",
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
                        "id": "=sjCzceCRvTd5XUIYhhYj8w===",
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
                        "id": "=zUhNr_VcXIUuY5RPrWd6-Q===",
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
                "flowId": "=7qZP_fT3n4iFgxp536rMow===",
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
                        "id": "=U_3PheocCpXNudoQhREDhQ===",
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
                        "id": "=20uadulE41ZD2bcgXvGtLQ===",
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
                        "id": "=_jTYYVrpfA7WJKfPYXYtpA===",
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
                "flowId": "=fmgW3-dwR7osOAMuIgz6Dg===",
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
                        "id": "=xH5w32eV2yv6gsK9KHfQJg===",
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
                        "id": "=kkJ7GHPFXrEoE4wMLZzCoQ===",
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
                        "id": "=BznAvJR6axSNwv6SJHaYXQ===",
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
                "flowId": "=3fZO7z0kEaQDlgzt861YBQ===",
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
                        "id": "=ugA_5vLfZfy9UHjkdmu3sA===",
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
                        "id": "=IOc_1A8zOqopL7CF9EGP6A===",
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
                        "id": "=jusPdp-kFvhQvuaxFTmO9Q===",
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
                "flowId": "=UJpNOi91Il4sWuD_Cl5AEQ===",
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
                        "id": "=OcTH6iEQaaGUHgfnCsMCAw===",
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
                        "id": "=8674ZdCY30ItinXiTkny7g===",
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
                                "id": "=UNiMjlFo_QFYBBeFPH_uaw===",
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
                        "id": "=oGU1LTqRsraz6_QRBSwFcw===",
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
                "flowId": "=9IgAXcqgi3ND-kFxP1VczQ===",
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
                        "id": "=nt2c2hg1moJhafuEJZJwHQ===",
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
                        "id": "=tdFgbJiocvW7GfbpBSe9fQ===",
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
                                "id": "=VvJnyU-jAiYDP_bn24P3XA===",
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
                        "id": "=P1zNZzZhAOHAB4cdG1PihA===",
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
                "flowId": "=c-K8f3Rdrxce5ZRBSLhxCg===",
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
                        "id": "=82sH8kylmJNbT5jAJ4PaTg===",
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
                        "id": "=ekGwIgOnfpg3doO_ntM6cA===",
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
                        "id": "=ezlvf7qK8qh0MbJLKWidsQ===",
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
                "flowId": "=xUd-on10vQoAEN_o_g1maw===",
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
                        "id": "=Dwi0wq6Vi1IpX5vLXVneIA===",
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
                        "id": "=1Zkf6ihLcLS5Z7qfNUI7Xw===",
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
                        "id": "=k6AG0MbXhwjapwZtA8RuaQ===",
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
                        "id": "=axqEffWFUdYCrIf-UkvaZw===",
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
                "flowId": "=eU0jXFC_h6wrlyP3h50r4g===",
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
                        "id": "=DXug9nxk5_OUbjHljtuBJQ===",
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
                        "id": "=avx5g4kLZqxwlVar1OPcgA===",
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
                        "id": "=ixfMvuBeNteJCHKU4oiRwA===",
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
                        "id": "=gVGh92OKtDtE721nU6v6eg===",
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
                "flowId": "=i-1TLVMHG_7wuBB42o30mw===",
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
                        "id": "=A7mpUc3PJbCDYPcw3b4h_A===",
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
                        "id": "=Iw3jrNEOJyg_qv5qn0107w===",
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
                        "id": "=5Y1rtslt6jXmyBUcAANRQA===",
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
                "flowId": "=xrVwUHUqEkb9pgu0mFQRTw===",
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
                        "id": "=jCyrXJIFTCmugw01VygjDg===",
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
                        "id": "=LzcD8l438I7q5wQSBzpxcA===",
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
                        "id": "=JmZGGxjCHo8jlQPzu663OQ===",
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
                "flowId": "=FeURuEZfwx8MS5nfjO341g===",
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
                        "id": "=uUokgQRRtVIdY5kI9z3_Zw===",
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
                        "id": "=tcATaqyzNn_l_Gy_kCaS8g===",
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
                        "id": "=MCcJLEtDJkJAM730D16FzQ===",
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
                                "id": "=xNEGaCOMataXriLb72n96A===",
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
                                "id": "=xcqj8MigoqKQ97Xo612SiA===",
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
                "flowId": "=iV8EImlexcrKWXJYJoN0eg===",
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
                        "id": "=GneOBdkO3ucEgdh3PzyxQA===",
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
                        "id": "=WDUNckzIDLHyDeylONTDKQ===",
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
                        "id": "=Z-_EwiDHQU-EZJ1g8pBOxg===",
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
                "flowId": "=863vOmO60wPUoj8tJ8mWBg===",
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
                        "id": "=eTPsioKh7oDEiic6E1JHk6pF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=3ZhlHvmdC1-EdxOpZYPdyqpF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=PKlBX6gKjigRufB7tIyKrqpF-SWg1-_JQGrtR1P3sj4==",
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
                "flowId": "=T3qhqi2adHzdokfWiAEhYg===",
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
                        "id": "=uxTfPo-pOVHNWr1Bvd5It6pF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=cnPxWYQPUNEtD8EDpyoNfapF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=PravNXcYGWRl8EgedCELt6pF-SWg1-_JQGrtR1P3sj4==",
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
                "flowId": "=ZjwiaW2Welyru0Acsa9UhQ===",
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
                        "id": "=SiRiiqx2wGEWDZW9xZfSxKpF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=kla40h3Eyg46uleY1A4816pF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=6WJmVeTYjpt8Qn4DlD9x36pF-SWg1-_JQGrtR1P3sj4==",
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
                "createdBy": "203882174721036288",
                "lastUpdateDate": "2023-03-31 16:10:51",
                "lastUpdatedBy": "203882174721036288",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jY3aSigy08HCpbIf8aDqGSMb6Lq4CE5pKRKaIEc1uAeA",
                "flowId": "=rjkoN71Pq1h01aEPVH3OSVDYjI5RaP0BWAQXhTx_7ms==",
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
                        "id": "=JYGoEcF77hwQRWZGYfRFwqpF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=V02ylAtiO3GGNkLHiBlkZapF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=BGx-sfmT6QX1liWw3OMU9qpF-SWg1-_JQGrtR1P3sj4==",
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
                "flowId": "=PhAycge4_v5ffRqLjx52zg===",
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
                        "id": "=n6RugI9yKEP7rQaZBRum0apF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=NCf_UrjzLQoYxDEWybgBGapF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=wCuioT6EBESA-Avwhbloe6pF-SWg1-_JQGrtR1P3sj4==",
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
                "flowId": "=Xmv29lfNaozhBtB3OcQWIapF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=sgviAK_epgFnyM2yauwyAKpF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=Ib9czvsnyU-TQATsXzTew6pF-SWg1-_JQGrtR1P3sj4==",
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
                        "id": "=65KOQGk202R-GKLqiJvGBqpF-SWg1-_JQGrtR1P3sj4==",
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
            },
            {
                "creationDate": "2026-06-10 15:49:12",
                "createdBy": "170949684223156224",
                "lastUpdateDate": "2026-06-10 15:49:12",
                "lastUpdatedBy": "170949684223156224",
                "objectVersionNumber": 1,
                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIfz6uZsLfIDU/K0xA55g1jafpqRaqgxYJmku+4EofWqeO2TtEb2jw3C4bXcLNyIbD",
                "creator": "熊亮",
                "updater": "熊亮",
                "creatorLoginName": "22259",
                "updaterLoginName": "22259",
                "flowId": "=WluJGxta9kOxROPC8bkARw1uTyCzWR7Mzk2y8fM0ByE==",
                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                "flowName": "提示弹窗",
                "tenantId": "0",
                "customizeFlag": 1,
                "pageCode": "a28fce62c41c45b694c4f5f541a8f313",
                "eventEngineVersion": 2,
                "showNotificationFlag": false,
                "eventFlowNodes": [
                    {
                        "objectVersionNumber": 1,
                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujyCeguYhajwyDg7DXlcOnV6yX0nXTTuBknUD4PL6w8e",
                        "id": "=mDAuFRO2bX5pX-VMAahhVVDYjI5RaP0BWAQXhTx_7ms==",
                        "nodeCode": "FlowNode-5acd506aa64a46a4b8242b326df6b389",
                        "nodeName": "开始",
                        "nodeType": "ROOT",
                        "childrenNodeCode": [
                            {
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97"
                            }
                        ],
                        "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                        "tenantId": "0",
                        "params": []
                    },
                    {
                        "objectVersionNumber": 1,
                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jujA+QNImApdcd9SWUqD6g1s+BfyfJ9j6yU8i6dfS2bty",
                        "id": "=35GPaJ5pfytw102yfbWe_E40B9f-b0VA-J37fEpRpt0==",
                        "nodeCode": "FlowNode-998222aa14164eb4b9ca4d98be1163da",
                        "nodeName": "结束",
                        "nodeType": "END",
                        "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                        "tenantId": "0",
                        "params": []
                    },
                    {
                        "objectVersionNumber": 1,
                        "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jukE15anhe5FG4lP2UCpSQUUppAMcr+fuQAh8TND0oAk7",
                        "id": "=WMIWAL1qRox4fLcS-CPrqIepvO4Hj-Hcq6aIuQuwxhw==",
                        "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                        "nodeName": "提示弹窗",
                        "nodeType": "EVENT",
                        "basicEventCode": "BASE_OPEN_MODAL",
                        "childrenNodeCode": [
                            {
                                "nodeCode": "FlowNode-998222aa14164eb4b9ca4d98be1163da",
                                "paramCode": "1"
                            }
                        ],
                        "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                        "tenantId": "0",
                        "basicEventTypeCode": "FRONT",
                        "params": [
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pIFVAsssjYV2IwdxevoYyQL",
                                "id": "=k-ciBDngbN9JBLg6rSNG4EgmcW7iK_gPUTDp1LUKpZk==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "fd4b82782d02414d9fe703c5cc537eb7",
                                "paramType": "Form-targetInfo",
                                "paramKey": "multiLanguageFlag",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "false",
                                "tenantId": "0"
                            },
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pKuEHvjs+BW0FAZFsNp/s9G",
                                "id": "=h73kP8pUhdifPqlbRDRVhQ1uTyCzWR7Mzk2y8fM0ByE==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "837412598de44a6b8d0ce05440128315",
                                "paramType": "Form-targetInfo",
                                "paramKey": "modalType",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "confirm",
                                "tenantId": "0"
                            },
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pJx1sRZib7a9AMYtDwX0TqB",
                                "id": "=dysp0p9V4879mflhD841ELVZryEIiuBybaqLZ_HLeDI==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "adef6e77ae2047ddaf85819af7f1cf4b",
                                "paramType": "Form-targetInfo",
                                "paramKey": "modalFooter",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "[{\"key\":\"1\",\"buttonText\":{\"en_US\":\"Confirm\",\"zh_CN\":\"确定\"},\"hiddenFlag\":false},{\"key\":\"0\",\"buttonText\":{\"en_US\":\"Cancel\",\"zh_CN\":\"取消\"},\"hiddenFlag\":false}]",
                                "tenantId": "0"
                            },
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pLSg+8r7LzwaNTvyOmdTIvH",
                                "id": "=g93YGVq5s4qQELJkc8Gn0U40h1OK2rncRrPssMCyP_g==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "df2180f1b8a24160b92fa6fd9f207ca6",
                                "paramType": "Form-targetInfo",
                                "paramKey": "modalLevel",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "info",
                                "tenantId": "0"
                            },
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pKPlbJNV2JdOzx+VpBxpaOC",
                                "id": "=lVFPhKy8zcnJAdYqNFF9PJuhvEAoqLYZImF-AwDpesE==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "74b6844adaae4a8a9897df972c71f920",
                                "paramType": "Form-targetInfo",
                                "paramKey": "modalTitle",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "{\"en_US\":\"Notify\",\"zh_CN\":\"提示\"}",
                                "tenantId": "0"
                            },
                            {
                                "objectVersionNumber": 1,
                                "_token": "uR1+hO9wynmrd3mNo6kDkiu6T9u9Ss77az7Sbu/1sVnMbPFl8s7aYcWbpofa+9QIWjueuPS6jG8LR+cudG3jun1Kfj3wQyPvyAnyRI2l8pKT1hxJbhNWP6FybTDsf7Eo",
                                "id": "=-PV0bQuhF9B4j7Tx0n7mIv44LYKsjLGUzG6uTNHlX1w==",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "paramCode": "b3112043467a47e3b82b53159b62ff44",
                                "paramType": "Form-targetInfo",
                                "paramKey": "modalInfo",
                                "flowCode": "Flow-6f27cd29333f4fc0b3a252c0ce7a601b",
                                "paramValue": "[{\"insert\":\"请先勾选数据！\\n\"}]",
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
                            "id": "3305b1c4-4d25-4b01-a70e-d7baea7c1a50",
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
                                "cell": "8993c50f-0dfa-46e3-b2a9-795af97a4912",
                                "port": "start"
                            },
                            "target": {
                                "cell": "286c73a2-d9bd-4d22-af37-03397cca20d5",
                                "port": "30e82002-402f-4b17-bea3-98d10c4d59ce"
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
                            "id": "f8448444-dc09-4b0a-81a2-f76955d648a1",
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
                                "cell": "286c73a2-d9bd-4d22-af37-03397cca20d5",
                                "port": "4a38fd97-8819-428a-b339-ce0ebdd593bb"
                            },
                            "labels": [
                                {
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
                                }
                            ],
                            "target": {
                                "cell": "b7f04f0e-69aa-4f71-990d-436f67b967bc",
                                "port": "end"
                            },
                            "data": {
                                "label": "确定",
                                "paramCode": "1"
                            }
                        },
                        {
                            "position": {
                                "x": 629,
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
                            "id": "8993c50f-0dfa-46e3-b2a9-795af97a4912",
                            "data": {
                                "nodeCode": "FlowNode-5acd506aa64a46a4b8242b326df6b389",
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
                            "zIndex": 1
                        },
                        {
                            "position": {
                                "x": 629,
                                "y": 806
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
                            "id": "b7f04f0e-69aa-4f71-990d-436f67b967bc",
                            "data": {
                                "nodeCode": "FlowNode-998222aa14164eb4b9ca4d98be1163da",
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
                            "zIndex": 1
                        },
                        {
                            "position": {
                                "x": 560,
                                "y": 380
                            },
                            "size": {
                                "width": 120,
                                "height": 60
                            },
                            "attrs": {
                                "label": {
                                    "x": 10,
                                    "text": "提示弹窗",
                                    "fill": "#1C1C1C",
                                    "fontSize": 12,
                                    "textWrap": {
                                        "width": -50,
                                        "height": "50%",
                                        "ellipsis": true,
                                        "breakWord": true
                                    },
                                    "cursor": "pointer"
                                },
                                "image": {
                                    "xlink:href": "https://modtest.saas.hand-china.com/micro-lowcode/packages/hzero_front_hlod/static/tooltip-box.aab8d9a5.svg",
                                    "x": 24,
                                    "refY": "50%",
                                    "refY2": -1,
                                    "yAlign": "middle",
                                    "width": 16,
                                    "height": 16,
                                    "cursor": "pointer"
                                },
                                "body": {
                                    "fill": "#FFF",
                                    "stroke": "#D9D9D9",
                                    "strokeWidth": 1,
                                    "rx": 2,
                                    "refPointsResetOffset": "0,10 10,0 20,10 10,20",
                                    "cursor": "pointer"
                                }
                            },
                            "visible": true,
                            "shape": "polygon",
                            "id": "286c73a2-d9bd-4d22-af37-03397cca20d5",
                            "data": {
                                "nodeName": "提示弹窗",
                                "nodeCode": "FlowNode-974f05fdb08146819d37e340da203d97",
                                "category": "PAGE_OPERATE",
                                "nodeType": "EVENT",
                                "basicEventCode": "BASE_OPEN_MODAL",
                                "basicEventTypeCode": "FRONT",
                                "isHidden": false,
                                "tooltip": "添加提示弹窗，若未配置弹窗标题及提示内容，则不显示提示弹窗。 节点支持配置按钮执行的下级分支。",
                                "tenantId": 0,
                                "footerLength": 2,
                                "readOnly": false
                            },
                            "markup": [
                                {
                                    "tagName": "polygon",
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
                                            "tooltip": "提示弹窗"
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
                                        "id": "30e82002-402f-4b17-bea3-98d10c4d59ce"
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
                                        "id": "4a38fd97-8819-428a-b339-ce0ebdd593bb"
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
                                        "id": "c4baf002-030d-47b8-8453-cfc22a9a32ef"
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
                                        "id": "d08e5243-5319-4e09-a484-16d1f7415241"
                                    }
                                ]
                            },
                            "zIndex": 2
                        }
                    ]
                },
                "eventFlowParams": [],
                "conditionHeaders": [],
                "relFlag": false,
                "predefineHiddenFlag": false
            }
        ],
        "globalWatermarkConfig": "JWH_DEFAULT",
        "debugLogPermissionFlag": false,
        "permissionFlag": true
    };
    return {
        midJson,
        pageData,
    }
}