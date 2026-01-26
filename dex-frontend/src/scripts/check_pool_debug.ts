import { createPublicClient, http, parseAbi, formatUnits } from 'viem';
import { sepolia } from 'viem/chains';

const POOL_MANAGER = '0xddC12b3F9F7C91C79DA7433D8d212FB78d609f7B';
const SWAP_ROUTER = '0xD2c220143F5784b3bD84ae12747d97C8A36CeCB2';
const MNA = '0x4798388e3adE569570Df626040F07DF71135C48E';
const MNB = '0x5A4eA3a013D42Cfd1B1609d19f6eA998EeE06D30';

const POOL_MANAGER_ABI = parseAbi(['function getPool(address tokenA, address tokenB, uint32 index) view returns (address pool)']);

const POOL_ABI = parseAbi(['function liquidity() view returns (uint128)', 'function sqrtPriceX96() view returns (uint160)', 'function token0() view returns (address)', 'function token1() view returns (address)']);

const ERC20_ABI = parseAbi(['function allowance(address owner, address spender) view returns (uint256)', 'function balanceOf(address account) view returns (uint256)']);

async function main() {
    const client = createPublicClient({
        chain: sepolia,
        transport: http('https://ethereum-sepolia-rpc.publicnode.com'),
    });

    console.log('Checking Pool for MNA <-> MNB at index 0...');

    try {
        const poolAddress = await client.readContract({
            address: POOL_MANAGER,
            abi: POOL_MANAGER_ABI,
            functionName: 'getPool',
            args: [MNA, MNB, 0],
        });

        console.log(`Pool Address: ${poolAddress}`);

        if (poolAddress === '0x0000000000000000000000000000000000000000') {
            console.error('❌ Pool does not exist! This explains the revert.');
            return;
        }

        const liquidity = await client.readContract({
            address: poolAddress,
            abi: POOL_ABI,
            functionName: 'liquidity',
        });

        const sqrtPriceX96 = await client.readContract({
            address: poolAddress,
            abi: POOL_ABI,
            functionName: 'sqrtPriceX96',
        });

        const token0 = await client.readContract({
            address: poolAddress,
            abi: POOL_ABI,
            functionName: 'token0',
        });

        const token1 = await client.readContract({
            address: poolAddress,
            abi: POOL_ABI,
            functionName: 'token1',
        });

        console.log(`✅ Pool exists.`);
        console.log(`Liquidity: ${liquidity.toString()}`);
        console.log(`SqrtPriceX96: ${sqrtPriceX96.toString()}`);
        console.log(`Token0: ${token0}`);
        console.log(`Token1: ${token1}`);

        if (liquidity === 0n) {
            console.error('❌ Pool exists but has ZERO liquidity. Swap will fail.');
        }
    } catch (error) {
        console.error('Error checking pool:', error);
    }
}

main();
