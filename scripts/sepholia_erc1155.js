const hre = require("hardhat");

async function main() {
    console.log("===========================================");
    console.log(`🚀 Deploying to ${hre.network.name.toUpperCase()}`);
    console.log("===========================================\n");

    const [owner, addr1, addr2, addr3, addr4] = await hre.ethers.getSigners();
    
    console.log("Deploying with account:", owner.address);
    
    // Check balance before deployment
    const balance = await hre.ethers.provider.getBalance(owner.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");
    
    if (hre.network.name === "sepolia" && parseFloat(hre.ethers.formatEther(balance)) < 0.01) {
        console.log("\n⚠️  WARNING: Low balance! Get testnet ETH from faucet.");
        console.log("Faucet: https://sepoliafaucet.com/\n");
    }

    const ERC1155_Contract = await hre.ethers.getContractFactory("SimpleERC1155");
    
    console.log("\n⏳ Deploying SimpleERC1155 contract...");
    const erc1155 = await ERC1155_Contract.deploy();
    await erc1155.waitForDeployment();

    const contractAddress = await erc1155.getAddress();

    console.log("\n✅ Contract Deployed Successfully!");
    console.log("Deployer's address:", owner.address);
    console.log("Contract Address:", contractAddress);
    console.log("Network:", hre.network.name);

    // Add Etherscan link for testnet
    if (hre.network.name === "sepolia") {
        console.log("\n🔗 View on Sepolia Etherscan:");
        console.log(`https://sepolia.etherscan.io/address/${contractAddress}`);
        
        // Wait for block confirmations on testnet (important!)
        console.log("\n⏳ Waiting for 5 block confirmations...");
        await erc1155.deploymentTransaction().wait(5);
        console.log("✅ Confirmed!\n");
    }

    // ===== MINTING TOKENS =====
    console.log("===========================================");
    console.log("🪙 MINTING TOKENS");
    console.log("===========================================\n");

    console.log("Minting 1000 tokens of ID 1 to addr1...");
    const mintTx1 = await erc1155.mint(addr1.address, 1, 1000);
    await mintTx1.wait();
    if (hre.network.name === "sepolia") {
        console.log(`✅ Minted! Tx: https://sepolia.etherscan.io/tx/${mintTx1.hash}`);
    } else {
        console.log("✅ Minted!");
    }
    
    console.log("\nMinting 500 tokens of ID 2 to addr1...");
    const mintTx2 = await erc1155.mint(addr1.address, 2, 500);
    await mintTx2.wait();
    if (hre.network.name === "sepolia") {
        console.log(`✅ Minted! Tx: https://sepolia.etherscan.io/tx/${mintTx2.hash}`);
    } else {
        console.log("✅ Minted!");
    }

    console.log("\nMinting 2000 tokens of ID 3 to addr2...");
    const mintTx3 = await erc1155.mint(addr2.address, 3, 2000);
    await mintTx3.wait();
    if (hre.network.name === "sepolia") {
        console.log(`✅ Minted! Tx: https://sepolia.etherscan.io/tx/${mintTx3.hash}`);
    } else {
        console.log("✅ Minted!");
    }

    console.log("\nMinting 500 tokens of ID 2 to addr3...");
    const mintTx4 = await erc1155.mint(addr3.address, 2, 500);
    await mintTx4.wait();
    if (hre.network.name === "sepolia") {
        console.log(`✅ Minted! Tx: https://sepolia.etherscan.io/tx/${mintTx4.hash}`);
    } else {
        console.log("✅ Minted!");
    }

    console.log("\nMinting 1 token of ID 5 to addr4...");
    const mintTx5 = await erc1155.mint(addr4.address, 5, 1);
    await mintTx5.wait();
    if (hre.network.name === "sepolia") {
        console.log(`✅ Minted! Tx: https://sepolia.etherscan.io/tx/${mintTx5.hash}`);
    } else {
        console.log("✅ Minted!");
    }

    // ===== CHECKING INDIVIDUAL BALANCES =====
    console.log("\n===========================================");
    console.log("💰 CHECKING INITIAL BALANCES");
    console.log("===========================================\n");

    console.log("Balance of addr1 for token id 1:", (await erc1155.balanceOf(addr1.address, 1)).toString());
    console.log("Balance of addr1 for token id 2:", (await erc1155.balanceOf(addr1.address, 2)).toString());
    console.log("Balance of addr2 for token id 3:", (await erc1155.balanceOf(addr2.address, 3)).toString());
    console.log("Balance of addr3 for token id 2:", (await erc1155.balanceOf(addr3.address, 2)).toString());
    console.log("Balance of addr4 for token id 5:", (await erc1155.balanceOf(addr4.address, 5)).toString());

    // ===== BATCH BALANCE CHECK =====
    console.log("\n===========================================");
    console.log("📊 BATCH BALANCE CHECK");
    console.log("===========================================\n");

    const batchBalance = await erc1155.balanceOfBatch(
        [addr1.address, addr2.address, addr3.address, addr4.address],
        [1, 3, 2, 5]
    );
    console.log("Batch Balance:");
    batchBalance.map((balance, index) => {
        console.log(`  Address ${index + 1}: ${balance.toString()}`);
    });

    // ===== SINGLE TOKEN TRANSFER =====
    console.log("\n===========================================");
    console.log("🔄 SINGLE TOKEN TRANSFER");
    console.log("===========================================\n");
    console.log("Transferring 200 tokens of ID 2 from addr1 to addr2...");
    
    const transTx1 = await erc1155.connect(addr1).safeTransferFrom(addr1.address, addr2.address, 2, 200, "0x");
    await transTx1.wait();
    
    if (hre.network.name === "sepolia") {
        console.log(`✅ Transfer complete! Tx: https://sepolia.etherscan.io/tx/${transTx1.hash}`);
    } else {
        console.log("✅ Transfer complete!");
    }

    console.log("\nBalances after single transfer:");
    console.log("Balance of addr1 for token id 2:", (await erc1155.balanceOf(addr1.address, 2)).toString());
    console.log("Balance of addr2 for token id 2:", (await erc1155.balanceOf(addr2.address, 2)).toString());
    
    // ===== BATCH TOKEN TRANSFER =====
    console.log("\n===========================================");
    console.log("🔄 BATCH TOKEN TRANSFER");
    console.log("===========================================\n");
    console.log("Batch transferring from addr2 to addr3:");
    console.log("  Token ID 2: 100 tokens");
    console.log("  Token ID 3: 1000 tokens");
    
    const batchTransferTx = await erc1155.connect(addr2).safeBatchTransferFrom(addr2.address, addr3.address, [2, 3], [100, 1000], "0x");
    await batchTransferTx.wait();
    
    if (hre.network.name === "sepolia") {
        console.log(`✅ Batch transfer complete! Tx: https://sepolia.etherscan.io/tx/${batchTransferTx.hash}`);
    } else {
        console.log("✅ Batch transfer complete!");
    }

    console.log("\nBalances after batch transfer:");
    console.log("Balance of addr2 for token id 2:", (await erc1155.balanceOf(addr2.address, 2)).toString());
    console.log("Balance of addr2 for token id 3:", (await erc1155.balanceOf(addr2.address, 3)).toString());

    // ===== SET APPROVAL FOR ALL =====
    console.log("\n===========================================");
    console.log("✅ SET APPROVAL FOR ALL");
    console.log("===========================================\n");

    console.log("Addr3 granting approval to addr4...");
    const approvalTx = await erc1155.connect(addr3).setApprovalForAll(addr4.address, true);
    await approvalTx.wait();
    
    if (hre.network.name === "sepolia") {
        console.log(`✅ Approval granted! Tx: https://sepolia.etherscan.io/tx/${approvalTx.hash}`);
    } else {
        console.log("✅ Approval granted!");
    }

    // ===== CHECKING APPROVAL STATUS =====
    const isApproved = await erc1155.isApprovedForAll(addr3.address, addr4.address);
    console.log("\nApproval status for operator addr4 for addr3:", isApproved);

    // ===== OPERATOR SINGLE TRANSFER =====
    console.log("\n===========================================");
    console.log("👤 OPERATOR SINGLE TRANSFER");
    console.log("===========================================\n");
    console.log("Addr4 (operator) transferring 50 tokens of ID 2 from addr3 to addr1...");
    
    const oprTransferTx1 = await erc1155.connect(addr4).safeTransferFrom(addr3.address, addr1.address, 2, 50, "0x");
    await oprTransferTx1.wait();
    
    if (hre.network.name === "sepolia") {
        console.log(`✅ Operator transfer complete! Tx: https://sepolia.etherscan.io/tx/${oprTransferTx1.hash}`);
    } else {
        console.log("✅ Operator transfer complete!");
    }

    // ===== OPERATOR BATCH TRANSFER =====
    console.log("\n===========================================");
    console.log("👤 OPERATOR BATCH TRANSFER");
    console.log("===========================================\n");
    console.log("Addr4 (operator) batch transferring from addr3 to addr4:");
    console.log("  Token ID 2: 50 tokens");
    console.log("  Token ID 3: 500 tokens");

    const oprBatchTransferTx = await erc1155.connect(addr4).safeBatchTransferFrom(addr3.address, addr4.address, [2, 3], [50, 500], "0x");
    await oprBatchTransferTx.wait();
    
    if (hre.network.name === "sepolia") {
        console.log(`✅ Operator batch transfer complete! Tx: https://sepolia.etherscan.io/tx/${oprBatchTransferTx.hash}`);
    } else {
        console.log("✅ Operator batch transfer complete!");
    }

    // ===== CHECKING FINAL BALANCES =====
    console.log("\n===========================================");
    console.log("📈 FINAL BALANCES");
    console.log("===========================================\n");

    console.log("Addr1:");
    console.log("  Token ID 1:", (await erc1155.balanceOf(addr1.address, 1)).toString());
    console.log("  Token ID 2:", (await erc1155.balanceOf(addr1.address, 2)).toString());
    
    console.log("\nAddr2:");
    console.log("  Token ID 2:", (await erc1155.balanceOf(addr2.address, 2)).toString());
    console.log("  Token ID 3:", (await erc1155.balanceOf(addr2.address, 3)).toString());
    
    console.log("\nAddr3:");
    console.log("  Token ID 2:", (await erc1155.balanceOf(addr3.address, 2)).toString());
    console.log("  Token ID 3:", (await erc1155.balanceOf(addr3.address, 3)).toString());
    
    console.log("\nAddr4:");
    console.log("  Token ID 2:", (await erc1155.balanceOf(addr4.address, 2)).toString());
    console.log("  Token ID 3:", (await erc1155.balanceOf(addr4.address, 3)).toString());
    console.log("  Token ID 5:", (await erc1155.balanceOf(addr4.address, 5)).toString());

    // ===== DEPLOYMENT SUMMARY =====
    console.log("\n===========================================");
    console.log("🎉 DEPLOYMENT & TESTING COMPLETE!");
    console.log("===========================================");
    console.log("\n📋 Contract Information:");
    console.log(`  Address: ${contractAddress}`);
    console.log(`  Network: ${hre.network.name}`);
    console.log(`  Deployer: ${owner.address}`);
    
    if (hre.network.name === "sepolia") {
        console.log("\n🔗 Etherscan Link:");
        console.log(`  https://sepolia.etherscan.io/address/${contractAddress}`);
        console.log("\n📝 To verify contract, run:");
        console.log(`  npx hardhat verify --network sepolia ${contractAddress}`);
    }
    
    console.log("===========================================\n");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("\n❌ ERROR OCCURRED:");
        console.error(error);
        process.exit(1);
    });