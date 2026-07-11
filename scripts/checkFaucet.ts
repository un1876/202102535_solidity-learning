import hre from "hardhat";

async function main() {
  const addr = "0x8BF6C118078135d58Ce90BA916a76833216efAa6";
  const myToken = await hre.ethers.getContractAt("MyToken", addr);
  const [signer] = await hre.ethers.getSigners();

  console.log("MyToken:", addr);
  console.log("name/symbol/decimals:", await myToken.name(), await myToken.symbol(), (await myToken.decimals()).toString());
  console.log("caller:", signer.address);
  console.log("balanceOf(caller):", (await myToken.balanceOf(signer.address)).toString());

  const amount = hre.ethers.parseUnits("100", 18);
  // gas-free simulation of faucet
  await myToken.faucet.staticCall(amount);
  console.log("✅ faucet(100 MT) staticCall OK — 컨트랙트 함수 정상 (revert 안 함)");
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
