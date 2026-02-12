const hre = require("hardhat");

async function main() {
    // Get the network name to confirm deployment target
    const network = hre.network.name;
    console.log(`Deploying to network: ${network}`);

    const simpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
    
    const s1 = await simpleStorage.deploy();
    await s1.waitForDeployment();

    const address = await s1.getAddress();
    console.log("Contract Address: ", address);

    // Wait for multiple block confirmations on testnet to ensure transaction finality
    

    // Verify contract on Etherscan if not on localhost/hardhat network
    if (network !== "hardhat" && network !== "localhost" && process.env.ETHERSCAN_API_KEY) {
        console.log("Verifying contract on Etherscan...");
        console.log("Waiting for block confirmations...");
        await s1.deploymentTransaction().wait(2); // Wait for 2 confirmations for security
        await verify(address, []);
    }

    const storeTx = await s1.store(425);
    await storeTx.wait();

    const retrieveTx = await s1.retrieve();
    console.log("Stored Value: ", retrieveTx.toString());

    const addPersonTx = await s1.addPerson("Alice", 30);
    await addPersonTx.wait();

    const aliceNum = await s1.nameToFavoriteNumber("Alice");
    console.log("Alice's Favorite Number: ", aliceNum.toString());   

    const addPersonTx2 = await s1.addPerson("Max", 1111);
    await addPersonTx2.wait();

    const maxNum = await s1.nameToFavoriteNumber('Max');
    console.log("Max's Favorite Number: ", maxNum.toString());
}

// Function to verify contract on Etherscan - required for testnet deployments
async function verify(contractAddress, args) {
    try {
        await hre.run("verify:verify", {
            address: contractAddress,
            constructorArguments: args,
        });
        console.log("Contract verified successfully!");
    } catch (error) {
        if (error.message.toLowerCase().includes("already verified")) {
            console.log("Contract already verified!");
        } else {
            console.log("Verification failed:", error);
        }
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.log(error);
        process.exit(1);
    });