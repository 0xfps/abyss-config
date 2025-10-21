"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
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

// assets/arbitrum.svg
var arbitrum_default = '<?xml version="1.0" encoding="UTF-8"?>\n<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="128" height="128">\n<path d="M0 0 C2.80447691 1.63049476 2.80447691 1.63049476 5.68359375 2.67578125 C8.46738152 3.83197118 8.65963592 4.91213653 9.875 7.5859375 C11.77836809 9.24264162 11.77836809 9.24264162 13.875 10.5859375 C16.875 12.5859375 16.875 12.5859375 17.875 15.5859375 C18.535 16.2253125 19.195 16.8646875 19.875 17.5234375 C22.00842004 19.72352692 22.32806932 20.66897388 22.875 23.5859375 C23.3390625 24.483125 23.3390625 24.483125 23.8125 25.3984375 C25.2486279 28.35517142 26.02235047 31.41895354 26.875 34.5859375 C27.535 34.5859375 28.195 34.5859375 28.875 34.5859375 C28.875 47.7859375 28.875 60.9859375 28.875 74.5859375 C28.215 74.5859375 27.555 74.5859375 26.875 74.5859375 C26.854375 75.6790625 26.83375 76.7721875 26.8125 77.8984375 C26.09548526 83.96047117 22.49959968 88.82289542 18.875 93.5859375 C17.885 94.0809375 17.885 94.0809375 16.875 94.5859375 C16.58625 95.2253125 16.2975 95.8646875 16 96.5234375 C14.875 98.5859375 14.875 98.5859375 13.10546875 99.453125 C10.34211277 100.85658075 8.37445155 102.71008289 6.0625 104.7734375 C-9.6201489 117.80727439 -27.36631531 119.94036347 -47.125 118.5859375 C-55.59481099 117.45853698 -62.92544543 113.36518249 -70.25 109.171875 C-73.05447691 107.54138024 -73.05447691 107.54138024 -75.93359375 106.49609375 C-78.71738152 105.33990382 -78.90963592 104.25973847 -80.125 101.5859375 C-82.02836809 99.92923338 -82.02836809 99.92923338 -84.125 98.5859375 C-87.125 96.5859375 -87.125 96.5859375 -88.125 93.5859375 C-89.115 92.626875 -89.115 92.626875 -90.125 91.6484375 C-92.25842004 89.44834808 -92.57806932 88.50290112 -93.125 85.5859375 C-93.434375 84.9878125 -93.74375 84.3896875 -94.0625 83.7734375 C-95.4986279 80.81670358 -96.27235047 77.75292146 -97.125 74.5859375 C-97.785 74.5859375 -98.445 74.5859375 -99.125 74.5859375 C-99.125 61.3859375 -99.125 48.1859375 -99.125 34.5859375 C-98.465 34.5859375 -97.805 34.5859375 -97.125 34.5859375 C-97.104375 33.4928125 -97.08375 32.3996875 -97.0625 31.2734375 C-96.34548526 25.21140383 -92.74959968 20.34897958 -89.125 15.5859375 C-88.465 15.2559375 -87.805 14.9259375 -87.125 14.5859375 C-86.83625 13.9465625 -86.5475 13.3071875 -86.25 12.6484375 C-85.125 10.5859375 -85.125 10.5859375 -83.35546875 9.71875 C-80.59211277 8.31529425 -78.62445155 6.46179211 -76.3125 4.3984375 C-54.1266197 -14.04022978 -24.24956282 -13.88287471 0 0 Z M-95.125 27.5859375 C-94.125 29.5859375 -94.125 29.5859375 -94.125 29.5859375 Z M23.875 79.5859375 C24.875 81.5859375 24.875 81.5859375 24.875 81.5859375 Z " fill="#FDFDFD" transform="translate(99.125,9.4140625)"/>\n<path d="M0 0 C0.82193848 0.43948975 1.64387695 0.87897949 2.49072266 1.33178711 C3.30669922 1.75862793 4.12267578 2.18546875 4.96337891 2.62524414 C5.81802734 3.10848145 6.67267578 3.59171875 7.55322266 4.08959961 C8.51615234 4.63358398 9.47908203 5.17756836 10.47119141 5.73803711 C11.96585938 6.58881836 11.96585938 6.58881836 13.49072266 7.45678711 C14.45623047 8.00077148 15.42173828 8.54475586 16.41650391 9.10522461 C18.40903661 10.23476633 20.38570894 11.39268347 22.34667969 12.57617188 C25.49387164 14.42986315 25.49387164 14.42986315 29.09960938 15.72607422 C33.17881233 17.52916783 35.58718821 18.91932852 38.49072266 22.33178711 C40.46349635 28.81077291 40.02219227 35.7312615 39.74609375 42.42382812 C39.61532386 45.65413822 39.58212238 48.87445529 39.56494141 52.10717773 C39.52762155 54.15741855 39.48484442 56.20756889 39.43603516 58.25756836 C39.42105988 59.22318192 39.40608459 60.18879547 39.39065552 61.18367004 C39.274958 63.6736325 39.12772544 65.92200051 38.49072266 68.33178711 C36.02773505 70.48671599 34.75469991 71.33178711 31.49072266 71.33178711 C27.55746532 61.37572948 23.73076432 51.38539088 20.05322266 41.33178711 C19.699375 40.37062988 19.34552734 39.40947266 18.98095703 38.41918945 C18.65546875 37.52409668 18.32998047 36.62900391 17.99462891 35.70678711 C17.70402588 34.91014648 17.41342285 34.11350586 17.11401367 33.29272461 C16.49072266 31.33178711 16.49072266 31.33178711 16.49072266 29.33178711 C15.83072266 29.33178711 15.17072266 29.33178711 14.49072266 29.33178711 C14.00485865 30.85049409 13.52741064 32.3718941 13.05322266 33.89428711 C12.78638672 34.74120117 12.51955078 35.58811523 12.24462891 36.46069336 C11.99583984 37.4081543 11.74705078 38.35561523 11.49072266 39.33178711 C11.20455078 40.34885742 10.91837891 41.36592773 10.62353516 42.41381836 C10.42353333 48.31387211 12.6206104 53.04128303 14.80322266 58.45678711 C15.22023437 59.52799805 15.63724609 60.59920898 16.06689453 61.70288086 C17.54297979 65.48373081 19.03015686 69.25644161 20.62817383 72.98754883 C21.49072266 75.33178711 21.49072266 75.33178711 21.49072266 78.33178711 C19.51072266 78.82678711 19.51072266 78.82678711 17.49072266 79.33178711 C13.80649253 70.77183115 10.54928697 62.13004021 7.49072266 53.33178711 C5.91532979 55.69487641 4.87918407 57.54921167 3.86572266 60.14428711 C3.60533203 60.79010742 3.34494141 61.43592773 3.07666016 62.10131836 C1.57358762 67.82301448 2.91822503 72.17026553 4.99072266 77.58178711 C7.49072266 84.16512044 7.49072266 84.16512044 7.49072266 86.33178711 C1.40248736 90.3500224 1.40248736 90.3500224 -2.63427734 90.26928711 C-5.59412421 89.30411965 -7.93582852 88.07264955 -10.50927734 86.33178711 C-8.54330867 78.62561108 -6.13000275 71.19757664 -3.34912109 63.74975586 C-2.95858047 62.69194412 -2.56803986 61.63413239 -2.16566467 60.54426575 C-0.93040697 57.20096912 0.31115068 53.8600574 1.55322266 50.51928711 C2.79755484 47.1601925 4.04057309 43.80061581 5.28282166 40.44075012 C6.05261724 38.36002655 6.82384024 36.27983034 7.59669495 34.20024109 C9.30312482 29.59968261 10.98273566 25.00236479 12.49072266 20.33178711 C8.86072266 20.66178711 5.23072266 20.99178711 1.49072266 21.33178711 C-6.56703278 42.97747089 -14.58109133 64.63828511 -22.50927734 86.33178711 C-23.82927734 85.67178711 -25.14927734 85.01178711 -26.50927734 84.33178711 C-25.30284654 78.24591984 -23.65884764 72.5359374 -21.46240234 66.73803711 C-21.16871765 65.94764038 -20.87503296 65.15724365 -20.57244873 64.34289551 C-19.64024968 61.83709018 -18.70016073 59.33434293 -17.75927734 56.83178711 C-16.53301128 53.55139602 -15.30996289 50.26981073 -14.08740234 46.98803711 C-13.78886353 46.18833496 -13.49032471 45.38863281 -13.18273926 44.56469727 C-10.18925231 36.52293079 -7.33435689 28.43400048 -4.50927734 20.33178711 C-8.13927734 20.66178711 -11.76927734 20.99178711 -15.50927734 21.33178711 C-16.82412808 24.8100802 -18.13627541 28.28935508 -19.44677734 31.76928711 C-19.84848145 32.83284424 -20.25018555 33.89640137 -20.6640625 34.9921875 C-22.84423166 40.79198018 -24.97008929 46.60444655 -27.00537109 52.45678711 C-27.60393921 54.16717163 -27.60393921 54.16717163 -28.21459961 55.91210938 C-28.9866235 58.1279517 -29.74904511 60.3471659 -30.5012207 62.56982422 C-30.85192627 63.57279541 -31.20263184 64.5757666 -31.56396484 65.60913086 C-31.86802246 66.49850342 -32.17208008 67.38787598 -32.48535156 68.30419922 C-33.50927734 70.33178711 -33.50927734 70.33178711 -36.50927734 71.33178711 C-39.13330078 70.52172852 -39.13330078 70.52172852 -41.50927734 68.33178711 C-42.40344742 65.01581344 -42.44937442 61.71370989 -42.52490234 58.29272461 C-42.55340271 57.29729645 -42.58190308 56.30186829 -42.61126709 55.27627563 C-42.65851717 53.16663156 -42.69118783 51.05661844 -42.71044922 48.9465332 C-42.75887255 45.73364544 -42.91366924 42.53698131 -43.07177734 39.32788086 C-43.45090322 24.90490576 -43.45090322 24.90490576 -40.17584229 20.56466675 C-36.71256195 17.5631614 -32.73909747 15.84449653 -28.50927734 14.17480469 C-25.45310866 12.88660272 -22.75483606 11.10943891 -19.97021484 9.32006836 C-17.9419992 8.09409597 -15.91335997 6.86882404 -13.88427734 5.64428711 C-12.84916016 5.00040039 -11.81404297 4.35651367 -10.74755859 3.69311523 C-9.74853516 3.09563477 -8.74951172 2.4981543 -7.72021484 1.88256836 C-6.83640137 1.342854 -5.95258789 0.80313965 -5.04199219 0.24707031 C-2.50927734 -0.66821289 -2.50927734 -0.66821289 0 0 Z " fill="#23344A" transform="translate(65.50927734375,19.668212890625)"/>\n<path d="M0 0 C2.72216797 1.12646484 2.72216797 1.12646484 5.4921875 2.7109375 C6.52013428 3.29198242 7.54808105 3.87302734 8.60717773 4.47167969 C9.68555908 5.09977539 10.76394043 5.72787109 11.875 6.375 C12.98238525 7.00825195 14.08977051 7.64150391 15.23071289 8.29394531 C38.92744657 21.92744657 38.92744657 21.92744657 43 26 C43.27415466 28.14302063 43.27415466 28.14302063 43.30639648 30.8293457 C43.32238388 31.83411453 43.33837128 32.83888336 43.35484314 33.87409973 C43.36020584 34.96365463 43.36556854 36.05320953 43.37109375 37.17578125 C43.38012222 38.29309128 43.3891507 39.41040131 43.39845276 40.56156921 C43.41298264 42.92960927 43.42184876 45.29768972 43.42553711 47.66577148 C43.43741844 51.28763722 43.48656757 54.90779178 43.53710938 58.52929688 C43.54657481 60.82811667 43.55380927 63.12694695 43.55859375 65.42578125 C43.57812607 66.50926346 43.59765839 67.59274567 43.61778259 68.70906067 C43.57288357 76.20161692 43.57288357 76.20161692 40.85644531 79.98730469 C37.8783327 82.08572865 34.91895512 83.99810625 31.73828125 85.77734375 C30.85223457 86.27809166 30.85223457 86.27809166 29.94828796 86.78895569 C28.07394416 87.84625844 26.1935811 88.89223972 24.3125 89.9375 C22.45636323 90.97838098 20.60156033 92.0216028 18.74707031 93.06541443 C17.53972911 93.74451351 16.33156616 94.42215387 15.12255859 95.09828186 C10.67570262 97.59198859 6.31395151 100.20416806 1.98950195 102.90380859 C-0.97459607 104.53699059 -2.70286673 104.78844491 -6 104 C-8.8025269 102.51179685 -11.41476321 100.83722411 -14 99 C-13.49396008 96.83125748 -13.00016187 95.00032373 -12 93 C-10.948125 93.4640625 -10.948125 93.4640625 -9.875 93.9375 C-6.81051861 95.07002573 -4.26678432 95.79582598 -1 96 C1.72981832 94.64599355 1.72981832 94.64599355 4 93 C4.66 93 5.32 93 6 93 C5.55527344 91.94941406 5.11054687 90.89882812 4.65234375 89.81640625 C-1.56139559 74.63309616 -1.56139559 74.63309616 1.98046875 65.4609375 C2.92143759 63.26647587 3.91841561 61.12795441 5 59 C7.96270562 60.48135281 8.07905172 62.48187559 9.1640625 65.56640625 C9.56367187 66.69111328 9.96328125 67.81582031 10.375 68.97460938 C10.7875 70.15861328 11.2 71.34261719 11.625 72.5625 C12.04523438 73.75037109 12.46546875 74.93824219 12.8984375 76.16210938 C13.93879559 79.10584988 14.97231971 82.05181454 16 85 C17.32 85 18.64 85 20 85 C19.50802124 83.68394775 19.50802124 83.68394775 19.00610352 82.34130859 C17.78482246 79.06651736 16.56842276 75.78999698 15.35522461 72.51220703 C14.83046015 71.09742782 14.30379396 69.6833524 13.77514648 68.27001953 C13.01297702 66.23134191 12.25781892 64.1901807 11.50390625 62.1484375 C11.04830322 60.92302246 10.5927002 59.69760742 10.12329102 58.43505859 C8.00720288 51.96399576 7.78783513 48.4583453 10.4375 42.125 C10.91058594 40.97257812 11.38367188 39.82015625 11.87109375 38.6328125 C12.24363281 37.76398437 12.61617187 36.89515625 13 36 C13.66 36 14.32 36 15 36 C16.81822049 40.85508435 18.6328768 45.71148068 20.44433594 50.5690918 C21.06023512 52.21919106 21.67708301 53.86893657 22.29492188 55.51831055 C23.18613239 57.89798636 24.07385021 60.2789408 24.9609375 62.66015625 C25.37199234 63.75433617 25.37199234 63.75433617 25.79135132 64.87062073 C27.40152632 69.204952 28.78653422 73.53782519 30 78 C30.78375 77.505 31.5675 77.01 32.375 76.5 C35 75 35 75 37 75 C40.28070964 50.3269428 40.28070964 50.3269428 34.80377197 27.01806641 C28.8767593 20.1333636 19.80095672 17.03363953 11.41455078 14.26171875 C7.21260588 12.70904813 3.78842348 10.52655472 0.16381836 7.92382812 C-2.00614907 6.73395944 -2.00614907 6.73395944 -4.42480469 7.65136719 C-7.17029427 9.08918331 -9.90311091 10.52891615 -12.60546875 12.046875 C-13.67216797 12.645 -14.73886719 13.243125 -15.83789062 13.859375 C-16.94326172 14.48328125 -18.04863281 15.1071875 -19.1875 15.75 C-20.27353516 16.3584375 -21.35957031 16.966875 -22.47851562 17.59375 C-25.66063312 19.38261605 -28.83856082 21.17477275 -32 23 C-32.85239258 23.39099884 -33.70478516 23.78199768 -34.58300781 24.18484497 C-39.80849311 26.67283951 -39.80849311 26.67283951 -42.86936951 31.3079834 C-43.15940861 34.13963055 -43.1269949 36.80601367 -42.9765625 39.6484375 C-42.95533829 41.16723007 -42.95533829 41.16723007 -42.9336853 42.71670532 C-42.8778619 45.93919306 -42.752468 49.15462919 -42.625 52.375 C-42.5748227 54.56370137 -42.52919822 56.75251218 -42.48828125 58.94140625 C-42.37824636 64.29666176 -42.21111502 69.64782738 -42 75 C-41.030625 75.28875 -40.06125 75.5775 -39.0625 75.875 C-36 77 -36 77 -35 79 C-35.66 79 -36.32 79 -37 79 C-37.33 80.65 -37.66 82.3 -38 84 C-42.0013028 83.38441495 -44.77824353 81.36262141 -48 79 C-49.21694884 76.56610233 -49.17299462 74.9077793 -49.24047852 72.18652344 C-49.26622452 71.1849823 -49.29197052 70.18344116 -49.3184967 69.15155029 C-49.40267173 64.5642132 -49.46852209 59.97703801 -49.51489258 55.38916016 C-49.54654066 52.96994859 -49.59430249 50.55089232 -49.65844727 48.13232422 C-49.74969457 44.64491422 -49.78850577 41.16029849 -49.81640625 37.671875 C-49.85455948 36.59355408 -49.89271271 35.51523315 -49.93202209 34.40423584 C-49.91310813 27.09262719 -49.91310813 27.09262719 -47.39768982 24.08267212 C-45.34105935 22.49846804 -43.28188771 21.23398289 -41 20 C-39.88874756 19.31147949 -38.77749512 18.62295898 -37.63256836 17.91357422 C-36.54596924 17.3001416 -35.45937012 16.68670898 -34.33984375 16.0546875 C-33.74627579 15.71752716 -33.15270782 15.38036682 -32.54115295 15.0329895 C-30.67614786 13.97513752 -28.8069887 12.92490369 -26.9375 11.875 C-25.06936325 10.8182029 -23.20208666 9.75989769 -21.33486938 8.70147705 C-19.57609016 7.70724372 -17.8132441 6.72021534 -16.05029297 5.73339844 C-13.66065719 4.37543349 -11.33373352 2.96291473 -9.00390625 1.5078125 C-5.5588417 -0.22143966 -3.81092092 -0.31843672 0 0 Z " fill="#9DCBEC" transform="translate(67,13)"/>\n<path d="M0 0 C0.66 0 1.32 0 2 0 C2.57500244 1.55110474 2.57500244 1.55110474 3.16162109 3.13354492 C4.58854927 6.98225381 6.01631775 10.83065051 7.44433594 14.67895508 C8.06142614 16.34228189 8.67829062 18.00569245 9.29492188 19.66918945 C10.18299505 22.06483846 11.07188844 24.46018176 11.9609375 26.85546875 C12.23497406 27.5952446 12.50901062 28.33502045 12.79135132 29.09721375 C13.88569291 32.04364026 14.98903333 34.97336891 16.18603516 37.88012695 C17 40 17 40 17.0625 42.0625 C15.25854298 45.35206868 12.32061471 46.36882084 9 48 C8.34 48 7.68 48 7 48 C6.32904297 46.27716797 6.32904297 46.27716797 5.64453125 44.51953125 C5.35384766 43.77356689 5.06316406 43.02760254 4.76367188 42.2590332 C4.12608758 40.61908653 3.49069329 38.97828685 2.85742188 37.33666992 C1.4103779 33.59027894 -0.04583921 29.85410949 -1.61328125 26.15625 C-5.14894898 17.63080893 -5.27782675 13.1656437 -1.9375 4.5625 C-1.2992664 3.03846175 -0.65601744 1.51646821 0 0 Z " fill="#12A6F8" transform="translate(80,49)"/>\n<path d="M0 0 C3 0 3 0 5 1 C2.8398936 8.57702308 0.27433371 15.96049764 -2.44921875 23.3515625 C-2.86669876 24.49160736 -3.28417877 25.63165222 -3.71430969 26.8062439 C-5.03597895 30.41350299 -6.3616718 34.0192677 -7.6875 37.625 C-8.58945996 40.08453743 -9.49115533 42.5441719 -10.39257812 45.00390625 C-12.59199376 51.00372976 -14.79470637 57.00233468 -17 63 C-18.32 62.34 -19.64 61.68 -21 61 C-19.78808541 54.87716548 -18.12463915 49.13457367 -15.91796875 43.30078125 C-15.62191238 42.5032695 -15.32585602 41.70575775 -15.02082825 40.88407898 C-14.08189431 38.35812538 -13.13501369 35.83524613 -12.1875 33.3125 C-11.25525644 30.81447519 -10.32468999 28.31583039 -9.39431763 25.81710815 C-8.78944358 24.19292691 -8.1838831 22.56900112 -7.5776062 20.94534302 C-4.98305435 13.98754807 -2.47096008 7.00260763 0 0 Z " fill="#2C3B50" transform="translate(60,43)"/>\n<path d="M0 0 C2.9481 1.47405 3.05378015 3.42365219 4.12890625 6.49609375 C4.52400391 7.61177734 4.91910156 8.72746094 5.32617188 9.87695312 C5.73416016 11.05193359 6.14214844 12.22691406 6.5625 13.4375 C7.37540931 15.74901208 8.18916851 18.0602255 9.00390625 20.37109375 C9.36299072 21.40161865 9.7220752 22.43214355 10.09204102 23.49389648 C10.92827079 25.95303978 10.92827079 25.95303978 12 28 C10.56988027 28.86646667 9.13059381 29.71781829 7.6875 30.5625 C6.88699219 31.03816406 6.08648437 31.51382813 5.26171875 32.00390625 C3 33 3 33 0 32 C-3.61633389 24.76733222 -6.51264017 16.98132759 -4 9 C-2.81719932 5.91525584 -1.49667785 2.94462666 0 0 Z " fill="#13A6F7" transform="translate(72,72)"/>\n<path d="M0 0 C0.66 0 1.32 0 2 0 C3.25 7.625 3.25 7.625 1 11 C0.34 11 -0.32 11 -1 11 C-1.33 11.66 -1.66 12.32 -2 13 C-2.66 13 -3.32 13 -4 13 C-3.52140759 11.39566191 -3.04210442 9.79153584 -2.5625 8.1875 C-2.29566406 7.29417969 -2.02882813 6.40085937 -1.75390625 5.48046875 C-1.19612127 3.64526945 -0.60655425 1.81966274 0 0 Z " fill="#2D3D53" transform="translate(68,68)"/>\n<path d="M0 0 C0.99 0.33 1.98 0.66 3 1 C4.2676439 3.73030993 4.04311598 4.87352646 3.0625 7.75 C2.711875 8.4925 2.36125 9.235 2 10 C1.34 9.34 0.68 8.68 0 8 C-0.33 8.66 -0.66 9.32 -1 10 C-1.66 10 -2.32 10 -3 10 C-2.01 6.7 -1.02 3.4 0 0 Z " fill="#2C3D53" transform="translate(74,52)"/>\n<path d="M0 0 C0.66 0 1.32 0 2 0 C1.71872579 1.48117801 1.42466268 2.95993249 1.125 4.4375 C0.96257813 5.26121094 0.80015625 6.08492188 0.6328125 6.93359375 C0.42398438 7.61550781 0.21515625 8.29742187 0 9 C-0.99 9.495 -0.99 9.495 -2 10 C-2.66 9.34 -3.32 8.68 -4 8 C-3.625 5.375 -3.625 5.375 -3 3 C-2.34 3 -1.68 3 -1 3 C-0.67 2.01 -0.34 1.02 0 0 Z " fill="#24344A" transform="translate(57,59)"/>\n<path d="M0 0 C3 0 3 0 5 1 C4.34 3.31 3.68 5.62 3 8 C2.34 7.34 1.68 6.68 1 6 C0.67 6.66 0.34 7.32 0 8 C-0.66 8 -1.32 8 -2 8 C-1.34 5.36 -0.68 2.72 0 0 Z " fill="#344256" transform="translate(60,43)"/>\n<path d="M0 0 C0.99 0.33 1.98 0.66 3 1 C3.6875 3.0625 3.6875 3.0625 4 5 C3.01 5.33 2.02 5.66 1 6 C0.67 6.66 0.34 7.32 0 8 C-0.66 8 -1.32 8 -2 8 C-1.34 5.36 -0.68 2.72 0 0 Z " fill="#364458" transform="translate(56,54)"/>\n<path d="M0 0 C0.66 0.33 1.32 0.66 2 1 C1.01 1 0.02 1 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#FFFFFF" transform="translate(105,114)"/>\n<path d="M0 0 C0.66 0.33 1.32 0.66 2 1 C1.01 1 0.02 1 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#FFFFFF" transform="translate(22,12)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(81,127)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(44,127)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(84,126)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(41,126)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(84,1)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(41,1)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(81,0)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#FFFFFF" transform="translate(44,0)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(87,125)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(39,125)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(89,124)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(37,124)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(91,123)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(93,122)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(33,122)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(95,121)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(31,121)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(97,120)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(29,120)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(100,118)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(26,118)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(100,9)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(26,9)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(97,7)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(29,7)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(95,6)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(31,6)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(93,5)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(33,5)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(35,4)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(89,3)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(37,3)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(87,2)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#FFFFFF" transform="translate(39,2)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n<path d="" fill="#FFFFFF" transform="translate(0,0)"/>\n</svg>\n';

