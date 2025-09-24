// 详细的JavaScript语法检查器
const fs = require('fs');

function checkSyntax(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // 提取script标签中的JavaScript代码
        const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
        let match;
        let lineOffset = 0;
        
        while ((match = scriptRegex.exec(content)) !== null) {
            const jsCode = match[1];
            const beforeScript = content.substring(0, match.index);
            lineOffset = beforeScript.split('\n').length;
            
            try {
                // 尝试解析JavaScript代码
                new Function(jsCode);
                console.log('✅ JavaScript语法检查通过');
            } catch (error) {
                console.error('❌ JavaScript语法错误:');
                console.error('错误信息:', error.message);
                
                // 计算实际行号
                const errorLineInJS = error.lineNumber || 1;
                const actualLine = lineOffset + errorLineInJS;
                console.error('实际文件行号:', actualLine);
                
                // 显示错误行及其上下文
                const lines = jsCode.split('\n');
                const startLine = Math.max(0, errorLineInJS - 3);
                const endLine = Math.min(lines.length, errorLineInJS + 2);
                
                console.error('\n错误上下文:');
                for (let i = startLine; i < endLine; i++) {
                    const lineNum = i + 1;
                    const marker = lineNum === errorLineInJS ? '>>> ' : '    ';
                    console.error(`${marker}${lineNum}: ${lines[i]}`);
                }
                
                return false;
            }
        }
        
        return true;
    } catch (error) {
        console.error('文件读取错误:', error.message);
        return false;
    }
}

// 检查index-fixed.html
checkSyntax('index-fixed.html');