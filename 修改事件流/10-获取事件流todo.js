/**
 * 校验 actions 中的事件流触发器，与 eventData.eventFlows 对比
 * 找出缺失的非预置事件流，并将提示信息写入 todoList
 */
function process(input) {
    const { eventData = [] } = input;
    const data = eventData?.[0]?.outputData?.[0] || {};
    const { actions = [], eventFlows = [] } = data;

    const todoList = [];

    // 2. 提取 eventFlows 中已存在的 flowCode 集合（用于高效匹配）
    const existingFlowCodes = new Set(
        (eventFlows || [])
            .filter((flow) => flow && flow.customizeFlag)
            .map((flow) => flow.flowCode)
            .filter(Boolean)
    );

    // 用于去重，防止相同组件相同缺失事件流重复添加
    const addedMessages = new Set();

    // 3. 遍历 actions，收集触发器数据
    actions.forEach((action) => {
        if (!action) return;

        // 获取组件标识名称（优先使用 title，其次 componentCode，最后为 '未知'）
        const title = action.title || action.componentCode || '未知';

        // 收集该 action 下的所有触发器对象
        const rawTriggers = [];

        // 1) eventFlows (自定义组件触发器 - 数组)
        if (Array.isArray(action.eventFlows)) {
            rawTriggers.push(...action.eventFlows);
        }

        // 2) eventFlow (按钮触发器 - 对象)
        if (action.eventFlow && typeof action.eventFlow === 'object' && Object.keys(action.eventFlow).length > 0) {
            rawTriggers.push(action.eventFlow);
        }

        // 3) eventTrigger (常规组件触发器 - 数组)
        if (Array.isArray(action.eventTrigger)) {
            rawTriggers.push(...action.eventTrigger);
        }

        // 4) linkRule (超链接触发器 - 对象)
        if (action.linkRule && typeof action.linkRule === 'object' && Object.keys(action.linkRule).length > 0) {
            rawTriggers.push(action.linkRule);
        }

        // 4. 过滤：排除 flowType 为 'predefine' 的预置事件流，且确保 flowCode 存在
        const customTriggers = rawTriggers.filter(
            (trigger) => trigger && trigger.flowType !== 'predefine' && trigger.flowCode
        );

        // 5. 对比与校验
        customTriggers.forEach((trigger) => {
            // 如果 eventFlows 中缺少对应 flowCode
            if (!existingFlowCodes.has(trigger.flowCode)) {
                const flowName = trigger.flowName || trigger.flowCode;
                const message = `${title}组件的事件流${flowName}缺失`;

                if (!addedMessages.has(message)) {
                    addedMessages.add(message);
                    todoList.push({
                        flowCode: trigger.flowCode,
                        flowName: flowName,
                        location: message,
                        nodeCode: trigger.flowCode,
                        nodeName: flowName,
                    });
                }
            }
        });
    });
    console.log('todoList', JSON.stringify(todoList))
    return {
        todoList
    };
}

