import * from "ethers";

const targetAddress = '0xABC'.toLowerCase();

const transactions = [
  { to: '0xabc', status: 'success', value: '0x16345785d8a0000' }, // 0.1 ETH
  { to: '0xdef', status: 'success', value: '0xde0b6b3a7640000' }, // 1 ETH
  { to: '0xAbC', status: 'failed', value: '0x6f05b59d3b20000' },  // 0.5 ETH (Failed)
  { to: '0xabc', status: 'success', value: '0x56bc75e2d63100000' } // 100 ETH
];


function calculateTotalReceived(txs: any[], target: string): string {
  // extract each value of txs, where to.toLowerCase() == target && status == success
  // local variable sum: BigInt
  // sum += BigInt(txs[target].value)
  // return sum.toString()
}