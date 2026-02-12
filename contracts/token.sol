//SPDX-License-Identifier: MIT
pragma solidity ^0.8.10;

contract token{
    string public name="Hardhat Token";
    string public symbol="HHT";
    uint public totalSupply=10000;
    address public owner;
    
    mapping(address=>uint) balances;

    constructor(){
        balances[msg.sender]=totalSupply;
        owner=msg.sender;
    }

    function transferTo(address to, uint amount)public{
        require(balances[msg.sender]>=amount,"Insufficient balance for the transaction");
        balances[msg.sender]-=amount;
        balances[to]+=amount;
    }

    function balanceOf(address account)public view returns(uint){
        return balances[account];
    }


}