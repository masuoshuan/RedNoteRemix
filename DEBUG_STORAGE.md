# 存储调试脚本 (Storage Debug Script)

如果您遇到配置保存问题，可以在浏览器控制台中运行以下脚本来诊断问题。

## 使用方法

1. 打开小红书网页（https://www.xiaohongshu.com）
2. 按 F12 打开开发者工具
3. 切换到 "Console" 标签
4. 复制并粘贴以下脚本，按回车执行

## 脚本 1：检查存储权限

```javascript
// 检查 Chrome Storage API 是否可用
console.log('=== Storage API Check ===')
console.log('chrome.storage available:', typeof chrome !== 'undefined' && typeof chrome.storage !== 'undefined')
console.log('chrome.storage.local available:', typeof chrome !== 'undefined' && typeof chrome.storage !== 'undefined' && typeof chrome.storage.local !== 'undefined')
```

## 脚本 2：测试存储写入

```javascript
// 测试写入数据
console.log('=== Testing Storage Write ===')
chrome.storage.local.set({ 
  testKey: 'testValue',
  testNumber: 123,
  testObject: { foo: 'bar' }
}, () => {
  if (chrome.runtime.lastError) {
    console.error('Write failed:', chrome.runtime.lastError)
  } else {
    console.log('✅ Write successful')
  }
})
```

## 脚本 3：测试存储读取

```javascript
// 测试读取数据
console.log('=== Testing Storage Read ===')
chrome.storage.local.get(['testKey', 'testNumber', 'testObject'], (result) => {
  if (chrome.runtime.lastError) {
    console.error('Read failed:', chrome.runtime.lastError)
  } else {
    console.log('✅ Read successful:', result)
  }
})
```

## 脚本 4：检查当前配置

```javascript
// 读取当前保存的配置
console.log('=== Current Configuration ===')
chrome.storage.local.get(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'], (result) => {
  if (chrome.runtime.lastError) {
    console.error('Failed to read config:', chrome.runtime.lastError)
  } else {
    console.log('API Key:', result.apiKey ? '***' + result.apiKey.slice(-4) : 'Not set')
    console.log('Provider:', result.apiProvider || 'Not set')
    console.log('Model:', result.apiModel || 'Not set')
    console.log('Base URL:', result.apiBaseUrl || 'Not set')
  }
})
```

## 脚本 5：检查存储使用情况

```javascript
// 检查存储空间使用情况
console.log('=== Storage Usage ===')
chrome.storage.local.getBytesInUse(null, (bytes) => {
  if (chrome.runtime.lastError) {
    console.error('Failed to get storage usage:', chrome.runtime.lastError)
  } else {
    console.log('Storage used:', bytes, 'bytes')
    console.log('Storage used:', (bytes / 1024).toFixed(2), 'KB')
    console.log('Quota limit: ~5 MB')
  }
})
```

## 脚本 6：清除测试数据

```javascript
// 清除测试数据
console.log('=== Cleaning Test Data ===')
chrome.storage.local.remove(['testKey', 'testNumber', 'testObject'], () => {
  if (chrome.runtime.lastError) {
    console.error('Failed to clean:', chrome.runtime.lastError)
  } else {
    console.log('✅ Test data cleaned')
  }
})
```

## 脚本 7：完整的配置测试

```javascript
// 完整的配置保存和读取测试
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
    
    console.log('3. Verifying data...')
    const matches = 
      result.apiKey === testConfig.apiKey &&
      result.apiProvider === testConfig.apiProvider &&
      result.apiModel === testConfig.apiModel &&
      result.apiBaseUrl === testConfig.apiBaseUrl
    
    if (matches) {
      console.log('✅ All data matches!')
    } else {
      console.error('❌ Data mismatch!')
      console.log('Expected:', testConfig)
      console.log('Got:', result)
    }
    
    console.log('4. Cleaning up...')
    chrome.storage.local.remove(['apiKey', 'apiProvider', 'apiModel', 'apiBaseUrl'], () => {
      console.log('✅ Cleanup complete')
    })
  })
})
```

## 预期结果

如果存储功能正常，您应该看到：
- ✅ Storage API available: true
- ✅ Write successful
- ✅ Read successful
- ✅ All data matches!

如果看到错误，请记录错误信息并参考 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)。

## 常见错误

### "chrome is not defined"
- **原因**：脚本在非扩展上下文中运行
- **解决**：确保在小红书网页上运行，而不是在 chrome:// 页面

### "Cannot read property 'local' of undefined"
- **原因**：扩展未正确加载或权限不足
- **解决**：重新加载扩展，检查 manifest 权限

### "QUOTA_BYTES quota exceeded"
- **原因**：存储空间已满
- **解决**：清除浏览器数据或扩展存储

