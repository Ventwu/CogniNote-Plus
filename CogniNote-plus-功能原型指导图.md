<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CogniNote Pro - 功能原型指导图</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #333;
            line-height: 1.6;
            overflow-x: auto;
        }
        
        .prototype-container {
            min-width: 1400px;
            padding: 20px;
        }
        
        .header {
            text-align: center;
            color: white;
            margin-bottom: 40px;
        }
        
        .header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .header p {
            font-size: 1.2rem;
            opacity: 0.9;
        }
        
        .flow-diagram {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 30px;
            margin-bottom: 40px;
        }
        
        .page-card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            position: relative;
            transition: all 0.3s ease;
            border: 3px solid transparent;
        }
        
        .page-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        }
        
        .page-card.dashboard { border-color: #4CAF50; }
        .page-card.notes { border-color: #2196F3; }
        .page-card.projects { border-color: #FF9800; }
        .page-card.ai-assistant { border-color: #9C27B0; }
        
        .page-header {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #f0f0f0;
        }
        
        .page-icon {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.5rem;
        }
        
        .dashboard .page-icon { background: linear-gradient(135deg, #4CAF50, #45a049); }
        .notes .page-icon { background: linear-gradient(135deg, #2196F3, #1976D2); }
        .projects .page-icon { background: linear-gradient(135deg, #FF9800, #F57C00); }
        .ai-assistant .page-icon { background: linear-gradient(135deg, #9C27B0, #7B1FA2); }
        
        .page-title {
            font-size: 1.3rem;
            font-weight: bold;
            color: #333;
        }
        
        .page-subtitle {
            font-size: 0.9rem;
            color: #666;
            margin-top: 5px;
        }
        
        .function-list {
            margin-bottom: 20px;
        }
        
        .function-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 0;
            border-bottom: 1px solid #f5f5f5;
        }
        
        .function-item:last-child {
            border-bottom: none;
        }
        
        .function-icon {
            width: 20px;
            height: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
        }
        
        .function-text {
            font-size: 0.9rem;
            color: #555;
        }
        
        .jump-section {
            margin-top: 15px;
            padding-top: 15px;
            border-top: 2px dashed #e0e0e0;
        }
        
        .jump-title {
            font-size: 0.9rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .jump-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 12px;
            margin: 5px 0;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 3px solid #667eea;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .jump-item:hover {
            background: #e3f2fd;
            transform: translateX(5px);
        }
        
        .jump-source {
            font-size: 0.85rem;
            color: #666;
        }
        
        .jump-arrow {
            color: #667eea;
            font-size: 0.8rem;
        }
        
        .jump-target {
            font-size: 0.85rem;
            font-weight: bold;
            color: #333;
        }
        
        .connection-lines {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        }
        
        .detail-section {
            background: white;
            border-radius: 15px;
            padding: 30px;
            margin-top: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        
        .detail-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: #333;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .detail-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        
        .detail-card {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 20px;
            border-left: 4px solid #667eea;
        }
        
        .detail-card h4 {
            color: #333;
            margin-bottom: 10px;
            font-size: 1.1rem;
        }
        
        .detail-card ul {
            list-style: none;
            padding: 0;
        }
        
        .detail-card li {
            padding: 5px 0;
            color: #666;
            font-size: 0.9rem;
        }
        
        .detail-card li::before {
            content: "→";
            color: #667eea;
            font-weight: bold;
            margin-right: 8px;
        }
        
        .workflow-section {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border-radius: 15px;
            padding: 30px;
            margin-top: 30px;
        }
        
        .workflow-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 20px;
            text-align: center;
        }
        
        .workflow-steps {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        }
        
        .workflow-step {
            background: rgba(255,255,255,0.2);
            border-radius: 10px;
            padding: 20px;
            text-align: center;
            min-width: 150px;
            backdrop-filter: blur(10px);
        }
        
        .workflow-step-number {
            width: 40px;
            height: 40px;
            background: white;
            color: #f5576c;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 10px;
            font-weight: bold;
        }
        
        .workflow-step-title {
            font-weight: bold;
            margin-bottom: 5px;
        }
        
        .workflow-step-desc {
            font-size: 0.9rem;
            opacity: 0.9;
        }
        
        .tech-stack {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 15px;
            padding: 30px;
            margin-top: 30px;
        }
        
        .tech-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        
        .tech-item {
            background: rgba(255,255,255,0.1);
            border-radius: 10px;
            padding: 15px;
            text-align: center;
            backdrop-filter: blur(10px);
        }
        
        .status-legend {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            z-index: 1000;
        }
        
        .legend-item {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 5px 0;
            font-size: 0.9rem;
        }
        
        .legend-color {
            width: 20px;
            height: 20px;
            border-radius: 3px;
        }
        
        .legend-color.implemented { background: #4CAF50; }
        .legend-color.partial { background: #FF9800; }
        .legend-color.planned { background: #9E9E9E; }
        
        @media (max-width: 1200px) {
            .flow-diagram {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (max-width: 768px) {
            .flow-diagram {
                grid-template-columns: 1fr;
            }
            
            .workflow-steps {
                flex-direction: column;
            }
            
            .status-legend {
                position: relative;
                top: auto;
                right: auto;
                margin-top: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="prototype-container">
        <!-- 头部 -->
        <header class="header">
            <h1><i class="fas fa-brain"></i> CogniNote Pro</h1>
            <p>智能AI记事本 - 功能原型指导图</p>
        </header>

        <!-- 状态图例 -->
        <div class="status-legend">
            <h4 style="margin-bottom: 10px; color: #333;">功能状态</h4>
            <div class="legend-item">
                <div class="legend-color implemented"></div>
                <span>已实现</span>
            </div>
            <div class="legend-item">
                <div class="legend-color partial"></div>
                <span>部分实现</span>
            </div>
            <div class="legend-item">
                <div class="legend-color planned"></div>
                <span>计划中</span>
            </div>
        </div>

        <!-- 主要页面流程图 -->
        <div class="flow-diagram">
            <!-- 首页Dashboard -->
            <div class="page-card dashboard">
                <div class="page-header">
                    <div class="page-icon">
                        <i class="fas fa-home"></i>
                    </div>
                    <div>
                        <div class="page-title">首页 Dashboard</div>
                        <div class="page-subtitle">智能工作台</div>
                    </div>
                </div>
                
                <div class="function-list">
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-chart-line"></i></div>
                        <div class="function-text">工作统计概览</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-brain"></i></div>
                        <div class="function-text">AI今日洞察</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-history"></i></div>
                        <div class="function-text">最近活动展示</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-project-diagram"></i></div>
                        <div class="function-text">项目进度概览</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-magic"></i></div>
                        <div class="function-text">智能建议推荐</div>
                    </div>
                </div>
                
                <div class="jump-section">
                    <div class="jump-title">
                        <i class="fas fa-arrow-right"></i>
                        页面跳转
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">新建笔记</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">笔记页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">AI对话</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">AI助手页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">管理项目</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">项目页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">获取AI建议</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">AI助手页面</span>
                    </div>
                </div>
            </div>

            <!-- 笔记页面 -->
            <div class="page-card notes">
                <div class="page-header">
                    <div class="page-icon">
                        <i class="fas fa-edit"></i>
                    </div>
                    <div>
                        <div class="page-title">笔记管理</div>
                        <div class="page-subtitle">智能编辑器</div>
                    </div>
                </div>
                
                <div class="function-list">
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-plus"></i></div>
                        <div class="function-text">新建/编辑笔记</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-search"></i></div>
                        <div class="function-text">笔记搜索</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-folder"></i></div>
                        <div class="function-text">分类管理</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-robot"></i></div>
                        <div class="function-text">AI写作助手</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-tags"></i></div>
                        <div class="function-text">智能标签</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-save"></i></div>
                        <div class="function-text">自动保存</div>
                    </div>
                </div>
                
                <div class="jump-section">
                    <div class="jump-title">
                        <i class="fas fa-arrow-right"></i>
                        子功能页面
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">AI助手按钮</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">AI助手页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">标签管理</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">标签管理弹窗</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">笔记列表</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">选中笔记编辑</span>
                    </div>
                </div>
            </div>

            <!-- 项目页面 -->
            <div class="page-card projects">
                <div class="page-header">
                    <div class="page-icon">
                        <i class="fas fa-tasks"></i>
                    </div>
                    <div>
                        <div class="page-title">项目管理</div>
                        <div class="page-subtitle">协作与进度</div>
                    </div>
                </div>
                
                <div class="function-list">
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-plus"></i></div>
                        <div class="function-text">创建新项目</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-filter"></i></div>
                        <div class="function-text">项目筛选</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-chart-pie"></i></div>
                        <div class="function-text">进度跟踪</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-robot"></i></div>
                        <div class="function-text">AI项目分析</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-users"></i></div>
                        <div class="function-text">团队协作</div>
                    </div>
                </div>
                
                <div class="jump-section">
                    <div class="jump-title">
                        <i class="fas fa-arrow-right"></i>
                        项目操作
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">项目笔记</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">笔记页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">任务管理</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">任务详情页</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">团队成员</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">成员管理页</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">项目详情</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">项目详情页</span>
                    </div>
                </div>
            </div>

            <!-- AI助手页面 -->
            <div class="page-card ai-assistant">
                <div class="page-header">
                    <div class="page-icon">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <div class="page-title">AI助手</div>
                        <div class="page-subtitle">智能对话</div>
                    </div>
                </div>
                
                <div class="function-list">
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-comments"></i></div>
                        <div class="function-text">智能对话</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-history"></i></div>
                        <div class="function-text">对话历史</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-magic"></i></div>
                        <div class="function-text">快速操作</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-microphone"></i></div>
                        <div class="function-text">语音输入</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-share"></i></div>
                        <div class="function-text">对话分享</div>
                    </div>
                    <div class="function-item">
                        <div class="function-icon"><i class="fas fa-download"></i></div>
                        <div class="function-text">对话导出</div>
                    </div>
                </div>
                
                <div class="jump-section">
                    <div class="jump-title">
                        <i class="fas fa-arrow-right"></i>
                        关联功能
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">写作助手</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">笔记页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">项目规划</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">项目页面</span>
                    </div>
                    <div class="jump-item">
                        <span class="jump-source">文件上传</span>
                        <span class="jump-arrow">→</span>
                        <span class="jump-target">文件处理对话</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 详细功能说明 -->
        <div class="detail-section">
            <h2 class="detail-title">
                <i class="fas fa-info-circle"></i>
                详细功能实现说明
            </h2>
            
            <div class="detail-grid">
                <div class="detail-card">
                    <h4><i class="fas fa-home"></i> 首页功能</h4>
                    <ul>
                        <li>显示工作统计数据（笔记数、项目数、AI交互次数）</li>
                        <li>AI智能分析用户工作模式</li>
                        <li>展示最近编辑的笔记和项目</li>
                        <li>提供快速创建入口</li>
                        <li>个性化推荐和建议</li>
                        <li>工作效率趋势图表</li>
                    </ul>
                </div>
                
                <div class="detail-card">
                    <h4><i class="fas fa-edit"></i> 笔记功能</h4>
                    <ul>
                        <li>Markdown格式支持</li>
                        <li>实时预览和字数统计</li>
                        <li>AI写作建议和语法检查</li>
                        <li>智能标签自动生成</li>
                        <li>版本历史和恢复</li>
                        <li>全文搜索和高级筛选</li>
                        <li>多级分类和收藏夹</li>
                    </ul>
                </div>
                
                <div class="detail-card">
                    <h4><i class="fas fa-tasks"></i> 项目功能</h4>
                    <ul>
                        <li>项目创建和配置</li>
                        <li>任务分解和分配</li>
                        <li>进度可视化跟踪</li>
                        <li>团队成员协作</li>
                        <li>里程碑和截止日期管理</li>
                        <li>AI项目风险分析</li>
                        <li>项目报告生成</li>
                    </ul>
                </div>
                
                <div class="detail-card">
                    <h4><i class="fas fa-robot"></i> AI助手功能</h4>
                    <ul>
                        <li>自然语言对话</li>
                        <li>上下文理解和记忆</li>
                        <li>多种AI模型支持</li>
                        <li>专业领域定制</li>
                        <li>文件分析和处理</li>
                        <li>创意激发和头脑风暴</li>
                        <li>多语言翻译支持</li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- 用户工作流程 -->
        <div class="workflow-section">
            <h2 class="workflow-title">
                <i class="fas fa-route"></i>
                典型用户工作流程
            </h2>
            
            <div class="workflow-steps">
                <div class="workflow-step">
                    <div class="workflow-step-number">1</div>
                    <div class="workflow-step-title">登录进入</div>
                    <div class="workflow-step-desc">查看首页工作概览</div>
                </div>
                
                <div class="workflow-step">
                    <div class="workflow-step-number">2</div>
                    <div class="workflow-step-title">创建内容</div>
                    <div class="workflow-step-desc">新建笔记或项目</div>
                </div>
                
                <div class="workflow-step">
                    <div class="workflow-step-number">3</div>
                    <div class="workflow-step-title">AI协助</div>
                    <div class="workflow-step-desc">获取智能建议</div>
                </div>
                
                <div class="workflow-step">
                    <div class="workflow-step-number">4</div>
                    <div class="workflow-step-title">组织管理</div>
                    <div class="workflow-step-desc">分类和标签整理</div>
                </div>
                
                <div class="workflow-step">
                    <div class="workflow-step-number">5</div>
                    <div class="workflow-step-title">协作分享</div>
                    <div class="workflow-step-desc">团队协作和导出</div>
                </div>
            </div>
        </div>

        <!-- 技术架构 -->
        <div class="tech-stack">
            <h2 class="detail-title" style="color: white;">
                <i class="fas fa-code"></i>
                技术实现架构
            </h2>
            
            <div class="tech-grid">
                <div class="tech-item">
                    <h4><i class="fas fa-laptop-code"></i> 前端技术</h4>
                    <p>HTML5 + CSS3 + JavaScript<br>响应式设计<br>PWA支持</p>
                </div>
                
                <div class="tech-item">
                    <h4><i class="fas fa-database"></i> 数据存储</h4>
                    <p>LocalStorage<br>IndexedDB<br>文件系统API</p>
                </div>
                
                <div class="tech-item">
                    <h4><i class="fas fa-brain"></i> AI集成</h4>
                    <p>OpenAI API<br>本地AI模型<br>多模型支持</p>
                </div>
                
                <div class="tech-item">
                    <h4><i class="fas fa-mobile-alt"></i> 跨平台</h4>
                    <p>Web应用<br>移动端适配<br>离线使用</p>
                </div>
                
                <div class="tech-item">
                    <h4><i class="fas fa-shield-alt"></i> 安全性</h4>
                    <p>本地加密<br>隐私保护<br>安全传输</p>
                </div>
                
                <div class="tech-item">
                    <h4><i class="fas fa-sync"></i> 同步机制</h4>
                    <p>实时保存<br>版本控制<br>冲突解决</p>
                </div>
            </div>
        </div>

        <!-- 交互流程图 -->
        <div class="detail-section">
            <h2 class="detail-title">
                <i class="fas fa-sitemap"></i>
                核心交互流程
            </h2>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                <div class="detail-card" style="border-left-color: #4CAF50;">
                    <h4>笔记创建流程</h4>
                    <ol style="padding-left: 20px; color: #666;">
                        <li>点击"新建笔记"按钮</li>
                        <li>进入编辑器界面</li>
                        <li>输入标题和内容</li>
                        <li>AI实时提供写作建议</li>
                        <li>自动生成标签</li>
                        <li>保存到对应分类</li>
                    </ol>
                </div>
                
                <div class="detail-card" style="border-left-color: #2196F3;">
                    <h4>项目管理流程</h4>
                    <ol style="padding-left: 20px; color: #666;">
                        <li>创建新项目</li>
                        <li>设置项目信息</li>
                        <li>添加团队成员</li>
                        <li>分解任务和里程碑</li>
                        <li>AI生成项目建议</li>
                        <li>跟踪进度和调整</li>
                    </ol>
                </div>
                
                <div class="detail-card" style="border-left-color: #FF9800;">
                    <h4>AI对话流程</h4>
                    <ol style="padding-left: 20px; color: #666;">
                        <li>进入AI助手页面</li>
                        <li>选择对话模式</li>
                        <li>输入问题或需求</li>
                        <li>AI分析并回复</li>
                        <li>持续对话优化</li>
                        <li>保存或分享结果</li>
                    </ol>
                </div>
                
                <div class="detail-card" style="border-left-color: #9C27B0;">
                    <h4>数据同步流程</h4>
                    <ol style="padding-left: 20px; color: #666;">
                        <li>实时监听数据变化</li>
                        <li>本地存储更新</li>
                        <li>版本控制管理</li>
                        <li>冲突检测处理</li>
                        <li>云端同步备份</li>
                        <li>多设备数据一致</li>
                    </ol>
                </div>
            </div>
        </div>

        <!-- 功能开发优先级 -->
        <div class="detail-section" style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white;">
            <h2 class="detail-title" style="color: white;">
                <i class="fas fa-sort-amount-up"></i>
                开发优先级规划
            </h2>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 20px;">
                <div style="background: rgba(255,255,255,0.1); border-radius: 10px; padding: 20px; backdrop-filter: blur(10px);">
                    <h4 style="color: #fff; margin-bottom: 15px;">
                        <i class="fas fa-flag"></i> 第一阶段 (MVP)
                    </h4>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 5px 0;">✅ 基础笔记功能</li>
                        <li style="padding: 5px 0;">✅ 简单AI对话</li>
                        <li style="padding: 5px 0;">✅ 本地存储</li>
                        <li style="padding: 5px 0;">✅ 响应式界面</li>
                    </ul>
                </div>
                
                <div style="background: rgba(255,255,255,0.1); border-radius: 10px; padding: 20px; backdrop-filter: blur(10px);">
                    <h4 style="color: #fff; margin-bottom: 15px;">
                        <i class="fas fa-rocket"></i> 第二阶段 (增强)
                    </h4>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 5px 0;">🔄 项目管理系统</li>
                        <li style="padding: 5px 0;">🔄 AI模型切换</li>
                        <li style="padding: 5px 0;">🔄 高级搜索</li>
                        <li style="padding: 5px 0;">🔄 团队协作</li>
                    </ul>
                </div>
                
                <div style="background: rgba(255,255,255,0.1); border-radius: 10px; padding: 20px; backdrop-filter: blur(10px);">
                    <h4 style="color: #fff; margin-bottom: 15px;">
                        <i class="fas fa-star"></i> 第三阶段 (完善)
                    </h4>
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 5px 0;">⏳ 云端同步</li>
                        <li style="padding: 5px 0;">⏳ 插件系统</li>
                        <li style="padding: 5px 0;">⏳ API开放</li>
                        <li style="padding: 5px 0;">⏳ 移动应用</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <script>
        // 添加交互效果
        document.addEventListener('DOMContentLoaded', function() {
            // 跳转项点击效果
            const jumpItems = document.querySelectorAll('.jump-item');
            jumpItems.forEach(item => {
                item.addEventListener('click', function() {
                    const target = this.querySelector('.jump-target').textContent;
                    alert(`跳转到: ${target}`);
                });
            });

            // 页面卡片点击效果
            const pageCards = document.querySelectorAll('.page-card');
            pageCards.forEach(card => {
                card.addEventListener('click', function() {
                    // 移除所有高亮
                    pageCards.forEach(c => c.style.transform = '');
                    // 高亮当前卡片
                    this.style.transform = 'scale(1.02)';
                    
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 300);
                });
            });

            // 工作流程步骤点击效果
            const workflowSteps = document.querySelectorAll('.workflow-step');
            workflowSteps.forEach((step, index) => {
                step.addEventListener('click', function() {
                    alert(`工作流程第${index + 1}步的详细说明`);
                });
            });
        });
    </script>
</body>
</html>
