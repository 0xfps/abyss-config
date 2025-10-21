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

// assets/avax.svg
var avax_default = '<svg width="1503" height="1504" viewBox="0 0 1503 1504" fill="none" xmlns="http://www.w3.org/2000/svg">\n<rect x="287" y="258" width="928" height="844" fill="white"/>\n<path fill-rule="evenodd" clip-rule="evenodd" d="M1502.5 752C1502.5 1166.77 1166.27 1503 751.5 1503C336.734 1503 0.5 1166.77 0.5 752C0.5 337.234 336.734 1 751.5 1C1166.27 1 1502.5 337.234 1502.5 752ZM538.688 1050.86H392.94C362.314 1050.86 347.186 1050.86 337.962 1044.96C327.999 1038.5 321.911 1027.8 321.173 1015.99C320.619 1005.11 328.184 991.822 343.312 965.255L703.182 330.935C718.495 303.999 726.243 290.531 736.021 285.55C746.537 280.2 759.083 280.2 769.599 285.55C779.377 290.531 787.126 303.999 802.438 330.935L876.42 460.079L876.797 460.738C893.336 489.635 901.723 504.289 905.385 519.669C909.443 536.458 909.443 554.169 905.385 570.958C901.695 586.455 893.393 601.215 876.604 630.549L687.573 964.702L687.084 965.558C670.436 994.693 661.999 1009.46 650.306 1020.6C637.576 1032.78 622.263 1041.63 605.474 1046.62C590.161 1050.86 573.004 1050.86 538.688 1050.86ZM906.75 1050.86H1115.59C1146.4 1050.86 1161.9 1050.86 1171.13 1044.78C1181.09 1038.32 1187.36 1027.43 1187.92 1015.63C1188.45 1005.1 1181.05 992.33 1166.55 967.307C1166.05 966.455 1165.55 965.588 1165.04 964.706L1060.43 785.75L1059.24 783.735C1044.54 758.877 1037.12 746.324 1027.59 741.472C1017.08 736.121 1004.71 736.121 994.199 741.472C984.605 746.453 976.857 759.552 961.544 785.934L857.306 964.891L856.949 965.507C841.69 991.847 834.064 1005.01 834.614 1015.81C835.352 1027.62 841.44 1038.5 851.402 1044.96C860.443 1050.86 875.94 1050.86 906.75 1050.86Z" fill="#E84142"/>\n</svg>\n';

// assets/bnb.svg
var bnb_default = '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generator: Adobe Illustrator 26.0.1, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\n	 viewBox="0 0 2496 2496" style="enable-background:new 0 0 2496 2496;" xml:space="preserve">\n<g>\n	<path style="fill-rule:evenodd;clip-rule:evenodd;fill:#F0B90B;" d="M1248,0c689.3,0,1248,558.7,1248,1248s-558.7,1248-1248,1248\n		S0,1937.3,0,1248S558.7,0,1248,0L1248,0z"/>\n	<path style="fill:#FFFFFF;" d="M685.9,1248l0.9,330l280.4,165v193.2l-444.5-260.7v-524L685.9,1248L685.9,1248z M685.9,918v192.3\n		l-163.3-96.6V821.4l163.3-96.6l164.1,96.6L685.9,918L685.9,918z M1084.3,821.4l163.3-96.6l164.1,96.6L1247.6,918L1084.3,821.4\n		L1084.3,821.4z"/>\n	<path style="fill:#FFFFFF;" d="M803.9,1509.6v-193.2l163.3,96.6v192.3L803.9,1509.6L803.9,1509.6z M1084.3,1812.2l163.3,96.6\n		l164.1-96.6v192.3l-164.1,96.6l-163.3-96.6V1812.2L1084.3,1812.2z M1645.9,821.4l163.3-96.6l164.1,96.6v192.3l-164.1,96.6V918\n		L1645.9,821.4L1645.9,821.4L1645.9,821.4z M1809.2,1578l0.9-330l163.3-96.6v524l-444.5,260.7v-193.2L1809.2,1578L1809.2,1578\n		L1809.2,1578z"/>\n	<polygon style="fill:#FFFFFF;" points="1692.1,1509.6 1528.8,1605.3 1528.8,1413 1692.1,1316.4 1692.1,1509.6 	"/>\n	<path style="fill:#FFFFFF;" d="M1692.1,986.4l0.9,193.2l-281.2,165v330.8l-163.3,95.7l-163.3-95.7v-330.8l-281.2-165V986.4\n		L968,889.8l279.5,165.8l281.2-165.8l164.1,96.6H1692.1L1692.1,986.4z M803.9,656.5l443.7-261.6l444.5,261.6l-163.3,96.6\n		l-281.2-165.8L967.2,753.1L803.9,656.5L803.9,656.5z"/>\n</g>\n</svg>\n';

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
var OP_IMG = op_default;
var ETH_IMG = eth_default;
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
    image: AVAX_IMG,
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