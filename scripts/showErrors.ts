import hre from "hardhat";

async function main() {
    const signers = await hre.ethers.getSigners();
    const [owner, m1, m2, m3, hacker] = signers;

    // 배포
    const myTokenC = await hre.ethers.deployContract("MyToken", [
        "MyToken",
        "MT",
        18n,
        100n,
    ]);
    const tinyBankC = await hre.ethers.deployContract("TinyBank", [
        await myTokenC.getAddress(),
        [m1.address, m2.address, m3.address],
    ]);

    console.log("=== 과제 조건 에러 메시지 확인 ===\n");

    // ① manager가 아닌 주소가 confirm 시도
    try {
        await tinyBankC.connect(hacker).confirm();
        console.log("① [실패] revert되지 않음");
    } catch (e: any) {
        console.log("① 비-manager confirm() 시도 →", e.shortMessage ?? e.message);
    }

    // ② 전원 confirm 전에 setRewardPerBlock 시도 (2/3만 confirm)
    await tinyBankC.connect(m1).confirm();
    await tinyBankC.connect(m2).confirm();
    try {
        await tinyBankC.setRewardPerBlock(hre.ethers.parseUnits("2"));
        console.log("② [실패] revert되지 않음");
    } catch (e: any) {
        console.log("② 전원 confirm 전 setRewardPerBlock() →", e.shortMessage ?? e.message);
    }

    // ③ 전원 confirm 후 정상 동작
    await tinyBankC.connect(m3).confirm();
    await tinyBankC.setRewardPerBlock(hre.ethers.parseUnits("2"));
    console.log(
        "③ 전원 confirm 후 setRewardPerBlock() → 성공, rewardPerBlock =",
        (await tinyBankC.rewardPerBlock()).toString()
    );
}

main().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
