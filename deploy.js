const { Web3 } = require("web3");
const { mnemonicToSeedSync } = require("ethereum-cryptography/bip39");
const { HDKey } = require("ethereum-cryptography/hdkey");
const dotenv = require("dotenv");

const { abi, evm } = require("./compile");

dotenv.config();

const web3 = new Web3(process.env.INFURA_URL);

// Sign locally with the first account of the mnemonic (m/44'/60'/0'/0/0),
// the same account @truffle/hdwallet-provider used by default.
const { privateKey } = HDKey.fromMasterSeed(
	mnemonicToSeedSync(process.env.MNEMONIC)
).derive("m/44'/60'/0'/0/0");
const account = web3.eth.accounts.privateKeyToAccount(privateKey);
web3.eth.accounts.wallet.add(account);

const deploy = async () => {
	const contract = await new web3.eth.Contract(abi)
		.deploy({ data: evm.bytecode.object })
		.send({ gas: "1000000", from: account.address });

	console.log("ABI =>", abi);

	console.log("Contract deployed to =>", contract.options.address);
};

deploy();
