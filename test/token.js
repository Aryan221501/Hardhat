const {expect}=require("chai")

describe("Token contract", function(){

    it("deployment should assign the total supply of tokens to the owner", async function(){
        
        const[owner]=await ethers.getSigners();
        

        const token=await ethers.getContractFactory("token");
        const hardhatToken=await token.deploy();

        const ownerbalance=await hardhatToken.balanceOf(owner.address);

        expect(await hardhatToken.totalSupply()).to.equal(ownerbalance);
    })

    it("Testing for transferTo from owner address",async function(){

        const [owner,addr1,addr2]=await ethers.getSigners();

        const token=await ethers.getContractFactory("token");
        const depToken=await token.deploy();

        await depToken.transferTo(addr1.address,100);
        expect(await depToken.balanceOf(addr1.address)).to.equal(100);
    })
});