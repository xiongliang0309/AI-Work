/**
 * @description 示例
 * @param input { } 
 * @return {void} 
 * @history
 */
function process(input) {
    const { result, relation, pageCode, pageData } = input;
    const tempStr = result.replace('```json', '').replace('```', ''); // 事件流节点数据
    const eventData = JSON.parse(tempStr);
    const relationData = relation ? JSON.parse(relation.replace('```json', '').replace('```', '')) : {};
    const actions = [...(relationData.actions || []), ...(eventData.actions || [])];
    // Filter out the current page's data
    const currentPage = Array.isArray(pageData) ? pageData.find(p => p.code === pageCode || p.pageCode === pageCode) : null;
    const pageEventFlows = currentPage?.eventFlows || [];

    const getStatus = (flowCode) => {
        let isExisting = pageEventFlows.some(p => p.flowCode === flowCode);
        if (!isExisting && currentPage) {
            const checkExisting = (item) => {
                if (!item) return false;
                if (item.attributeJson?.eventFlow?.flowCode === flowCode) return true;
                if (item.attributeJson?.linkRule?.flowCode === flowCode) return true;
                if (Array.isArray(item.attributeJson?.relationCodes) && item.attributeJson.relationCodes.includes(flowCode)) return true;
                if (Array.isArray(item.attributeJson?.eventTrigger) && item.attributeJson.eventTrigger.some(f => f.flowCode === flowCode)) return true;
                if (Array.isArray(item.children) && item.children.some(checkExisting)) return true;
                return false;
            };

            isExisting = (Array.isArray(currentPage.components) && currentPage.components.some(checkExisting)) ||
                (Array.isArray(currentPage.structures) && currentPage.structures.some(checkExisting)) ||
                (Array.isArray(currentPage.containers) && currentPage.containers.some(checkExisting));
        }

        let targetStatus = null;
        for (const action of actions) {
            if (Array.isArray(action.eventFlows)) {
                const found = action.eventFlows.find(f => f.flowCode === flowCode);
                if (found) {
                    targetStatus = found.status;
                    break;
                }
            }
            if (action.eventFlow && action.eventFlow.flowCode === flowCode) {
                targetStatus = action.eventFlow.status;
                break;
            }
            if (Array.isArray(action.eventTrigger)) {
                const found = action.eventTrigger.find(f => f.flowCode === flowCode);
                if (found) {
                    targetStatus = found.status;
                    break;
                }
            }
            if (action.linkRule && action.linkRule.flowCode === flowCode) {
                targetStatus = action.linkRule.status;
                break;
            }
        }

        if (targetStatus === "DELETE") return "delete";
        if (isExisting) return "update";
        // if (targetStatus === "NEW") return "create";
        // if (targetStatus === "MODIFY") return "update";

        return "create";
    };

    const mergedEventFlows = pageEventFlows.map(i => {
        const foundEventData = eventData?.eventFlows?.find(f => f.flowCode === i.flowCode);
        const status = getStatus(i.flowCode);
        // 如果事件流已被标记为删除，即使新报文中不含该流的节点数据，也需将其 _status 标记为 delete
        if (status === 'delete') {
            return {
                ...i,
                _status: 'delete',
            };
        }
        // 如果新报文中无此流（未被删除也未做修改的其它已有事件流），保持原样返回
        if (!foundEventData) {
            return i;
        }
        return {
            ...i,
            ...foundEventData,
            _status: status,
            relFlag: false,
            pageCode,
        };
    });

    if (eventData?.eventFlows) {
        eventData.eventFlows.forEach(f => {
            if (!pageEventFlows.some(p => p.flowCode === f.flowCode)) {
                mergedEventFlows.push({
                    ...f,
                    _status: getStatus(f.flowCode),
                    relFlag: false,
                    pageCode,
                });
            }
        });
    }

    const newData = [].concat({
        ...eventData,
        eventFlows: mergedEventFlows,
        ...relationData,
        componentRelationHeads: relationData?.componentRelationHeads?.map(i => {
            return {
                ...i,
                _status: "create",
                pageCode,
            };
        }),
    });
    // 清除触发器绑定(eventFlow/eventTrigger/linkRule)上的非法 status 标识（NEW/MODIFY）
    const targetActions = newData[0]?.actions;
    if (Array.isArray(targetActions)) {
        targetActions.forEach(action => {
            if (action.eventFlow && typeof action.eventFlow === 'object') delete action.eventFlow.status;
            if (action.linkRule && typeof action.linkRule === 'object') delete action.linkRule.status;
            if (Array.isArray(action.eventTrigger)) {
                action.eventTrigger.forEach(t => {
                    if (t && typeof t === 'object') delete t.status;
                });
            }
        });
    }
    const existingFlowCodes = new Set();
    const existingNodeCodes = new Set();
    const existingParamCodes = new Set();

    if (currentPage && Array.isArray(currentPage.eventFlows)) {
        currentPage.eventFlows.forEach(flow => {
            if (flow.flowCode) {
                existingFlowCodes.add(flow.flowCode);
            }
            if (Array.isArray(flow.eventFlowNodes)) {
                flow.eventFlowNodes.forEach(node => {
                    if (node.nodeCode) {
                        existingNodeCodes.add(node.nodeCode);
                    }
                    if (Array.isArray(node.params)) {
                        node.params.forEach(param => {
                            if (param.paramCode) {
                                existingParamCodes.add(param.paramCode);
                            }
                        });
                    }
                });
            }
        });
    }

    if (currentPage) {
        const collectFromItem = (item) => {
            if (!item) return;
            const flowCode1 = item.attributeJson?.eventFlow?.flowCode;
            if (flowCode1) existingFlowCodes.add(flowCode1);
            const flowCode2 = item.attributeJson?.linkRule?.flowCode;
            if (flowCode2) existingFlowCodes.add(flowCode2);
            if (Array.isArray(item.attributeJson?.relationCodes)) {
                item.attributeJson.relationCodes.forEach(code => existingFlowCodes.add(code));
            }
            if (Array.isArray(item.attributeJson?.eventTrigger)) {
                item.attributeJson.eventTrigger.forEach(f => {
                    if (f.flowCode) existingFlowCodes.add(f.flowCode);
                });
            }
            if (Array.isArray(item.children)) {
                item.children.forEach(collectFromItem);
            }
        };
        if (Array.isArray(currentPage.components)) currentPage.components.forEach(collectFromItem);
        if (Array.isArray(currentPage.structures)) currentPage.structures.forEach(collectFromItem);
        if (Array.isArray(currentPage.containers)) currentPage.containers.forEach(collectFromItem);
    }

    const addDisplayJsonData = addDisplayJson(newData);
    let replaceData = replaceCodesWithRandomUUID(addDisplayJsonData, {
        existingFlowCodes,
        existingNodeCodes,
        existingParamCodes
    });

    // --- 附加数据（pathCode、conditionCode等）单独处理开始 ---
    const globalReplacementMap = new Map();

    // 1. 处理 valuePaths 中的 pathCode
    const existingPathCodes = new Set();
    if (currentPage && Array.isArray(currentPage.valuePaths)) {
        currentPage.valuePaths.forEach(vp => {
            if (vp.pathCode) {
                existingPathCodes.add(vp.pathCode);
            }
        });
    }
    if (eventData && Array.isArray(eventData.valuePaths)) {
        eventData.valuePaths.forEach(vp => {
            if (vp.pathType === 'pageParamFields' || vp.pathType === 'hzeroValueFields') return;

            const pCode = vp.pathCode;
            if (typeof pCode === 'string' && !existingPathCodes.has(pCode)) {
                if (!globalReplacementMap.has(pCode)) {
                    const dashIndex = pCode.indexOf('-');
                    const newPCode = dashIndex === -1 ? generateUUID() : pCode.substring(0, dashIndex + 1) + generateUUID();
                    globalReplacementMap.set(pCode, newPCode);
                }
            }
        });
    }

    // 2. 处理 conditionHeaders 中的 conditionCode / conditionHeaderCode
    const existingConditionCodes = new Set();
    if (currentPage && Array.isArray(currentPage.conditionHeaders)) {
        currentPage.conditionHeaders.forEach(ch => {
            const code = ch.conditionCode || ch.conditionHeaderCode;
            if (code) {
                existingConditionCodes.add(code);
            }
        });
    }
    if (eventData && Array.isArray(eventData.conditionHeaders)) {
        eventData.conditionHeaders.forEach(ch => {
            const cCode = ch.conditionCode || ch.conditionHeaderCode;
            if (typeof cCode === 'string' && !existingConditionCodes.has(cCode)) {
                if (!globalReplacementMap.has(cCode)) {
                    const dashIndex = cCode.indexOf('-');
                    const newCCode = dashIndex === -1 ? generateUUID() : cCode.substring(0, dashIndex + 1) + generateUUID();
                    globalReplacementMap.set(cCode, newCCode);
                }
            }
        });
    }

    // 3. 执行全局模糊替换
    if (globalReplacementMap.size > 0) {
        let resultStr = JSON.stringify(replaceData);
        globalReplacementMap.forEach((newId, oldId) => {
            const escapedOldId = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`(^|[^a-zA-Z0-9_\\-])(${escapedOldId})(?=[^a-zA-Z0-9_\\-]|$)`, 'g');
            resultStr = resultStr.replace(regex, `$1${newId}`);
        });
        replaceData = JSON.parse(resultStr);
    }

    console.log('replaceData', JSON.stringify(replaceData));

    return {
        tempData: replaceData,
        tempStr,
    };
}

