"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);

// src/config/mainnet.ts
var mainnetConfig = {};
var mainnet_default = mainnetConfig;

// src/testnets/_chains/index.ts
var import_chains = require("viem/chains");
var chains = [
  import_chains.optimismSepolia
];

// src/testnets/optimism-sepolia/index.ts
var import_chains6 = require("wagmi/chains");

// src/json/deployments.json
var deployments_default = {
  "97": {
    addresses: {
      address: "0xdf776CAD69161ace07Ea7bAb3d7C74677439A247",
      usdc: "0xB29fEDDEFF154Cf0293bF0e7bef5BA357B9f0324",
      usdt: "0x009c85f0dd55FdADD4aDF97F0f2cAfEC7edA93b7",
      dai: "0x47F8BBa4AAAf445Cb76AD82588C4Baf744d32970"
    }
  },
  "43113": {
    addresses: {
      address: "0xD0eA0Bcbf4FaDA718CdCf4076A90F5979f59c39c",
      usdc: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A",
      usdt: "0x42b1Ec7BCdaeD5234CA4Dde9B694De717a26cEb2",
      dai: "0xe595c98C208AAB15992F558696DD7113f364C173"
    }
  },
  "80002": {
    addresses: {
      address: "0xdf776CAD69161ace07Ea7bAb3d7C74677439A247",
      usdc: "0xB29fEDDEFF154Cf0293bF0e7bef5BA357B9f0324",
      usdt: "0x009c85f0dd55FdADD4aDF97F0f2cAfEC7edA93b7",
      dai: "0x47F8BBa4AAAf445Cb76AD82588C4Baf744d32970"
    }
  },
  "84532": {
    addresses: {
      address: "0xD0eA0Bcbf4FaDA718CdCf4076A90F5979f59c39c",
      usdc: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A",
      usdt: "0x42b1Ec7BCdaeD5234CA4Dde9B694De717a26cEb2",
      dai: "0xe595c98C208AAB15992F558696DD7113f364C173"
    }
  },
  "421614": {
    addresses: {
      address: "0xAbf327733E60191839A903e724C0BA13a6D22c1e",
      usdc: "0xdf776CAD69161ace07Ea7bAb3d7C74677439A247",
      usdt: "0xB29fEDDEFF154Cf0293bF0e7bef5BA357B9f0324",
      dai: "0x009c85f0dd55FdADD4aDF97F0f2cAfEC7edA93b7"
    }
  },
  "11155111": {
    addresses: {
      address: "0x7ED93B46FbCEc7E040a51aF7E69235e9C6d86ED1",
      usdc: "0x4B55d0896e7C85cC570340EC018237C3b79d5b04",
      usdt: "0x1999531D8Bccaf86141D75d14ee185268a378ed8",
      dai: "0x443FB8343c1B51719F4e3c567909bA7edb128e21"
    }
  },
  "11155420": {
    addresses: {
      address: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A",
      usdc: "0x42b1Ec7BCdaeD5234CA4Dde9B694De717a26cEb2",
      usdt: "0xe595c98C208AAB15992F558696DD7113f364C173",
      dai: "0x6464FCA34c13c98Ad14F26B7525Ad4FdBa9f1b02"
    }
  }
};

// src/testnets/optimism-sepolia/tokens/dai.ts
var import_chains2 = require("viem/chains");

// src/utils/asset-imgs.ts
var import_node_path = __toESM(require("path"));
function resolve(filePath) {
  return import_node_path.default.join(__dirname, filePath);
}
var DAI_IMG = resolve("../assets/dai.svg");
var ETH_IMG = resolve("../assets/eth.svg");
var OP_IMG = resolve("../assets/op.svg");
var USDC_IMG = resolve("../assets/usdc.svg");
var USDT_IMG = resolve("../assets/usdt.svg");

