# 实战教程：如何添加“领币 (Faucet)”功能

这个教程将带你一步步在 `dex-frontend` 中实现一个“领水”按钮。这是 DApp 开发中最基础也最重要的技能：**调用合约的写 (Write) 方法**。

## 目标
在 Swap 界面添加一个按钮，用户点击后，免费获得 1000 个 MNTokenA 用于测试。

---

## 步骤 1：准备 ABI

前端要调用合约，必须知道合约的接口定义 (ABI)。
打开 `src/lib/contracts.ts`，我们需要确保里面有 `mint` 函数的定义。

由于项目现有的 `ERC20_ABI` 比较精简，可能没有 `mint`。我们先定义一个新的 ABI 片段：

```typescript
// 在 src/lib/contracts.ts 中添加或确认
export const FAUCET_ABI = [
  {
    type: 'function',
    name: 'mint',
    stateMutability: 'payable',
    inputs: [
      { name: 'recipient', type: 'address' },
      { name: 'quantity', type: 'uint256' }
    ],
    outputs: []
  }
] as const
```

*注意：真实的 MNToken 合约中 mint 函数需要两个参数：接收者地址和数量。*

---

## 步骤 2：创建 MintButton 组件

在 `src/components/swap/` 目录下创建一个新文件 `MintButton.tsx`。
请**手动输入**以下代码（不要复制粘贴，边写边理解）：

```tsx
'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseUnits } from 'viem'
import { FAUCET_ABI } from '@/lib/contracts' // 记得在 contracts.ts 里加上导出
import { TOKENS } from '@/lib/constants'
import { Loader2, Coins } from 'lucide-react'

export function MintButton() {
  const { address } = useAccount()
  // wagmi hook: 用于写合约
  const { writeContract, data: hash, isPending } = useWriteContract()

  // wagmi hook: 等待交易确认
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const handleMint = () => {
    if (!address) return

    writeContract({
      address: TOKENS.MNTokenA.address as `0x${string}`, // 目标合约地址
      abi: FAUCET_ABI,
      functionName: 'mint',
      args: [address, parseUnits('1000', 18)], // 给自己发 1000 个币
    })
  }

  return (
    <div className="mt-4 flex justify-center">
      <button
        onClick={handleMint}
        disabled={isPending || isConfirming}
        className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full transition-colors disabled:opacity-50"
      >
        {isPending || isConfirming ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Coins className="w-4 h-4" />
        )}
        {isSuccess ? '领币成功！' : '领取 1000 MNA 测试币'}
      </button>
    </div>
  )
}
```

---

## 步骤 3：把按钮加到界面上

打开 `src/components/swap/SwapInterface.tsx`。
找到合适的位置（比如在“设置”按钮旁边，或者最底部），引入并使用 `<MintButton />`。

```tsx
// 1. 引入组件
import { MintButton } from './MintButton'

// ...

// 2. 在 JSX 中使用
return (
  <div className="w-full max-w-md mx-auto space-y-4">
    <div className="bg-card rounded-3xl p-4 border shadow-sm">
       {/* ... 原有的 Swap 界面代码 ... */}
    </div>
    
    {/* 在这里添加领币按钮 */}
    <MintButton />
  </div>
)
```

---

## 步骤 4：验证结果

1.  保存所有文件。
2.  回到浏览器，刷新页面。
3.  连接钱包（切换到 Sepolia）。
4.  点击“领取 1000 MNA 测试币”。
5.  MetaMask 会弹窗请求确认交易（注意看 Gas 费）。
6.  确认后，等待几秒钟，按钮变成“领币成功”。
7.  此时你的 Swap 界面里的 MNA 余额应该会更新（如果没有马上更新，刷新一下）。

## 核心知识点总结

*   **`useWriteContract`**: 前端修改链上数据的唯一途径。
*   **`parseUnits`**: 把人类可读的数字（1000）转换成机器可读的 Wei（1000000000000000000000）。永远不要手动写 18 个 0！
*   **`isPending` vs `isConfirming`**:
    *   `Pending`: 钱包正在弹窗，等待用户点击“确认”。
    *   `Confirming`: 用户点过了，交易已广播，正在等待矿工打包进区块。

祝贺你！你刚刚完成了 DApp 开发中最核心的闭环。
