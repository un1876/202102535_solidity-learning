-HW2 과제 제출

## Test Result

`npx hardhat test` 실행 결과 (2026-07-01):

```
  mytoken dploy
    ✔ should return 1MT balance for signer 0
    Basic state value check
      ✔ should return name
      ✔ should return symbol
      ✔ should return decimals
      ✔ should return 100 totalSupply
    Transfer
500000000000000000n
1
0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
0x70997970C51812dc3A010C7d01b50e0d17dc79C8
500000000000000000n
      ✔ should have 0.5MT
      ✔ should be reverted with insufficient balance err
    TransferFrom
      ✔ should emit Approval event
      ✔  should be reverted with insufficient allowance err
      ✔ HW2// should transferFrom 33MT signer0 - > signer1


  10 passing (330ms)
```
