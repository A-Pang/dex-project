
import { createPublicClient, http, parseAbi } from 'viem';
import { sepolia } from 'viem/chains';

// Configuration
const USER_ADDRESS = '0x47001E2b972b1369327EAacEC8384e66f747cd9d';
const MNA_ADDRESS = '0x4798388e3adE569570Df626040F07DF71135C48E';
const SWAP_ROUTER = '0xD2c220143F5784b3bD84ae12747d97C8A36CeCB2';
const USER_DEADLINE = 1768715909n;

const ERC20_ABI = parseAbi([
  'function balanceOf(address account) view returns (uint256)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)'
]);

async function main() {
  const client = createPublicClient({
    chain: sepolia,
    transport: http('https://ethereum-sepolia-rpc.publicnode.com'),
  });

  console.log('--- Debugging User Transaction ---');
  console.log(`User: ${USER_ADDRESS}`);
  console.log(`Token: ${MNA_ADDRESS}`);
  console.log(`Router: ${SWAP_ROUTER}`);

  // 1. Check Block Timestamp
  const block = await client.getBlock();
  const currentTimestamp = block.timestamp;
  console.log(`\n1. Time Check:`);
  console.log(`Current Block Timestamp: ${currentTimestamp}`);
  console.log(`User Deadline:         ${USER_DEADLINE}`);
  
  if (currentTimestamp > USER_DEADLINE) {
    console.error(`❌ DEADLINE EXPIRED! The transaction failed because the deadline passed.`);
    console.error(`Diff: ${currentTimestamp - USER_DEADLINE} seconds ago.`);
  } else {
    console.log(`✅ Deadline is valid (expires in ${USER_DEADLINE - currentTimestamp} seconds).`);
  }

  // 2. Check Balance
  const balance = await client.readContract({
    address: MNA_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [USER_ADDRESS],
  });
  console.log(`\n2. Balance Check:`);
  console.log(`User Balance: ${balance.toString()} (Raw)`);
  if (balance === 0n) {
    console.error(`❌ User has 0 MNA! Cannot swap.`);
  } else {
    console.log(`✅ User has balance.`);
  }

  // 3. Check Allowance
  const allowance = await client.readContract({
    address: MNA_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: [USER_ADDRESS, SWAP_ROUTER],
  });
  console.log(`\n3. Allowance Check:`);
  console.log(`Allowance (User -> Router): ${allowance.toString()} (Raw)`);
  
  const amountToSwap = 1000000000000000000n; // 1 MNA
  if (allowance < amountToSwap) {
    console.error(`❌ INSUFFICIENT ALLOWANCE!`);
    console.error(`User wants to swap: ${amountToSwap}`);
    console.error(`But only approved:  ${allowance}`);
    console.error(`Solution: You must Approve SwapRouter to spend MNA.`);
  } else {
    console.log(`✅ Allowance is sufficient.`);
  }
}

main().catch(console.error);
