const fs = require('fs');
const path = require('path');

// ==========================================
// 1. 配置输入输出路径
// ==========================================
const sourceNodesPath = path.join(__dirname, '事件流节点.md');
const outputPhase2Path = path.join(__dirname, '节点文档裁剪.js');

// ==========================================
// 2. 读取并提取节点字典数据
// ==========================================
const systemContent = fs.readFileSync(sourceNodesPath, 'utf8');

// 提取指定区块的工具函数（适配不同文件结构，若无边界标识则自动兼容）
function extractSection(startStr, endStr) {
    let startIndex = systemContent.indexOf(startStr);
    if (startIndex === -1) {
        startIndex = 0;
    }
    let endIndex = systemContent.length;
    if (endStr) {
        const foundIndex = systemContent.indexOf(endStr, startIndex + (startIndex === 0 ? 0 : startStr.length));
        if (foundIndex !== -1) {
            endIndex = foundIndex;
        }
    }
    return systemContent.substring(startIndex, endIndex);
}

// 截取“事件流节点结构规则”到“最终输出结构”之间的内容
const startNodeSection = '## 六、事件流节点结构规则（Event Node）';
const endNodeSection = '## 七、 最终输出结构（必须遵守）';
const nodesSection = extractSection(startNodeSection, endNodeSection);
// ==========================================
// 3. 正则匹配切分各个节点的文档
// ==========================================
// 匹配形如： ### 1、打开提示弹窗（BASE_OPEN_MODAL）
const nodeRegex = /###\s*\d+、\s*([^\n]+?)（([A-Z0-9_]+)）/g;

const docsMap = {};
let match;
let lastIndex = 0;
let lastEventCode = null;

while ((match = nodeRegex.exec(nodesSection)) !== null) {
    if (lastEventCode) {
        docsMap[lastEventCode] = nodesSection.substring(lastIndex, match.index).trim();
    }
    lastEventCode = match[2];
    lastIndex = match.index;
}
if (lastEventCode) {
    docsMap[lastEventCode] = nodesSection.substring(lastIndex).trim();
}

// ==========================================
// 4. 组装阶段二（静态JS脚本）的源码
// ==========================================
const phase2Script = `/**
 * 阶段二：节点文档裁剪引擎
 * 自动根据阶段一规划的 nodeSequence 提取详细说明，全静态数据不读取文件
 * (此文件由脚本自动编译生成)
 */

function process(input) {
  const NODE_DOCS = ${JSON.stringify(docsMap, null, 2)};
  let { data } = input;
  if (typeof data == "string") {
    data = JSON.parse(data.replace("\`\`\`json", "").replace("\`\`\`", ""));
  }
  const usedCodes = new Set();
  
  function extractCodes(nodes) {
    if (!Array.isArray(nodes)) return;
    nodes.forEach(node => {
      if (node.basicEventCode) {
        usedCodes.add(node.basicEventCode);
      }
      if (node.branches && typeof node.branches === 'object') {
        if (Array.isArray(node.branches)) {
             node.branches.forEach(branch => extractCodes(branch.sequence || []));
        } else {
             Object.values(node.branches).forEach(branchNodes => extractCodes(branchNodes));
        }
      }
    });
  }
  
  // 遍历阶段1规划图纸，收集使用到的 basicEventCode
  if (Array.isArray(data)) {
    data.forEach(flow => {
      if (flow.nodeSequence) extractCodes(flow.nodeSequence);
    });
  }
  
  // 图表和多行查询共用
  if (usedCodes.has('HZERO_CHARTS') && !usedCodes.has('SERVICE_PAGE_QUERY_V2')) {
    usedCodes.add('SERVICE_PAGE_QUERY_V2');
  }
  // 删除和多行查询共用详情查询节点的描述
  if ((usedCodes.has('DELETE_V2') || usedCodes.has('SERVICE_PAGE_QUERY_V2')) && !usedCodes.has('SERVICE_QUERY_V2')) {
    usedCodes.add('SERVICE_QUERY_V2');
  }

  // 按 NODE_DOCS 定义顺序对 usedCodes 重新排序，保证输出文档顺序稳定
  const docOrder = Object.keys(NODE_DOCS);
  const sortedCodes = docOrder.filter(code => usedCodes.has(code));
  usedCodes.clear();
  sortedCodes.forEach(code => usedCodes.add(code));
  
  // 组装最终需要透传给大模型的裁剪版 Markdown（仅注入使用的节点说明，不含 header 和占位符说明）
  let trimmedDocs = '';
  usedCodes.forEach(code => {
    if (NODE_DOCS[code]) {
      trimmedDocs += NODE_DOCS[code] + '\\n\\n---\\n\\n';
    }
  });
  
  // 附加跳转标记位（告知后端是否需要去查目标页面配置并注入 redirectPageData）
  const needRedirectData = usedCodes.has('PAGE_REDIRECT') || usedCodes.has('PAGE_OPEN_MODAL');
  
  return { trimmedDocs, needRedirectData };
}
`;

// ==========================================
// 5. 写入目标文件
// ==========================================
fs.writeFileSync(outputPhase2Path, phase2Script, 'utf8');
console.log('✅ 节点文档独立编译完成：已生成 节点文档裁剪.js');