// assets/avax.svg
var avax_default = '<svg width="1503" height="1504" viewBox="0 0 1503 1504" fill="none" xmlns="http://www.w3.org/2000/svg">\n<rect x="287" y="258" width="928" height="844" fill="white"/>\n<path fill-rule="evenodd" clip-rule="evenodd" d="M1502.5 752C1502.5 1166.77 1166.27 1503 751.5 1503C336.734 1503 0.5 1166.77 0.5 752C0.5 337.234 336.734 1 751.5 1C1166.27 1 1502.5 337.234 1502.5 752ZM538.688 1050.86H392.94C362.314 1050.86 347.186 1050.86 337.962 1044.96C327.999 1038.5 321.911 1027.8 321.173 1015.99C320.619 1005.11 328.184 991.822 343.312 965.255L703.182 330.935C718.495 303.999 726.243 290.531 736.021 285.55C746.537 280.2 759.083 280.2 769.599 285.55C779.377 290.531 787.126 303.999 802.438 330.935L876.42 460.079L876.797 460.738C893.336 489.635 901.723 504.289 905.385 519.669C909.443 536.458 909.443 554.169 905.385 570.958C901.695 586.455 893.393 601.215 876.604 630.549L687.573 964.702L687.084 965.558C670.436 994.693 661.999 1009.46 650.306 1020.6C637.576 1032.78 622.263 1041.63 605.474 1046.62C590.161 1050.86 573.004 1050.86 538.688 1050.86ZM906.75 1050.86H1115.59C1146.4 1050.86 1161.9 1050.86 1171.13 1044.78C1181.09 1038.32 1187.36 1027.43 1187.92 1015.63C1188.45 1005.1 1181.05 992.33 1166.55 967.307C1166.05 966.455 1165.55 965.588 1165.04 964.706L1060.43 785.75L1059.24 783.735C1044.54 758.877 1037.12 746.324 1027.59 741.472C1017.08 736.121 1004.71 736.121 994.199 741.472C984.605 746.453 976.857 759.552 961.544 785.934L857.306 964.891L856.949 965.507C841.69 991.847 834.064 1005.01 834.614 1015.81C835.352 1027.62 841.44 1038.5 851.402 1044.96C860.443 1050.86 875.94 1050.86 906.75 1050.86Z" fill="#E84142"/>\n</svg>\n';

