// Connect to Ethereum (MetaMask)
let web3;
let contract;
let userAddress;

const contractAddress = "0x9641042041ddaf4e3337fffc044733574fcb15ba"; // Replace with your deployed contract address
const abi = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "CoinsMinted",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "mintCoins",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "serialNumber",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_serialNumber",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_model",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_ownerName",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "_owner",
				"type": "address"
			}
		],
		"name": "registerNewWatch",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "transferCoins",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_serialNumber",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_newOwnerName",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "_newOwner",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_serialNumber",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_newStatus",
				"type": "string"
			}
		],
		"name": "updateWatchStatus",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "serialNumber",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "model",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "WatchRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "serialNumber",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "newStatus",
				"type": "string"
			}
		],
		"name": "WatchStatusUpdated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "balances",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAllSerialNumbers",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_serialNumber",
				"type": "uint256"
			}
		],
		"name": "getWatchDetails",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "watchCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "watchSerialNumbers",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

// Check if MetaMask is installed
if (typeof window.ethereum !== "undefined") {
	// If MetaMask is found, create a new Web3 instance
	web3 = new Web3(window.ethereum);
  } else {
	alert("Please install MetaMask to use this application!");
  }
  
// ----------------   Connect Wallet Button Click Event   ----------------------------------
// When the user clicks "Connect Wallet," request permission to access their MetaMask account
  
document.getElementById("connect-wallet").addEventListener("click", async () => {
if (typeof window.ethereum !== "undefined") {
	try {
	// Request MetaMask to allow access to accounts
	const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
	userAddress = accounts[0]; // Store the first account as the user's address
	document.getElementById("wallet-address").innerText = `Connected: ${userAddress}`;

	// Initialize the smart contract connection
	contract = new web3.eth.Contract(abi, contractAddress);
	console.log("Wallet connected successfully!");

	// ✅ Call fetchAllWatches **only after** the wallet is connected
	fetchAllWatches();
	} catch (error) {
	console.error("Error connecting wallet:", error);
	alert("Failed to connect wallet. Please check MetaMask.");
	}
} else {
	alert("MetaMask is not installed. Please install it to proceed.");
}
});
  
// ----------------------  Fetch all watches from the blockchain   ------------------------------
async function fetchAllWatches() {
	console.log("Fetching watches..."); // Debugging log

	try {
		// Fetch the number of watches stored in the contract
		const watchCount = await contract.methods.watchCount().call();  
		const serialNumbers = [];  

		// Retrieve each watch's serial number by looping through them
		for (let i = 0; i < watchCount; i++) {  
		const serialNumber = await contract.methods.watchSerialNumbers(i).call();  
		serialNumbers.push(serialNumber);  
		}

		console.log("Fetched serial numbers:", serialNumbers); 

		if (serialNumbers.length === 0) {
		console.log("No watches found.");
		return;
		}

		// Fetch details for each serial number
		const watchDetails = await Promise.all(
		serialNumbers.map(async (serialNumber) => {
			return await contract.methods.getWatchDetails(serialNumber).call();
		})
		);

		console.log("Fetched watches:", watchDetails);

		// Get the HTML element to display watches
		const watchListElement = document.getElementById("watch-list");
		watchListElement.innerHTML = ""; // Clear existing list

		// Loop through fetched watch details and display them
		watchDetails.forEach((watch, index) => {
		const watchItem = document.createElement("div");
		watchItem.className = "watch-item";
		watchItem.innerHTML = `
			<p><strong>Serial Number:</strong> ${serialNumbers[index]}</p>
			<p><strong>Model:</strong> ${watch[0]}</p>
			<p><strong>Owner Name:</strong> ${watch[1]}</p>
			<p><strong>Owner Address:</strong> ${watch[2]}</p>
			<p><strong>Status:</strong> ${watch[3]}</p>
		`;

		watchListElement.appendChild(watchItem);
		});
	} catch (error) {
		console.error("Error fetching watches:", error);
		alert("Failed to fetch watches. Check the console for details.");
	}
}

// Refresh Watches Button Click Event
// When clicked, it will re-fetch all watches
document.getElementById("refresh-watches").addEventListener("click", fetchAllWatches);

// Call fetchAllWatches when the page loads
window.addEventListener("load", fetchAllWatches);

// -------------------------------- Register a new Rolex ---------------------------------------------
// When the "Register Watch" button is clicked, store the new watch details on the blockchain
document.getElementById("register-watch-btn").addEventListener("click", async () => {
	const serialNumber = document.getElementById("serial-number").value.trim();
	const model = document.getElementById("model").value.trim();
	const ownerName = document.getElementById("ownerName").value.trim();
	const status = "Authentic"; // Default status for new watches

	// Input Validation
	if (serialNumber.length !== 6) {
		alert("Serial number must be exactly 6 digits long.");
		return;
	}

	try {
		// Fetch all registered serial numbers
		const existingSerialNumbers = await contract.methods.getAllSerialNumbers().call();

		// Convert serial numbers to strings (since input is a string)
		const existingSerialNumbersStr = existingSerialNumbers.map(num => num.toString());

		// Check if the entered serial number already exists
		if (existingSerialNumbersStr.includes(serialNumber)) {
			alert("This serial number already exists. Please enter a unique serial number.");
			return;
		}

		// Call the contract function to register the new watch
		await contract.methods.registerNewWatch(serialNumber, model, ownerName, userAddress)
			.send({ from: userAddress });

		alert("Watch registered successfully!");

		// Clear input fields
		document.getElementById("serial-number").value = "";
		document.getElementById("model").value = "";
		document.getElementById("ownerName").value = "";
	} catch (error) {
		console.error("Error registering watch:", error);
		alert("Failed to register watch. Check the console for details.");
	}
	}
);


