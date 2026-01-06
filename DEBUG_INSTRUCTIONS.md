# 调试说明 (Debug Instructions)

## 当前状态

您报告了"保存配置失败"的错误。我已经添加了详细的调试日志和故障排除文档来帮助诊断问题。

## 已完成的改进

### 1. 增强的错误日志
在 `utils/storage.ts` 中添加了详细的日志输出：
- 保存前的配置验证
- 保存过程的每一步
- 保存后的验证读取
- 详细的错误信息（包括 name, message, stack）

### 2. 新增文档
- **TROUBLESHOOTING.md** - 完整的故障排除指南
- **DEBUG_STORAGE.md** - 浏览器控制台调试脚本
- **DEBUG_INSTRUCTIONS.md** (本文件) - 调试步骤说明

### 3. 更新的文档
- **README.md** - 添加了故障排除指南链接
- **QUICK_START.md** - 添加了问题解决资源

## 下一步操作

### 步骤 1：重新加载扩展

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 找到 "RedNote Remix" 扩展
4. 点击刷新按钮 🔄

### 步骤 2：打开调试控制台

1. 访问小红书网页：https://www.xiaohongshu.com
2. 按 F12 打开开发者工具
3. 切换到 "Console" 标签
4. 保持控制台打开

### 步骤 3：尝试保存配置

1. 点击扩展的"🖊️ 仿写"按钮（如果在笔记页）或直接点击设置
2. 填写配置信息：
   - **API 提供商**：选择"火山引擎 (Volcengine)"
   - **Base URL**：`https://ark.cn-beijing.volces.com/api/v3`
   - **API Key**：`e2e894dc-4ce5-4a7e-87d5-a7da2c12135a`
   - **模型名称**：选择 "DeepSeek V3.2"
3. 点击"保存配置"按钮
4. **观察控制台输出**

### 步骤 4：查看控制台日志

您应该能看到类似以下的日志：

#### 成功的情况：
```
[SettingsPanel] Saving config: { provider: 'volcengine', model: 'deepseek-v3-2-251201', ... }
[Storage] Preparing to save config: { hasApiKey: true, provider: 'volcengine', hasModel: true, hasBaseUrl: true }
[Storage] Data to save: { apiKey: '***', apiProvider: 'volcengine', apiModel: 'deepseek-v3-2-251201', apiBaseUrl: 'https://ark.cn-beijing.volces.com/api/v3' }
[Storage] Config saved successfully
[Storage] Verification read: { apiKey: '***', apiProvider: 'volcengine', apiModel: 'deepseek-v3-2-251201', apiBaseUrl: 'https://ark.cn-beijing.volces.com/api/v3' }
[SettingsPanel] Config saved successfully
```

#### 失败的情况：
```
[SettingsPanel] Saving config: { ... }
[Storage] Preparing to save config: { ... }
[Storage] Data to save: { ... }
[Storage] Failed to set config: [错误对象]
[Storage] Error details: { name: '...', message: '...', stack: '...' }
[SettingsPanel] Save error: Error: Failed to save configuration: ...
```

### 步骤 5：运行诊断脚本（如果仍然失败）

如果保存仍然失败，在控制台中运行以下脚本：

```javascript
// 完整的配置测试
console.log('=== Full Configuration Test ===')

const testConfig = {
  apiKey: 'test-key-12345',
  apiProvider: 'volcengine',
  apiModel: 'deepseek-v3-2-251201',
  apiBaseUrl: 'https://ark.cn-beijing.volces.com/api/v3'
}

console.log('1. Writing test config...')
chrome.storage.local.set(testConfig, () => {
  if (chrome.runtime.lastError) {
    console.error('❌ Write failed:', chrome.runtime.lastError)
    return
  }
  console.log('✅ Write successful')
  
  console.log('2. Reading back config...')
  chrome.storage.local.get(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'], (result) => {
    if (chrome.runtime.lastError) {
      console.error('❌ Read failed:', chrome.runtime.lastError)
      return
    }
    console.log('✅ Read successful')
    console.log('Data:', result)
  })
})
```

### 步骤 6：报告结果

请将以下信息提供给我：

1. **控制台的完整输出**（复制所有日志）
2. **是否看到错误？** 如果是，具体的错误信息是什么？
3. **Chrome 版本**：在地址栏输入 `chrome://version/` 查看
4. **扩展版本**：在 `chrome://extensions/` 查看 RedNote Remix 的版本号

## 可能的问题和解决方案

### 问题 1：Chrome Storage API 不可用
**症状**：控制台显示 "chrome is not defined" 或 "chrome.storage is undefined"

**解决方案**：
1. 确认扩展已正确安装并启用
2. 检查 manifest.json 中的 permissions 包含 "storage"
3. 重新加载扩展

### 问题 2：存储权限被拒绝
**症状**：控制台显示权限相关错误

**解决方案**：
1. 在 `chrome://extensions/` 中检查扩展权限
2. 确保"存储"权限已授予
3. 如果需要，移除扩展后重新安装

### 问题 3：存储配额超限
**症状**：错误信息包含 "QUOTA_BYTES"

**解决方案**：
1. 清除浏览器数据
2. 清除扩展存储（参考 TROUBLESHOOTING.md）
3. 检查是否有其他扩展占用大量存储

### 问题 4：数据序列化失败
**症状**：保存时没有明确错误，但读取时数据不正确

**解决方案**：
1. 检查 API Key 是否包含特殊字符
2. 确保 Base URL 格式正确（不包含尾部斜杠）
3. 尝试使用更简单的测试数据

## 临时解决方案

如果问题持续存在，您可以尝试：

### 方案 A：使用 OpenAI 或 DeepSeek
暂时切换到 OpenAI 或 DeepSeek API（不需要 Base URL）：
1. 选择 "OpenAI" 或 "DeepSeek"
2. 只填写 API Key
3. 模型名称可以留空（使用默认）

### 方案 B：手动设置存储
在控制台中直接设置配置：
```javascript
chrome.storage.local.set({
  apiKey: 'e2e894dc-4ce5-4a7e-87d5-a7da2c12135a',
  apiProvider: 'volcengine',
  apiModel: 'deepseek-v3-2-251201',
  apiBaseUrl: 'https://ark.cn-beijing.volces.com/api/v3'
}, () => {
  console.log('Config set manually')
})
```

## 联系支持

如果以上所有步骤都无法解决问题，请提供：
1. 完整的控制台日志（截图或文本）
2. Chrome 版本信息
3. 操作系统信息
4. 复现步骤

我会根据这些信息进一步诊断问题。

