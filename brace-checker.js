// 大括号匹配检查器
const fs = require('fs');

function checkBraces(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // 提取script标签中的JavaScript代码
        const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
        let match;
        
        while ((match = scriptRegex.exec(content)) !== null) {
            const jsCode = match[1];
            const beforeScript = content.substring(0, match.index);
            const lineOffset = beforeScript.split('\n').length;
            
            console.log('检查JavaScript代码中的大括号匹配...');
            
            const lines = jsCode.split('\n');
            const stack = [];
            let braceCount = 0;
            
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const lineNum = i + 1;
                const actualLineNum = lineOffset + lineNum;
                
                // 移除字符串和注释中的大括号
                let cleanLine = line;
                // 简单的字符串和注释移除（不完美但足够用于检查）
                cleanLine = cleanLine.replace(/'[^']*'/g, '');
                cleanLine = cleanLine.replace(/"[^"]*"/g, '');
                cleanLine = cleanLine.replace(/`[^`]*`/g, '');
                cleanLine = cleanLine.replace(/\/\/.*$/g, '');
                cleanLine = cleanLine.replace(/\/\*[\s\S]*?\*\//g, '');
                
                for (let j = 0; j < cleanLine.length; j++) {
                    const char = cleanLine[j];
                    if (char === '{') {
                        braceCount++;
                        stack.push({line: actualLineNum, char: '{', pos: j});
                    } else if (char === '}') {
                        braceCount--;
                        if (braceCount < 0) {
                            console.error(`❌ 多余的闭合大括号在第 ${actualLineNum} 行, 位置 ${j}`);
                            console.error(`行内容: ${line.trim()}`);
                            return false;
                        }
                        stack.pop();
                    }
                }
                
                // 如果这一行有语法问题，显示详细信息
                if (line.includes('const') && braceCount < 0) {
                    console.error(`❌ 在const声明附近发现大括号不匹配，第 ${actualLineNum} 行`);
                    console.error(`行内容: ${line.trim()}`);
                }
            }
            
            if (braceCount > 0) {
                console.error(`❌ 缺少 ${braceCount} 个闭合大括号`);
                console.error('未匹配的开放大括号:');
                stack.forEach(item => {
                    console.error(`  第 ${item.line} 行: ${item.char}`);
                });
                return false;
            } else if (braceCount === 0) {
                console.log('✅ 大括号匹配正确');
                return true;
            }
        }
        
        return true;
    } catch (error) {
        console.error('文件读取错误:', error.message);
        return false;
    }
}

// 检查index-fixed.html
checkBraces('index-fixed.html');