// assets/base.svg
var base_default = '<?xml version="1.0" encoding="UTF-8"?>\n<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="128" height="128">\n<path d="M0 0 C1.093125 0.49757813 2.18625 0.99515625 3.3125 1.5078125 C10.06931076 4.87057711 15.49181938 8.80395794 20.87890625 14.08203125 C22.87547409 16.06717759 22.87547409 16.06717759 25.21484375 17.07421875 C27 18 27 18 28 21 C28.66 21.639375 29.32 22.27875 30 22.9375 C32.12020241 25.12395873 32.54229253 26.0706722 33 29 C33.6070608 31.94858104 33.79947406 32.79947406 36 35 C39.47745395 38.47745395 39.04119758 43.38189242 39.11352539 48.09936523 C39.11336951 49.58578414 39.10786705 51.0722099 39.09765625 52.55859375 C39.09553383 53.74232323 39.09553383 53.74232323 39.09336853 54.94996643 C39.08781555 57.44585115 39.07527208 59.94164285 39.0625 62.4375 C39.05747891 64.13997265 39.05291707 65.84244673 39.04882812 67.54492188 C39.03786158 71.69664988 39.02062991 75.84830922 39 80 C38.34 80 37.68 80 37 80 C36.979375 81.093125 36.95875 82.18625 36.9375 83.3125 C36.22048526 89.37453367 32.62459968 94.23695792 29 99 C28.01 99.495 28.01 99.495 27 100 C26.71125 100.639375 26.4225 101.27875 26.125 101.9375 C25 104 25 104 23.23046875 104.8671875 C20.46711277 106.27064325 18.49945155 108.12414539 16.1875 110.1875 C0.5048511 123.22133689 -17.24131531 125.35442597 -37 124 C-45.46981099 122.87259948 -52.80044543 118.77924499 -60.125 114.5859375 C-62.92947691 112.95544274 -62.92947691 112.95544274 -65.80859375 111.91015625 C-68.59238152 110.75396632 -68.78463592 109.67380097 -70 107 C-71.90336809 105.34329588 -71.90336809 105.34329588 -74 104 C-77 102 -77 102 -78 99 C-78.99 98.0409375 -78.99 98.0409375 -80 97.0625 C-82.13342004 94.86241058 -82.45306932 93.91696362 -83 91 C-83.309375 90.401875 -83.61875 89.80375 -83.9375 89.1875 C-85.3736279 86.23076608 -86.14735047 83.16698396 -87 80 C-87.66 80 -88.32 80 -89 80 C-89 74.39 -89 68.78 -89 63 C-61.94 63 -34.88 63 -7 63 C-7 61.02 -7 59.04 -7 57 C-34.06 57 -61.12 57 -89 57 C-89 51.39 -89 45.78 -89 40 C-88.34 40 -87.68 40 -87 40 C-86.979375 38.906875 -86.95875 37.81375 -86.9375 36.6875 C-86.22048526 30.62546633 -82.62459968 25.76304208 -79 21 C-78.34 20.67 -77.68 20.34 -77 20 C-76.71125 19.360625 -76.4225 18.72125 -76.125 18.0625 C-75 16 -75 16 -73.23046875 15.1328125 C-70.46711277 13.72935675 -68.49945155 11.87585461 -66.1875 9.8125 C-48.54505487 -4.85012196 -21.20081825 -9.73624534 0 0 Z M-85 33 C-84 35 -84 35 -84 35 Z M36 38 C37 40 37 40 37 40 Z M37 40 C38 43 38 43 38 43 Z M-6 57 C-6 58.98 -6 60.96 -6 63 C-5.67 63 -5.34 63 -5 63 C-5 61.02 -5 59.04 -5 57 C-5.33 57 -5.66 57 -6 57 Z M34 85 C35 87 35 87 35 87 Z " fill="#0132FF" transform="translate(89,4)"/>\n<path d="M0 0 C0.66 0.33 1.32 0.66 2 1 C1.01 1 0.02 1 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#000FFF" transform="translate(105,114)"/>\n<path d="M0 0 C0.66 0.33 1.32 0.66 2 1 C1.01 1 0.02 1 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " fill="#000FFF" transform="translate(22,12)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0031FF" transform="translate(81,127)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0031FF" transform="translate(44,127)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0038FF" transform="translate(84,126)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0038FF" transform="translate(41,126)"/>\n<path d="" fill="#0038FF" transform="translate(0,0)"/>\n<path d="" fill="#0038FF" transform="translate(0,0)"/>\n<path d="" fill="#0038FF" transform="translate(0,0)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0038FF" transform="translate(84,1)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0038FF" transform="translate(41,1)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0031FF" transform="translate(81,0)"/>\n<path d="M0 0 C3 1 3 1 3 1 Z " fill="#0031FF" transform="translate(44,0)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(87,125)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(39,125)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(89,124)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(37,124)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(91,123)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(93,122)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(33,122)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#0000FF" transform="translate(95,121)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#0000FF" transform="translate(31,121)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(97,120)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(29,120)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(100,118)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(26,118)"/>\n<path d="" fill="#002AFF" transform="translate(0,0)"/>\n<path d="" fill="#002AFF" transform="translate(0,0)"/>\n<path d="" fill="#001FFF" transform="translate(0,0)"/>\n<path d="" fill="#001FFF" transform="translate(0,0)"/>\n<path d="" fill="#001FFF" transform="translate(0,0)"/>\n<path d="" fill="#002AFF" transform="translate(0,0)"/>\n<path d="" fill="#001FFF" transform="translate(0,0)"/>\n<path d="" fill="#002AFF" transform="translate(0,0)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#0000FF" transform="translate(105,13)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(100,9)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(26,9)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(97,7)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(29,7)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#0000FF" transform="translate(95,6)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#0000FF" transform="translate(31,6)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(93,5)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(33,5)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(91,4)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(35,4)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(89,3)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(37,3)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(87,2)"/>\n<path d="M0 0 C2 1 2 1 2 1 Z " fill="#002AFF" transform="translate(39,2)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#003FFF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#003FFF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#003FFF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#003FFF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#003FFF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0000FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n<path d="" fill="#0055FF" transform="translate(0,0)"/>\n</svg>\n';

