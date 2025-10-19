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

// deployments/testnet/arbitrumsepolia/main.json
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
      },
      {
        name: "_verifier",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "silentToken",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "name",
        type: "string",
        baseType: "string",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "symbol",
        type: "string",
        baseType: "string",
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
        name: "spender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "allowance",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "needed",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InsufficientAllowance"
  },
  {
    type: "error",
    inputs: [
      {
        name: "sender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "balance",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "needed",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InsufficientBalance"
  },
  {
    type: "error",
    inputs: [
      {
        name: "approver",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InvalidApprover"
  },
  {
    type: "error",
    inputs: [
      {
        name: "receiver",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InvalidReceiver"
  },
  {
    type: "error",
    inputs: [
      {
        name: "sender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InvalidSender"
  },
  {
    type: "error",
    inputs: [
      {
        name: "spender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "ERC20InvalidSpender"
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
        name: "owner",
        type: "address",
        baseType: "address",
        indexed: true,
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "spender",
        type: "address",
        baseType: "address",
        indexed: true,
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "value",
        type: "uint256",
        baseType: "uint256",
        indexed: false,
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "Approval",
    anonymous: false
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
    type: "event",
    inputs: [
      {
        name: "from",
        type: "address",
        baseType: "address",
        indexed: true,
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "to",
        type: "address",
        baseType: "address",
        indexed: true,
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "value",
        type: "uint256",
        baseType: "uint256",
        indexed: false,
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "Transfer",
    anonymous: false
  },
  {
    type: "function",
    inputs: [
      {
        name: "owner",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "spender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "allowance",
    constant: true,
    outputs: [
      {
        name: "",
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
    type: "function",
    inputs: [
      {
        name: "spender",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "value",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "approve",
    constant: false,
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
    stateMutability: "nonpayable",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "account",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "balanceOf",
    constant: true,
    outputs: [
      {
        name: "",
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
    type: "function",
    inputs: [],
    name: "decimals",
    constant: true,
    outputs: [
      {
        name: "",
        type: "uint8",
        baseType: "uint8",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    stateMutability: "pure",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "depositParams",
        type: "tuple",
        baseType: "tuple",
        components: [
          {
            name: "depositKey",
            type: "bytes",
            baseType: "bytes",
            components: null,
            arrayLength: null,
            arrayChildren: null
          },
          {
            name: "includeLeaf",
            type: "bool",
            baseType: "bool",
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
          }
        ],
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "deposit",
    constant: false,
    outputs: [],
    stateMutability: "nonpayable",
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
    name: "name",
    constant: true,
    outputs: [
      {
        name: "",
        type: "string",
        baseType: "string",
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
    inputs: [],
    name: "symbol",
    constant: true,
    outputs: [
      {
        name: "",
        type: "string",
        baseType: "string",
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
    name: "totalSupply",
    constant: true,
    outputs: [
      {
        name: "",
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
    type: "function",
    inputs: [
      {
        name: "to",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "value",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "transfer",
    constant: false,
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
    stateMutability: "nonpayable",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "from",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "to",
        type: "address",
        baseType: "address",
        components: null,
        arrayLength: null,
        arrayChildren: null
      },
      {
        name: "value",
        type: "uint256",
        baseType: "uint256",
        components: null,
        arrayLength: null,
        arrayChildren: null
      }
    ],
    name: "transferFrom",
    constant: false,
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
    stateMutability: "nonpayable",
    payable: false,
    gas: null
  },
  {
    type: "function",
    inputs: [
      {
        name: "amount",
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
      }
    ],
    name: "unWrap",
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

// deployments/testnet/arbitrumsepolia/oracle-registry.json
var abi2 = [{ type: "constructor", inputs: [{ name: "multiSigAddress", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "oracleParams", type: "tuple[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "tuple", baseType: "tuple", components: [{ name: "asset", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "priceFeedId", type: "bytes32", baseType: "bytes32", components: null, arrayLength: null, arrayChildren: null }], arrayLength: null, arrayChildren: null } }], payable: false, gas: null }, { type: "error", inputs: [], name: "NotOwner" }, { type: "function", inputs: [{ name: "oracleParams", type: "tuple[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "tuple", baseType: "tuple", components: [{ name: "asset", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "priceFeedId", type: "bytes32", baseType: "bytes32", components: null, arrayLength: null, arrayChildren: null }], arrayLength: null, arrayChildren: null } }], name: "addAssetPriceFeeds", constant: false, outputs: [], stateMutability: "nonpayable", payable: false, gas: null }, { type: "function", inputs: [{ name: "asset", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "getPriceFeed", constant: true, outputs: [{ name: "", type: "bytes32", baseType: "bytes32", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "owner", constant: true, outputs: [{ name: "", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "assets", type: "address[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null } }], name: "removeAssetPriceFeeds", constant: false, outputs: [], stateMutability: "nonpayable", payable: false, gas: null }];

// deployments/testnet/arbitrumsepolia/swapper.json
var abi3 = [{ type: "constructor", inputs: [{ name: "name", type: "string", baseType: "string", components: null, arrayLength: null, arrayChildren: null }, { name: "symbol", type: "string", baseType: "string", components: null, arrayLength: null, arrayChildren: null }, { name: "registry", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "pyth", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "stables", type: "address[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null } }], payable: false, gas: null }, { type: "error", inputs: [{ name: "spender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "allowance", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }, { name: "needed", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InsufficientAllowance" }, { type: "error", inputs: [{ name: "sender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "balance", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }, { name: "needed", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InsufficientBalance" }, { type: "error", inputs: [{ name: "approver", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InvalidApprover" }, { type: "error", inputs: [{ name: "receiver", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InvalidReceiver" }, { type: "error", inputs: [{ name: "sender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InvalidSender" }, { type: "error", inputs: [{ name: "spender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "ERC20InvalidSpender" }, { type: "error", inputs: [], name: "ETHSentLessThanFee" }, { type: "error", inputs: [], name: "ETHSentLessThanSwapPlusFee" }, { type: "error", inputs: [], name: "OracleNotSet" }, { type: "error", inputs: [], name: "ReentrancyGuardReentrantCall" }, { type: "error", inputs: [{ name: "token", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "SafeERC20FailedOperation" }, { type: "error", inputs: [], name: "SwapOnlyToOtherTokens" }, { type: "error", inputs: [], name: "SwapOnlyToPrivateToken" }, { type: "error", inputs: [], name: "SwapperMustNotBeReceiver" }, { type: "function", inputs: [], name: "AGE", constant: true, outputs: [{ name: "", type: "uint8", baseType: "uint8", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "DENOMINATION", constant: true, outputs: [{ name: "", type: "uint24", baseType: "uint24", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "ORACLE_REGISTRY", constant: true, outputs: [{ name: "", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "PYTH", constant: true, outputs: [{ name: "", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "owner", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "spender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "allowance", constant: true, outputs: [{ name: "", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "spender", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "value", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], name: "approve", constant: false, outputs: [{ name: "", type: "bool", baseType: "bool", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "nonpayable", payable: false, gas: null }, { type: "function", inputs: [{ name: "account", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "balanceOf", constant: true, outputs: [{ name: "", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "stable", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }], name: "chainStables", constant: true, outputs: [{ name: "isStable", type: "bool", baseType: "bool", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "decimals", constant: true, outputs: [{ name: "", type: "uint8", baseType: "uint8", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "updateData", type: "bytes[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "bytes", baseType: "bytes", components: null, arrayLength: null, arrayChildren: null } }], name: "getOracleUpdateFee", constant: true, outputs: [{ name: "", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "name", constant: true, outputs: [{ name: "", type: "string", baseType: "string", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "swapParams", type: "tuple", baseType: "tuple", components: [{ name: "assetToSwapToOrFrom", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "amountToSwapToOrFrom", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }, { name: "receiver", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "updateData", type: "bytes[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "bytes", baseType: "bytes", components: null, arrayLength: null, arrayChildren: null } }], arrayLength: null, arrayChildren: null }], name: "swapFromPrivateToken", constant: false, outputs: [], stateMutability: "payable", payable: true, gas: null }, { type: "function", inputs: [{ name: "swapParams", type: "tuple", baseType: "tuple", components: [{ name: "assetToSwapToOrFrom", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "amountToSwapToOrFrom", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }, { name: "receiver", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "updateData", type: "bytes[]", baseType: "array", components: null, arrayLength: -1, arrayChildren: { name: "", type: "bytes", baseType: "bytes", components: null, arrayLength: null, arrayChildren: null } }], arrayLength: null, arrayChildren: null }], name: "swapToPrivateToken", constant: false, outputs: [], stateMutability: "payable", payable: true, gas: null }, { type: "function", inputs: [], name: "symbol", constant: true, outputs: [{ name: "", type: "string", baseType: "string", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [], name: "totalSupply", constant: true, outputs: [{ name: "", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "view", payable: false, gas: null }, { type: "function", inputs: [{ name: "to", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "value", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], name: "transfer", constant: false, outputs: [{ name: "", type: "bool", baseType: "bool", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "nonpayable", payable: false, gas: null }, { type: "function", inputs: [{ name: "from", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "to", type: "address", baseType: "address", components: null, arrayLength: null, arrayChildren: null }, { name: "value", type: "uint256", baseType: "uint256", components: null, arrayLength: null, arrayChildren: null }], name: "transferFrom", constant: false, outputs: [{ name: "", type: "bool", baseType: "bool", components: null, arrayLength: null, arrayChildren: null }], stateMutability: "nonpayable", payable: false, gas: null }, { type: "fallback", inputs: [], payable: true }];

// src/config/mainnet.ts
var mainnetConfig = {};
var mainnet_default = mainnetConfig;

// src/testnets/_chains/index.ts
var import_chains = require("viem/chains");
var chains = [
  import_chains.arbitrumSepolia,
  import_chains.avalancheFuji,
  import_chains.baseSepolia,
  import_chains.bscTestnet,
  import_chains.optimismSepolia,
  import_chains.sepolia
];

// src/testnets/arbitrum-sepolia/index.ts
var import_chains4 = require("wagmi/chains");

// json/deployments.json
var deployments_default = {
  "97": {
    stableTokenAddress: "0x9b296fbb61bf4426B2dc1eE093c44caBc8C065e0",
    oracleRegistryAddress: "0x6A6767dAf40c2961F0D17f8A91203e46dd7a5847",
    swapperAddress: "0x74a0FDA3cc010f707eA150667212F5ED380c940c",
    groth16VerifierAddress: "0x77fc28Cd8da680fB119CFd6855a948fBe0D95f61",
    poseidonT2Address: "0x6655144475744600BF6274a3735557d0A9221607",
    poseidonT3Address: "0x897Ac22D7381024DEB3097e033D1b26717a1dd75",
    mainAddress: "0xeD462A132F8FD14572c3f86E52C9Ca34a74E43Ff",
    blockNumber: "69284109"
  },
  "43113": {
    stableTokenAddress: "0x315965D14651f8E9192614171d222f2Cc37B49F1",
    oracleRegistryAddress: "0xF937B0E0D645419F0E9f5F1bb4c5dC3c90a9c0ae",
    swapperAddress: "0x39A9e3C34C5e1DEEB8304590aE784972d583F563",
    groth16VerifierAddress: "0x4B69C96e7d61fb3C0Db8C7D6922363080BE52B4C",
    poseidonT2Address: "0x7a02b6085213da873091F5b06926dc1438e09D07",
    poseidonT3Address: "0x3Df16eb72e427229B87ba9AbcE7ceA7E6d3091FA",
    mainAddress: "0x0a1840B87bb47f76365257F15710f9FDCAcA0f48",
    blockNumber: "47007834"
  },
  "84532": {
    stableTokenAddress: "0x37402173771cBF862abaE11be56c4280493CF209",
    oracleRegistryAddress: "0x3f2636c97463E53220C62E23595C7fDE3ABdd225",
    swapperAddress: "0xb6Fbb1E84462C0cDC9b30785382834e7743A76Ac",
    groth16VerifierAddress: "0x189a87b18E73a0a8a4F3F23C8b14676F0c197032",
    poseidonT2Address: "0x1DF0a57e9c1AaF1C81def8E569e0dCF142b0139f",
    poseidonT3Address: "0x5A2B1309c959CF9Eaa40D976fa71c3B55b2ad12F",
    mainAddress: "0x143c4c20260B0E76e148871509C4C25810C9f79E",
    blockNumber: "32519744"
  },
  "421614": {
    stableTokenAddress: "0xf9A6A09C9DB2e323e024C88404f19AC10FC2D2A0",
    oracleRegistryAddress: "0x1E4332276018E1990CC496F659A2FEeF6fC21A9d",
    swapperAddress: "0x57e61cBf749bC206B00cD4c291Cad627d42b2fC4",
    groth16VerifierAddress: "0x79885927c3d1784182Af3cFB5365214Ee5719deF",
    poseidonT2Address: "0xa4f76Bac5e993A477Cdb7337cF446978696B3975",
    poseidonT3Address: "0x05f9753c680740174347B1AF457C87E4aA02bd94",
    mainAddress: "0xBEef1da59d16902b4b02f13b9576900efe414259",
    blockNumber: "205979305"
  },
  "11155111": {
    stableTokenAddress: "0x77fc28Cd8da680fB119CFd6855a948fBe0D95f61",
    oracleRegistryAddress: "0x897Ac22D7381024DEB3097e033D1b26717a1dd75",
    swapperAddress: "0xeD462A132F8FD14572c3f86E52C9Ca34a74E43Ff",
    groth16VerifierAddress: "0x191eC805AC8Ab3912e57e7fc71AF10F2B2957A8D",
    poseidonT2Address: "0xB48B8dD5E9ca04571E7419F5084f42bF09dd32d8",
    poseidonT3Address: "0x94f8c136d71d4364666BdC5CecD3a96279A322c4",
    mainAddress: "0x22FccDbA304767EC5eaebbFBa1381501486d7129",
    blockNumber: "9439714"
  },
  "11155420": {
    stableTokenAddress: "0x191eC805AC8Ab3912e57e7fc71AF10F2B2957A8D",
    oracleRegistryAddress: "0x94f8c136d71d4364666BdC5CecD3a96279A322c4",
    swapperAddress: "0x22FccDbA304767EC5eaebbFBa1381501486d7129",
    groth16VerifierAddress: "0xA032fACd3f0fcc6F70cAfA196bB094664a05C77d",
    poseidonT2Address: "0xCab42b10d4c63676B4bC60eff7483Ae18d8d163A",
    poseidonT3Address: "0x41Fe3f30137b5b7E6022d8c71f88f50AF7D56ba4",
    mainAddress: "0x6c2609231BdCC0730186e1C0aec59dEE869446F0",
    blockNumber: "34502690"
  }
};

// src/testnets/arbitrum-sepolia/tokens/usdc.ts
var import_chains2 = require("viem/chains");

// src/utils/asset-imgs.ts
var import_node_path = __toESM(require("path"));
function resolveAssetFile(fileName) {
  return import_node_path.default.join(__dirname, `../assets/${fileName}.svg`);
}
var DAI_IMG = resolveAssetFile("dai");
var ETH_IMG = resolveAssetFile("eth");
var OP_IMG = resolveAssetFile("op");
var USDC_IMG = resolveAssetFile("usdc");
var USDT_IMG = resolveAssetFile("usdt");
var AVAX_IMG = resolveAssetFile("avax");
var BNB_IMG = resolveAssetFile("bnb");
var MATIC_IMG = resolveAssetFile("matic");

// src/testnets/arbitrum-sepolia/tokens/usdc.ts
var USDC = {
  name: "USD Coin",
  chainId: import_chains2.arbitrumSepolia.id,
  address: deployments_default[import_chains2.arbitrumSepolia.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default = { [USDC.address]: USDC };

// src/testnets/arbitrum-sepolia/tokens/eth.ts
var import_chains3 = require("viem/chains");

// ../../node_modules/ethers/lib.esm/constants/addresses.js
var ZeroAddress = "0x0000000000000000000000000000000000000000";

// src/testnets/arbitrum-sepolia/tokens/eth.ts
var ETH = {
  name: "Ether",
  chainId: import_chains3.arbitrumSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default = { [ETH.address]: ETH };

// src/testnets/arbitrum-sepolia/index.ts
var tokens = __spreadValues(__spreadValues({}, eth_default), usdc_default);
var arbitrumSepoliaChainConfig = {
  [import_chains4.arbitrumSepolia.id]: {
    attpAddress: deployments_default[import_chains4.arbitrumSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[11155420].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains4.arbitrumSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains4.arbitrumSepolia.id].blockNumber,
    tokens: __spreadValues({}, tokens)
  }
};

// src/testnets/avalanche-fuji/index.ts
var import_chains7 = require("wagmi/chains");

// src/testnets/avalanche-fuji/tokens/usdc.ts
var import_chains5 = require("viem/chains");
var USDC2 = {
  name: "USD Coin",
  chainId: import_chains5.avalancheFuji.id,
  address: deployments_default[import_chains5.avalancheFuji.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default2 = { [USDC2.address]: USDC2 };

// src/testnets/avalanche-fuji/tokens/avax.ts
var import_chains6 = require("viem/chains");
var AVAX = {
  name: "Avax",
  chainId: import_chains6.avalancheFuji.id,
  address: ZeroAddress,
  symbol: "AVAX",
  image: AVAX_IMG
};
var avax_default = { [AVAX.address]: AVAX };

// src/testnets/avalanche-fuji/index.ts
var tokens2 = __spreadValues(__spreadValues({}, avax_default), usdc_default2);
var avalancheFujiChainConfig = {
  [import_chains7.avalancheFuji.id]: {
    attpAddress: deployments_default[import_chains7.avalancheFuji.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains7.avalancheFuji.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains7.avalancheFuji.id].swapperAddress,
    blockNumber: deployments_default[import_chains7.avalancheFuji.id].blockNumber,
    tokens: __spreadValues({}, tokens2)
  }
};

// src/testnets/base-sepolia/index.ts
var import_chains10 = require("wagmi/chains");

// src/testnets/base-sepolia/tokens/usdc.ts
var import_chains8 = require("viem/chains");
var USDC3 = {
  name: "USD Coin",
  chainId: import_chains8.baseSepolia.id,
  address: deployments_default[import_chains8.baseSepolia.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default3 = { [USDC3.address]: USDC3 };

// src/testnets/base-sepolia/tokens/eth.ts
var import_chains9 = require("viem/chains");
var ETH2 = {
  name: "Ether",
  chainId: import_chains9.baseSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default2 = { [ETH2.address]: ETH2 };

// src/testnets/base-sepolia/index.ts
var tokens3 = __spreadValues(__spreadValues({}, eth_default2), usdc_default3);
var baseSepoliaChainConfig = {
  [import_chains10.baseSepolia.id]: {
    attpAddress: deployments_default[import_chains10.baseSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains10.baseSepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains10.baseSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains10.baseSepolia.id].blockNumber,
    tokens: __spreadValues({}, tokens3)
  }
};

// src/testnets/bsc-testnet/index.ts
var import_chains13 = require("wagmi/chains");

// src/testnets/bsc-testnet/tokens/usdc.ts
var import_chains11 = require("viem/chains");
var USDC4 = {
  name: "USD Coin",
  chainId: import_chains11.bscTestnet.id,
  address: deployments_default[import_chains11.bscTestnet.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default4 = { [USDC4.address]: USDC4 };

// src/testnets/bsc-testnet/tokens/bnb.ts
var import_chains12 = require("viem/chains");
var BNB = {
  name: "BNB",
  chainId: import_chains12.bscTestnet.id,
  address: ZeroAddress,
  symbol: "BNB",
  image: BNB_IMG
};
var bnb_default = { [BNB.address]: BNB };

// src/testnets/bsc-testnet/index.ts
var tokens4 = __spreadValues(__spreadValues({}, bnb_default), usdc_default4);
var bscTestnetChainConfig = {
  [import_chains13.bscTestnet.id]: {
    attpAddress: deployments_default[import_chains13.bscTestnet.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains13.bscTestnet.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains13.bscTestnet.id].swapperAddress,
    blockNumber: deployments_default[import_chains13.bscTestnet.id].blockNumber,
    tokens: __spreadValues({}, tokens4)
  }
};

// src/testnets/optimism-sepolia/index.ts
var import_chains16 = require("wagmi/chains");

// src/testnets/optimism-sepolia/tokens/usdc.ts
var import_chains14 = require("viem/chains");
var USDC5 = {
  name: "USD Coin",
  chainId: import_chains14.optimismSepolia.id,
  address: deployments_default[import_chains14.optimismSepolia.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default5 = { [USDC5.address]: USDC5 };

// src/testnets/optimism-sepolia/tokens/eth.ts
var import_chains15 = require("viem/chains");
var ETH3 = {
  name: "Ether",
  chainId: import_chains15.optimismSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default3 = { [ETH3.address]: ETH3 };

// src/testnets/optimism-sepolia/index.ts
var tokens5 = __spreadValues(__spreadValues({}, eth_default3), usdc_default5);
var optimismSepoliaChainConfig = {
  [import_chains16.optimismSepolia.id]: {
    attpAddress: deployments_default[import_chains16.optimismSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains16.optimismSepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains16.optimismSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains16.optimismSepolia.id].blockNumber,
    tokens: __spreadValues({}, tokens5)
  }
};

// src/testnets/sepolia/index.ts
var import_chains19 = require("wagmi/chains");

// src/testnets/sepolia/tokens/usdc.ts
var import_chains17 = require("viem/chains");
var USDC6 = {
  name: "USD Coin",
  chainId: import_chains17.sepolia.id,
  address: deployments_default[import_chains17.sepolia.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default6 = { [USDC6.address]: USDC6 };

// src/testnets/sepolia/tokens/eth.ts
var import_chains18 = require("viem/chains");
var ETH4 = {
  name: "Ether",
  chainId: import_chains18.sepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default4 = { [ETH4.address]: ETH4 };

// src/testnets/sepolia/index.ts
var tokens6 = __spreadValues(__spreadValues({}, eth_default4), usdc_default6);
var sepoliaChainConfig = {
  [import_chains19.sepolia.id]: {
    attpAddress: deployments_default[import_chains19.sepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains19.sepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains19.sepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains19.sepolia.id].blockNumber,
    tokens: __spreadValues({}, tokens6)
  }
};

// src/config/testnet.ts
var testnetConfig = {
  chains,
  chainsConfig: __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, avalancheFujiChainConfig), arbitrumSepoliaChainConfig), baseSepoliaChainConfig), bscTestnetChainConfig), optimismSepoliaChainConfig), sepoliaChainConfig)
};
var testnet_default = testnetConfig;

// src/index.ts
var attpConfig = {
  attpAbi: abi,
  oracleRegistryAbi: abi2,
  swapperAbi: abi3,
  mainnetConfig: mainnet_default,
  testnetConfig: testnet_default,
  AVAX_IMG,
  BNB_IMG,
  DAI_IMG,
  ETH_IMG,
  MATIC_IMG,
  OP_IMG,
  USDC_IMG,
  USDT_IMG
};
var index_default = attpConfig;
//# sourceMappingURL=index.js.map