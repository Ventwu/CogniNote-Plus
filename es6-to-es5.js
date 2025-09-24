const fs = require('fs');

function convertES6ToES5(filePath) {
    console.log('将ES6语法转换为ES5...');
    
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 将let和const替换为var
        content = content.replace(/\blet\s+/g, 'var ');
        content = content.replace(/\bconst\s+/g, 'var ');
        
        // 将箭头函数转换为普通函数（简单情况）
        content = content.replace(/(\w+)\s*=>\s*{/g, 'function($1) {');
        content = content.replace(/\(\s*(\w+)\s*\)\s*=>\s*{/g, 'function($1) {');
        content = content.replace(/\(\s*(\w+),\s*(\w+)\s*\)\s*=>\s*{/g, 'function($1, $2) {');
        
        // 保存转换后的文件
        const outputPath = filePath.replace('.html', '-es5.html');
        fs.writeFileSync(outputPath, content);
        
        console.log(`✅ ES6转ES5完成，输出文件: ${outputPath}`);
        
    } catch (error) {
        console.error('❌ 转换失败:', error.message);
    }
}

// 转换index-fixed.html
convertES6ToES5('index-fixed.html');