// src/testnets/optimism-sepolia/tokens/dai.ts
var DAI = {
  name: "Dai Coin",
  chainId: import_chains2.optimismSepolia.id,
  address: deployments_default[import_chains2.optimismSepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default = { [DAI.address]: DAI };

// src/testnets/optimism-sepolia/tokens/usdc.ts
var import_chains3 = require("viem/chains");
var USDC = {
  name: "USD Coin",
  chainId: import_chains3.optimismSepolia.id,
  address: deployments_default[import_chains3.optimismSepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default = { [USDC.address]: USDC };

// src/testnets/optimism-sepolia/tokens/usdt.ts
var import_chains4 = require("viem/chains");
var USDT = {
  name: "Tether USD",
  chainId: import_chains4.optimismSepolia.id,
  address: deployments_default[import_chains4.optimismSepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default = { [USDT.address]: USDT };

// src/testnets/optimism-sepolia/tokens/eth.ts
var import_chains5 = require("viem/chains");

// ../../node_modules/ethers/lib.esm/constants/addresses.js
var ZeroAddress = "0x0000000000000000000000000000000000000000";

// src/testnets/optimism-sepolia/tokens/eth.ts
var ETH = {
  name: "Ether",
  chainId: import_chains5.optimismSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default = { [ETH.address]: ETH };

// src/testnets/optimism-sepolia/index.ts
var tokens = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, usdc_default), usdt_default), dai_default), eth_default);
var optimismSepoliaChainConfig = {
  [import_chains6.optimismSepolia.id]: {
    attpAddress: deployments_default[import_chains6.optimismSepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens)
  }
};

// src/config/testnet.ts
var testnetConfig = {
  chains,
  chainsConfig: __spreadValues({}, optimismSepoliaChainConfig)
};
var testnet_default = testnetConfig;

// src/json/abi.json
var abi = [
  {
    type: "constructor",
    inputs: [
      {
        name: "initLeaf",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    payable: false,
    gas: null
  },
  {
    type: "error",
    inputs: [
      {
        name: "ethSent",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "deposit",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ETHSentLessThanDeposit"
  },
  {
    type: "error",
    inputs: [
      {
        name: "leaf",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "KeyAlreadyUsed"
  },
  {
    type: "error",
    inputs: [
      {
        name: "nullifier",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "NullifierUsed"
  },
  {
    type: "error",
    inputs: [],
    name: "ProofNotVerified"
  },
  {
    type: "error",
    inputs: [],
    name: "ReentrancyGuardReentrantCall"
  },
  {
    type: "error",
    inputs: [
      {
        name: "root",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "RootNotInHistory"
  },
  {
    type: "error",
    inputs: [
      {
        name: "token",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "SafeERC20FailedOperation"
  },
  {
    type: "error",
    inputs: [
      {
        name: "withdrawal",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "WithdrawalExceedsMax"
  },
  {
    type: "event",
    inputs: [
      {
        name: "leaf",
        type: "bytes32",
        baseType: "bytes32",
        indexed: true,
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "DepositAdded",
    anonymous: false
  },
  {
    type: "function",
    inputs: [
      {
        name: "depositKey",
        type: "bytes",
        baseType: "bytes",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "standardizedKey",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "deposit",
    constant: false,
    outputs: [],
    stateMutability: "payable",
    payable: true,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "standardizedKey",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "getDepositDelta",
    constant: true,
    outputs: [
      {
        name: "",
        type: "tuple",
        baseType: "tuple",
        components: [
          {
            name: "info",
            type: "tuple",
            baseType: "tuple",
            components: [
              {
                name: "depositor",
                type: "address",
                baseType: "address",
                components: null,
                arrayLength: null,
                arrayChildren: null
              },
              {
                name: "asset",
                type: "address",
                baseType: "address",
                components: null,
                arrayLength: null,
                arrayChildren: null
              },
              {
                name: "amountAfterDeposit",
                type: "uint256",
                baseType: "uint256",
                components: null,
                arrayLength: null,
                arrayChildren: null
              }
            ],
            arrayLength: null,
            arrayChildren: null
          },
          {
            name: "uniqueDeposits",
            type: "uint256",
            baseType: "uint256",
            components: null,
            arrayLength: null,
            arrayChildren: null
          },
          {
            name: "currentDeposit",
            type: "uint256",
            baseType: "uint256",
            components: null,
            arrayLength: null,
            arrayChildren: null
          }
        ],
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [],
    name: "getLast64Roots",
    constant: true,
    outputs: [
      {
        name: "",
        type: "bytes32[64]",
        baseType: "array",
        components: null,
        arrayLength: 64,
        arrayChildren: {
          name: "",
          type: "bytes32",
          baseType: "bytes32",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [],
    name: "length",
    constant: true,
    outputs: [
      {
        name: "",
        type: "uint40",
        baseType: "uint40",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [],
    name: "root",
    constant: true,
    outputs: [
      {
        name: "",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "user",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "asset",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "userHasDeposited",
    constant: true,
    outputs: [
      {
        name: "",
        type: "bool",
        baseType: "bool",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "_pA",
        type: "uint256[2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256",
          baseType: "uint256",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      },
      {
        name: "_pB",
        type: "uint256[2][2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256[2]",
          baseType: "array",
          components: null,
          arrayLength: 2,
          arrayChildren: {
            name: "",
            type: "uint256",
            baseType: "uint256",
            components: null,
            arrayLength: null,
            arrayChildren: null
          }
        }
      },
      {
        name: "_pC",
        type: "uint256[2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256",
          baseType: "uint256",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      },
      {
        name: "_pubSignals",
        type: "uint256[929]",
        baseType: "array",
        components: null,
        arrayLength: 929,
        arrayChildren: {
          name: "",
          type: "uint256",
          baseType: "uint256",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      }
    ],
    name: "verifyProof",
    constant: true,
    outputs: [
      {
        name: "",
        type: "bool",
        baseType: "bool",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "root",
        type: "bytes32",
        baseType: "bytes32",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "withdrawalKey",
        type: "bytes",
        baseType: "bytes",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "pA",
        type: "uint256[2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256",
          baseType: "uint256",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      },
      {
        name: "pB",
        type: "uint256[2][2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256[2]",
          baseType: "array",
          components: null,
          arrayLength: 2,
          arrayChildren: {
            name: "",
            type: "uint256",
            baseType: "uint256",
            components: null,
            arrayLength: null,
            arrayChildren: null
          }
        }
      },
      {
        name: "pC",
        type: "uint256[2]",
        baseType: "array",
        components: null,
        arrayLength: 2,
        arrayChildren: {
          name: "",
          type: "uint256",
          baseType: "uint256",
          components: null,
          arrayLength: null,
          arrayChildren: null
        }
      },
      {
        name: "nullifier",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "recipient",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "amount",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "withdraw",
    constant: false,
    outputs: [],
    stateMutability: "nonpayable",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "withdrawalKeyHash",
        type: "bytes",
        baseType: "bytes",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "withdrawals",
    constant: true,
    outputs: [
      {
        name: "amountWithdrawn",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "view",
    payable: false,
    gas: null
  },
  {
    type: "fallback",
    inputs: [],
    payable: true
  }
];

// src/index.ts
var attpConfig = {
  attpAbi: abi,
  mainnetConfig: mainnet_default,
  testnetConfig: testnet_default,
  USDC_IMG,
  USDT_IMG,
  DAI_IMG,
  OP_IMG
};
var index_default = attpConfig;
//# sourceMappingURL=index.js.map