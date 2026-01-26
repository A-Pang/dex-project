'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { FAUCET_ABI } from '@/lib/contracts'; // 记得在 contracts.ts 里加上导出
import { TOKENS } from '@/lib/constants';
import { Loader2, Coins } from 'lucide-react';

export function MintButton() {
    const { address } = useAccount();
    // wagmi hook: 用于写合约
    const { writeContract, data: hash, isPending } = useWriteContract();

    // wagmi hook: 等待交易确认
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    });

    const handleMint = () => {
        if (!address) return;

        console.log('MintButton: ', address);

        writeContract({
            address: TOKENS.MNTokenA.address as `0x${string}`, // 目标合约地址
            abi: FAUCET_ABI,
            functionName: 'mint',
            args: [address, parseUnits('1000', 18)], // 给自己发 1000 个币
        });
    };

    return (
        <div className="mt-4 flex justify-center">
            <button onClick={handleMint} disabled={isPending || isConfirming} className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full transition-colors disabled:opacity-50">
                {isPending || isConfirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Coins className="w-4 h-4" />}
                {isSuccess ? '领币成功！' : '领取 1000 MNA 测试币'}
            </button>
        </div>
    );
}
