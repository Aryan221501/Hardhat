const hre=require("hardhat");

async function main(){
    const [owner, addr1,addr2,addr3,addr4]=await hre.ethers.getSigners();
    
    const ERC1155_Contract=await hre.ethers.getContractFactory("SimpleERC1155")
    
    const erc1155=await ERC1155_Contract.deploy();
    await erc1155.waitForDeployment();

    const contractAddress=await erc1155.getAddress();
    

    console.log("Deployers address: ",owner.address);
    console.log("Contract Address: ",contractAddress);


    //MInting Tokens

    //const mintTx=await erc1155.mint(owner.address,0,10000000);
    //await mintTx.wait();
    const mintTx1=await erc1155.mint(addr1.address,1,1000);
    await mintTx1.wait();
    
    const mintTx2=await erc1155.mint(addr1.address,2,500);
    await mintTx2.wait();

    const mintTx3=await erc1155.mint(addr2.address,3,2000);
    await mintTx3.wait();

    const mintTx4=await erc1155.mint(addr3.address,2,500);
    await mintTx4.wait();

    const mintTx5=await erc1155.mint(addr4.address,5,1);
    await mintTx5.wait();


    //Checking individual address balance

    console.log("Balance of addr1 for token id 1: ",(await erc1155.balanceOf(addr1.address,1)).toString());
    console.log("Balance of addr1 for token id 2: ",(await erc1155.balanceOf(addr1.address,2)).toString());
    console.log("Balance of addr2 for token id 3: ",(await erc1155.balanceOf(addr2.address,3)).toString());
    console.log("Balance of addr3 for token id 2: ",(await erc1155.balanceOf(addr3.address,2)).toString());
    console.log("Balance of addr4 for token id 5: ",(await erc1155.balanceOf(addr4.address,5)).toString());

    
    // Batch balance check

    const batchBalance=await erc1155.balanceOfBatch([addr1.address,addr2.address,addr3.address,addr4.address],[1,3,2,5]);
    console.log("Batch Balace :-\n");
    batchBalance.map((balance, index)=>{
        console.log(`Balance at Address${index+1}: `,balance.toString());
    });


    // single token Transfer
    console.log("\nSingle Token transfer from address1 to address2:-\n");
    const transTx1=await erc1155.connect(addr1).safeTransferFrom(addr1.address,addr2.address,2,200,"0x");
    await transTx1.wait();

    console.log("Balance of addr1 for token id 2: ",(await erc1155.balanceOf(addr1.address,2)).toString());
    console.log("Balance of addr2 for token id 2: ",(await erc1155.balanceOf(addr2.address,2)).toString());
    
    //BAtch Token Transfer
    const batchTransferTx=await erc1155.connect(addr2).safeBatchTransferFrom(addr2.address,addr3.address,[2,3],[100,1000],"0x");
    await batchTransferTx.wait();

    console.log("\nBatch Token transfer from address2 to address3:-\n");
    console.log("Balance of addr2 for token id 2: ",(await erc1155.balanceOf(addr2.address,2)).toString());
    console.log("Balance of addr2 for token id 3: ",(await erc1155.balanceOf(addr2.address,3)).toString());

    //Set approval for all

    const approvalTx=await erc1155.connect(addr3).setApprovalForAll(addr4.address,true);
    await approvalTx.wait();

    //checking approval status

    const isApproved=await erc1155.isApprovedForAll(addr3.address,addr4.address);
    console.log("Approval status for operator address4 for address3 is: ", isApproved);

    //Operator single transfer  (operator->addr4 for addr3 tokens)
    const oprTransferTx1=await erc1155.connect(addr4).safeTransferFrom(addr3.address,addr1.address,2,50,"0x");
    await oprTransferTx1.wait();

    //operator Batch Transfer

    const oprBatchTransferTx=await erc1155.connect(addr4).safeBatchTransferFrom(addr3.address,addr4.address,[2,3],[50,500],"0x");
    await oprBatchTransferTx.wait();

    //checking balance of all accounts for every token they hold now:-

    console.log("\nFinal Balances:-\n");
    console.log("Balance of addr1 for token id 1: ",(await erc1155.balanceOf(addr1.address,1)).toString());
    console.log("Balance of addr1 for token id 2: ",(await erc1155.balanceOf(addr1.address,2)).toString());
    console.log("Balance of addr2 for token id 2: ",(await erc1155.balanceOf(addr2.address,2)).toString());
    console.log("Balance of addr2 for token id 3: ",(await erc1155.balanceOf(addr2.address,3)).toString());
    console.log("Balance of addr3 for token id 2: ",(await erc1155.balanceOf(addr3.address,2)).toString());
    console.log("Balance of addr3 for token id 3: ",(await erc1155.balanceOf(addr3.address,3)).toString());
    console.log("Balance of addr4 for token id 2: ",(await erc1155.balanceOf(addr4.address,2)).toString());
    console.log("Balance of addr4 for token id 3: ",(await erc1155.balanceOf(addr4.address,3)).toString());
    console.log("Balance of addr4 for token id 5: ",(await erc1155.balanceOf(addr4.address,5)).toString());



}


main()
.then(()=>process.exit(0))
.catch((error)=>{
    console.log(error);
    process.exit(1);
});