// assets/bnb.svg
var bnb_default = '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator 26.0.1, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\n	 viewBox="0 0 2496 2496" style="enable-background:new 0 0 2496 2496;" xml:space="preserve">\n<g>\n	<path style="fill-rule:evenodd;clip-rule:evenodd;fill:#F0B90B;" d="M1248,0c689.3,0,1248,558.7,1248,1248s-558.7,1248-1248,1248\n		S0,1937.3,0,1248S558.7,0,1248,0L1248,0z"/>\n	<path style="fill:#FFFFFF;" d="M685.9,1248l0.9,330l280.4,165v193.2l-444.5-260.7v-524L685.9,1248L685.9,1248z M685.9,918v192.3\n		l-163.3-96.6V821.4l163.3-96.6l164.1,96.6L685.9,918L685.9,918z M1084.3,821.4l163.3-96.6l164.1,96.6L1247.6,918L1084.3,821.4\n		L1084.3,821.4z"/>\n	<path style="fill:#FFFFFF;" d="M803.9,1509.6v-193.2l163.3,96.6v192.3L803.9,1509.6L803.9,1509.6z M1084.3,1812.2l163.3,96.6\n		l164.1-96.6v192.3l-164.1,96.6l-163.3-96.6V1812.2L1084.3,1812.2z M1645.9,821.4l163.3-96.6l164.1,96.6v192.3l-164.1,96.6V918\n		L1645.9,821.4L1645.9,821.4L1645.9,821.4z M1809.2,1578l0.9-330l163.3-96.6v524l-444.5,260.7v-193.2L1809.2,1578L1809.2,1578\n		L1809.2,1578z"/>\n	<polygon style="fill:#FFFFFF;" points="1692.1,1509.6 1528.8,1605.3 1528.8,1413 1692.1,1316.4 1692.1,1509.6 	"/>\n	<path style="fill:#FFFFFF;" d="M1692.1,986.4l0.9,193.2l-281.2,165v330.8l-163.3,95.7l-163.3-95.7v-330.8l-281.2-165V986.4\n		L968,889.8l279.5,165.8l281.2-165.8l164.1,96.6H1692.1L1692.1,986.4z M803.9,656.5l443.7-261.6l444.5,261.6l-163.3,96.6\n		l-281.2-165.8L967.2,753.1L803.9,656.5L803.9,656.5z"/>\n</g>\n</svg>\n';

