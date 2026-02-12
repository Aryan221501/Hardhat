const {expect}=require('chai');
const{ethers}=require('hardhat');

describe("simpleStorage Contract",function(){

    it("Deployment should assign the favorite number to zero",async function(){

        const simpleStorage=await ethers.getContractFactory('SimpleStorage');
        const s1=await simpleStorage.deploy();

        const favNum=await s1.retrieve();

        expect(favNum).to.equal(0);
    });

    it("Check for store function", async function(){

        const simpleStorage=await ethers.getContractFactory("SimpleStorage");
        const s1=await simpleStorage.deploy();

        const storeTx=await s1.store(425);

        expect(await s1.retrieve()).to.equal(425);
    })

    it("Check for addPerson function",async function(){

        const simpleStorage=await ethers.getContractFactory("SimpleStorage");
        const s1=await simpleStorage.deploy();

        const addPersonTx=await s1.addPerson("John",123);

        expect(await s1.nameToFavoriteNumber("John")).to.equal(123);
    })
})