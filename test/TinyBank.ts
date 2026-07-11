import hre from "hardhat";
import {expect} from "chai";
import { DECIMALS,MINTING_AMOUNT } from "./constant";
import { MyToken, TinyBank } from "../typechain-types";
import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
describe("TinyBank",()=>{
    let signers: HardhatEthersSigner[];
    let myTokenC: MyToken;
    let tinyBankC : TinyBank;
    beforeEach(async()=>{
        signers = await hre.ethers.getSigners();
        myTokenC = await hre.ethers.deployContract("MyToken",[
            "MyToken",
            "MT",
            DECIMALS,
            MINTING_AMOUNT,
        ]);
        tinyBankC = await hre.ethers.deployContract("TinyBank",[
            await myTokenC.getAddress(),
            [signers[1].address, signers[2].address, signers[3].address],
        ]);
        await myTokenC.setManager(tinyBankC.getAddress())
    })
    describe("Initialized state check",()=>{
        it("should retrun totalStaked 0",async ()=>{
            expect (await tinyBankC.totalstaked()).equal(0);
        })
        it ("should return staked 0 amount of signer0",async ()=>{
            const signer0 = signers[0]
            expect(await tinyBankC.staked(signer0.address)).equal(0);
        })

    })
    describe("Staking",async()=>{
        it("should return staked amount",async()=>{
            const signer0 = signers[0];
            const stakingAmount = hre.ethers.parseUnits("50",DECIMALS);
            await myTokenC.approve(await tinyBankC.getAddress(),stakingAmount);
            await expect(tinyBankC.stake(stakingAmount))
                .to.emit(tinyBankC, "Staked")
                .withArgs(signer0.address, stakingAmount);
            expect(await tinyBankC.staked(signer0.address)).equal(stakingAmount);
            expect(await tinyBankC.totalstaked()).equal(stakingAmount);
            expect(await myTokenC.balance0f(tinyBankC)).equal(
                await tinyBankC.totalstaked()
            );
        });
    })
    describe("Withdraw",()=>{
        it("should return 0 staked after withdrawing total token",async()=>{
            const signer0 = signers[0];
            const stakingAmount = hre.ethers.parseUnits("50",DECIMALS);
            await myTokenC.approve(await tinyBankC.getAddress(),stakingAmount);
            await tinyBankC.stake(stakingAmount);
            await expect(tinyBankC.withdraw(stakingAmount))
                .to.emit(tinyBankC, "Withdraw")
                .withArgs(stakingAmount, signer0.address);
            expect(await tinyBankC.staked(signer0.address)).equal(0);
        });
    })
    describe("reward",()=>{
        it("should reward 1MT every blocks",async()=>{
            const signer0 = signers[0];
            const stakingAmount = hre.ethers.parseUnits("50",DECIMALS);
            await myTokenC.approve(await tinyBankC.getAddress(),stakingAmount);
            await tinyBankC.stake(stakingAmount);

            const BLOCKS = 5n;
            const transferAmount = hre.ethers.parseUnits("1",DECIMALS);
            for (var i = 0; i < BLOCKS; i++) {
                await myTokenC.transfer(transferAmount, signer0.address);
            }

            await tinyBankC.withdraw(stakingAmount);
            expect(await myTokenC.balance0f(signer0.address)).equal(
                hre.ethers.parseUnits((BLOCKS + MINTING_AMOUNT + 1n).toString())
            );
        });
    })
    describe("setRewardPerBlock (onlyAllConfirmed)",()=>{
        it("should revert when caller is not a manager",async()=>{
            const notManager = signers[9];
            await expect(
                tinyBankC.connect(notManager).confirm()
            ).to.be.revertedWith("You are not a manager");
        });
        it("should revert when not all managers confirmed",async()=>{
            const [, m1, m2] = signers;
            await tinyBankC.connect(m1).confirm();
            await tinyBankC.connect(m2).confirm();
            await expect(
                tinyBankC.setRewardPerBlock(hre.ethers.parseUnits("2"))
            ).to.be.revertedWith("Not all confirmed yet");
        });
        it("should set rewardPerBlock when all managers confirmed",async()=>{
            const [, m1, m2, m3] = signers;
            await tinyBankC.connect(m1).confirm();
            await tinyBankC.connect(m2).confirm();
            await tinyBankC.connect(m3).confirm();
            const newReward = hre.ethers.parseUnits("2");
            await tinyBankC.setRewardPerBlock(newReward);
            expect(await tinyBankC.rewardPerBlock()).equal(newReward);
        });
    })
})