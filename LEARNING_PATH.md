# DEX 项目学习与阅读指南

这份文档旨在帮助你从零开始理解这个去中心化交易所 (DEX) 项目。我们将从概念入手，逐步深入到代码实现。

## 第一部分：基础概念 (Web3 101)

### 1. RPC 与 Infura (你的问题)
**Q: Infura URL 是什么？干什么用的？**
*   **概念**: 区块链是一个去中心化的网络，你不能直接“登录”区块链。你需要通过一个**节点 (Node)** 来与网络对话。
*   **RPC (Remote Procedure Call)**: 是一种通信协议，让你能向节点发送指令（比如“查余额”、“发交易”）。
*   **Infura**: 是一家提供公共节点服务的公司。你自己跑一个以太坊节点需要几 T 的硬盘和很好的网络，太麻烦了。Infura 帮你跑好了节点，给你一个 URL (API Key)，你只要往这个 URL 发请求，它就帮你转发到区块链网络。
*   **类比**: 你想寄信（发交易），但不想自己建邮局。Infura 就是你家门口的邮筒，你把信丢进去就行。
*   **之前的错误**: 项目里写死了一个旧的 Infura URL，可能过期或被限流了，导致你连不上网。我帮你换成了公共的免费节点。

### 2. ERC20 代币与 Approve (你的问题)
**Q: MNToken.sol 里没看到 approve 方法啊？**
*   **继承 (Inheritance)**: Solidity 支持继承。
    *   看代码: `contract MNToken is ERC20`
    *   这意味着 `MNToken` **继承** 了 `ERC20` 的所有功能。
*   **OpenZeppelin**: 这是一个标准的、经过安全审计的合约库。
    *   `import "@openzeppelin/contracts/token/ERC20/ERC20.sol";`
    *   `approve` 方法是在这个父类库里实现的。你可以去 `node_modules` 里找，或者在网上搜 "OpenZeppelin ERC20 source code"。
    *   **approve 的作用**: 为了安全，智能合约（如 DEX）不能直接从你钱包里拿钱。你必须先主动调用 `approve(DEX_Address, 100)`，授权 DEX 也就是“我就允许你拿 100 块”。

---

## 第二部分：代码阅读路径 (由浅入深)

建议按照以下顺序阅读代码，不要试图一下子看完所有文件。

### 阶段一：前端交互 (Frontend) - "用户怎么用？"

目标：理解 DApp 如何与链交互。

1.  **连接与配置**:
    *   `dex-frontend/src/lib/wagmi.ts`: 怎么连链？（已修复 RPC）
    *   `dex-frontend/src/lib/constants.ts`: 合约在哪里？（地址表）

2.  **核心业务 Hook**: `dex-frontend/src/hooks/useSwap.ts`
    *   这是最关键的文件。
    *   **Step 1: 查授权**: 搜索 `useTokenAllowance`。前端会先检查用户是否已经授权。
    *   **Step 2: 授权**: 搜索 `approveToken`。如果没授权，会调用 `writeContract` 发起 `approve` 交易。
    *   **Step 3: 交易**: 搜索 `executeSwap`。调用 Router 合约的 `exactInput` 函数。

3.  **UI 组件**: `dex-frontend/src/components/swap/SwapInterface.tsx`
    *   看它是如何组合上面的 Hook 的。
    *   重点看 `handleSwap` 函数：`if (needsApproval) { approve() } else { swap() }`

### 阶段二：智能合约 (Contracts) - "钱怎么转？"

目标：理解链上逻辑。

1.  **代币**: `swap-contract/contracts/MetaNodeSwap/test-contracts/MNToken.sol`
    *   非常简单，就是一个标准的 ERC20 + 一个 `mint` (领水) 函数。

2.  **路由 (Router)**: `swap-contract/contracts/MetaNodeSwap/SwapRouter.sol`
    *   这是前端直接打交道的合约。
    *   找 `exactInput` 函数。看它如何接收参数，如何检查滑点，如何调用 Pool。

3.  **池子 (Pool)**: `swap-contract/contracts/MetaNodeSwap/Pool.sol`
    *   这是最硬核的数学部分（Uniswap V3 逻辑）。
    *   如果你是初学者，建议先跳过具体的数学计算（Tick, SqrtPrice），先看 `swap` 函数的输入输出。

### 阶段三：后端 (Backend) - "数据怎么来？"

目标：理解辅助服务。

*   **Go 后端**: `backend/`
    *   **原理**: 链上数据查询太慢且不支持复杂搜索（比如“查所有历史订单”）。
    *   所以我们需要一个后端，它不断监听链上发生的 `Swap` 事件，把数据存到 SQL 数据库里。
    *   前端的 K 线图、历史记录列表，通常都是查这个后端，而不是查链。

---

## 第三部分：实战练习

为了真正掌握，建议你做以下修改尝试：

1.  **【强烈推荐】实现领币功能**: 请参考根目录下的 `TUTORIAL_ADD_FAUCET.md`。这是一个手把手的教程，教你如何添加一个按钮，给自己发 1000 个测试币。
2.  **前端**: 在 `SwapInterface.tsx` 里加一个 `console.log`，打印出 `approve` 交易成功后的 Hash。
3.  **合约**: 尝试修改 `MNToken.sol`，给 `mint` 函数加一个限制，比如“每个地址只能领一次”。
3.  **调试**: 打开浏览器的 F12 -> Network，观察当你点击 Swap 时，前端发出了什么请求（RPC 请求）。

## 常见术语表

*   **ABI (Application Binary Interface)**: 合约的“说明书”。前端必须有 ABI 才能知道合约有哪些函数可以调。
*   **Gas**: 手续费。每一步写操作（Approve, Swap）都要花 ETH。
*   **Signer**: 签名者（你的钱包）。
*   **Provider**: 节点提供者（Infura, Alchemy 等）。

希望这份指南能帮你理清思路！