// assets/bsc.svg
var bsc_default = '<?xml version="1.0" encoding="UTF-8"?>\n<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="128" height="128">\n<path d="M0 0 C13.4049791 10.08466889 22.8895283 24.50756459 25.4140625 41.22265625 C27.18485288 61.98721061 23.29842818 79.57058598 9.65625 95.8125 C-1.52088628 107.82694788 -16.23240541 115.81854174 -32.78515625 116.55859375 C-53.04635469 116.8915543 -69.39297325 112.35679155 -84.5859375 98.22265625 C-98.11616884 84.40360224 -103.01172963 68.53868692 -102.95166016 49.61206055 C-102.62380549 31.62065989 -94.95829184 16.37822505 -82.15625 3.84375 C-58.82102307 -16.61785106 -25.26462465 -17.36465894 0 0 Z " fill="#19191C" transform="translate(102.5859375,11.77734375)"/>\n<path d="M0 0 C2.5867313 1.53182994 5.0286563 3.20733553 7.5 4.91796875 C9.95994317 6.28696717 9.95994317 6.28696717 12.52734375 5.34375 C15.68450736 3.62800864 18.75645524 1.80842009 21.81640625 -0.07421875 C24.43553188 -1.18465305 25.38542348 -1.00764612 28 0 C30.01526169 0.96887581 32.01833966 1.9641321 34 3 C34 6.63 34 10.26 34 14 C33.00097656 14.36867188 32.00195312 14.73734375 30.97265625 15.1171875 C26.89336888 16.86358163 22.9377926 18.5773891 20 22 C18.80091926 25.84825459 18.9323594 29.66740027 19.26000977 33.65185547 C19.40784974 35.91777356 19.51010623 37.78419924 19 40 C16.77879479 42.20713523 15.01095014 42.83478155 12 44 C9.3125 43.4375 9.3125 43.4375 7 42 C6.28972656 41.64421875 5.57945313 41.2884375 4.84765625 40.921875 C3 39 3 39 2.8828125 35.26953125 C2.92269287 34.5520874 2.96257324 33.83464355 3.00366211 33.09545898 C3.47999541 26.2897958 3.47999541 26.2897958 0.59619141 20.42285156 C-3.25044869 17.54186399 -7.52944836 15.70169385 -12 14 C-12 10.37 -12 6.74 -12 3 C-4.93382013 -1.57223403 -4.93382013 -1.57223403 0 0 Z " fill="#EDB60C" transform="translate(53,47)"/>\n<path d="M0 0 C5.75 1.75 5.75 1.75 8 4 C7.95829339 5.93935747 7.91045652 7.87892883 7.82055664 9.81665039 C7.46570731 16.67967068 7.46570731 16.67967068 10.41259766 22.58154297 C14.25650555 25.46101427 18.53231648 27.29939788 23 29 C23 32.3 23 35.6 23 39 C18.05560901 37.26946315 13.72834891 34.60713969 9.25 31.9375 C8.47011719 31.47794922 7.69023438 31.01839844 6.88671875 30.54492188 C1.14457289 27.14457289 1.14457289 27.14457289 0 26 C-0.08748207 24.07332493 -0.10697334 22.14348139 -0.09765625 20.21484375 C-0.09443359 19.04501953 -0.09121094 17.87519531 -0.08789062 16.66992188 C-0.07951172 15.43822266 -0.07113281 14.20652344 -0.0625 12.9375 C-0.05798828 11.70193359 -0.05347656 10.46636719 -0.04882812 9.19335938 C-0.03699608 6.12885883 -0.02051173 3.06445279 0 0 Z " fill="#EAB40C" transform="translate(27,60)"/>\n<path d="M0 0 C4.39231949 1.82234532 8.3115905 4.22564513 12.3125 6.78125 C13.14394531 7.30138672 13.97539063 7.82152344 14.83203125 8.35742188 C16.87286363 9.63587434 18.90757581 10.92307403 20.9375 12.21875 C18.75718702 14.81835394 17.28297738 16.10297091 14.03515625 17.19140625 C9.10429761 17.23493211 6.43759223 14.45357098 2.62109375 11.58984375 C0.03512452 9.90139165 0.03512452 9.90139165 -2.62109375 10.8359375 C-5.71885678 12.59051048 -8.76234429 14.40615268 -11.78125 16.29296875 C-14.72714806 17.48847875 -16.08696503 17.29691061 -19.0625 16.21875 C-20.42661969 14.91693088 -21.76421941 13.58623787 -23.0625 12.21875 C-19.87114635 10.17010685 -16.65712258 8.16011802 -13.4375 6.15625 C-12.53386719 5.57552734 -11.63023438 4.99480469 -10.69921875 4.39648438 C-4.03892806 0.28849486 -4.03892806 0.28849486 0 0 Z " fill="#EAB40C" transform="translate(65.0625,20.78125)"/>\n<path d="M0 0 C2.05666939 22.52844013 2.05666939 22.52844013 -1.14697266 27.93603516 C-4.4934922 31.12208223 -8.71796808 32.49761851 -13 34 C-14.59116342 34.95373225 -16.16021921 35.94699495 -17.6875 37 C-21 39 -21 39 -23 39 C-23 35.7 -23 32.4 -23 29 C-22.00097656 28.61972656 -21.00195312 28.23945312 -19.97265625 27.84765625 C-15.92701493 26.08262568 -11.97305666 24.35184302 -9 21 C-7.78248574 17.36713784 -7.8834591 13.77858681 -8.17211914 9.99243164 C-8.3125 7.828125 -8.3125 7.828125 -8 4 C-3.42857143 0 -3.42857143 0 0 0 Z " fill="#EBB50C" transform="translate(101,60)"/>\n<path d="M0 0 C0.763125 0.474375 1.52625 0.94875 2.3125 1.4375 C3.35470703 2.07171875 3.35470703 2.07171875 4.41796875 2.71875 C6.3125 4.4375 6.3125 4.4375 6.9140625 6.77734375 C6.93823037 9.45594987 6.89549501 11.81830919 6.3125 14.4375 C1.93154762 18.4375 1.93154762 18.4375 -1.6875 18.4375 C-1.67847656 17.83421875 -1.66945313 17.2309375 -1.66015625 16.609375 C-1.75501913 14.05220177 -1.94416039 11.89136542 -2.6875 9.4375 C-4.91360045 7.39869166 -6.85078604 6.6237622 -9.6875 5.4375 C-9.6875 4.7775 -9.6875 4.1175 -9.6875 3.4375 C-3.44856195 -0.72179204 -3.44856195 -0.72179204 0 0 Z " fill="#E9B30C" transform="translate(94.6875,37.5625)"/>\n<path d="M0 0 C0.763125 0.474375 1.52625 0.94875 2.3125 1.4375 C3.075625 1.80875 3.83875 2.18 4.625 2.5625 C5.181875 2.85125 5.73875 3.14 6.3125 3.4375 C6.3125 4.0975 6.3125 4.7575 6.3125 5.4375 C4.6109375 6.1490625 4.6109375 6.1490625 2.875 6.875 C0.34530505 8.27755264 -0.52456442 8.89962744 -1.375 11.70703125 C-1.60284119 13.96764308 -1.72146897 16.16643152 -1.6875 18.4375 C-7.4375 16.6875 -7.4375 16.6875 -9.6875 14.4375 C-10.37281241 11.01093793 -10.39452953 7.86016568 -9.6875 4.4375 C-7.08260444 0.99113536 -4.31850379 -0.90387289 0 0 Z " fill="#E9B30C" transform="translate(36.6875,37.5625)"/>\n<path d="M0 0 C0.9075 0.33 1.815 0.66 2.75 1 C7.83187692 2.56365444 11.13559253 1.76887544 16 0 C16.35471179 3.07416886 16.5051691 5.93741236 16 9 C13.375 11.625 13.375 11.625 10 13 C6.74691376 12.93493828 4.5995968 12.25246181 1.625 11 C-1.02562036 7.73769802 -0.30498968 4.04111324 0 0 Z " fill="#ECB50C" transform="translate(56,94)"/>\n<path d="M0 0 C3.10343799 1.20689255 6.01193893 2.50596946 9 4 C9 7.3 9 10.6 9 14 C5.89656201 12.79310745 2.98806107 11.49403054 0 10 C0 6.7 0 3.4 0 0 Z " fill="#DBA90D" transform="translate(41,68)"/>\n<path d="M0 0 C0 3.3 0 6.6 0 10 C-6.75 14 -6.75 14 -9 14 C-9 10.7 -9 7.4 -9 4 C-2.25 0 -2.25 0 0 0 Z " fill="#DCA90D" transform="translate(87,68)"/>\n<path d="M0 0 C0.763125 0.45375 1.52625 0.9075 2.3125 1.375 C3.075625 1.74625 3.83875 2.1175 4.625 2.5 C5.181875 2.78875 5.73875 3.0775 6.3125 3.375 C6.3125 4.035 6.3125 4.695 6.3125 5.375 C1.89314516 8.32123656 1.89314516 8.32123656 -0.6875 9.375 C-3.375 8.75 -3.375 8.75 -5.6875 7.375 C-6.450625 7.00375 -7.21375 6.6325 -8 6.25 C-8.8353125 5.816875 -8.8353125 5.816875 -9.6875 5.375 C-9.6875 4.715 -9.6875 4.055 -9.6875 3.375 C-3.42887931 -0.79741379 -3.42887931 -0.79741379 0 0 Z " fill="#E1AD0D" transform="translate(65.6875,37.625)"/>\n</svg>\n';

