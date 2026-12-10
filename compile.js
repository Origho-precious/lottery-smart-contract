const path = require("path");
const fs = require("fs");
const solc = require("solc");

const lotteryPath = path.resolve(__dirname, "contracts", "Lottery.sol");
const source = fs.readFileSync(lotteryPath, "utf8");

const input = {
	language: "Solidity",
	sources: {
		"Lottery.sol": {
			content: source,
		},
	},
	settings: {
		// Newer solc defaults to a newer EVM than ganache (shanghai) supports.
		evmVersion: "shanghai",
		outputSelection: {
			"*": {
				"*": ["*"],
			},
		},
	},
};

module.exports = JSON.parse(solc.compile(JSON.stringify(input))).contracts[
	"Lottery.sol"
].Lottery;
