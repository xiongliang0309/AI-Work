
/**
 * @description 替换uuid
 * @param input { }
 * @return {void}
 * @history
 */
function process(input) {
    var mediateJson = input?.mediateJson || {};
    return replaceCodesWithUUIDs(mediateJson);
}

function replaceCodesWithUUIDs(data) {
    const codeMap = new Map();

    // 处理 pages 数组
    if (data.pages && Array.isArray(data.pages)) {
        data.pages.forEach(page => {
            // 保存原始 code 并生成新的 UUID
            const originalCode = page.code;
            const newUUID = generateUUID();
            page.code = newUUID;
            codeMap.set(originalCode, newUUID);

            // 更新 parentCode（如果存在且匹配旧的 code）
            if (page.parentCode && codeMap.has(page.parentCode)) {
                page.parentCode = codeMap.get(page.parentCode);
            }
            // 处理 containers 数组
            if (page.containers && Array.isArray(page.containers)) {
                page.containers.forEach(container => {
                    const originalCode = container.code;
                    const newUUID = generateUUID();
                    container.code = newUUID;
                    codeMap.set(originalCode, newUUID);
                });
                page.containers.forEach(container => {
                    if (container.parentCode && codeMap.has(container.parentCode)) {
                        container.parentCode = codeMap.get(container.parentCode);
                    }
                });
            }

            // 处理 structures 数组
            if (page.structures && Array.isArray(page.structures)) {
                page.structures.forEach(structure => {
                    const originalCode = structure.code;
                    const newUUID = generateUUID();
                    structure.code = newUUID;
                    codeMap.set(originalCode, newUUID);
                });
                page.structures.forEach(structure => {
                    if (structure.parentCode && codeMap.has(structure.parentCode)) {
                        structure.parentCode = codeMap.get(structure.parentCode);
                    }
                });
            }

            // 处理 components 数组
            if (page.components && Array.isArray(page.components)) {
                page.components.forEach(component => {
                    const originalCode = component.code;
                    const newUUID = generateUUID();
                    component.code = newUUID;
                    codeMap.set(originalCode, newUUID);

                    if (component.parentCode && codeMap.has(component.parentCode)) {
                        component.parentCode = codeMap.get(component.parentCode);
                    }
                });
            }

            // 处理 conditionHeaders 数组
            if (page.conditionHeaders && Array.isArray(page.conditionHeaders)) {
                page.conditionHeaders.forEach(conditionHeader => {
                    const originalCode = conditionHeader.code;
                    const newUUID = generateUUID();
                    conditionHeader.code = newUUID;
                    codeMap.set(originalCode, newUUID);
                });
            }

            // 处理 interactions 数组
            if (page.interactions && Array.isArray(page.interactions)) {
                page.interactions.forEach(interaction => {
                    const originalCode = interaction.code;
                    const newUUID = generateUUID();
                    interaction.code = newUUID;
                    codeMap.set(originalCode, newUUID);
                });
            }

            if (page.relations && Array.isArray(page.relations)) {
                page.relations.forEach(relation => {
                    if (relation.fromCode && codeMap.has(relation.fromCode)) {
                        relation.fromCode = codeMap.get(relation.fromCode);
                    }
                    if (relation.toCode && codeMap.has(relation.toCode)) {
                        relation.toCode = codeMap.get(relation.toCode);
                    }
                });
            }

            if (page.componentRelations && Array.isArray(page.componentRelations)) {
                page.componentRelations.forEach(relation => {
                    if (relation.sourceCode && codeMap.has(relation.sourceCode)) {
                        relation.sourceCode = codeMap.get(relation.sourceCode);
                    }
                    if (relation.targetCode) {
                        relation.targetCode = relation.targetCode
                            .split(',')
                            .map(code => {
                                const trimmed = code.trim();
                                return codeMap.has(trimmed) ? codeMap.get(trimmed) : code;
                            })
                            .join(',');
                    }
                });
            }
        });
    }
    return data;
}

function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    }).replace(/-/g, '');
}

