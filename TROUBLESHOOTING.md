# 故障排除指南 (Troubleshooting Guide)

## 问题：保存配置失败 (Failed to Save Configuration)

如果您在保存 API 配置时遇到 "Failed to save configuration" 错误，请按照以下步骤排查：

### 步骤 1：检查浏览器控制台

1. 打开小红书网页（https://www.xiaohongshu.com）
2. 按 F12 打开开发者工具
3. 切换到 "Console" 标签
4. 点击扩展的设置按钮，尝试保存配置
5. 查看控制台中的错误信息

您应该能看到类似以下的日志：
```
[SettingsPanel] Saving config: { provider: 'volcengine', model: 'deepseek-v3-2-251201', ... }
[Storage] Preparing to save config: { hasApiKey: true, provider: 'volcengine', ... }
[Storage] Data to save: { apiKey: '***', apiProvider: 'volcengine', ... }
```

### 步骤 2：检查扩展权限

1. 在 Chrome 中打开 `chrome://extensions/`
2. 找到 "RedNote Remix" 扩展
3. 确认以下权限已启用：
   - ✅ 存储 (Storage)
   - ✅ 主机权限：`https://www.xiaohongshu.com/*`
   - ✅ 主机权限：`https://ark.cn-beijing.volces.com/*`

### 步骤 3：重新加载扩展

1. 在 `chrome://extensions/` 页面
2. 点击 "RedNote Remix" 扩展的刷新按钮 🔄
3. 重新打开小红书网页
4. 再次尝试保存配置

### 步骤 4：清除扩展存储

如果问题仍然存在，可能是存储数据损坏：

1. 打开开发者工具 (F12)
2. 切换到 "Application" 标签
3. 在左侧找到 "Storage" → "Local Storage"
4. 找到扩展的存储（通常是 `chrome-extension://...`）
5. 右键点击并选择 "Clear"
6. 重新加载扩展并尝试保存配置

### 步骤 5：检查 Chrome 存储配额

Chrome 扩展的本地存储有配额限制（通常是 5MB）：

1. 在控制台中运行以下代码检查存储使用情况：
```javascript
chrome.storage.local.getBytesInUse(null, (bytes) => {
  console.log('Storage used:', bytes, 'bytes')
})
```

2. 如果接近配额限制，清除不必要的数据

### 步骤 6：验证 API 配置

确保您的配置信息正确：

**火山引擎 (Volcengine)**：
- Base URL: `https://ark.cn-beijing.volces.com/api/v3`
- API Key: 格式类似 `e2e894dc-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
- Model: 选择一个可用的模型（如 `deepseek-v3-2-251201`）

**OpenAI**：
- API Key: 格式为 `sk-...`
- Model: 如 `gpt-4` 或 `gpt-3.5-turbo`

**DeepSeek**：
- API Key: 格式为 `sk-...`
- Model: 如 `deepseek-chat`

### 常见错误信息

#### "Storage quota exceeded"
- **原因**：Chrome 存储空间已满
- **解决**：清除浏览器数据或扩展存储

#### "Failed to retrieve API key from storage"
- **原因**：存储权限未授予或存储数据损坏
- **解决**：检查扩展权限，重新加载扩展

#### "Network Error: Unable to connect to API"
- **原因**：网络连接问题或 API 端点不可达
- **解决**：检查网络连接，验证 Base URL 是否正确

#### "API Error: Invalid API key"
- **原因**：API Key 无效或已过期
- **解决**：在服务商控制台重新生成 API Key

### 获取详细日志

如果问题仍未解决，请提供以下信息：

1. 浏览器控制台的完整错误日志
2. Chrome 版本号（在 `chrome://version/` 查看）
3. 扩展版本号（在 `chrome://extensions/` 查看）
4. 使用的 API 提供商（Volcengine/OpenAI/DeepSeek）

### 联系支持

如果以上步骤都无法解决问题，请：
1. 导出控制台日志（右键 → Save as...）
2. 截图错误信息
3. 提供复现步骤

---

## 其他常见问题

### 侧边栏无法显示

**症状**：点击悬浮按钮后侧边栏不出现

**解决方案**：
1. 确认您在小红书笔记详情页（URL 包含 `/explore/`）
2. 刷新页面 (F5)
3. 检查控制台是否有 JavaScript 错误

### AI 生成失败

**症状**：点击生成按钮后显示错误

**可能原因**：
1. API Key 未配置或无效
2. API 配额已用完
3. 网络连接问题
4. API 服务暂时不可用

**解决方案**：
1. 检查 API 配置是否正确
2. 在服务商控制台检查配额使用情况
3. 尝试切换到其他 API 提供商
4. 查看控制台的详细错误信息

### 内容抓取不完整

**症状**：参考区显示的内容不完整或为空

**解决方案**：
1. 确认页面已完全加载
2. 小红书可能更新了页面结构，请报告此问题
3. 尝试刷新页面后重新抓取

