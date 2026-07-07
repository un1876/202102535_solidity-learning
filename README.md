-HW3 과제 제출

## Test Result

`npx hardhat test` 실행 결과 (2026-07-07):

```
  mytoken dploy
    Basic state value check
      ✔ should return name
      ✔ should return symbol
      ✔ should return DECIMALS
      ✔ should return 100 totalSupply
    Mint
      ✔ should return 1MT balance for signer 0
      ✔ should return or revert when minting infinitly
    Transfer
      ✔ should have 0.5MT
      ✔ should be reverted with insufficient balance err
    TransferFrom
      ✔ should emit Approval event
      ✔  should be reverted with insufficient allowance err
      ✔ HW2// should transferFrom 33MT signer0 - > signer1

  TinyBank
    Initialized state check
      ✔ should retrun totalStaked 0
      ✔ should return staked 0 amount of signer0
    Staking
      ✔ should return staked amount
    Withdraw
      ✔ should return 0 staked after withdrawing total token
    reward
      ✔ should reward 1MT every blocks
    setRewardPerBlock (onlyAllConfirmed)
      ✔ should revert when caller is not a manager
      ✔ should revert when not all managers confirmed
      ✔ should set rewardPerBlock when all managers confirmed


  19 passing (472ms)

```