// ---------------------------------- Transfer Ownership --------------------------------------------
document.getElementById("transfer-ownership-btn").addEventListener("click", async () => {
	const serialNumber = document.getElementById("transfer-serial-number").value.trim();
	const newOwnerName = document.getElementById("new-owner-name").value.trim();
	const newOwner = document.getElementById("new-owner").value.trim();
	const amount = document.getElementById("transfer-amount").value.trim();

	// Validate input fields
	if (!serialNumber || !newOwnerName || !newOwner || !amount) {
		alert("Please fill in all fields.");
		return;
	}

	if (isNaN(serialNumber) || isNaN(amount)) {
		alert("Serial Number and Amount must be numeric.");
		return;
	}

	try {
		await contract.methods.transferOwnership(serialNumber, newOwnerName, newOwner, amount).send({ from: userAddress });
		alert("Ownership transferred successfully!");

		// Clear input fields
		document.getElementById("transfer-serial-number").value = "";
		document.getElementById("new-owner-name").value = "";
		document.getElementById("new-owner").value = "";
		document.getElementById("transfer-amount").value = "";
	} catch (error) {
		console.error("Error transferring ownership:", error);
		alert("Failed to transfer ownership. Watch is Stolen.");
	}
	}
);

// --------------------   Update Status  -----------------------------------------
document.getElementById("update-status-btn").addEventListener("click", async () => {
	const serialNumber = document.getElementById("status-serial-number").value;
	const newStatus = document.getElementById("status-select").value;

	// Input Validation
	if (serialNumber && newStatus) {
		try {
		await contract.methods.updateWatchStatus(serialNumber, newStatus).send({ from: userAddress });
		document.getElementById("update-status-result").innerText = "Status updated successfully!";

		// Clear input fields
		document.getElementById("status-serial-number").value = "";
		document.getElementById("status-select").value = "";
		
		} catch (error) {
		console.error("Error updating status:", error);
		document.getElementById("update-status-result").innerText = "Failed to update status. Check the console for details.";
		}
	} else {
		alert("Please fill in all fields.");
	}
	}
);


// Verfiy Watch Authenticity Button
document.getElementById("verify-watch-btn").addEventListener("click", async () => {
	const serialNumber = document.getElementById("verify-serial-number").value.trim();

	// Input Validation
	if (serialNumber.length !== 6) {
		alert("Serial number must be exactly 6 digits long.");
		return;
	}

	try {
		// Call the smart contract function to get watch details
		const watchDetails = await contract.methods.getWatchDetails(serialNumber).call();

		if (!watchDetails || watchDetails[0] === "") {
			document.getElementById("verify-result").innerHTML = `<p style="color: red;">Watch not found.</p>`;
			return;
		}

		const status = watchDetails[3]; // Extract status from the returned data

		// Display only the status
		document.getElementById("verify-result").innerHTML = `
			<p><strong>Status:</strong> <span style="color: ${status === "Authentic" ? "green" : "red"}">${status}</span></p>
		`;

		// Clear input fields
		document.getElementById("verify-serial-number").value = "";
	} catch (error) {
		console.error("Error verifying watch:", error);
		document.getElementById("verify-result").innerHTML = `<p style="color: red;">Error fetching watch status.</p>`;
	}
	}
);

// -------------------   Check wallet balance   -----------------------------------------
document.getElementById("check-balance-btn").addEventListener("click", async () => {
	const address = document.getElementById("balanceAddress").value.trim();
	const isValidAddress = /^0x[a-fA-F0-9]{40}$/.test(address);

	// Input Validation
	if (!isValidAddress) {
		document.getElementById("showbalance").innerText = "Invalid wallet address. Please enter a valid address.";
		return;
	}

	try {
		const balance = await contract.methods.balances(address).call();
		document.getElementById("showbalance").innerText = `Wallet Balance: ${balance} ETH`;

		// Clear input fields
		document.getElementById("balanceAddress").value = "";
	} catch (error) {
		console.error("Error fetching balance:", error);
		document.getElementById("showbalance").innerText = "Error fetching balance. Check the console for details.";
	}
	}
);


// ---------------------   Mint coins to wallet   -----------------------------------
document.getElementById("mint-coins-btn").addEventListener("click", async () => {
	// Takes Data from input
	const receiver = document.getElementById("receiverAddress").value;
	const amount = parseInt(document.getElementById("mintAmount").value);

	// Input Validation

	if (!receiver) {
		document.getElementById("mint-message").innerText = "Receiver address cannot be empty.";
		return;
	}

	if (!amount || isNaN(amount) || amount <= 0) {
		document.getElementById("mint-message").innerText = "Invalid amount. Please enter a positive number.";
		return;
	}

	try {
		await contract.methods.mintCoins(receiver, amount).send({ from: userAddress, gas: 1000000 });
		document.getElementById("mint-message").innerText = `Successfully minted ${amount} ETH to ${receiver}`;
		
		// Clear input fields
		document.getElementById("receiverAddress").value = "";
		document.getElementById("mintAmount").value = "";
	} catch (error) {
		console.error("Error minting coins:", error);
		document.getElementById("mint-message").innerText = "Error occurred during minting: " + error.message;
	}
	}
);
