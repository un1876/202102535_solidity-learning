import hre, { ethers } from "hardhat";

import {expect} from "chai";
import { MyToken } from "../typechain-types";
import {HardhatEthersSigner} from "@nomicfoundation/hardhat-ethers/signers";
import { DECIMALS,MINTING_AMOUNT } from "./constant";


describe("mytoken dploy",()=>{
    let myTokenC:MyToken;
    let signers: HardhatEthersSigner[];
    beforeEach("should deploy", async ()=>{
         signers = await hre.ethers.getSigners();
         myTokenC = await hre.ethers.deployContract("MyToken",[
            "MyToken",
            "MT",
            DECIMALS,
            MINTING_AMOUNT,
        ]);
    });
    describe("Basic state value check",()=>{
        it("should return name",async()=>{
                expect(await myTokenC.name()).equal("MyToken");
            })
        it("should return symbol",async()=>{
                expect(await myTokenC.symbol()).equal("MT");
            })
        it("should return DECIMALS",async()=>{
                expect(await myTokenC.decimals()).equal(DECIMALS);
        })
        it("should return 100 totalSupply",async()=>{
            expect(await myTokenC.totalSupply()).equal(MINTING_AMOUNT*10n**DECIMALS); 
        })
    })

    // 1MT = 1*10^18
    describe("Mint",()=>{
        it("should return initial supply + 1MT balance for signer 0",async()=>{
            const signer0 = signers[0];
            const oneMt = hre.ethers.parseUnits("1", DECIMALS);
            await myTokenC.mint(oneMt, signer0.address)
            expect(await myTokenC.balance0f(signer0.address)).equal(
                MINTING_AMOUNT * 10n ** DECIMALS+oneMt
            );
        })
        // TDD: Test Driven Development
        it("should return or revert when minting infinitly",async()=>{
            const hacker = signers[2];
            const mintingAgainAmount = hre.ethers.parseUnits("10000", DECIMALS);
            await expect(
                myTokenC.connect(hacker).mint(mintingAgainAmount, hacker.address)
            ).to.be.revertedWith("You are not authorized to manage this contract");
        })
    })
    describe("Transfer",()=>{
        it("should have 0.5MT",async()=>{
        const signer0 = signers[0];
        const signer1 = signers[1];
        await expect(
             myTokenC.transfer(ethers.parseUnits("0.5"),signer1.address))
             .to.emit(myTokenC,"Transfer")
             .withArgs(
                signer0.address,
                signer1.address,
                ethers.parseUnits("0.5"));

        expect(await myTokenC.balance0f(signer1)).equal(ethers.parseUnits("0.5"));

        const filter =myTokenC.filters.Transfer(signer0.address);
        const logs =await myTokenC.queryFilter(filter,0,"latest");// require high resource
    })

        it("should be reverted with insufficient balance err",async()=>{
        const signer1 = signers[1];
        await expect(
            myTokenC.transfer(
                ethers.parseUnits((MINTING_AMOUNT+1n).toString()),
                signer1.address
            ),
            signer1.address
        ).to.be.revertedWith("insufficient balance");
    })
    })
    describe("TransferFrom",()=>{
        it("should emit Approval event",async()=>{
            const signer1=signers[1];
            await expect(
                myTokenC.approve(signer1.address,ethers.parseUnits("10"))
            ).to.emit(myTokenC,"Approval").withArgs(signer1.address,ethers.parseUnits("10"));
        })
        it(" should be reverted with insufficient allowance err",async()=>{
            const signer0=signers[0];
            const signer1=signers[1];
            await expect(myTokenC
                .connect(signer1)
                .transferFrom(
                    signer0.address,
                    signer1.address,
                    ethers.parseUnits("1")))
                    .to.be.revertedWith("insufficient allowance");
        })
        it("HW2// should transferFrom 33MT signer0 - > signer1",async()=>{
            const signer0=signers[0];
            const signer1=signers[1];
            await myTokenC.approve(signer1.address,ethers.parseUnits("33"));//approve
            await myTokenC
                .connect(signer1)
                .transferFrom(
                    signer0.address,
                    signer1.address,
                    ethers.parseUnits("33"));//transferFrom
            expect(await myTokenC.balance0f(signer1.address)).equal(ethers.parseUnits("33"))//balance
        })
    })
});