process({
    "eventData": [
        {
            "outputData": [
                {
                    "valuePaths": [
                        {
                            "pathCode": "field-fb1d5513ea9b42408494f497dd6796dc-f-budgetRate-s",
                            "pathType": "leftModelFields",
                            "structureCode": "fb1d5513ea9b42408494f497dd6796dc",
                            "fieldCategory": "fields",
                            "value": "budgetRate",
                            "dataType": "BigDecimal",
                            "pathDesc": "采购申请-数据域-预算占比（budgetRate）-数据域单值",
                            "valueType": "single"
                        },
                        {
                            "pathCode": "field-33222b4bbe8a4470b6e69a72ce7f5a30-cP-isDataBeSelected-s",
                            "pathType": "leftModelFields",
                            "structureCode": "33222b4bbe8a4470b6e69a72ce7f5a30",
                            "fieldCategory": "compProps",
                            "value": "isDataBeSelected",
                            "dataType": "Boolean",
                            "pathDesc": "采购申请行-组件属性-是否选中数据",
                            "valueType": "single"
                        },
                        {
                            "pathCode": "e302f830a2224027ae428d38b17bdeb2",
                            "pathType": "pageParamFields",
                            "value": "requisitionHeaderId",
                            "pathDesc": "采购申请头主键"
                        },
                        {
                            "pathCode": "1b4d86a5b12542c89431c843f53f232e",
                            "pathType": "pageParamFields",
                            "value": "editFlag",
                            "pathDesc": "页面编辑标识"
                        },
                        {
                            "pathCode": "field-5068f1d461e34ba0946423562378920a",
                            "pathType": "leftModelFields",
                            "structureCode": "fb1d5513ea9b42408494f497dd6796dc",
                            "fieldCategory": "compProps",
                            "value": "isUpdateStatus",
                            "dataType": "Boolean",
                            "pathDesc": "采购申请-组件属性-数据是否修改",
                            "valueType": "single"
                        },
                        {
                            "pathCode": "field-c41eb8cd2eb54e038962b49e58345e21",
                            "pathType": "leftModelFields",
                            "structureCode": "fb1d5513ea9b42408494f497dd6796dc",
                            "fieldCategory": "fields",
                            "value": "totalAmount",
                            "dataType": "BigDecimal",
                            "pathDesc": "采购申请-数据域-申请总金额（totalAmount）-数据域单值",
                            "valueType": "single"
                        }
                    ],
                    "conditionHeaders": [
                        {
                            "displayName": "存在未保存变更",
                            "conditionHeaderCode": "Condition-c2d629df56424913b5c29a97c3758c1d",
                            "conditionExp": "!!#field-5068f1d461e34ba0946423562378920a# ",
                            "_status": "create"
                        },
                        {
                            "displayName": "申请总金额超过100000",
                            "conditionHeaderCode": "Condition-fe12aea632254577bc33c8c349bdca6e",
                            "conditionExp": "#field-c41eb8cd2eb54e038962b49e58345e21#  > 100000",
                            "_status": "create"
                        }
                    ],
                    "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                    "actions": [
                        {
                            "title": "采购申请表单",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "fb1d5513ea9b42408494f497dd6796dc",
                            "isButton": false,
                            "type": "FORM",
                            "eventTrigger": [
                                {
                                    "description": "默认查询",
                                    "enabled": true,
                                    "flowCode": "Flow-d66f2401377346b797ae928a77412c9e",
                                    "flowName": "加载采购申请详情",
                                    "flowType": "custom",
                                    "tabName": "默认查询",
                                    "type": "defaultQuery",
                                    "desc": "进入采购申请详情页时，接收采购申请主键(requisitionHeaderId)或编辑标识(editFlag)参数并展示采购申请头行数据。"
                                }
                            ]
                        },
                        {
                            "title": "提交",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "32a90255ab1b4326977809d3fb3d8e22",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                "flowName": "提交采购申请审批",
                                "flowType": "custom",
                                "desc": "执行头字段、联系方式、明细存在性、行字段、重复物料、日期、紧急申请、预算、状态及版本校验；同一事务保存采购申请头与行数据，并按金额及动态规则发起审批；成功后按钮进入loading并禁用防重复提交，刷新详情、审批步骤、审批历史及金额汇总。"
                            }
                        },
                        {
                            "title": "保存",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "ce58208ac03041bea50a3baae16971be",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-3d5b96c43a4746d590279ef0e5c2ebf4",
                                "flowName": "保存采购申请头行",
                                "flowType": "custom",
                                "desc": "仅校验必填及格式，不执行提交级校验；联动保存采购申请头与采购申请行数据；提示保存成功，首次保存生成申请编号并刷新表单。"
                            },
                            "relationCodes": [
                                "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91"
                            ]
                        },
                        {
                            "title": "取消",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "c89bb5c05d91482394c82b59e44e5628",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-332d93066187490688616216c925848d",
                                "flowName": "取消并返回采购申请列表",
                                "flowType": "custom",
                                "desc": "存在未保存变更时弹出确认“当前修改尚未保存，确定离开？”，确认离开后返回采购申请管理列表页并关闭当前详情标签页。"
                            }
                        },
                        {
                            "title": "打印",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "bf871d96954e4edeaac685603843b357",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-834503f6181845519275c6e29882208a",
                                "flowName": "打印采购申请PDF",
                                "flowType": "custom",
                                "desc": "按打印模板生成采购申请PDF预览，包含头信息、行明细及审批历史签章栏，并记录打印操作日志。"
                            }
                        },
                        {
                            "title": "申请部门",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "b97701ccf253427ebb10e834ff8ca9d3",
                            "isButton": false,
                            "type": "FIELD",
                            "eventTrigger": [
                                {
                                    "description": "值发生改变",
                                    "enabled": true,
                                    "flowCode": "Flow-c2d3fdb1bf334b0f81fe04905a7fff6e",
                                    "flowName": "提示部门变更影响",
                                    "flowType": "custom",
                                    "tabName": "值发生改变",
                                    "type": "change",
                                    "desc": "申请部门变更时提示“变更部门不影响已录入明细”。"
                                }
                            ]
                        },
                        {
                            "title": "新建",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "505b2e464f394e2ab34dc940096e8841",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-bfb962b91b5043f48a2fdf5480a3c5bc",
                                "flowName": "新增采购申请行并聚焦",
                                "flowType": "custom",
                                "desc": "新增一行采购申请行数据，插入首行并聚焦物料类别。"
                            }
                        },
                        {
                            "title": "保存",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "6a78b73e59304ffcbbc34353526e6cef",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-086c2af8636c458dad48370793bde54f",
                                "flowName": "批量保存采购申请行",
                                "flowType": "custom",
                                "desc": "批量保存申请行数据，服务端逐行校验；失败单元格标红并返回逐行错误信息。"
                            }
                        },
                        {
                            "title": "删除",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "92276463cb2144b385a6fe546f4dcaa7",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-f97d27816985415aba3dbd6b62a24086",
                                "flowName": "确认删除采购申请行",
                                "flowType": "custom",
                                "desc": "二次确认后删除勾选行，并刷新行列表及金额汇总。"
                            }
                        },
                        {
                            "title": "复制行",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "feb518280ee74733a0885a4daabfbb07",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "Flow-c96bca87a7a141579adb31932c9ee50d",
                                "flowName": "复制采购申请行",
                                "flowType": "custom",
                                "desc": "复制物料、单价、数量生成新行，并要求修改物料后才能保存以避免重复物料。"
                            }
                        },
                        {
                            "title": "导出",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "6aa9fca3d52441f3bfa6f051eab6c530",
                            "isButton": true,
                            "type": "BUTTON",
                            "eventFlow": {
                                "flowCode": "LIST_EXPORT_V2",
                                "flowName": "列表导出",
                                "flowType": "predefine",
                                "desc": "导出当前采购申请行列表数据。"
                            }
                        },
                        {
                            "title": "物料类别",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "0a74d0341ed441caa6520828b6eb0a3f",
                            "isButton": false,
                            "type": "FIELD",
                            "eventTrigger": [
                                {
                                    "description": "值发生改变",
                                    "enabled": true,
                                    "flowCode": "Flow-ab406f524c824af7b39767af44933419",
                                    "flowName": "清空物料选择",
                                    "flowType": "custom",
                                    "tabName": "值发生改变",
                                    "type": "change",
                                    "desc": "变更物料类别时清空物料。"
                                }
                            ]
                        },
                        {
                            "title": "物料",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "0ad7505eb959499f9e379b1716cf3bf8",
                            "isButton": false,
                            "type": "FIELD",
                            "eventTrigger": [
                                {
                                    "description": "值发生改变",
                                    "enabled": true,
                                    "flowCode": "Flow-5b7531c3034243a1888179d0e1d5f652",
                                    "flowName": "带出物料参考信息",
                                    "flowType": "custom",
                                    "tabName": "值发生改变",
                                    "type": "change",
                                    "desc": "选择物料后带出单位、规格型号、参考单价，并校验同一申请内不可重复。"
                                }
                            ]
                        },
                        {
                            "title": "单价",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "7fef446000504dfe87a195ecd7485934",
                            "isButton": false,
                            "type": "FIELD",
                            "eventTrigger": [
                                {
                                    "description": "值发生改变",
                                    "enabled": true,
                                    "flowCode": "Flow-0450a1900caf4b278f62585061348a7c",
                                    "flowName": "计算单价变更金额",
                                    "flowType": "custom",
                                    "tabName": "值发生改变",
                                    "type": "change",
                                    "desc": "单价变更时实时计算行金额，并刷新申请总金额及预算占比；超过100000时提示但不阻断。"
                                }
                            ]
                        },
                        {
                            "title": "数量",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "3636f7e2d39a440abcd01dc3cd5c6ce1",
                            "isButton": false,
                            "type": "FIELD",
                            "eventTrigger": [
                                {
                                    "description": "值发生改变",
                                    "enabled": true,
                                    "flowCode": "Flow-a84155bcc6bb4faeab861ef33e66f381",
                                    "flowName": "计算数量变更金额",
                                    "flowType": "custom",
                                    "tabName": "值发生改变",
                                    "type": "change",
                                    "desc": "数量变更时实时计算行金额，并刷新申请总金额及预算占比；校验数量必须大于0且不可拆分单位仅允许整数。"
                                }
                            ]
                        },
                        {
                            "title": "采购申请明细页签",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "2414e2f135214bbab4baca03d437b946",
                            "isButton": false,
                            "type": "TAB_PANE",
                            "eventTrigger": [
                                {
                                    "description": "标签页点击",
                                    "enabled": true,
                                    "flowCode": "Flow-15a77afda883426ab18488e2623ede4c",
                                    "flowName": "加载采购申请明细页签",
                                    "flowType": "custom",
                                    "tabName": "标签页点击",
                                    "type": "onClick",
                                    "desc": "首次激活采购申请明细页签时加载数据，后续切换使用缓存，并支持手动刷新。"
                                }
                            ]
                        },
                        {
                            "title": "审批历史页签",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "01778cac20ba4cb890477a2b9b74db0f",
                            "isButton": false,
                            "type": "TAB_PANE",
                            "eventTrigger": [
                                {
                                    "description": "标签页点击",
                                    "enabled": true,
                                    "flowCode": "Flow-6159c0a048d84e6d9cf8881d70c25f89",
                                    "flowName": "加载审批历史页签",
                                    "flowType": "custom",
                                    "tabName": "标签页点击",
                                    "type": "onClick",
                                    "desc": "首次激活审批历史页签时加载数据，后续切换使用缓存，并支持手动刷新。"
                                }
                            ]
                        },
                        {
                            "title": "操作日志页签",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "64e4d67f46e34de7aaa8e63de24816bb",
                            "isButton": false,
                            "type": "TAB_PANE",
                            "eventTrigger": [
                                {
                                    "description": "标签页点击",
                                    "enabled": true,
                                    "flowCode": "Flow-60e7515ba4f04167a7d4cbdf1c9ecdd7",
                                    "flowName": "加载操作日志页签",
                                    "flowType": "custom",
                                    "tabName": "标签页点击",
                                    "type": "onClick",
                                    "desc": "首次激活操作日志页签时加载数据，后续切换使用缓存，并支持手动刷新。"
                                }
                            ]
                        },
                        {
                            "title": "采购申请行",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "33222b4bbe8a4470b6e69a72ce7f5a30",
                            "isButton": false,
                            "type": "stc",
                            "eventTrigger": [
                                {
                                    "description": "默认查询",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "默认查询",
                                    "type": "defaultQuery",
                                    "desc": "加载采购申请行数据。"
                                },
                                {
                                    "description": "查询域、筛选域值更新",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "查询域、筛选域值更新",
                                    "type": "searchQuery",
                                    "desc": "加载采购申请行数据。"
                                },
                                {
                                    "description": "动态筛选",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "动态筛选",
                                    "type": "onQuery",
                                    "desc": "加载采购申请行数据。"
                                }
                            ]
                        },
                        {
                            "title": "审批历史",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "30154361bd7944f79b621d8c331ce43b",
                            "isButton": false,
                            "type": "stc",
                            "eventTrigger": [
                                {
                                    "description": "默认查询",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "默认查询",
                                    "type": "defaultQuery",
                                    "desc": "加载审批历史数据。"
                                }
                            ]
                        },
                        {
                            "title": "操作日志",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075",
                            "componentCode": "c386ec123d7c4bc0a418f58a5e4cfbbf",
                            "isButton": false,
                            "type": "stc",
                            "eventTrigger": [
                                {
                                    "description": "默认查询",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "默认查询",
                                    "type": "defaultQuery",
                                    "desc": "加载操作日志数据。"
                                },
                                {
                                    "description": "查询域、筛选域值更新",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "查询域、筛选域值更新",
                                    "type": "searchQuery",
                                    "desc": "加载操作日志数据。"
                                },
                                {
                                    "description": "动态筛选",
                                    "enabled": true,
                                    "flowCode": "SINGLE_PAGE_SELECT_V2",
                                    "flowName": "多行查询",
                                    "flowType": "predefine",
                                    "tabName": "动态筛选",
                                    "type": "onQuery",
                                    "desc": "加载操作日志数据。"
                                }
                            ]
                        }
                    ],
                    "componentRelationHeads": [
                        {
                            "relationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "rootRelationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "parentRelationCode": "",
                            "structureCode": "fb1d5513ea9b42408494f497dd6796dc",
                            "businessObjectCode": "LXJ01_PURCHASE_REQUISITION_HEADER_2607231034",
                            "displayCode": "LXJ01_PURCHASE_REQUISITION_HEADER_2607231034",
                            "relationName": "采购申请头行及操作日志联动",
                            "linkQuery": false,
                            "enabled": true,
                            "queryWhileNull": false,
                            "_status": "create",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        },
                        {
                            "relationCode": "relation-1f3a8c76-4b29-4ad0-8e65-9c7d2a5f6b13",
                            "rootRelationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "parentRelationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "structureCode": "33222b4bbe8a4470b6e69a72ce7f5a30",
                            "businessObjectCode": "LXJ01_PURCHASE_REQUISITION_LINE_2607231034",
                            "displayCode": "LXJ01_PURCHASE_REQUISITION_LINE_2607231034",
                            "linkQuery": true,
                            "flowCode": "SINGLE_PAGE_SELECT_V2",
                            "customFlag": false,
                            "enabled": true,
                            "queryWhileNull": false,
                            "componentRelationLines": [
                                {
                                    "field": "requisitionHeaderId",
                                    "parentField": "id",
                                    "fuzzyType": "EQUAL"
                                }
                            ],
                            "_status": "create",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        },
                        {
                            "relationCode": "relation-a52e9d34-6c81-4f07-b2d8-1e9a3c7f5b62",
                            "rootRelationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "parentRelationCode": "relation-8d6d4f21-c7a3-4e7f-9b15-3f8e2b6c4a91",
                            "structureCode": "c386ec123d7c4bc0a418f58a5e4cfbbf",
                            "businessObjectCode": "LXJ01_PURCHASE_REQUISITION_OPERATION_LOG",
                            "displayCode": "LXJ01_PURCHASE_REQUISITION_OPERATION_LOG",
                            "linkQuery": true,
                            "flowCode": "SINGLE_PAGE_SELECT_V2",
                            "customFlag": false,
                            "enabled": true,
                            "queryWhileNull": false,
                            "componentRelationLines": [
                                {
                                    "field": "requisitionHeaderId",
                                    "parentField": "id",
                                    "fuzzyType": "EQUAL"
                                }
                            ],
                            "_status": "create",
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-CLOSE_HZERO_TAB_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "7dd7410406784ea488d7dbf02a2f6ff2",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "f96adceb0b1b43d4af6e550bde530007"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "d88f7025b6a74081b829e503f708c218",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-CLOSE_HZERO_TAB_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "5f94497ad79744618d444d322e4ded28",
                                            "port": "5602a6c5c7e34a23b2172aa97654f5ce"
                                        },
                                        "target": {
                                            "cell": "f96adceb0b1b43d4af6e550bde530007",
                                            "port": "7dd7410406784ea488d7dbf02a2f6ff2"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "CLOSE_HZERO_TAB-1_V2",
                                            "nodeName": "平台标签页关闭",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "CLOSE_HZERO_TAB"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "平台标签页关闭",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "e7619908d4aa4dc79c0f1e62b52711bd"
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
                                                    "id": "5602a6c5c7e34a23b2172aa97654f5ce"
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
                                                    "id": "bd1caebb07f8464fb2cd67fb49d2f3e1"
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
                                                    "id": "7eb363bc894a47fb890cb871d68fa8ed"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "平台标签页关闭"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "5f94497ad79744618d444d322e4ded28"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "5c8837b172444747bfc48fb5aa6ec3cf",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "CLOSE_HZERO_TAB-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "29487e101d584e82a6fb68cb2a548824",
                                            "port": "9b956d5bc33240d48b1f0458acdf82e3"
                                        },
                                        "target": {
                                            "cell": "5f94497ad79744618d444d322e4ded28",
                                            "port": "e7619908d4aa4dc79c0f1e62b52711bd"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-CLOSE_HZERO_TAB_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "9b956d5bc33240d48b1f0458acdf82e3",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "29487e101d584e82a6fb68cb2a548824"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-FRONT_TABLE_CREATE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "2f790401e0b645b2a8db5d9574ef6ead",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "8ff799164d5240e3bd02efda0fe1805e"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "ef652fb5a3834c358c1b8ac7aa9d64b4",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-FRONT_TABLE_CREATE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "1ab28d08d8864b59b69c1ae84af6310f",
                                            "port": "774df310626b4f97af9233a04540fc71"
                                        },
                                        "target": {
                                            "cell": "8ff799164d5240e3bd02efda0fe1805e",
                                            "port": "2f790401e0b645b2a8db5d9574ef6ead"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FRONT_TABLE_CREATE-1_V2",
                                            "nodeName": "新增行",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "FRONT_TABLE_CREATE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "新增行",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "fc74c1568d5f4a1ba667b3a67620f7e2"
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
                                                    "id": "774df310626b4f97af9233a04540fc71"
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
                                                    "id": "002597faf03c4d4b8c3d68c3e878e601"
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
                                                    "id": "ed2f70ceff554e988eb1e0629c576058"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "新增行"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "1ab28d08d8864b59b69c1ae84af6310f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "39d4a804591a44ce8126ad7db2fdd396",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FRONT_TABLE_CREATE-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "64ad33a79d3b40b9bc3b687747e2ab28",
                                            "port": "b39d9c05529746638e83a2d6bdda9707"
                                        },
                                        "target": {
                                            "cell": "1ab28d08d8864b59b69c1ae84af6310f",
                                            "port": "fc74c1568d5f4a1ba667b3a67620f7e2"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-FRONT_TABLE_CREATE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "b39d9c05529746638e83a2d6bdda9707",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "64ad33a79d3b40b9bc3b687747e2ab28"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-SAVE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "c325b99c9eae480293deb0ee67438989",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "7aec48fe15fb435c98ba3b49e09b5d60"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "d490e615bc8f4f9b890573866dee99ea",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-SAVE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "b25cb81f3b9d4816bcbe1817ce367005",
                                            "port": "7e398da4341847f8886a36a907df69a6"
                                        },
                                        "target": {
                                            "cell": "7aec48fe15fb435c98ba3b49e09b5d60",
                                            "port": "c325b99c9eae480293deb0ee67438989"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "SAVE-2_V2",
                                            "nodeName": "保存记录",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_SAVE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "保存记录",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "a1378d6e1b1b43298dc92eaaeb9add0a"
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
                                                    "id": "7e398da4341847f8886a36a907df69a6"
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
                                                    "id": "e4777d0135814eb79c6075aaa612fb3a"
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
                                                    "id": "198c73f9edc844fb8f897778f2f01294"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "保存记录"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "b25cb81f3b9d4816bcbe1817ce367005"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "4f3854adcf464984ab87f1e421a21829",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "SAVE-2_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "ed3635106cc3494e82d024f764d798c6",
                                            "port": "8c7982ed9490406e94ac6a36fc97b80d"
                                        },
                                        "target": {
                                            "cell": "b25cb81f3b9d4816bcbe1817ce367005",
                                            "port": "a1378d6e1b1b43298dc92eaaeb9add0a"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-SAVE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "8c7982ed9490406e94ac6a36fc97b80d",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "ed3635106cc3494e82d024f764d798c6"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-DELETE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "28a3ee7b5b5f44ad9b492eb3dac27af3",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "b0c3905273074cb7aef4987b3eb0d484"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "54f27cb0e9b340b48909635eaa0fd23c",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-DELETE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "762f56f726c246f6ad8de8ebe9739fc9",
                                            "port": "da963a4ce6144879b221f2f48b856655"
                                        },
                                        "target": {
                                            "cell": "b0c3905273074cb7aef4987b3eb0d484",
                                            "port": "28a3ee7b5b5f44ad9b492eb3dac27af3"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "DELETE-1_V2",
                                            "nodeName": "单行删除",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "DELETE_FRONT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "单行删除",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "48cc4dd01aff41629388283f31e2d7de"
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
                                                    "id": "da963a4ce6144879b221f2f48b856655"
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
                                                    "id": "c90f154e87cb4bc5836e278b18ea7916"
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
                                                    "id": "dd5c15adee9741699602a49469a8c5c9"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "单行删除"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "762f56f726c246f6ad8de8ebe9739fc9"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "50bc3c18ce124b658cbdba36944038ae",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "DELETE-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "778c7d2ff09244128a56c49aac14b012",
                                            "port": "b2cf40296cf0459888aa29a40e28f49d"
                                        },
                                        "target": {
                                            "cell": "762f56f726c246f6ad8de8ebe9739fc9",
                                            "port": "48cc4dd01aff41629388283f31e2d7de"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-DELETE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "b2cf40296cf0459888aa29a40e28f49d",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "778c7d2ff09244128a56c49aac14b012"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-TABLE_LINES_DELETE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "26687fe3992c42cf8a484703770b5a3b",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "d44cc4abc2a14e84870a830628c9ea5c"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "73d49207102a49fc860ec30cdfbb3fb3",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-TABLE_LINES_DELETE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "3e6bddc2f5824a93a66b992baf28dac0",
                                            "port": "1c8dbc2d2b254dd2baf83bb2777a52fa"
                                        },
                                        "target": {
                                            "cell": "d44cc4abc2a14e84870a830628c9ea5c",
                                            "port": "26687fe3992c42cf8a484703770b5a3b"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "TABLE_LINES_DELETE-1_V2",
                                            "nodeName": "多行删除",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "LIST_DELETE_FRONT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "多行删除",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "2db4dd208462481ebe78aa66944c7568"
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
                                                    "id": "1c8dbc2d2b254dd2baf83bb2777a52fa"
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
                                                    "id": "ba0708f193f9445f880309e58ef8db29"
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
                                                    "id": "3e3eefa77d1a43fda6eaac0b5fcf45e7"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "多行删除"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "3e6bddc2f5824a93a66b992baf28dac0"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "6dc99b9c49564d40bce5c5afee418608",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "TABLE_LINES_DELETE-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "8cfe03f7a5e349fd99e2ad18199fd70d",
                                            "port": "13ab4d57295b4cf08835276eb038302d"
                                        },
                                        "target": {
                                            "cell": "3e6bddc2f5824a93a66b992baf28dac0",
                                            "port": "2db4dd208462481ebe78aa66944c7568"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-TABLE_LINES_DELETE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "13ab4d57295b4cf08835276eb038302d",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "8cfe03f7a5e349fd99e2ad18199fd70d"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-SINGLE_PAGE_SELECT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "22f71f2eb08b4ddc846eb3e326dcea2d",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "cd2b9e8a9a344b66b5a9deb4377e2bf4"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "aa6428d383fc485bbc8d6ca3232d3c06",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-SINGLE_PAGE_SELECT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "9f822ff55fa4441ca95531b6947417a2",
                                            "port": "c7ccb94b84fd4a2490a9bf90a9226232"
                                        },
                                        "target": {
                                            "cell": "cd2b9e8a9a344b66b5a9deb4377e2bf4",
                                            "port": "22f71f2eb08b4ddc846eb3e326dcea2d"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "SINGLE_PAGE_SELECT-1_V2",
                                            "nodeName": "多行查询",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_PAGE_QUERY_V2"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "多行查询",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "8dc6bd0eddac4cc0891c9082c80bfb52"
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
                                                    "id": "c7ccb94b84fd4a2490a9bf90a9226232"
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
                                                    "id": "ac19f3dc56ee4a1c92f1888c8598aa33"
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
                                                    "id": "8b1c3dd7a9e045e48674817187fbf1f5"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "多行查询"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "9f822ff55fa4441ca95531b6947417a2"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "7a6acd4fa5954ffba2109667396bf300",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "SINGLE_PAGE_SELECT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "ab38fa7f0650406f9618289efc923144",
                                            "port": "916421c4ea3e4e2880ad389631de9b47"
                                        },
                                        "target": {
                                            "cell": "9f822ff55fa4441ca95531b6947417a2",
                                            "port": "8dc6bd0eddac4cc0891c9082c80bfb52"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-SINGLE_PAGE_SELECT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "916421c4ea3e4e2880ad389631de9b47",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "ab38fa7f0650406f9618289efc923144"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-DETAIL_SELECT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "ae95905573784ac6842a66de79850999",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "90ebf2fc8147436e841c1550d0130d03"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "fb92f3c8bd60432fb6070f3eecd3cbc1",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-DETAIL_SELECT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "5d33ae2c8d9541e5807a0f5e33ca3199",
                                            "port": "404061e23b8245aa995ff4078d465f9a"
                                        },
                                        "target": {
                                            "cell": "90ebf2fc8147436e841c1550d0130d03",
                                            "port": "ae95905573784ac6842a66de79850999"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "DETAIL_SELECT-1_V2",
                                            "nodeName": "详情查询",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_QUERY_V2"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "详情查询",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "79afa74281bc4d2a898b1439f347365b"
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
                                                    "id": "404061e23b8245aa995ff4078d465f9a"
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
                                                    "id": "6bd2fc4d1a6e462aad5c2afb2a149b77"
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
                                                    "id": "9493db1b61054047a424d4ad2aacce32"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "详情查询"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "5d33ae2c8d9541e5807a0f5e33ca3199"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "6682925cf617419496a501a19dc5b5b6",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "DETAIL_SELECT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "9b5ce1051ea849a1ada5006e8cdbcc00",
                                            "port": "4fbfbc95bd9448fbb8b358d9a7460401"
                                        },
                                        "target": {
                                            "cell": "5d33ae2c8d9541e5807a0f5e33ca3199",
                                            "port": "79afa74281bc4d2a898b1439f347365b"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-DETAIL_SELECT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "4fbfbc95bd9448fbb8b358d9a7460401",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "9b5ce1051ea849a1ada5006e8cdbcc00"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-TRANSACTION_FLOW_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "6a3948d7578947ca9b5877f6e8e030f4",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "80110a3da8414216a8f483bd8c9dd075"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "6520ef8114fb4af8b53bb86c03cf24df",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-TRANSACTION_FLOW_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "b7aa2c4f5b784d43b0fdd619da3f028e",
                                            "port": "5efee6aab8ab47aaa427d731e25f3301"
                                        },
                                        "target": {
                                            "cell": "80110a3da8414216a8f483bd8c9dd075",
                                            "port": "6a3948d7578947ca9b5877f6e8e030f4"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "TRANSACTION_FLOW-1_V2",
                                            "nodeName": "事务处理流",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "TRANSACTION_FLOW"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "事务处理流",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "31bd4f1122284fbba8ec1977055bd911"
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
                                                    "id": "5efee6aab8ab47aaa427d731e25f3301"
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
                                                    "id": "22c3457654004c1f8b179c6a698b6866"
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
                                                    "id": "82ef6a2b1b794a28b4fadf599d301ffa"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "事务处理流"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "b7aa2c4f5b784d43b0fdd619da3f028e"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "97a382545abb4a188f8fc8f134b93b4c",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "TRANSACTION_FLOW-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "d849540c1e4642dd8574cee0766010dd",
                                            "port": "b38b0cf8c5ee406bb8d38b50ce40a3a7"
                                        },
                                        "target": {
                                            "cell": "b7aa2c4f5b784d43b0fdd619da3f028e",
                                            "port": "31bd4f1122284fbba8ec1977055bd911"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-TRANSACTION_FLOW_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "b38b0cf8c5ee406bb8d38b50ce40a3a7",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "d849540c1e4642dd8574cee0766010dd"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-SAVE_AND_PAGE_REDIRECT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "c66082acd2804bd9ba7d1286268275e6",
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
                                        "x": 137,
                                        "y": 600,
                                        "id": "43e002172bd54da08219174bbef6b278"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "075e2c74651847a3a67e62308c970a9b",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-SAVE_AND_PAGE_REDIRECT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "353fb8ca1da7432b804bb6dee8809990",
                                            "port": "f49842a1431f4551ab10e96907238007"
                                        },
                                        "target": {
                                            "cell": "43e002172bd54da08219174bbef6b278",
                                            "port": "c66082acd2804bd9ba7d1286268275e6"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2",
                                            "nodeName": "低代码页面跳转",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_REDIRECT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "低代码页面跳转",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "c76aef7d8eac46afa067077238656047"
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
                                                    "id": "f49842a1431f4551ab10e96907238007"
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
                                                    "id": "d5e9cf8ee02a4bcb8a0c91f1762f0523"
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
                                                    "id": "ad64ea2f49914d73beae9c7f308d6fce"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "低代码页面跳转"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 450,
                                        "id": "353fb8ca1da7432b804bb6dee8809990"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "0bb8ca9ec1fd43cb968bf9f191f95883",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "SAVE_AND_PAGE_REDIRECT-3_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "98cc26d58e45497894780189c701e02f",
                                            "port": "23482ffc94ff47ce895cef78f97750d0"
                                        },
                                        "target": {
                                            "cell": "353fb8ca1da7432b804bb6dee8809990",
                                            "port": "c76aef7d8eac46afa067077238656047"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2",
                                            "nodeName": "保存",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_SAVE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "保存",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "b96de31840dd4ebba9a43d86855eb0a0"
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
                                                    "id": "23482ffc94ff47ce895cef78f97750d0"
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
                                                    "id": "20ed16aa8d2643199f7811393cf72367"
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
                                                    "id": "2fff966bc4054052a6969692bcc28df6"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "保存"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "98cc26d58e45497894780189c701e02f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "f49ba6c8426046fb8cb545c5a628ea53",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "SAVE_AND_PAGE_REDIRECT-2_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "af3c7f270b9f4b93aa2ebb0dea1d195b",
                                            "port": "5671ca89a596431583a1f4d994b94ab6"
                                        },
                                        "target": {
                                            "cell": "98cc26d58e45497894780189c701e02f",
                                            "port": "b96de31840dd4ebba9a43d86855eb0a0"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-SAVE_AND_PAGE_REDIRECT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "5671ca89a596431583a1f4d994b94ab6",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "af3c7f270b9f4b93aa2ebb0dea1d195b"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-PAGE_OPEN_SAVE_CLOSE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "eab2f0e30db3419f91c1bf68618d4a38",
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
                                        "x": 137,
                                        "y": 600,
                                        "id": "cdffe95babf94a15ae362c84babbed0c"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "75b86c231cd142cba20e265452c35d3d",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-PAGE_OPEN_SAVE_CLOSE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "6742e6f054ed41aca48e1ec8e9450534",
                                            "port": "44ebfca7de3b40a6b2f44391f735c1c3"
                                        },
                                        "target": {
                                            "cell": "cdffe95babf94a15ae362c84babbed0c",
                                            "port": "eab2f0e30db3419f91c1bf68618d4a38"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2",
                                            "nodeName": "弹窗关闭",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_OPEN_CLOSE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "弹窗关闭",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "5d0b7d1009c3449b9e96f6d084773d51"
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
                                                    "id": "44ebfca7de3b40a6b2f44391f735c1c3"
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
                                                    "id": "4513aeeab0e04d58948d3824b52447bb"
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
                                                    "id": "fb5a358804574e95a31f53330efdf565"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "弹窗关闭"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 450,
                                        "id": "6742e6f054ed41aca48e1ec8e9450534"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "11253576feee443fae0cec5eb7c4eeab",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "PAGE_OPEN_SAVE_CLOSE-3_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "74b09753330b4063a05cf486a3d8dbd1",
                                            "port": "1da4c74a944e4295a7b99eb5f9fb6527"
                                        },
                                        "target": {
                                            "cell": "6742e6f054ed41aca48e1ec8e9450534",
                                            "port": "5d0b7d1009c3449b9e96f6d084773d51"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2",
                                            "nodeName": "保存",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_SAVE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "保存",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "27582f0c7f214505917539182caf751f"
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
                                                    "id": "1da4c74a944e4295a7b99eb5f9fb6527"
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
                                                    "id": "427d0dc635644434a403f1a3721042f2"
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
                                                    "id": "fe383a24695042d18ef8231e7b6125af"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "保存"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "74b09753330b4063a05cf486a3d8dbd1"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "ec9b046e8d07492ab0c28d13b300eb51",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "PAGE_OPEN_SAVE_CLOSE-2_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "af1ca9e2e619418390cdb3443e5500db",
                                            "port": "216512b78529415fbc0d8949e9bffa9c"
                                        },
                                        "target": {
                                            "cell": "74b09753330b4063a05cf486a3d8dbd1",
                                            "port": "27582f0c7f214505917539182caf751f"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-PAGE_OPEN_SAVE_CLOSE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "216512b78529415fbc0d8949e9bffa9c",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "af1ca9e2e619418390cdb3443e5500db"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-PAGE_REDIRECT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "25ad4987a9c547158a0f0bf9d70681b3",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "58f27a41402b4553a02cf7348db815cd"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "d5d6c6792df0498697def0cb97a54942",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-PAGE_REDIRECT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "4f158dcf9350437481b8becc1eca9e0f",
                                            "port": "9206c80739594ca0b874e326862411c6"
                                        },
                                        "target": {
                                            "cell": "58f27a41402b4553a02cf7348db815cd",
                                            "port": "25ad4987a9c547158a0f0bf9d70681b3"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "PAGE_REDIRECT-1_V2",
                                            "nodeName": "低代码页面跳转",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_REDIRECT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "低代码页面跳转",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "aae37fbdc11f4cae8c7372e47edc899b"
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
                                                    "id": "9206c80739594ca0b874e326862411c6"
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
                                                    "id": "915b3107f0b348b8905c3e8a5ad3e972"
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
                                                    "id": "d7193893e9f4435ab99ba1292852720c"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "低代码页面跳转"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "4f158dcf9350437481b8becc1eca9e0f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "11e08fc0e220467aa0f14ab59327ff47",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "PAGE_REDIRECT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "3a494af9b5b3450aad47ebf55f8776fe",
                                            "port": "03186c9fb4cb435db36ff0b4a78e7ec2"
                                        },
                                        "target": {
                                            "cell": "4f158dcf9350437481b8becc1eca9e0f",
                                            "port": "aae37fbdc11f4cae8c7372e47edc899b"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-PAGE_REDIRECT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "03186c9fb4cb435db36ff0b4a78e7ec2",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "3a494af9b5b3450aad47ebf55f8776fe"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-OUT_PAGE_REDIRECT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "b095ae7b7867479ebe6dbaa9c9de7a79",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "7c99825578e5444795d36fced4aeb4e6"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "f518a764f15c4585b4b6f7fa7f372f19",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-OUT_PAGE_REDIRECT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "d34b70c3dafe487f9a3e2008a8dbfba2",
                                            "port": "6b1fbb7a26b6455a9ba240f81fe8756b"
                                        },
                                        "target": {
                                            "cell": "7c99825578e5444795d36fced4aeb4e6",
                                            "port": "b095ae7b7867479ebe6dbaa9c9de7a79"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "OUT_PAGE_REDIRECT-1_V2",
                                            "nodeName": "平台页面跳转",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "OUT_PAGE_REDIRECT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "平台页面跳转",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "75499901d6e54219bf0521c2c16f25f1"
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
                                                    "id": "6b1fbb7a26b6455a9ba240f81fe8756b"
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
                                                    "id": "dc516484b47a402990e63926d577a1a8"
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
                                                    "id": "7d551584b5e04e68a5335e45892b6f28"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "平台页面跳转"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "d34b70c3dafe487f9a3e2008a8dbfba2"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "ebfb820516ff413ca38219c3400508d5",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "OUT_PAGE_REDIRECT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "19b79986ce44433994e2c876abcaeaa1",
                                            "port": "afc5fb8b35e5427abeb346eaef092cd2"
                                        },
                                        "target": {
                                            "cell": "d34b70c3dafe487f9a3e2008a8dbfba2",
                                            "port": "75499901d6e54219bf0521c2c16f25f1"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-OUT_PAGE_REDIRECT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "afc5fb8b35e5427abeb346eaef092cd2",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "19b79986ce44433994e2c876abcaeaa1"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-PAGE_OPEN_MODAL_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "63176ce959ac41a1a74c3aeb03df5748",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "7031712212014d7b9957b1059f9815b9"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "a2e849f5477047168696a49ed41e1007",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-PAGE_OPEN_MODAL_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "3d8dce9d9c9a4c1fbda144fa11bdda74",
                                            "port": "9229e6f1e37f4d3cb617c8939efa52b6"
                                        },
                                        "target": {
                                            "cell": "7031712212014d7b9957b1059f9815b9",
                                            "port": "63176ce959ac41a1a74c3aeb03df5748"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "PAGE_OPEN_MODAL-1_V2",
                                            "nodeName": "页面弹窗",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_OPEN_MODAL"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "页面弹窗",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "4855b5edb09c4f67bc07964dd22838e4"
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
                                                    "id": "9229e6f1e37f4d3cb617c8939efa52b6"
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
                                                    "id": "022960d5827144dbbcc0efcf8b035e01"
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
                                                    "id": "866f118addda40bd83a116d3b4a92059"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "页面弹窗"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "3d8dce9d9c9a4c1fbda144fa11bdda74"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "672ce26c64c04b25a5372e485bec7a5f",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "PAGE_OPEN_MODAL-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "b4e3adfd152a4554a72083fafafc3734",
                                            "port": "dba74114fa11482d9fc2d0ca7894a0a0"
                                        },
                                        "target": {
                                            "cell": "3d8dce9d9c9a4c1fbda144fa11bdda74",
                                            "port": "4855b5edb09c4f67bc07964dd22838e4"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-PAGE_OPEN_MODAL_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "dba74114fa11482d9fc2d0ca7894a0a0",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "b4e3adfd152a4554a72083fafafc3734"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-PAGE_OPEN_CLOSE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "343d79c6ee0d4ad3b941a91fc28ac612",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "ff22bd4536124bebbd6db61c366d09f6"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "f693f6d6478345639441492433332ee7",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-PAGE_OPEN_CLOSE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "b4d69decb5d84c9ead03cd52da7beb72",
                                            "port": "40f9bc85417548fd8385123359a7d83f"
                                        },
                                        "target": {
                                            "cell": "ff22bd4536124bebbd6db61c366d09f6",
                                            "port": "343d79c6ee0d4ad3b941a91fc28ac612"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "PAGE_OPEN_CLOSE-1_V2",
                                            "nodeName": "页面弹窗关闭",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_OPEN_CLOSE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "页面弹窗关闭",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "f9bb8131f0004d2cb6b32ec03489e388"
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
                                                    "id": "40f9bc85417548fd8385123359a7d83f"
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
                                                    "id": "295d53968fd048858250ad34236fe6cc"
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
                                                    "id": "c380bc4679724678aa3696e429b52c07"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "页面弹窗关闭"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "b4d69decb5d84c9ead03cd52da7beb72"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "cbf75867a7654d4aa0d95fb64afbf7c4",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "PAGE_OPEN_CLOSE-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "df3789bdaa944874ada9c1922eb405c3",
                                            "port": "c131e79f047f483290239c1991ee0bb7"
                                        },
                                        "target": {
                                            "cell": "b4d69decb5d84c9ead03cd52da7beb72",
                                            "port": "f9bb8131f0004d2cb6b32ec03489e388"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-PAGE_OPEN_CLOSE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "c131e79f047f483290239c1991ee0bb7",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "df3789bdaa944874ada9c1922eb405c3"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-MODEL_EXPORT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "649fdb7ff6c843a792a7f561b901038f",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "ab687dff750345a9afdf088dff021664"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "08bb25c6da0f4d2a9d7d60bf0b9fe532",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-MODEL_EXPORT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "45c0230474e14588bf8066d754e19b5f",
                                            "port": "b32c5fbdc70648cbbcb83837acb3d308"
                                        },
                                        "target": {
                                            "cell": "ab687dff750345a9afdf088dff021664",
                                            "port": "649fdb7ff6c843a792a7f561b901038f"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "MODEL_EXPORT-1_V2",
                                            "nodeName": "低代码导出模版",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "MODEL_EXPORT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "低代码导出模版",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "ea44791c6c4041158f43a6448d122165"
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
                                                    "id": "b32c5fbdc70648cbbcb83837acb3d308"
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
                                                    "id": "775c545d6fd2465f9416102a4a12c92e"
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
                                                    "id": "d91addd3bc404c3f9a6fe4fb6a4940a0"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "低代码导出模版"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "45c0230474e14588bf8066d754e19b5f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "89efcaa748ce45f6b9ab3f9d0d72bce7",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "MODEL_EXPORT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "eff34fd9e2824f61ab4913e776bc1c53",
                                            "port": "cf26c7c0c6594ae69f087c29002e48e0"
                                        },
                                        "target": {
                                            "cell": "45c0230474e14588bf8066d754e19b5f",
                                            "port": "ea44791c6c4041158f43a6448d122165"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-MODEL_EXPORT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "cf26c7c0c6594ae69f087c29002e48e0",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "eff34fd9e2824f61ab4913e776bc1c53"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-MODEL_IMPORT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "22903a0d19794054b5b0724bda35b482",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "8905842d4204421898cc43de78bd29fd"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "0bd748ab93b14a7f8eda35abf005f2c3",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-MODEL_IMPORT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "c29a1836db44481f8037625a8bfcfc75",
                                            "port": "5f766caf3e4d4dffb6b16e3f062b990d"
                                        },
                                        "target": {
                                            "cell": "8905842d4204421898cc43de78bd29fd",
                                            "port": "22903a0d19794054b5b0724bda35b482"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "MODEL_IMPORT-1_V2",
                                            "nodeName": "低代码导入模版",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "MODEL_IMPORT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "低代码导入模版",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "4f2bfdbb75684bcc919b6a8e8b5dc48a"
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
                                                    "id": "5f766caf3e4d4dffb6b16e3f062b990d"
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
                                                    "id": "7dfb3d18901c4218ae5baf97e7968392"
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
                                                    "id": "37f67f2cd7de409e90d3629ebd13dd2a"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "低代码导入模版"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "c29a1836db44481f8037625a8bfcfc75"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "ddc43621a5ab4e5bb130cde35dd08a3f",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "MODEL_IMPORT-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "b7139f13ccec4399849ad89fda73bc05",
                                            "port": "8ca3e9518d9c46499847beed379ae664"
                                        },
                                        "target": {
                                            "cell": "c29a1836db44481f8037625a8bfcfc75",
                                            "port": "4f2bfdbb75684bcc919b6a8e8b5dc48a"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-MODEL_IMPORT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "8ca3e9518d9c46499847beed379ae664",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "b7139f13ccec4399849ad89fda73bc05"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-DATA_DELETE_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "fbd710ca53ed46b2baaaf789883b39b4",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "7d858f4017ca4836b502368245f55ecf"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "59b499e847054adaa32a8f7561fddd83",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-DATA_DELETE_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "0b8efa85f84e478bbe1395015728af32",
                                            "port": "afd56d57837d4559851e9658edab4919"
                                        },
                                        "target": {
                                            "cell": "7d858f4017ca4836b502368245f55ecf",
                                            "port": "fbd710ca53ed46b2baaaf789883b39b4"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "DATA_DELETE-1_V2",
                                            "nodeName": "删除",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "DELETE_V2"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "删除",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "1ffd4a357ef94b2382d42b9b6bbfd6a7"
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
                                                    "id": "afd56d57837d4559851e9658edab4919"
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
                                                    "id": "12bd53616e3749f99e7d82875777ee05"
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
                                                    "id": "5635aac4477943e3a13c41f23225e018"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "删除"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "0b8efa85f84e478bbe1395015728af32"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "a5dcb484016e4b62be54f3ed003f1551",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "DATA_DELETE-1_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "5a3813480279441b9ab7d9ad14ec3db5",
                                            "port": "b486994e65334115a469ba59e0831f41"
                                        },
                                        "target": {
                                            "cell": "0b8efa85f84e478bbe1395015728af32",
                                            "port": "1ffd4a357ef94b2382d42b9b6bbfd6a7"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-DATA_DELETE_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "b486994e65334115a469ba59e0831f41",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "5a3813480279441b9ab7d9ad14ec3db5"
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
                            "createdBy": 203882174721036300,
                            "lastUpdateDate": "2023-03-31 16:10:51",
                            "lastUpdatedBy": 203882174721036300,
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-LIST_EXPORT_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "8e8b9fc947fa420d89fc81d3e1c307f4",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "0b2e1be858df406a8e06038d4f2a94ba"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "339db790477e438ab18c2ced480f6e4a",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-LIST_EXPORT_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "73521b3886ed47ee89a65eb8c032d623",
                                            "port": "a8b10e5a59bf45c496a9e95d2bc7d2ea"
                                        },
                                        "target": {
                                            "cell": "0b2e1be858df406a8e06038d4f2a94ba",
                                            "port": "8e8b9fc947fa420d89fc81d3e1c307f4"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "LIST_EXPORT_V2-1",
                                            "nodeName": "列表导出",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_EXCEL_EXPORT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "列表导出",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "a0391a7b48de4dadb19367305b7eceeb"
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
                                                    "id": "a8b10e5a59bf45c496a9e95d2bc7d2ea"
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
                                                    "id": "236332dea902467f85e6d0b5655daec2"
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
                                                    "id": "8c8135c6c3654674bb9e69b3972f6ae5"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "列表导出"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "73521b3886ed47ee89a65eb8c032d623"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "bc68d2403864401585fd104ee6cc3a8d",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "LIST_EXPORT_V2-1",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "e1be0a1c47c644a49908df2a4152e676",
                                            "port": "614c7d9df6e5439a86eba10f8f30aafd"
                                        },
                                        "target": {
                                            "cell": "73521b3886ed47ee89a65eb8c032d623",
                                            "port": "a0391a7b48de4dadb19367305b7eceeb"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-LIST_EXPORT_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "614c7d9df6e5439a86eba10f8f30aafd",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "e1be0a1c47c644a49908df2a4152e676"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-RECORD_RESET_V2",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "d69c477c4fe643d5acba6cca4ae113b4",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "e1b9158c4f9043879dd8837efa46c0f8"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "e030b1bcf9c64b259b2f433a97994223",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-RECORD_RESET_V2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "562403945b4f41e19df9e5929117f007",
                                            "port": "7c4695c901174e1dbf88aeb6fae2a084"
                                        },
                                        "target": {
                                            "cell": "e1b9158c4f9043879dd8837efa46c0f8",
                                            "port": "d69c477c4fe643d5acba6cca4ae113b4"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "RECORD_RESET_V2-2",
                                            "nodeName": "重置",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "RECORD_RESET"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "重置",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "4e49f83b4e62462d9b2f85701c4f6973"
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
                                                    "id": "7c4695c901174e1dbf88aeb6fae2a084"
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
                                                    "id": "f9c300f0f52e48a792f4e5747982f492"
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
                                                    "id": "ee90a45f27194a3b9cd0b55c912908b7"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "重置"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "562403945b4f41e19df9e5929117f007"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "10aba456a4ef4a37a296e0bc78226c30",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "RECORD_RESET_V2-2",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "a709fbff1f064c1d9b50cccba7c8810a",
                                            "port": "a2a39b9c809f465883cd723642627bbd"
                                        },
                                        "target": {
                                            "cell": "562403945b4f41e19df9e5929117f007",
                                            "port": "4e49f83b4e62462d9b2f85701c4f6973"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-RECORD_RESET_V2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "a2a39b9c809f465883cd723642627bbd",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "a709fbff1f064c1d9b50cccba7c8810a"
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
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-VISUAL_CHART_QUERY",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "54f6903df97e490fbe8773e3382cc3df",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "578658ac2ddd4311a8c57d7fae399936"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "4247e6ac4e1349f2a4eaa66743b062f1",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-VISUAL_CHART_QUERY",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "ff48d2d56c474a6cb98f9d9dec98c123",
                                            "port": "6c8044280a20474fbe6ab6cac69b0603"
                                        },
                                        "target": {
                                            "cell": "578658ac2ddd4311a8c57d7fae399936",
                                            "port": "54f6903df97e490fbe8773e3382cc3df"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "VISUAL_CHART_QUERY-1",
                                            "nodeName": "图表查询",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "HZERO_CHARTS"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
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
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "44a63e60fdd44a9a911e8dea6273e97a"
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
                                                    "id": "6c8044280a20474fbe6ab6cac69b0603"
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
                                                    "id": "551a7bd7a34b433ca46e8ba8d486586d"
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
                                                    "id": "724d805b7e1045b3b71d0b7e6ee659de"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "图表查询"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "ff48d2d56c474a6cb98f9d9dec98c123"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "3ee5b698478a46ba9cba8e32ea6fde7c",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "VISUAL_CHART_QUERY-1",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "456811ce4dd24e759cb6ba1bcdf851ec",
                                            "port": "8eb71d3320454f6dbfa1bba095f9cee3"
                                        },
                                        "target": {
                                            "cell": "ff48d2d56c474a6cb98f9d9dec98c123",
                                            "port": "44a63e60fdd44a9a911e8dea6273e97a"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-VISUAL_CHART_QUERY",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "8eb71d3320454f6dbfa1bba095f9cee3",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "456811ce4dd24e759cb6ba1bcdf851ec"
                                    }
                                ]
                            },
                            "eventFlowParams": [],
                            "conditionHeaders": [],
                            "relFlag": false,
                            "predefineHiddenFlag": false
                        },
                        {
                            "flowCode": "Flow-d66f2401377346b797ae928a77412c9e",
                            "flowName": "加载采购申请详情",
                            "showNotificationFlag": false,
                            "customizeFlag": 1,
                            "eventFlowNodes": [
                                {
                                    "nodeCode": "ROOT-b6be05e5b76045c9bf50801eae7729c2",
                                    "nodeName": "开始",
                                    "nodeType": "ROOT",
                                    "flowCode": "Flow-d66f2401377346b797ae928a77412c9e",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-f05825724e1842e7b455273876d6ba89"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-f05825724e1842e7b455273876d6ba89",
                                    "nodeName": "查询采购申请详情",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "SERVICE_QUERY_V2",
                                    "basicEventTypeCode": "BACK",
                                    "flowCode": "Flow-d66f2401377346b797ae928a77412c9e",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "END-ea434efc20b9418a85336b5919b869cd"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "END-ea434efc20b9418a85336b5919b869cd",
                                    "nodeName": "结束",
                                    "nodeType": "END",
                                    "flowCode": "Flow-d66f2401377346b797ae928a77412c9e",
                                    "params": []
                                }
                            ],
                            "eventFlowParams": [],
                            "conditionHeaders": [],
                            "displayJson": {
                                "cells": [
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-ea434efc20b9418a85336b5919b869cd",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "8fa6b0dc2790410b9f92c64d03065819",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "7d9ec10dbdbb4651b541b90249c34f00"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "7179330ed51747989625b33bcc922e9a",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-2786c4903fd24fdfb3b44b29de3a0c87",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "0ea49cd7baad40e29cb20340887929be",
                                            "port": "e8124878c4e14278a3ee7d820ddef571"
                                        },
                                        "target": {
                                            "cell": "7d9ec10dbdbb4651b541b90249c34f00",
                                            "port": "8fa6b0dc2790410b9f92c64d03065819"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-f05825724e1842e7b455273876d6ba89",
                                            "nodeName": "查询采购申请详情",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_QUERY_V2"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "查询采购申请详情",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "58c3d45d69e940c4ac1ee908d43960b1"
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
                                                    "id": "e8124878c4e14278a3ee7d820ddef571"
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
                                                    "id": "3dc197a5e62f4481b6267f92d9247ac9"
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
                                                    "id": "7ec82cd571fb424aaf75db9d6608194f"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "查询采购申请详情"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "0ea49cd7baad40e29cb20340887929be"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "cbe6880fbf6e4f2b87a374ac8814d8ee",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2786c4903fd24fdfb3b44b29de3a0c87",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "ce10c71cb15d4c58a6cdb9a57833d6af",
                                            "port": "ca67ca98d42a4678991b0f5a8a994145"
                                        },
                                        "target": {
                                            "cell": "0ea49cd7baad40e29cb20340887929be",
                                            "port": "58c3d45d69e940c4ac1ee908d43960b1"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-b6be05e5b76045c9bf50801eae7729c2",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "ca67ca98d42a4678991b0f5a8a994145",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "ce10c71cb15d4c58a6cdb9a57833d6af"
                                    }
                                ]
                            },
                            "predefineHiddenFlag": false,
                            "_status": "create",
                            "relFlag": false,
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        },
                        {
                            "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                            "flowName": "提交采购申请审批",
                            "showNotificationFlag": true,
                            "customizeFlag": 1,
                            "eventFlowNodes": [
                                {
                                    "nodeCode": "ROOT-599c98235d5f4bfdb0df3ef474a2d76f",
                                    "nodeName": "开始",
                                    "nodeType": "ROOT",
                                    "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-2ba9133b5a90462faa9f6ff7a3e2d846"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-2ba9133b5a90462faa9f6ff7a3e2d846",
                                    "nodeName": "执行采购申请提交前综合校验",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "VALIDATE_CUSTOMIZE_FRONT",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-c8d0f5f87afc4405a881ce90bce3e9f3"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-c8d0f5f87afc4405a881ce90bce3e9f3",
                                    "nodeName": "事务保存采购申请头行数据",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "TRANSACTION_FLOW",
                                    "basicEventTypeCode": "BACK",
                                    "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-7066f1c30a8f4866929f093459a61ef4"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-7066f1c30a8f4866929f093459a61ef4",
                                    "nodeName": "按金额及动态规则发起采购申请审批",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "WORK_FLOW_START_SELF_DEVELOPED_V2",
                                    "basicEventTypeCode": "BACK",
                                    "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "END-df6a098022ce4cc283157e139f2709c8"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "END-df6a098022ce4cc283157e139f2709c8",
                                    "nodeName": "结束",
                                    "nodeType": "END",
                                    "flowCode": "Flow-d3a609a2ddac49b58ac5b840d2f82889",
                                    "params": []
                                }
                            ],
                            "eventFlowParams": [],
                            "conditionHeaders": [],
                            "displayJson": {
                                "cells": [
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-df6a098022ce4cc283157e139f2709c8",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "2d7daec01f764b4fb1d991fa7220b7f3",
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
                                        "x": 137,
                                        "y": 750,
                                        "id": "63fad2834d374edbb558c16fb3feb9f2"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "9a76491bd93a46999ab7f60d5848984b",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-7a4c0b1192f34e108fc34dec3752be76",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "078b00b6a15e4542b08c714c334ebd55",
                                            "port": "af901ae058fc4748a58313f7712824bb"
                                        },
                                        "target": {
                                            "cell": "63fad2834d374edbb558c16fb3feb9f2",
                                            "port": "2d7daec01f764b4fb1d991fa7220b7f3"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-7066f1c30a8f4866929f093459a61ef4",
                                            "nodeName": "按金额及动态规则发起采购申请审批",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "WORK_FLOW_START_SELF_DEVELOPED_V2"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "按金额及动态规则发起采购申请审批",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "c248805b4d384482af209e34ede54cfe"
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
                                                    "id": "af901ae058fc4748a58313f7712824bb"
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
                                                    "id": "f0bbf7da187e48f48889d684d01bf73f"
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
                                                    "id": "c1183a4b89d44ea2885ab740affeb537"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "按金额及动态规则发起采购申请审批"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 600,
                                        "id": "078b00b6a15e4542b08c714c334ebd55"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "37dcd008901e4ec3b472eea396676267",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-7a4c0b1192f34e108fc34dec3752be763",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "7e1ed02bd92e450cbfe34a1fd5eeb40f",
                                            "port": "0fc472421ef245778259f6b76d9845e0"
                                        },
                                        "target": {
                                            "cell": "078b00b6a15e4542b08c714c334ebd55",
                                            "port": "c248805b4d384482af209e34ede54cfe"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-c8d0f5f87afc4405a881ce90bce3e9f3",
                                            "nodeName": "事务保存采购申请头行数据",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "TRANSACTION_FLOW"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "事务保存采购申请头行数据",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "ba64b678dd5c4eacbffbaaf5b6363c89"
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
                                                    "id": "0fc472421ef245778259f6b76d9845e0"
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
                                                    "id": "33fd68c14df346258eb1f3517f323489"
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
                                                    "id": "08a5f749a355487d9f3e6088e94dbeab"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "事务保存采购申请头行数据"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 450,
                                        "id": "7e1ed02bd92e450cbfe34a1fd5eeb40f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "d159c5fc5981490f8b22ca37d7e9b2a2",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-7a4c0b1192f34e108fc34dec3752be762",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "d454e22a97344910a632e0add0102692",
                                            "port": "22ee768734cb4018a7da4ab330958d7d"
                                        },
                                        "target": {
                                            "cell": "7e1ed02bd92e450cbfe34a1fd5eeb40f",
                                            "port": "ba64b678dd5c4eacbffbaaf5b6363c89"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-2ba9133b5a90462faa9f6ff7a3e2d846",
                                            "nodeName": "执行采购申请提交前综合校验",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "VALIDATE_CUSTOMIZE_FRONT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "执行采购申请提交前综合校验",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "2c26dd3c28424bcabcf89f2ada5a0b83"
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
                                                    "id": "22ee768734cb4018a7da4ab330958d7d"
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
                                                    "id": "048fb3ef5f3747489471c1dacc2da060"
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
                                                    "id": "be6f8eea7be64b57a67877e0e6da27b9"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "执行采购申请提交前综合校验"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "d454e22a97344910a632e0add0102692"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "a10b62fdece748e99626eb7fd70791da",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-7a4c0b1192f34e108fc34dec3752be761",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "889d36cb3e074f38a618b8e13780dc8a",
                                            "port": "24652b73d3bf4161a35f55816bf8ba78"
                                        },
                                        "target": {
                                            "cell": "d454e22a97344910a632e0add0102692",
                                            "port": "2c26dd3c28424bcabcf89f2ada5a0b83"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-599c98235d5f4bfdb0df3ef474a2d76f",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "24652b73d3bf4161a35f55816bf8ba78",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "889d36cb3e074f38a618b8e13780dc8a"
                                    }
                                ]
                            },
                            "predefineHiddenFlag": false,
                            "_status": "create",
                            "relFlag": false,
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        },
                        {
                            "flowCode": "Flow-3d5b96c43a4746d590279ef0e5c2ebf4",
                            "flowName": "保存采购申请头行",
                            "showNotificationFlag": true,
                            "customizeFlag": 1,
                            "eventFlowNodes": [
                                {
                                    "nodeCode": "ROOT-875aa56b952449e2986264a9e9a75e73",
                                    "nodeName": "开始",
                                    "nodeType": "ROOT",
                                    "flowCode": "Flow-3d5b96c43a4746d590279ef0e5c2ebf4",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-31e5b2a485694ff69a10ea7ab0d5b624"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-31e5b2a485694ff69a10ea7ab0d5b624",
                                    "nodeName": "保存采购申请头行",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "SERVICE_SAVE",
                                    "basicEventTypeCode": "BACK",
                                    "flowCode": "Flow-3d5b96c43a4746d590279ef0e5c2ebf4",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "END-a9bfe79e0b0c46b8837e146534fbae58"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "END-a9bfe79e0b0c46b8837e146534fbae58",
                                    "nodeName": "结束",
                                    "nodeType": "END",
                                    "flowCode": "Flow-3d5b96c43a4746d590279ef0e5c2ebf4",
                                    "params": []
                                }
                            ],
                            "eventFlowParams": [],
                            "conditionHeaders": [],
                            "displayJson": {
                                "cells": [
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-a9bfe79e0b0c46b8837e146534fbae58",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "899bee34f2304b3fa1ddc02ba34bd2fc",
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
                                        "x": 137,
                                        "y": 450,
                                        "id": "e93ae9c1f0624fb797c2183404d87a0d"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "33fb01ae71a7477785e7cdbace9fdb60",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-cc8ea46d1b2d4af1b9a5f8c2f5992c86",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "602c19c91749451da399729c4a1483ce",
                                            "port": "526d774384134335afa1ec7f27c189b7"
                                        },
                                        "target": {
                                            "cell": "e93ae9c1f0624fb797c2183404d87a0d",
                                            "port": "899bee34f2304b3fa1ddc02ba34bd2fc"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-31e5b2a485694ff69a10ea7ab0d5b624",
                                            "nodeName": "保存采购申请头行",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "SERVICE_SAVE"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "保存采购申请头行",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "650997fbbdd74abf9e3878df7c7ac32f"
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
                                                    "id": "526d774384134335afa1ec7f27c189b7"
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
                                                    "id": "cf331ff2253b44989a0e0ba1531dd127"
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
                                                    "id": "f7d18a2ebeae428b939d4d4ae3feb487"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "保存采购申请头行"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "602c19c91749451da399729c4a1483ce"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "0b0fcefc9bee45139f952dfd90d1c038",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-cc8ea46d1b2d4af1b9a5f8c2f5992c86",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "160c1e1e17604d5986818affdbe987be",
                                            "port": "86be497bb45f466ebd12fa1995abaf2a"
                                        },
                                        "target": {
                                            "cell": "602c19c91749451da399729c4a1483ce",
                                            "port": "650997fbbdd74abf9e3878df7c7ac32f"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-875aa56b952449e2986264a9e9a75e73",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "86be497bb45f466ebd12fa1995abaf2a",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "160c1e1e17604d5986818affdbe987be"
                                    }
                                ]
                            },
                            "predefineHiddenFlag": false,
                            "_status": "create",
                            "relFlag": false,
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        },
                        {
                            "flowCode": "Flow-332d93066187490688616216c925848d",
                            "flowName": "取消并返回采购申请列表",
                            "showNotificationFlag": false,
                            "customizeFlag": 1,
                            "eventFlowNodes": [
                                {
                                    "nodeCode": "ROOT-bd66e5a0254f43beb385da120731cefa",
                                    "nodeName": "开始",
                                    "nodeType": "ROOT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-b47fc4c607ad4f7c9d9e88630a6198b4"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-b47fc4c607ad4f7c9d9e88630a6198b4",
                                    "nodeName": "判断是否存在未保存变更",
                                    "nodeType": "CONDITION_V2",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [
                                        {
                                            "paramCode": "Condition-c2d629df56424913b5c29a97c3758c1d",
                                            "paramType": "None-Condition",
                                            "paramKey": "0",
                                            "paramValue": "{\"conditionHeaderCode\":\"Condition-c2d629df56424913b5c29a97c3758c1d\",\"conditionType\":\"custom\",\"_status\":\"create\"}"
                                        },
                                        {
                                            "paramCode": "default",
                                            "paramType": "None-Condition",
                                            "paramKey": "1",
                                            "paramValue": "{\"conditionHeaderCode\":\"default\",\"conditionType\":\"default\",\"_status\":\"create\"}"
                                        }
                                    ],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-f174a32787e3427bbe8c96270cc00a88",
                                            "paramCode": "Condition-c2d629df56424913b5c29a97c3758c1d"
                                        },
                                        {
                                            "nodeCode": "FlowNode-171548b1793a4427a9629d76858195cf",
                                            "paramCode": "default"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-f174a32787e3427bbe8c96270cc00a88",
                                    "nodeName": "确认离开未保存的采购申请",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "BASE_OPEN_MODAL",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-ffd9a89f3aba4d7cbb582a395e085e38"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-ffd9a89f3aba4d7cbb582a395e085e38",
                                    "nodeName": "返回采购申请管理列表页",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "PAGE_REDIRECT",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-919ce86dc643482bb2cef7338f2ea95d"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-919ce86dc643482bb2cef7338f2ea95d",
                                    "nodeName": "关闭采购申请详情标签页",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "CLOSE_HZERO_TAB",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "END-51bee37b461048b8947ad9fbb8eb9973"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-171548b1793a4427a9629d76858195cf",
                                    "nodeName": "返回采购申请管理列表页",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "PAGE_REDIRECT",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "FlowNode-d5a230873d764fd5a20ebdeb02a7eed9"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "FlowNode-d5a230873d764fd5a20ebdeb02a7eed9",
                                    "nodeName": "关闭采购申请详情标签页",
                                    "nodeType": "EVENT",
                                    "basicEventCode": "CLOSE_HZERO_TAB",
                                    "basicEventTypeCode": "FRONT",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": [],
                                    "childrenNodeCode": [
                                        {
                                            "nodeCode": "END-51bee37b461048b8947ad9fbb8eb9973"
                                        }
                                    ]
                                },
                                {
                                    "nodeCode": "END-51bee37b461048b8947ad9fbb8eb9973",
                                    "nodeName": "结束",
                                    "nodeType": "END",
                                    "flowCode": "Flow-332d93066187490688616216c925848d",
                                    "params": []
                                }
                            ],
                            "eventFlowParams": [],
                            "conditionHeaders": [],
                            "displayJson": {
                                "cells": [
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "END-51bee37b461048b8947ad9fbb8eb9973",
                                            "nodeName": "结束",
                                            "nodeType": "END"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#FAC4C4",
                                                "stroke": "#FF4C4C",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "end": {
                                                    "position": "top"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "51b07746f79e419cbad0b3483125d3e2",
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
                                        "x": 137,
                                        "y": 900,
                                        "id": "27e790e08282479ca0462d8fa000577d"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "9c0b67352c59407d9e06399f157b2f57",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-2e5dbb5f9931443ba03ce53445bd3d16",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "0e0247580f934f319972709c0e44fb0f",
                                            "port": "81808940c46b4025b9769a58e4c84542"
                                        },
                                        "target": {
                                            "cell": "27e790e08282479ca0462d8fa000577d",
                                            "port": "51b07746f79e419cbad0b3483125d3e2"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-919ce86dc643482bb2cef7338f2ea95d",
                                            "nodeName": "关闭采购申请详情标签页",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "CLOSE_HZERO_TAB"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "关闭采购申请详情标签页",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "274ef6b3d01049048072197f06fa7394"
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
                                                    "id": "81808940c46b4025b9769a58e4c84542"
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
                                                    "id": "5ad1c9b7964548e3b50b89e480a10d99"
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
                                                    "id": "3c775d9971b5424ebd5af31af9ec06c1"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "关闭采购申请详情标签页"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 750,
                                        "id": "0e0247580f934f319972709c0e44fb0f"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "5e7b5c40ca7b4fa9a5f4d4b5cbdcb4a4",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d163",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "facef3dc21984e818bc3daf8ab65f341",
                                            "port": "0ceb921ebab64f819e0ae21399755d54"
                                        },
                                        "target": {
                                            "cell": "0e0247580f934f319972709c0e44fb0f",
                                            "port": "274ef6b3d01049048072197f06fa7394"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-ffd9a89f3aba4d7cbb582a395e085e38",
                                            "nodeName": "返回采购申请管理列表页",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_REDIRECT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "返回采购申请管理列表页",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "2b4fd012cc16472eac5c0fa037c425ee"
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
                                                    "id": "0ceb921ebab64f819e0ae21399755d54"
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
                                                    "id": "1458b70e931f4ab1946659de5d90242a"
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
                                                    "id": "7edf989853ea492c85c9a7c8171aeb45"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "返回采购申请管理列表页"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 600,
                                        "id": "facef3dc21984e818bc3daf8ab65f341"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "a17ef759b8c84bd59d73f9b80dfb25ee",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d162",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "066c5cd60c7042e2acaa9265d8a426e4",
                                            "port": "544c760e7e3a45e1903167579784e753"
                                        },
                                        "target": {
                                            "cell": "facef3dc21984e818bc3daf8ab65f341",
                                            "port": "2b4fd012cc16472eac5c0fa037c425ee"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 60,
                                        "data": {
                                            "nodeCode": "FlowNode-f174a32787e3427bbe8c96270cc00a88",
                                            "nodeName": "确认离开未保存的采购申请",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "BASE_OPEN_MODAL"
                                        },
                                        "shape": "polygon",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "确认离开未保存的采购申请",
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
                                                "xlink:href": "",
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
                                                    "id": "626b73fc655b48ae8acd2f4e0be583cc"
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
                                                    "id": "544c760e7e3a45e1903167579784e753"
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
                                                    "id": "12a3483de00845aeb105e31187f49a7d"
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
                                                    "id": "2eae6215b8a542a08335cc5d6f5aa152"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "确认离开未保存的采购申请"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 450,
                                        "id": "066c5cd60c7042e2acaa9265d8a426e4"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "083d86c3bc39487a80a2d8d23f5e031f",
                                        "labels": [
                                            {
                                                "attrs": {
                                                    "text": {
                                                        "text": "Condition-c2d629df56424913b5c29a97c3758c1d"
                                                    }
                                                }
                                            }
                                        ],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d161",
                                            "readOnly": false,
                                            "branchKey": "Condition-c2d629df56424913b5c29a97c3758c1d"
                                        },
                                        "source": {
                                            "cell": "db9ff2702fae4791a882cc80a3f079e6",
                                            "port": "237416d838f04024a7e11c5891bed04d"
                                        },
                                        "target": {
                                            "cell": "066c5cd60c7042e2acaa9265d8a426e4",
                                            "port": "626b73fc655b48ae8acd2f4e0be583cc"
                                        }
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "386b7f0c4992462591cc18789db33551",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "END-2e5dbb5f9931443ba03ce53445bd3d16",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "279634fd6260455b926d6a92b92ff947",
                                            "port": "70d8d7b3a0644a2ea061851339854825"
                                        },
                                        "target": {
                                            "cell": "27e790e08282479ca0462d8fa000577d",
                                            "port": "51b07746f79e419cbad0b3483125d3e2"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-d5a230873d764fd5a20ebdeb02a7eed9",
                                            "nodeName": "关闭采购申请详情标签页",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "CLOSE_HZERO_TAB"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "关闭采购申请详情标签页",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "50998f6894964ac0af5f7c2a0ef92735"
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
                                                    "id": "70d8d7b3a0644a2ea061851339854825"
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
                                                    "id": "a6e1ab8e54254d8999e5a79119db3a02"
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
                                                    "id": "3fa344ef050e4659ad66cc8812c9cf19"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "关闭采购申请详情标签页"
                                                }
                                            }
                                        ],
                                        "x": 600,
                                        "y": 600,
                                        "id": "279634fd6260455b926d6a92b92ff947"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "f21f45a0bc3743e5a714cef0ec7c00dc",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d165",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "67cfba21638546cf8f4d0d929cc33892",
                                            "port": "c14dcb88b4d94eb88d0a0d90471dd764"
                                        },
                                        "target": {
                                            "cell": "279634fd6260455b926d6a92b92ff947",
                                            "port": "50998f6894964ac0af5f7c2a0ef92735"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 40,
                                        "data": {
                                            "nodeCode": "FlowNode-171548b1793a4427a9629d76858195cf",
                                            "nodeName": "返回采购申请管理列表页",
                                            "nodeType": "EVENT",
                                            "basicEventCode": "PAGE_REDIRECT"
                                        },
                                        "shape": "rect",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "返回采购申请管理列表页",
                                                "fill": "#1C1C1C",
                                                "fontSize": 12,
                                                "textWrap": {
                                                    "width": -36,
                                                    "height": "75%",
                                                    "ellipsis": true,
                                                    "breakWord": true
                                                }
                                            },
                                            "text": {
                                                "cursor": "pointer"
                                            },
                                            "image": {
                                                "xlink:href": "",
                                                "x": 10,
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
                                                "cursor": "pointer"
                                            }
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
                                                    "id": "bf9b483835de4d83a7b1797221c44a0d"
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
                                                    "id": "c14dcb88b4d94eb88d0a0d90471dd764"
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
                                                    "id": "6101e1496f764e2a853892b4ae6a79a1"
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
                                                    "id": "29b0c40556a14f798c78eee800a26735"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "返回采购申请管理列表页"
                                                }
                                            }
                                        ],
                                        "x": 600,
                                        "y": 450,
                                        "id": "67cfba21638546cf8f4d0d929cc33892"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "59aec1b08dd24f70b50a3f5503fb7350",
                                        "labels": [
                                            {
                                                "attrs": {
                                                    "text": {
                                                        "text": "default"
                                                    }
                                                }
                                            }
                                        ],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d164",
                                            "readOnly": false,
                                            "branchKey": "default"
                                        },
                                        "source": {
                                            "cell": "db9ff2702fae4791a882cc80a3f079e6",
                                            "port": "74fad763b6914d899220cb29d51eebf5"
                                        },
                                        "target": {
                                            "cell": "67cfba21638546cf8f4d0d929cc33892",
                                            "port": "bf9b483835de4d83a7b1797221c44a0d"
                                        }
                                    },
                                    {
                                        "width": 100,
                                        "height": 60,
                                        "data": {
                                            "nodeCode": "FlowNode-b47fc4c607ad4f7c9d9e88630a6198b4",
                                            "nodeName": "判断是否存在未保存变更",
                                            "nodeType": "CONDITION_V2"
                                        },
                                        "shape": "polygon",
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
                                        "attrs": {
                                            "label": {
                                                "x": 10,
                                                "text": "判断是否存在未保存变更",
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
                                                "xlink:href": "",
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
                                                    "id": "4c0cfe7af25b41978a51d4ca6a2ec55e"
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
                                                    "id": "237416d838f04024a7e11c5891bed04d"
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
                                                    "id": "b9a17b51da8d4f19934c474bd18148cc"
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
                                                    "id": "74fad763b6914d899220cb29d51eebf5"
                                                }
                                            ]
                                        },
                                        "tools": [
                                            {
                                                "name": "tooltip",
                                                "args": {
                                                    "tooltip": "判断是否存在未保存变更"
                                                }
                                            }
                                        ],
                                        "x": 100,
                                        "y": 300,
                                        "id": "db9ff2702fae4791a882cc80a3f079e6"
                                    },
                                    {
                                        "attrs": {
                                            "line": {
                                                "stroke": "#ccd0db",
                                                "strokeWidth": 1,
                                                "targetMarker": {
                                                    "name": "block",
                                                    "width": 10,
                                                    "height": 12
                                                }
                                            }
                                        },
                                        "zIndex": 0,
                                        "shape": "edge",
                                        "id": "979d684c0a2245b08f8675df263b9142",
                                        "labels": [],
                                        "data": {
                                            "targetNodeCode": "FlowNode-2e5dbb5f9931443ba03ce53445bd3d16",
                                            "readOnly": false
                                        },
                                        "source": {
                                            "cell": "6059c1bf7abe4413bc616df3a8f02f50",
                                            "port": "2c43d383f68547e8aec6aaeb38773daa"
                                        },
                                        "target": {
                                            "cell": "db9ff2702fae4791a882cc80a3f079e6",
                                            "port": "4c0cfe7af25b41978a51d4ca6a2ec55e"
                                        }
                                    },
                                    {
                                        "width": 26,
                                        "height": 26,
                                        "data": {
                                            "nodeCode": "ROOT-bd66e5a0254f43beb385da120731cefa",
                                            "nodeName": "开始",
                                            "nodeType": "ROOT"
                                        },
                                        "shape": "circle",
                                        "attrs": {
                                            "cursor": "pointer",
                                            "body": {
                                                "fill": "#C8EBE0",
                                                "stroke": "#59CFAA",
                                                "strokeWidth": 2,
                                                "cursor": "pointer"
                                            }
                                        },
                                        "ports": {
                                            "groups": {
                                                "start": {
                                                    "position": "bottom"
                                                }
                                            },
                                            "items": [
                                                {
                                                    "id": "2c43d383f68547e8aec6aaeb38773daa",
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
                                        "x": 137,
                                        "y": 150,
                                        "id": "6059c1bf7abe4413bc616df3a8f02f50"
                                    }
                                ]
                            },
                            "predefineHiddenFlag": false,
                            "_status": "create",
                            "relFlag": false,
                            "pageCode": "44718d21cd5e4950b18a8fe802b89075"
                        }
                    ]
                }
            ]
        }
    ]
})