
function reserveTitle(json, findKey) {
    const titleKeys = Object.keys(json).filter(key => findKey.includes(key?.toUpperCase()));
    const reserved = titleKeys.reduce((pre, key) => {
        pre[key] = json[key];
        return pre;
    }, {});
    return reserved;
}

function preserveEvents(attributeJson) {
    if (!attributeJson) return {};
    const res = {};
    if (attributeJson.eventFlow && attributeJson.eventFlow.flowCode) {
        res.eventFlow = { flowCode: attributeJson.eventFlow.flowCode };
    }
    if (attributeJson.event) {
        res.event = {};
        if (Array.isArray(attributeJson.event.eventTrigger)) {
            res.event.eventTrigger = attributeJson.event.eventTrigger.map(t => ({
                type: t.type,
                flowCode: t.flowCode
            })).filter(t => t.flowCode);
        }
        if (attributeJson.event.linkRule && attributeJson.event.linkRule.flowCode) {
            res.event.linkRule = { flowCode: attributeJson.event.linkRule.flowCode };
        }
    }
    if (Array.isArray(attributeJson.inputParamList)) {
        res.inputParamList = attributeJson.inputParamList
            .filter(p => p.paramType === 'flowInstance')
            .map(p => ({
                paramName: p.paramName,
                paramType: p.paramType,
                flowCode: p.flowCode,
                evtFlowIns: p.evtFlowIns ? { flowCode: p.evtFlowIns.flowCode } : undefined
            }));
    }
    return res;
}

// 精简当前页内容
function cropData(currentPageData) {
    const { appCode, pageCode, functionCode, domainCode, pageName, components, containers, layouts, structures, valuePaths, conditionHeaders, componentRelationHeads, eventFlows } = currentPageData;
    return {
        appCode,
        pageCode,
        functionCode,
        domainCode,
        pageName,
        valuePaths: valuePaths.filter(i => {
            if (i.pathType === 'hzeroValueFields') {
                return false;
            }
            return true;
        }),
        conditionHeaders,
        componentRelationHeads,
        eventFlows: eventFlows?.filter(f => f.customizeFlag === 1),
        layouts: layouts?.map(layout => {
            const { layoutCode, layoutType, parentContainerCode } = layout;
            return {
                layoutCode,
                layoutType,
                parentContainerCode
            }
        }),
        components: components?.map(component => {
            const { componentCode, componentType, structureCode, attributeJson = {}, businessObjectButtonCode, inputParamList } = component;
            const reserved = reserveTitle(attributeJson, ['LABEL']);
            Object.assign(reserved, preserveEvents(attributeJson));
            const res = {
                componentCode,
                componentType,
                structureCode,
                attributeJson: reserved,
                businessObjectButtonCode,
            };
            if (Array.isArray(inputParamList)) {
                res.inputParamList = inputParamList
                    .filter(p => p.paramType === 'flowInstance')
                    .map(p => ({
                        paramName: p.paramName,
                        paramType: p.paramType,
                        flowCode: p.flowCode,
                        evtFlowIns: p.evtFlowIns ? { flowCode: p.evtFlowIns.flowCode } : undefined
                    }));
            }
            return res;
        }),
        containers: containers?.map(container => {
            const { containerCode, containerType, layoutCode, parentContainerCode, attributeJson = {} } = container;
            const reserved = reserveTitle(attributeJson, ['TITLE']);
            Object.assign(reserved, preserveEvents(attributeJson));
            return {
                containerCode,
                containerType,
                layoutCode,
                parentContainerCode,
                attributeJson: reserved,
            }
        }),
        structures: structures?.map(structure => {
            const { attributeJson = {}, structureCode, structureType, parentStructureCode, layoutCode, businessObject = {}, bindBusinessObjectCode, inputParamList } = structure;
            const { businessObjectCode, businessObjectName, businessObjectFields } = businessObject || {};
            const reserved = reserveTitle(attributeJson, ['TITLE', 'TARGETSTRUCTURE']);
            Object.assign(reserved, preserveEvents(attributeJson));

            let res = {
                structureCode,
                parentStructureCode,
                structureType,
                layoutCode,
                bindBusinessObjectCode,
                attributeJson: reserved,
            };
            if (Array.isArray(inputParamList)) {
                res.inputParamList = inputParamList
                    .filter(p => p.paramType === 'flowInstance')
                    .map(p => ({
                        paramName: p.paramName,
                        paramType: p.paramType,
                        flowCode: p.flowCode,
                        evtFlowIns: p.evtFlowIns ? { flowCode: p.evtFlowIns.flowCode } : undefined
                    }));
            }
            // 根据是否绑定业务对象进行区分一下
            if (businessObjectCode) {
                res.businessObject = {
                    businessObjectCode,
                    businessObjectName,
                    businessObjectFields: businessObjectFields?.map(i => {
                        const {
                            businessObjectFieldCode,
                            businessObjectFieldName,
                            businessObjectCode,
                            primaryKeyFlag,
                            dataType,
                            componentType,
                            masterBusinessObjectCode,
                            attributeJson: fAttributeJson = {},
                        } = i;
                        return {
                            businessObjectFieldCode,
                            businessObjectFieldName,
                            businessObjectCode,
                            primaryKeyFlag,
                            dataType,
                            componentType,
                            masterBusinessObjectCode,
                            attributeJson: {
                                customOptionList: fAttributeJson.customOptionList,
                            },
                        };
                    }),
                };
            }
            return res;
        })
    }
}

/**
 * @description 示例
 * @param input { } 
 * @return {void} 
 * @history
 */
function process(input) {
    const { cycleNum, pageData, actions, otherPageData } = input;
    const currentData = pageData.find(one => one?.pageCode == cycleNum);
    const { components } = currentData;
    const curAction = actions.filter(one => one?.pageCode === cycleNum);
    const otherData = pageData.filter(one => one?.pageCode !== cycleNum);
    return {
        currentData: cropData(currentData),
        otherData: otherPageData?.map(one => {
            const { appCode, pageCode, functionCode, domainCode, pageName } = one;
            return {
                appCode,
                pageCode,
                functionCode,
                domainCode,
                pageName,
                valuePaths: one?.valuePaths?.filter(path => path.pathType == 'pageParamFields') || [],
            }
        }),
        actions: curAction,
    }
}


