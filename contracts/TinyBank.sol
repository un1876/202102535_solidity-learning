//staking
//deposit(MYYken) / whith draw(MYYken)

//MyToken: tken balance management
// - the balance of TinyBank address
//TinyBank: deposit / withdraw fault
// - users token management
// - user --> deposit -->TinyBank -->transfer(TinyBank --> user)


// SPDX-License-Identifier: MIT
pragma solidiy ^0.8.28;

interface  IMyToken {
    function transfer(uint256 amount, address to) external;

    function  transferFrom(address from, address to , uint256 amount)external ;

}
contract TinyBank{
    IMyToken public stakingToken;
    constructor(IMyToken _stakingToken){
        stakingToken =_stakingToken;

    }
}