// assets/eth.svg
var eth_default = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n<!-- Creator: CorelDRAW 2019 (64-Bit) -->\n<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" version="1.1" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd"\nviewBox="0 0 784.37 1277.39"\n xmlns:xlink="http://www.w3.org/1999/xlink"\n xmlns:xodm="http://www.corel.com/coreldraw/odm/2003">\n <g id="Layer_x0020_1">\n  <metadata id="CorelCorpID_0Corel-Layer"/>\n  <g id="_1421394342400">\n   <g>\n    <polygon fill="#343434" fill-rule="nonzero" points="392.07,0 383.5,29.11 383.5,873.74 392.07,882.29 784.13,650.54 "/>\n    <polygon fill="#8C8C8C" fill-rule="nonzero" points="392.07,0 -0,650.54 392.07,882.29 392.07,472.33 "/>\n    <polygon fill="#3C3C3B" fill-rule="nonzero" points="392.07,956.52 387.24,962.41 387.24,1263.28 392.07,1277.38 784.37,724.89 "/>\n    <polygon fill="#8C8C8C" fill-rule="nonzero" points="392.07,1277.38 392.07,956.52 -0,724.89 "/>\n    <polygon fill="#141414" fill-rule="nonzero" points="392.07,882.29 784.13,650.54 392.07,472.33 "/>\n    <polygon fill="#393939" fill-rule="nonzero" points="0,650.54 392.07,882.29 392.07,472.33 "/>\n   </g>\n  </g>\n </g>\n</svg>\n';

