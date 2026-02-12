const {ethers}=require("hardhat");
const{assert,expect}=require("chai");

describe("SimpleStorage Contract",function(){

    let simpleStorage, s1;
    beforeEach(async function(){
        simpleStorage= await ethers.getContractFactory("SimpleStorage");
        s1=await simpleStorage.deploy();
    })

    it("Initial favorite number should be 0",async function(){
        const favNum=await s1.retrieve();
        assert.equal(favNum,0);
    });

    it("Store() should update favorite num",async function(){
        const num=42;
        const storeTx=await s1.store(num);
        await storeTx.wait();
        
        const favNum=await s1.retrieve();
        assert.equal(favNum,42);
    })

    it("addPerson() should add person and update mapping",async function(){
        const addperTx=await s1.addPerson('Alice',30);
        await addperTx.wait();

        const favNum=await s1.nameToFavoriteNumber('Alice');
        assert.equal(favNum,30);
    })
})