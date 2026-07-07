import hre from "hardhat";
import {expect} from "chai";
import { DECIMALS,MINTING_AMOUNT } from "./constant";
import { MyToken, TinyBank } from "../typechain-types";
describe("TinyBank",()=>{
    let myTokenC: MyToken;
    let tinyBankC : TinyBank;
    beforeEach(async()=>{
        myTokenC = await hre.ethers.deployContract("MyToken",[
            "MyToken",
            "MT",
            DECIMALS,
            MINTING_AMOUNT,
        ]);
        tinyBankC = await hre.ethers.deployContract("TinyBank",[
            await myTokenC.getAddress()
        ]);
    })
    describe("Initialized state check",()=>{
        it("should retrun totalStaked 0",async ()=>{
            expect (await tinyBankC.totalstaked()).equal(0);
        })
    })
})