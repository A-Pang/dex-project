# 学习版项目变更记录

这份文档用于记录我们在学习过程中对原始项目所做的修改。它可以帮助你回顾“我到底改了哪里”，以及这些修改背后的原因。

## 2026-01-07: 环境配置与基础功能修复

### 1. 修复网络连接问题
*   **修改文件**: `dex-frontend/src/lib/wagmi.ts`
*   **问题**: 原有的 Infura RPC URL 失效，导致前端显示 "Network Error"。
*   **解决**: 替换为公共的 Sepolia RPC 节点 (`https://ethereum-sepolia-rpc.publicnode.com`)。
*   **学到的知识点**: RPC 节点是 DApp 连接区块链的桥梁。

### 2. 待实现：添加“领币 (Faucet)”功能
*   **目标**: 原项目缺少获取测试代币的入口，导致新用户无法体验 Swap 功能。
*   **计划修改**:
    1.  在 `src/lib/contracts.ts` 中补充 `mint` 函数的 ABI。
    2.  新建 `src/components/swap/MintButton.tsx` 组件。
    3.  在 `SwapInterface.tsx` 中集成该按钮。
*   **学到的知识点**: 如何使用 `useWriteContract` 调用合约的写入方法。

---
*（当你完成教程中的步骤后，可以在这里继续记录你的修改...）*