// assets/dai.svg
var dai_default = '<?xml version="1.0" encoding="utf-8"?>\n\r<!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->\n<svg width="800px" height="800px" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\n\r<g fill="none" fill-rule="evenodd">\n\r<circle fill="#F4B731" fill-rule="nonzero" cx="16" cy="16" r="16"/>\n\r<path d="M9.277 8h6.552c3.985 0 7.006 2.116 8.13 5.194H26v1.861h-1.611c.031.294.047.594.047.898v.046c0 .342-.02.68-.06 1.01H26v1.86h-2.08C22.767 21.905 19.77 24 15.83 24H9.277v-5.131H7v-1.86h2.277v-1.954H7v-1.86h2.277V8zm1.831 10.869v3.462h4.72c2.914 0 5.078-1.387 6.085-3.462H11.108zm11.366-1.86H11.108v-1.954h11.37c.041.307.063.622.063.944v.045c0 .329-.023.65-.067.964zM15.83 9.665c2.926 0 5.097 1.424 6.098 3.528h-10.82V9.666h4.72z" fill="#FFF"/>\n\r</g>\n\r</svg>';

// assets/matic.svg
var matic_default = '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator 24.0.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\n	 viewBox="0 0 178 161" style="enable-background:new 0 0 178 161;" xml:space="preserve">\n<style type="text/css">\n	.st0{fill:#6C00F6;}\n</style>\n<path class="st0" d="M66.8,54.7l-16.7-9.7L0,74.1v58l50.1,29l50.1-29V41.9L128,25.8l27.8,16.1v32.2L128,90.2l-16.7-9.7v25.8\n	l16.7,9.7l50.1-29V29L128,0L77.9,29v90.2l-27.8,16.1l-27.8-16.1V86.9l27.8-16.1l16.7,9.7V54.7z"/>\n</svg>\n';

// assets/op.svg
var op_default = '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator 26.0.1, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\n	 viewBox="0 0 500 500" style="enable-background:new 0 0 500 500;" xml:space="preserve">\n<style type="text/css">\n	.st0{fill:#FF0420;}\n	.st1{fill:#FFFFFF;}\n</style>\n<circle class="st0" cx="250" cy="250" r="250"/>\n<path class="st1" d="M177.1,316.4c-14.9,0-27.1-3.5-36.6-10.5c-9.4-7.1-14.1-17.3-14.1-30.4c0-2.8,0.3-6.1,0.9-10.1\n	c1.6-9,3.9-19.8,6.9-32.5c8.5-34.4,30.5-51.6,65.9-51.6c9.6,0,18.3,1.6,25.9,4.9c7.6,3.1,13.6,7.9,18,14.3\n	c4.4,6.3,6.6,13.8,6.6,22.5c0,2.6-0.3,5.9-0.9,9.9c-1.9,11.1-4.1,22-6.8,32.5c-4.4,17.1-11.9,30-22.7,38.5\n	C209.5,312.3,195.1,316.4,177.1,316.4z M179.8,289.4c7,0,12.9-2.1,17.8-6.2c5-4.1,8.6-10.4,10.7-19c2.9-11.8,5.1-22,6.6-30.8\n	c0.5-2.6,0.8-5.3,0.8-8.1c0-11.4-5.9-17.1-17.8-17.1c-7,0-13,2.1-18,6.2c-4.9,4.1-8.4,10.4-10.5,19c-2.3,8.4-4.5,18.6-6.8,30.8\n	c-0.5,2.5-0.8,5.1-0.8,7.9C161.7,283.7,167.8,289.4,179.8,289.4z"/>\n<path class="st1" d="M259.3,314.6c-1.4,0-2.4-0.4-3.2-1.3c-0.6-1-0.8-2.1-0.6-3.4l25.9-122c0.2-1.4,0.9-2.5,2.1-3.4\n	c1.1-0.9,2.3-1.3,3.6-1.3H337c13.9,0,25,2.9,33.4,8.6c8.5,5.8,12.8,14.1,12.8,25c0,3.1-0.4,6.4-1.1,9.8c-3.1,14.4-9.4,25-19,31.9\n	c-9.4,6.9-22.3,10.3-38.7,10.3h-25.3l-8.6,41.1c-0.3,1.4-0.9,2.5-2.1,3.4c-1.1,0.9-2.3,1.3-3.6,1.3H259.3z M325.7,242.9\n	c5.3,0,9.8-1.4,13.7-4.3c4-2.9,6.6-7,7.9-12.4c0.4-2.1,0.6-4,0.6-5.6c0-3.6-1.1-6.4-3.2-8.3c-2.1-2-5.8-3-10.9-3h-22.5l-7.1,33.6\n	H325.7z"/>\n</svg>\n';

// assets/usdc.svg
var usdc_default = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256" id="Usdc--Streamline-Cryptocurrency" height="256" width="256">\n  <desc>\n    Usdc Streamline Icon: https://streamlinehq.com\n  </desc>\n  <path fill="#3e73c4" d="M128 256c70.6928 0 128 -57.3072 128 -128 0 -70.69248 -57.3072 -128 -128 -128C57.30752 0 0 57.30752 0 128c0 70.6928 57.30752 128 128 128Z" stroke-width="8"></path>\n  <path fill="#ffffff" d="M160.1768 144.992c0 -16.992 -10.24 -22.816 -30.72 -25.248 -14.624 -1.944 -17.544 -5.824 -17.544 -12.624 0 -6.8 4.88 -11.168 14.624 -11.168 8.776 0 13.656 2.912 16.088 10.2 0.2528 0.7048 0.716 1.3152 1.3272 1.748 0.6104 0.4336 1.3392 0.6696 2.0888 0.676h7.8c0.4504 0.012 0.8984 -0.0672 1.3176 -0.2336 0.4184 -0.1664 0.7992 -0.4168 1.1184 -0.7344 0.3192 -0.3176 0.5712 -0.6976 0.7392 -1.1152 0.1688 -0.4184 0.2504 -0.8664 0.2408 -1.3168v-0.48c-0.9536 -5.2728 -3.6216 -10.0832 -7.5896 -13.684 -3.968 -3.6008 -9.0144 -5.7896 -14.3544 -6.228V73.13608c0 -1.944 -1.464 -3.4 -3.896 -3.888h-7.32c-1.944 0 -3.408 1.456 -3.896 3.888V84.304c-14.632 1.936 -23.888 11.648 -23.888 23.792 0 16.016 9.744 22.328 30.224 24.76 13.656 2.424 18.04 5.344 18.04 13.112 0 7.76 -6.824 13.104 -16.088 13.104 -12.68 0 -17.064 -5.336 -18.528 -12.624 -0.48 -1.936 -1.952 -2.912 -3.416 -2.912h-8.288c-0.4504 -0.0112 -0.8976 0.0696 -1.3152 0.2368 -0.4184 0.1664 -0.7976 0.4168 -1.1168 0.7344 -0.3184 0.3176 -0.5688 0.6968 -0.7368 1.1144 -0.168 0.4176 -0.2496 0.8648 -0.2392 1.3144v0.48c1.944 12.144 9.752 20.88 25.84 23.312v11.656c0 1.936 1.464 3.4 3.896 3.88h7.32c1.944 0 3.408 -1.456 3.896 -3.88V170.72c14.632 -2.424 24.376 -12.624 24.376 -25.736v0.008Z" stroke-width="8"></path>\n  <path fill="#ffffff" d="M103.136 195.976c-38.03168 -13.6 -57.53568 -55.84 -43.39168 -93.224 7.312 -20.4 23.39968 -35.928 43.39168 -43.216 1.952 -0.968 2.92 -2.424 2.92 -4.856v-6.8c0 -1.936 -0.968 -3.392 -2.92 -3.88 -0.488 0 -1.464 0 -1.952 0.48 -10.972 3.42656 -21.1584 8.98984 -29.97232 16.36936 -8.81368 7.3796 -16.08048 16.42968 -21.38216 26.62904 -5.30168 10.2 -8.53344 21.3472 -9.50912 32.8008 -0.97568 11.4536 0.32392 22.9872 3.82392 33.9368 8.768 27.2 29.736 48.08 57.03968 56.816 1.952 0.968 3.904 0 4.384 -1.944 0.488 -0.48 0.488 -0.976 0.488 -1.944v-6.8c0 -1.456 -1.456 -3.392 -2.92 -4.368Zm51.68 -151.488c-1.952 -0.976 -3.904 0 -4.384 1.936 -0.488 0.488 -0.488 0.976 -0.488 1.944v6.8c0 1.944 1.456 3.88 2.92 4.856 38.032 13.6 57.536 55.84 43.392 93.224 -7.312 20.4 -23.4 35.928 -43.392 43.216 -1.952 0.968 -2.92 2.424 -2.92 4.856v6.8c0 1.936 0.968 3.392 2.92 3.88 0.488 0 1.464 0 1.952 -0.48 10.9728 -3.4264 21.1592 -8.9896 29.9728 -16.3696 8.8136 -7.3792 16.0808 -16.4296 21.3824 -26.6288 5.3016 -10.2 8.5336 -21.3472 9.5088 -32.8008 0.976 -11.4536 -0.324 -22.9872 -3.824 -33.9368 -8.768 -27.68 -30.224 -48.56 -57.04 -57.296Z" stroke-width="8"></path>\n</svg>';

