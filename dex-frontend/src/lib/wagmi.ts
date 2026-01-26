import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';
import { http } from 'wagmi';

// 配置支持的链
export const config = getDefaultConfig({
    appName: 'MetaNodeSwap',
    projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || '51d42d6ca3a1d1a13489d89cf53e9daa', // 可选，用于 WalletConnect
    chains: [sepolia],
    transports: {
        [sepolia.id]: http('https://ethereum-sepolia-rpc.publicnode.com'),
    },
    ssr: true, // 如果你的 dApp 使用服务器端渲染 (SSR)
});

export { sepolia };