// 1. 生成随机 UUID (标准 v4 格式)
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    }).replace(/-/g, '');
}

// 添加displayJson
function addDisplayJson(tempData) {
    const [startX, startY] = [150, 150];

    // 链接桩样式
    const portsAttrs = {
        circle: {
            r: 5,
            magnet: true,
            stroke: '#0840F8',
            strokeWidth: 1,
            fill: '#fff',
        },
    };

    const circleNode = (meta) => ({
        width: 26, // Number，可选，节点大小的 width 值
        height: 26, // Number，可选，节点大小的 height 值
        data: {
            ...meta,
        },
        shape: 'circle',
        attrs: {
            cursor: 'pointer',
            body: {
                fill: meta.nodeType === 'ROOT' ? '#C8EBE0' : '#FAC4C4',
                stroke: meta.nodeType === 'ROOT' ? '#59CFAA' : '#FF4C4C',
                strokeWidth: 2,
                cursor: 'pointer',
            },
        },
        ports: {
            groups: meta.nodeType === 'ROOT' ? {
                start: {
                    position: 'bottom',
                },
            } : {
                end: {
                    position: 'top',
                },
            },
            items: [
                {
                    id: meta.nodeType === 'ROOT' ? 'start' : 'end',
                    group: meta.nodeType === 'ROOT' ? 'start' : 'end',
                    attrs: {
                        circle: {
                            r: 5,
                            magnet: true,
                            stroke: '#0840F8',
                            strokeWidth: 1,
                            fill: '#fff',
                        },
                    },
                },
            ],
        },
    });

    const rectNode = (meta) => ({
        width: 100,
        height: 40,
        data: {
            // params,
            ...meta,
        },
        shape: 'rect',
        markup: [
            {
                tagName: 'rect',
                selector: 'body',
            },
            {
                tagName: 'image',
                selector: 'image',
            },
            {
                tagName: 'text',
                selector: 'label',
            },
        ],
        attrs: {
            label: {
                x: 10,
                text: meta.nodeName,
                fill: '#1C1C1C',
                fontSize: 12,
                textWrap: {
                    width: -36, // 宽度减少
                    height: '75%', // 高度为参照元素高度的一半
                    ellipsis: true, // 文本超出显示范围时，自动添加省略号
                    breakWord: true, // 是否截断单词
                },
            },
            text: {
                cursor: 'pointer',
            },
            image: {
                'xlink:href': '',
                x: 10,
                refY: '50%',
                refY2: -1,
                yAlign: 'middle',
                width: 16,
                height: 16,
                cursor: 'pointer',
            },
            body: {
                fill: '#FFF',
                stroke: '#D9D9D9',
                strokeWidth: 1,
                rx: 2,
                cursor: 'pointer',
            },
        },
        ports: {
            groups: {
                top: {
                    position: 'top',
                },
                bottom: {
                    position: 'bottom',
                },
                left: {
                    position: 'left',
                },
                right: {
                    position: 'right',
                },
            },
            items: [
                {
                    group: 'top',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'bottom',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'left',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'right',
                    attrs: {
                        ...portsAttrs,
                    },
                },
            ],
        },
        tools: [
            {
                name: 'tooltip',
                args: {
                    tooltip: meta.nodeName,
                },
            },
        ],
    });

    const conditionNode = (meta) => ({
        width: 100,
        height: 60,
        data: {
            // params,
            ...meta,
        },
        shape: 'polygon',
        markup: [
            {
                tagName: 'polygon',
                selector: 'body',
            },
            {
                tagName: 'image',
                selector: 'image',
            },
            {
                tagName: 'text',
                selector: 'label',
            },
        ],
        attrs: {
            label: {
                x: 10,
                text: meta.nodeName,
                fill: '#1C1C1C',
                fontSize: 12,
                textWrap: {
                    width: -50, // 宽度减少
                    height: '50%', // 高度为参照元素高度的一半
                    ellipsis: true, // 文本超出显示范围时，自动添加省略号
                    breakWord: true, // 是否截断单词
                },
                cursor: 'pointer',
            },
            image: {
                'xlink:href': '',
                x: 24,
                refY: '50%',
                refY2: -1,
                yAlign: 'middle',
                width: 16,
                height: 16,
                cursor: 'pointer',
            },
            body: {
                fill: '#FFF',
                stroke: '#D9D9D9',
                strokeWidth: 1,
                rx: 2,
                refPointsResetOffset: '0,10 10,0 20,10 10,20',
                cursor: 'pointer',
            },
        },
        ports: {
            groups: {
                top: {
                    position: 'top',
                },
                bottom: {
                    position: 'bottom',
                },
                left: {
                    position: 'left',
                },
                right: {
                    position: 'right',
                },
            },
            items: [
                {
                    group: 'top',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'bottom',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'left',
                    attrs: {
                        ...portsAttrs,
                    },
                },
                {
                    group: 'right',
                    attrs: {
                        ...portsAttrs,
                    },
                },
            ],
        },
        tools: [
            {
                name: 'tooltip',
                args: {
                    tooltip: meta.nodeName,
                },
            },
        ],
    });

    const edgeMeta = {
        attrs: {
            line: {
                stroke: '#ccd0db',
                strokeWidth: 1,
                targetMarker: {
                    name: 'block',
                    width: 10,
                    height: 12,
                },
            },
        },
        zIndex: 0,
    };

    function generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        }).replace(/-/g, '');
    }

    const result = tempData.map(({ eventFlows, ...rest }) => {
        return {
            ...rest,
            eventFlows: eventFlows.map((flow) => {
                const { eventFlowNodes } = flow;
                const nodeMap = new Map(eventFlowNodes.map((node) => [node.nodeCode, node]));
                const rootNodeCode = eventFlowNodes.find(({ nodeType }) => nodeType === 'ROOT')?.nodeCode;
                if (!rootNodeCode) return flow;
                const x6Map = new Map([]);
                const displayJson = [];

                function loop(currentCode, { x = startX, y = startY, ...meta } = {}) {
                    const { nodeCode, nodeName, nodeType, basicEventCode, childrenNodeCode = [] } = nodeMap.get(currentCode) || {};
                    const cellId = generateUUID();
                    let nodeMetaData;
                    if (nodeType === 'CONDITION_V2' || basicEventCode === 'BASE_OPEN_MODAL') {
                        nodeMetaData = conditionNode({
                            nodeCode,
                            nodeName,
                            nodeType,
                            basicEventCode,
                            ...meta,
                        });
                    } else if (nodeType === 'ROOT' || nodeType === 'END') {
                        nodeMetaData = circleNode({
                            nodeCode,
                            nodeName,
                            nodeType,
                        });
                    } else {
                        nodeMetaData = rectNode({
                            nodeCode,
                            nodeName,
                            nodeType,
                            basicEventCode,
                        });
                    }
                    // 补充id、调整位置y
                    nodeMetaData.ports.items.forEach((item) => {
                        Reflect.set(item, 'id', generateUUID());
                    });
                    const nodeX = x - (nodeMetaData.width / 2);
                    Object.assign(nodeMetaData, {
                        x: nodeX,
                        y,
                        id: cellId,
                    });

                    childrenNodeCode?.forEach(({ nodeCode: nextCode, paramCode, ...rest }, index) => {
                        // 多个子节点左右布局
                        const calc = (n) =>
                            n === 0 ? 0 : (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 500;
                        const loopFlag = x6Map.has(nextCode);
                        const nextNodeMeta = loopFlag
                            ? x6Map.get(nextCode)
                            : loop(nextCode, { x: x + calc(index), y: y + 150, ...rest });
                        // 创建边 edge
                        const edgeMetaData = {
                            ...edgeMeta,
                            shape: 'edge',
                            id: generateUUID(),
                            labels: paramCode ? [{
                                attrs: { text: { text: paramCode } },
                            }] : [],
                            data: {
                                targetNodeCode: nextCode,
                                readOnly: false,
                                branchKey: paramCode,
                            },
                            source: {
                                cell: cellId,
                                port: (
                                    nodeMetaData.ports.items.find(({ group }) => group === ['bottom', 'right', 'left'][index % 3]) ||
                                    nodeMetaData.ports.items[0]
                                )?.id,
                            },
                            target: {
                                cell: nextNodeMeta.id,
                                port: (
                                    nextNodeMeta.ports.items.find(({ group }) => {
                                        let dir = 'top';
                                        if (loopFlag) {
                                            dir = nextNodeMeta.x > startX ? 'right' : 'left';
                                        }
                                        return group === dir;
                                    }) ||
                                    nextNodeMeta.ports.items[0]
                                )?.id,
                            }
                        };
                        // 添加连线edge
                        displayJson.push(edgeMetaData);
                    });

                    // 添加节点cell
                    displayJson.push(nodeMetaData);
                    x6Map.set(nodeCode, nodeMetaData);

                    return nodeMetaData;
                }

                loop(rootNodeCode, {});

                return {
                    ...flow,
                    displayJson: {
                        cells: displayJson,
                    },
                };
            }),
        }
    });
    return result;
}


