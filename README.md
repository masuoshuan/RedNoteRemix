# RedNote Remix 🖊️

一个 Chrome 浏览器扩展插件，帮助创作者在浏览小红书网页版时，一键提取爆款笔记的写作结构和风格，生成高质量的种草文案。

## 🚀 快速开始

**5 分钟快速配置指南** → [QUICK_START.md](./QUICK_START.md)

**火山引擎配置详解** → [VOLCENGINE_SETUP.md](./VOLCENGINE_SETUP.md)

**遇到问题？** → [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## 功能特性

- 🎯 **智能抓取**：自动提取小红书笔记的标题、正文、标签和风格特征
- ✨ **AI 生成**：基于原笔记风格，结合你的产品主题生成新文案
- 🎨 **风格保持**：保持原笔记的 Emoji 密度、段落结构和语气
- 📋 **一键复制**：生成的内容可一键复制到剪贴板
- ⚙️ **灵活配置**：支持 OpenAI 和 DeepSeek API

## 安装方法

### 开发模式

1. 克隆项目并安装依赖：
```bash
cd rednote-remix
pnpm install
```

2. 启动开发服务器：
```bash
pnpm dev
```

3. 在 Chrome 浏览器中：
   - 打开 `chrome://extensions/`
   - 开启"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择项目中的 `build/chrome-mv3-dev` 文件夹

### 生产构建

```bash
pnpm build
```

构建产物在 `build/chrome-mv3-prod` 文件夹中。

## 使用方法

### 1. 配置 API Key

首次使用需要配置 API Key：

1. 访问小红书笔记详情页
2. 点击右侧的"🖊️ 仿写"按钮
3. 点击设置图标 ⚙️
4. 选择 API 提供商（火山引擎/OpenAI/DeepSeek）
5. 输入你的 API Key 和相关配置
6. 点击"保存配置"

**获取 API Key：**
- **火山引擎（推荐）**: https://console.volcengine.com/ark
  - Base URL: `https://ark.cn-beijing.volces.com/api/v3`
  - 支持模型：
    - DeepSeek V3.2 (`deepseek-v3-2-251201`)
    - DeepSeek V3.1 Terminus (`deepseek-v3-1-terminus`)
    - 豆包 Seed 1.8 (`doubao-seed-1-8-251215`)
    - Kimi K2 (`kimi-k2-250905`)
    - 等多个模型
- **OpenAI**: https://platform.openai.com/api-keys
- **DeepSeek**: https://platform.deepseek.com/api_keys

### 2. 提取笔记内容

1. 在小红书网页版打开任意笔记详情页
2. 点击右侧的"🖊️ 仿写"按钮展开侧边栏
3. 点击"📝 抓取当前笔记"按钮
4. 系统会自动提取笔记的标题、正文、标签和风格特征

### 3. 生成新文案

1. 在"我的产品/主题"输入框中填写你的产品或主题
   - 例如：美白精华、健身课程、旅行攻略

2. 在"核心卖点"文本框中输入 2-3 个卖点（每行一个）
   - 例如：
     ```
     快速见效，7天美白
     天然成分，温和不刺激
     性价比高，学生党必备
     ```

3. 点击"✨ AI 生成同款爆文"按钮

4. 等待几秒钟，AI 会生成新的标题和正文

5. 点击"一键复制"按钮，将内容复制到剪贴板

## 技术栈

- **框架**: Plasmo Framework (Manifest V3)
- **UI**: React 18 + TypeScript
- **样式**: Tailwind CSS (带 `rn-` 前缀避免冲突)
- **图标**: Lucide React
- **AI**: 火山引擎 / OpenAI API / DeepSeek API

## 项目结构

```
rednote-remix/
├── components/          # React 组件
│   ├── FloatingButton.tsx
│   ├── SidebarContainer.tsx
│   ├── SidebarPanel.tsx
│   ├── ReferenceSection.tsx
│   ├── InputSection.tsx
│   ├── OutputSection.tsx
│   ├── SettingsPanel.tsx
│   ├── LoadingSkeleton.tsx
│   ├── ErrorMessage.tsx
│   └── SuccessMessage.tsx
├── contents/            # Content Scripts
│   └── xiaohongshu.tsx
├── utils/               # 工具函数
│   ├── scraper.ts      # 内容抓取
│   ├── ai.ts           # AI 生成
│   └── storage.ts      # 存储管理
├── style.css           # 全局样式
├── tailwind.config.js  # Tailwind 配置
└── package.json
```

## 开发说明

### 添加新功能

1. 在 `components/` 中创建新组件
2. 在 `utils/` 中添加工具函数
3. 更新 `SidebarPanel.tsx` 集成新功能

### 调试

- 使用 `pnpm dev` 启动开发模式
- 在 Chrome DevTools 中查看 Console 日志
- 使用 `console.log('[RedNote Remix]', ...)` 添加调试信息

### 构建优化

- 使用 `pnpm build` 生成生产版本
- 生产版本会自动压缩和优化代码

## 常见问题

### Q: 为什么抓取不到内容？

A: 请确保：
1. 你在小红书笔记详情页（URL 包含 `/explore/`）
2. 页面已完全加载
3. 尝试刷新页面后重新抓取

### Q: API 调用失败怎么办？

A: 请检查：
1. API Key 是否正确
2. API Key 是否有足够的额度
3. 网络连接是否正常
4. 是否选择了正确的 API 提供商
5. 如果使用火山引擎，Base URL 是否正确配置

### Q: 生成的内容质量不好？

A: 建议：
1. 选择风格明显的爆款笔记作为参考
2. 提供更详细的卖点描述
3. 尝试不同的原笔记

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题或建议，请通过 GitHub Issues 联系我们。
