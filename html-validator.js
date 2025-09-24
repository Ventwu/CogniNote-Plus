const fs = require('fs');

function validateHTML(filePath) {
    console.log('检查HTML标签匹配...');
    
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        
        const stack = [];
        const selfClosingTags = ['br', 'hr', 'img', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr'];
        
        let inScript = false;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const lineNumber = i + 1;
            
            // 检查是否进入或离开script标签
            if (line.includes('<script')) {
                inScript = true;
            }
            if (line.includes('</script>')) {
                inScript = false;
                continue;
            }
            
            // 跳过script标签内的内容
            if (inScript) {
                continue;
            }
            
            // 匹配所有HTML标签
            const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g;
            let match;
            
            while ((match = tagRegex.exec(line)) !== null) {
                const fullTag = match[0];
                const tagName = match[1].toLowerCase();
                
                // 跳过自闭合标签
                if (selfClosingTags.includes(tagName) || fullTag.endsWith('/>')) {
                    continue;
                }
                
                // 跳过注释和DOCTYPE
                if (fullTag.startsWith('<!--') || fullTag.startsWith('<!')) {
                    continue;
                }
                
                if (fullTag.startsWith('</')) {
                    // 闭合标签
                    if (stack.length === 0) {
                        console.log(`❌ 多余的闭合标签在第 ${lineNumber} 行: ${fullTag}`);
                        console.log(`行内容: ${line.trim()}`);
                        return false;
                    }
                    
                    const lastTag = stack.pop();
                    if (lastTag.name !== tagName) {
                        console.log(`❌ 标签不匹配在第 ${lineNumber} 行:`);
                        console.log(`期望闭合: ${lastTag.name} (第 ${lastTag.line} 行)`);
                        console.log(`实际闭合: ${tagName}`);
                        console.log(`行内容: ${line.trim()}`);
                        return false;
                    }
                } else {
                    // 开放标签
                    stack.push({
                        name: tagName,
                        line: lineNumber,
                        content: line.trim()
                    });
                }
            }
        }
        
        // 检查未闭合的标签
        if (stack.length > 0) {
            console.log(`❌ 发现 ${stack.length} 个未闭合的标签:`);
            stack.forEach(tag => {
                console.log(`- ${tag.name} 在第 ${tag.line} 行: ${tag.content}`);
            });
            return false;
        }
        
        console.log('✅ HTML标签匹配正确');
        return true;
        
    } catch (error) {
        console.error('❌ 读取文件失败:', error.message);
        return false;
    }
}

// 验证index-fixed.html
validateHTML('index-fixed.html');