/**
 * 替换数据中的 flowCode, nodeCode, paramCode
 * 规则：保留原值前缀，后续替换为随机32位UUID
 */
function replaceCodesWithRandomUUID(data, existingCodes = {}) {
    const {
        existingFlowCodes = new Set(),
        existingNodeCodes = new Set(),
        existingParamCodes = new Set()
    } = existingCodes;

    // 2. 根据旧值生成新值（保留前缀）
    function getNewId(oldId) {
        if (typeof oldId !== 'string') return oldId;
        const dashIndex = oldId.indexOf('-');
        // 如果找不到 '-'，直接返回新UUID（虽然数据中通常都有前缀）
        if (dashIndex === -1) return generateUUID();

        // 提取前缀 (例如 "Flow-", "ROOT-")
        const prefix = oldId.substring(0, dashIndex + 1);
        return prefix + generateUUID();
    }

    const replacementMap = new Map();
    const predefineMap = ['CLOSE_HZERO_TAB_V2', 'FRONT_TABLE_CREATE_V2', 'SAVE_V2', 'DATA_DELETE_V2', 'SINGLE_PAGE_SELECT_V2',
        'DETAIL_SELECT_V2', 'PAGE_OPEN_SAVE_CLOSE_V2', 'PAGE_OPEN_CLOSE_V2', 'LIST_EXPORT_V2', 'RECORD_RESET_V2', 'VISUAL_CHART_QUERY'];
    // 3. 第一次遍历：收集所有需要替换的 ID 并生成对应的新 ID 映射
    function collectMappings(obj, parentObj, inSkipFlow = false) {
        if (!obj || typeof obj !== 'object' || parentObj?.nodeType === 'CONDITION_V2') return;

        let currentSkip = inSkipFlow;
        if (obj.flowCode && (
            obj._status === 'delete' ||
            obj.status === 'DELETE'
        )) {
            currentSkip = true;
        }

        if (currentSkip) return;

        if (Array.isArray(obj)) {
            obj.forEach((item) => collectMappings(item, parentObj, currentSkip));
            return;
        }

        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                // 处理 flowCode：增加 flowType === 'predefine' 的判断
                if (key === 'flowCode') {
                    const value = obj[key];
                    // 只有当 flowType 不为 'predefine' 且不是已存在数据库 ID 时才收集并准备替换
                    if (obj.flowType !== 'predefine' && !predefineMap.includes(value)) {
                        const isExisting = existingFlowCodes.has(value);
                        if (typeof value === 'string' && !isExisting && !replacementMap.has(value)) {
                            replacementMap.set(value, getNewId(value));
                        }
                    }
                }
                // 处理 nodeCode 和 paramCode：保持原有逻辑
                else if (key === 'nodeCode' || key === 'paramCode') {
                    const value = obj[key];
                    if (key === 'paramCode' && (
                        (obj.nodeType || parentObj?.nodeType) === 'CONDITION_V2' ||
                        ([0, 1].includes(+value) &&
                            (obj.basicEventCode || parentObj?.basicEventCode) === 'BASE_OPEN_MODAL'
                        ) ||
                        value === 'default' ||
                        (typeof value === 'string' && value.startsWith('Condition-'))
                    )) {
                        // do nothing
                    } else {
                        const isExisting = key === 'nodeCode'
                            ? existingNodeCodes.has(value)
                            : existingParamCodes.has(value);
                        if (typeof value === 'string' && !isExisting && !replacementMap.has(value)) {
                            replacementMap.set(value, getNewId(value));
                        }
                    }
                }

                // 递归处理子对象
                collectMappings(obj[key], obj, currentSkip);
            }
        }
    }

    // 4. 第二次遍历：应用替换
    function applyReplacements(obj, inSkipFlow = false) {
        if (!obj || typeof obj !== 'object') return obj;

        let currentSkip = inSkipFlow;
        if (obj.flowCode && (
            obj._status === 'delete' ||
            obj.status === 'DELETE'
        )) {
            currentSkip = true;
        }

        if (currentSkip) return obj;

        if (Array.isArray(obj)) {
            return obj.map(item => applyReplacements(item, currentSkip));
        }

        const newObj = {};
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                const value = obj[key];

                if (typeof value === 'string') {
                    if (
                        (key === 'flowCode' || key === 'nodeCode' || key === 'paramCode') &&
                        replacementMap.has(value)
                    ) {
                        newObj[key] = replacementMap.get(value);
                    } else if (
                        key === 'paramValue' &&
                        ['subflow', 'successCallbackFlowCode', 'errorCallbackFlowCode', 'callbackFlowCode'].includes(obj.paramKey) &&
                        replacementMap.has(value)
                    ) {
                        newObj[key] = replacementMap.get(value);
                    } else {
                        newObj[key] = applyReplacements(value, currentSkip);
                    }
                } else {
                    newObj[key] = applyReplacements(value, currentSkip);
                }
            }
        }
        return newObj;
    }

    // 执行逻辑
    collectMappings(data);
    const result = applyReplacements(data);

    return result;
}

