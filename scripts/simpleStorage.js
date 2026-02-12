const hre=require("hardhat");

async function main(){

    const network = hre.network.name;
    console.log(`Deploying to network: ${network}`);

    const simpleStorage=await hre.ethers.getContractFactory("SimpleStorage");
    
    const s1=await simpleStorage.deploy();
    await s1.waitForDeployment();

    const address=await s1.getAddress();
    console.log("Contract Address: ",address);
    const storeTx=await s1.store(425)
    await storeTx.wait();

    const retrieveTx=await s1.retrieve();
    //await retrieveTx.wait();   
    console.log("Stored Value: ",retrieveTx.toString());

    const addPersonTx=await s1.addPerson("Alice", 30);
    await addPersonTx.wait();

    const aliceNUm=await s1.nameToFavoriteNumber("Alice");
    console.log("Alice's Favorite Number: ",aliceNUm.toString());   


    const addPersonTx2=await s1.addPerson("Max",1111);
    await addPersonTx2.wait();

    const maxNUm=await s1.nameToFavoriteNumber('Max');
    console.log("Max's Favorite Number: ",maxNUm.toString())
}

main()
.then(()=>process.exit(0))
.catch((error)=>{
    console.log(error);
    process.exit(1);
})