// assets/usdt.svg
var usdt_default = '<?xml version="1.0" encoding="utf-8"?>\n\r<!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->\n<svg width="800px" height="800px" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\n\r<g fill="none" fill-rule="evenodd">\n\r<circle cx="16" cy="16" r="16" fill="#26A17B"/>\n\r<path fill="#FFF" d="M17.922 17.383v-.002c-.11.008-.677.042-1.942.042-1.01 0-1.721-.03-1.971-.042v.003c-3.888-.171-6.79-.848-6.79-1.658 0-.809 2.902-1.486 6.79-1.66v2.644c.254.018.982.061 1.988.061 1.207 0 1.812-.05 1.925-.06v-2.643c3.88.173 6.775.85 6.775 1.658 0 .81-2.895 1.485-6.775 1.657m0-3.59v-2.366h5.414V7.819H8.595v3.608h5.414v2.365c-4.4.202-7.709 1.074-7.709 2.118 0 1.044 3.309 1.915 7.709 2.118v7.582h3.913v-7.584c4.393-.202 7.694-1.073 7.694-2.116 0-1.043-3.301-1.914-7.694-2.117"/>\n\r</g>\n\r</svg>';

// src/utils/asset-imgs.ts
var ARBITRUM_IMG = arbitrum_default;
var BASE_IMG = base_default;
var AVALANCHE_IMG = avax_default;
var OP_IMG = op_default;
var ETH_IMG = eth_default;
var BSC_IMG = bsc_default;
var AVAX_IMG = avax_default;
var BNB_IMG = bnb_default;
var DAI_IMG = dai_default;
var MATIC_IMG = matic_default;
var USDC_IMG = usdc_default;
var USDT_IMG = usdt_default;

// src/testnets/arbitrum-sepolia/tokens/usdc.ts
var USDC = {
  name: "USD Coin",
  chainId: import_chains2.arbitrumSepolia.id,
  address: deployments_default[import_chains2.arbitrumSepolia.id].stableTokenAddress,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default2 = { [USDC.address]: USDC };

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
var eth_default2 = { [ETH.address]: ETH };

// src/testnets/arbitrum-sepolia/index.ts
var tokens = __spreadValues(__spreadValues({}, eth_default2), usdc_default2);
var arbitrumSepoliaChainConfig = {
  [import_chains4.arbitrumSepolia.id]: {
    attpAddress: deployments_default[import_chains4.arbitrumSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[11155420].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains4.arbitrumSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains4.arbitrumSepolia.id].blockNumber,
    image: ARBITRUM_IMG,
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
var usdc_default3 = { [USDC2.address]: USDC2 };

// src/testnets/avalanche-fuji/tokens/avax.ts
var import_chains6 = require("viem/chains");
var AVAX = {
  name: "Avax",
  chainId: import_chains6.avalancheFuji.id,
  address: ZeroAddress,
  symbol: "AVAX",
  image: AVAX_IMG
};
var avax_default2 = { [AVAX.address]: AVAX };

// src/testnets/avalanche-fuji/index.ts
var tokens2 = __spreadValues(__spreadValues({}, avax_default2), usdc_default3);
var avalancheFujiChainConfig = {
  [import_chains7.avalancheFuji.id]: {
    attpAddress: deployments_default[import_chains7.avalancheFuji.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains7.avalancheFuji.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains7.avalancheFuji.id].swapperAddress,
    blockNumber: deployments_default[import_chains7.avalancheFuji.id].blockNumber,
    image: AVALANCHE_IMG,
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
var usdc_default4 = { [USDC3.address]: USDC3 };

// src/testnets/base-sepolia/tokens/eth.ts
var import_chains9 = require("viem/chains");
var ETH2 = {
  name: "Ether",
  chainId: import_chains9.baseSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default3 = { [ETH2.address]: ETH2 };

// src/testnets/base-sepolia/index.ts
var tokens3 = __spreadValues(__spreadValues({}, eth_default3), usdc_default4);
var baseSepoliaChainConfig = {
  [import_chains10.baseSepolia.id]: {
    attpAddress: deployments_default[import_chains10.baseSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains10.baseSepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains10.baseSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains10.baseSepolia.id].blockNumber,
    image: BASE_IMG,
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
var usdc_default5 = { [USDC4.address]: USDC4 };

// src/testnets/bsc-testnet/tokens/bnb.ts
var import_chains12 = require("viem/chains");
var BNB = {
  name: "BNB",
  chainId: import_chains12.bscTestnet.id,
  address: ZeroAddress,
  symbol: "BNB",
  image: BNB_IMG
};
var bnb_default2 = { [BNB.address]: BNB };

// src/testnets/bsc-testnet/index.ts
var tokens4 = __spreadValues(__spreadValues({}, bnb_default2), usdc_default5);
var bscTestnetChainConfig = {
  [import_chains13.bscTestnet.id]: {
    attpAddress: deployments_default[import_chains13.bscTestnet.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains13.bscTestnet.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains13.bscTestnet.id].swapperAddress,
    blockNumber: deployments_default[import_chains13.bscTestnet.id].blockNumber,
    image: BSC_IMG,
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
var usdc_default6 = { [USDC5.address]: USDC5 };

// src/testnets/optimism-sepolia/tokens/eth.ts
var import_chains15 = require("viem/chains");
var ETH3 = {
  name: "Ether",
  chainId: import_chains15.optimismSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default4 = { [ETH3.address]: ETH3 };

// src/testnets/optimism-sepolia/index.ts
var tokens5 = __spreadValues(__spreadValues({}, eth_default4), usdc_default6);
var optimismSepoliaChainConfig = {
  [import_chains16.optimismSepolia.id]: {
    attpAddress: deployments_default[import_chains16.optimismSepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains16.optimismSepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains16.optimismSepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains16.optimismSepolia.id].blockNumber,
    image: OP_IMG,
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
var usdc_default7 = { [USDC6.address]: USDC6 };

// src/testnets/sepolia/tokens/eth.ts
var import_chains18 = require("viem/chains");
var ETH4 = {
  name: "Ether",
  chainId: import_chains18.sepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default5 = { [ETH4.address]: ETH4 };

// src/testnets/sepolia/index.ts
var tokens6 = __spreadValues(__spreadValues({}, eth_default5), usdc_default7);
var sepoliaChainConfig = {
  [import_chains19.sepolia.id]: {
    attpAddress: deployments_default[import_chains19.sepolia.id].mainAddress,
    oracleRegistryAddress: deployments_default[import_chains19.sepolia.id].oracleRegistryAddress,
    swapperAddress: deployments_default[import_chains19.sepolia.id].swapperAddress,
    blockNumber: deployments_default[import_chains19.sepolia.id].blockNumber,
    image: ETH_IMG,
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