# Sentient 可验证AI情感分析器

> 基于可信执行环境(TEE)技术的隐私保护AI应用

![Sentient Banner](https://img.shields.io/badge/Sentient-Builder%20Suite-blue?style=for-the-badge&logo=shield)
![TEE](https://img.shields.io/badge/TEE-Verified%20Compute-green?style=for-the-badge&logo=lock)
![Privacy](https://img.shields.io/badge/Privacy-Zero%20Knowledge-purple?style=for-the-badge&logo=eye-off)

## 🚀 项目概述

这是一个展示可验证计算能力的Demo应用，使用TEE(可信执行环境)技术实现完全隐私保护的AI情感分析。用户的输入数据在整个处理过程中都保持加密状态，同时生成可独立验证的计算证明。

### ✨ 核心特性

- 🔐 **端到端加密**: 输入数据从不以明文形式离开安全环境
- 🛡️ **TEE安全计算**: 在Intel SGX等硬件安全环境中执行
- 🔍 **零知识证明**: 证明计算发生但不泄露计算内容
- ✅ **可独立验证**: 任何人都可以验证计算结果的真实性
- 🎨 **实时可视化**: 直观展示可验证计算的每个步骤

## 🎯 技术亮点

### 可验证计算流程
1. **TEE初始化** - 建立可信执行环境连接
2. **数据加密** - 在安全环境中加密处理输入
3. **AI分析** - 运行情感分析算法
4. **证明生成** - 创建零知识证明和数字签名
5. **结果验证** - 独立验证计算结果的有效性

### 技术架构
- **前端**: Next.js 14 + TypeScript + Tailwind CSS
- **可验证计算**: 自研TEE模拟环境
- **密码学**: SHA-256哈希 + HMAC签名
- **UI/UX**: 响应式设计 + 实时动画效果

**由 Sentient Builder Suite 驱动** | **TEE技术** | **零知识证明**