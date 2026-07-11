// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract MultiManagedAccess {
    uint constant MANAGER_NUMBERS = 3;
    uint immutable BACKUP_MANAGER_NUMBERS;

    address public owner;
    address[MANAGER_NUMBERS] public managers;
    bool[MANAGER_NUMBERS] public confirmed;
    // mappint(uint256 => bool[MANAGER_NUMBERS]) public confirmedRq;

    // manager0 --> confirmed0
    // mangaer1 --> confirmed1
    // ...


    constructor(address _owner, address[MANAGER_NUMBERS] memory _managers) {
        owner = _owner;
        for (uint i = 0; i < MANAGER_NUMBERS; i++) {
            managers[i] = _managers[i];
        }
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "You are not authorized");
        _;
    }
    function reset() internal {
        for(uint i=0;i<MANAGER_NUMBERS;i++){
            confirmed[i]=false;
        }
    }

    modifier onlyManager() {
        bool isManager = false;
        for (uint i = 0; i < MANAGER_NUMBERS; i++) {
            if (managers[i] == msg.sender) {
                isManager = true;
                break;
            }
        }
        require(isManager, "You are not a manager");
        _;
    }



    function allConfirmed() internal view returns (bool) {
        for (uint i = 0; i < MANAGER_NUMBERS; i++) {
            if (!confirmed[i]) {
                return false;}
        }
        return true;
    }

    modifier onlyAllConfirmed() {
        require(allConfirmed(), "Not all confirmed yet");
        _;
        reset();
    }
    
    function confirm() external onlyManager {
        bool found = false;
        for (uint i = 0; i < MANAGER_NUMBERS; i++) {
            if (managers[i] == msg.sender) {
                found = true;
                confirmed[i] = true;
                break;
            }
        }
        require(found, "you ar not one of managers");
    }
}