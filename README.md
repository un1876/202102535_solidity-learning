# TinyBank — Kaia Kairos 스테이킹 dApp (과제)

Kaia **Kairos 테스트넷(chainId 1001)** 에 배포한 ERC20 토큰(`MyToken`) + 스테이킹 뱅크(`TinyBank`) 컨트랙트와, 이를 연동한 UI(https://tinybank.vercel.app) 과제입니다.

##  배포된 컨트랙트 (Kairos)

| 컨트랙트 | 주소 | Explorer |
|----------|------|----------|
| **MyToken** | `0x8BF6C118078135d58Ce90BA916a76833216efAa6` | [kaiascan](https://kairos.kaiascan.io/address/0x8BF6C118078135d58Ce90BA916a76833216efAa6#code) ✅ verified |
| **TinyBank** | `0x0fd91A1a48d3a90eF5B2F39eeEc78F97A90e4622` | [kaiascan](https://kairos.kaiascan.io/address/0x0fd91A1a48d3a90eF5B2F39eeEc78F97A90e4622#code) ✅ verified |

배포 시 `MyToken.setManager(TinyBank)` 로 TinyBank이 MyToken의 매니저로 등록되어 보상 민팅이 가능합니다.

## 컨트랙트 구성

- **MyToken.sol** — ERC20 토큰
  - `faucet(amount)` : 누구나 테스트용 MT 발급
  - `mint(amount, to)` : 매니저만 (보상 민팅용)
  - `transfer` / `transferFrom` / `approve` / `balanceOf`
- **TinyBank.sol** — 스테이킹
  - `stake(amount)` / `withdraw(amount)` : 예치·인출 (블록당 보상 정산)
  - `currentReward(addr)` : 현재 쌓인 보상 조회
  - `setRewardPerBlock(amount)` : 매니저만
  - `staked` / `totalStaked`
- **ManagedAccess.sol** — owner/manager 접근제어 (상속)

## 로컬 개발

```bash
npm install
npx hardhat compile
npx hardhat test test/TinyBank.ts
```

### Kairos 배포 / 검증
```bash
# 배포 (개인키는 .env의 PRIVATE_KEY 사용)
npx hardhat ignition deploy ignition/modules/Deploy.ts --network kairos

# 검증
npx hardhat verify --network kairos <MyToken주소> "MyToken" "MT" 18 100
npx hardhat verify --network kairos <TinyBank주소> <MyToken주소>
```

`.env` (커밋 제외):
```
PRIVATE_KEY=0x<배포지갑 개인키>
```

## UI 사용 (https://tinybank.vercel.app)

1. TinyBank 주소 입력 → **Apply**
2. MetaMask **Connect** (네트워크: Kairos / RPC `https://public-en-kairos.node.kaia.io` / ChainID 1001)
3. **Faucet** → 100 MT 발급
4. **Stake** (approve + stake, 승인 2회)
5. **Staked Amount / Reward** 확인

### 동작 확인 (데모)

Faucet(200 MT) → Stake(100 MT) → Reward 확인까지 정상 동작한 화면:

![TinyBank 스테이킹 동작](docs/demo.png)

## 테스트 결과

`npx hardhat test test/TinyBank.ts`:

```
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
      ✔ Should revert when changing rewardPerBlock by hacker

  6 passing
```
