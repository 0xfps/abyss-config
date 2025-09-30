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

// src/config/mainnet.ts
var mainnetConfig = {};
var mainnet_default = mainnetConfig;

// src/testnets/optimism-sepolia/index.ts
var import_chains4 = require("wagmi/chains");

// src/json/deployments.json
var deployments_default = {
  "97": {
    addresses: {
      address: "0x4848B39E385b45A4B8F96F980AC568C9bA4ee9f1",
      usdc: "0xD0eA0Bcbf4FaDA718CdCf4076A90F5979f59c39c",
      usdt: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A",
      dai: "0x42b1Ec7BCdaeD5234CA4Dde9B694De717a26cEb2"
    }
  },
  "43113": {
    addresses: {
      address: "0xdbf75825DcDFB08f758b232e3F549C8367e340D0",
      usdc: "0x59cc8d9E1280F86aaA730cCfB3c91Ea9814Fb2F3",
      usdt: "0xc39cb6Ead29bAb4c648F3BDC3bA7B6688250c315",
      dai: "0xCD774B49274FEf89D5FEBC347Ad0D1960dA17F6c"
    }
  },
  "80002": {
    addresses: {
      address: "0x4848B39E385b45A4B8F96F980AC568C9bA4ee9f1",
      usdc: "0xD0eA0Bcbf4FaDA718CdCf4076A90F5979f59c39c",
      usdt: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A",
      dai: "0x42b1Ec7BCdaeD5234CA4Dde9B694De717a26cEb2"
    }
  },
  "84532": {
    addresses: {
      address: "0xdbf75825DcDFB08f758b232e3F549C8367e340D0",
      usdc: "0x59cc8d9E1280F86aaA730cCfB3c91Ea9814Fb2F3",
      usdt: "0xc39cb6Ead29bAb4c648F3BDC3bA7B6688250c315",
      dai: "0xCD774B49274FEf89D5FEBC347Ad0D1960dA17F6c"
    }
  },
  "421614": {
    addresses: {
      address: "0xA895580745C5F4467EeF426B46DAD24956d49a95",
      usdc: "0x4848B39E385b45A4B8F96F980AC568C9bA4ee9f1",
      usdt: "0xD0eA0Bcbf4FaDA718CdCf4076A90F5979f59c39c",
      dai: "0xBd747Eb2F19B3c8c2e580E7599cBAECEe4cD9c4A"
    }
  },
  "11155111": {
    addresses: {
      address: "0x009c85f0dd55FdADD4aDF97F0f2cAfEC7edA93b7",
      usdc: "0x47F8BBa4AAAf445Cb76AD82588C4Baf744d32970",
      usdt: "0xDd42Ac2A91C0579F1EDFbA7E7ec95ffce4dBF379",
      dai: "0x512A3448Ac8750eC9Eb17Ad6Dc692C306B915B76"
    }
  },
  "11155420": {
    addresses: {
      address: "0x59cc8d9E1280F86aaA730cCfB3c91Ea9814Fb2F3",
      usdc: "0xc39cb6Ead29bAb4c648F3BDC3bA7B6688250c315",
      usdt: "0xCD774B49274FEf89D5FEBC347Ad0D1960dA17F6c",
      dai: "0x1Cc91f87bfc29AB0c21AD1Cdfd6BDEa9461f48a1"
    }
  }
};

// src/testnets/optimism-sepolia/tokens/dai.ts
var import_chains = require("viem/chains");

// src/utils/dai-img.ts
var DAI_IMG = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" id="Dai--Streamline-Cryptocurrency" height="16" width="16">
  <desc>
    Dai Streamline Icon: https://streamlinehq.com
  </desc>
  <path fill="#f4b731" d="M8 16c4.4183 0 8 -3.5817 8 -8 0 -4.41828 -3.5817 -8 -8 -8C3.58172 0 0 3.58172 0 8c0 4.4183 3.58172 8 8 8Z" stroke-width="0.5"></path>
  <path fill="#ffffff" fill-rule="evenodd" d="M4.6385 4h3.276c1.9925 0 3.503 1.058 4.065 2.597H13v0.9305h-0.8055c0.0155 0.147 0.0235 0.297 0.0235 0.449v0.023c0 0.171 -0.01 0.34 -0.03 0.505H13v0.93h-1.04C11.3835 10.9525 9.885 12 7.915 12H4.6385v-2.5655H3.5v-0.93h1.1385v-0.977H3.5v-0.93h1.1385V4Zm0.9155 5.4345v1.731h2.36c1.457 0 2.539 -0.6935 3.0425 -1.731H5.554Zm5.683 -0.93H5.554v-0.977h5.685c0.0205 0.1535 0.0315 0.311 0.0315 0.472v0.0225c0 0.1645 -0.0115 0.325 -0.0335 0.482v0.0005ZM7.915 4.8325c1.463 0 2.5485 0.712 3.049 1.764h-5.41V4.833h2.36l0.001 -0.0005Z" clip-rule="evenodd" stroke-width="0.5"></path>
</svg>
`;

// src/testnets/optimism-sepolia/tokens/dai.ts
var DAI = {
  name: "Dai Coin",
  chainId: import_chains.optimismSepolia.id,
  address: deployments_default[import_chains.optimismSepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default = { [DAI.address]: DAI };

// src/testnets/optimism-sepolia/tokens/usdc.ts
var import_chains2 = require("viem/chains");

// src/utils/usdc-image.ts
var USDC_IMG = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256" id="Usdc--Streamline-Cryptocurrency" height="256" width="256">
  <desc>
    Usdc Streamline Icon: https://streamlinehq.com
  </desc>
  <path fill="#3e73c4" d="M128 256c70.6928 0 128 -57.3072 128 -128 0 -70.69248 -57.3072 -128 -128 -128C57.30752 0 0 57.30752 0 128c0 70.6928 57.30752 128 128 128Z" stroke-width="8"></path>
  <path fill="#ffffff" d="M160.1768 144.992c0 -16.992 -10.24 -22.816 -30.72 -25.248 -14.624 -1.944 -17.544 -5.824 -17.544 -12.624 0 -6.8 4.88 -11.168 14.624 -11.168 8.776 0 13.656 2.912 16.088 10.2 0.2528 0.7048 0.716 1.3152 1.3272 1.748 0.6104 0.4336 1.3392 0.6696 2.0888 0.676h7.8c0.4504 0.012 0.8984 -0.0672 1.3176 -0.2336 0.4184 -0.1664 0.7992 -0.4168 1.1184 -0.7344 0.3192 -0.3176 0.5712 -0.6976 0.7392 -1.1152 0.1688 -0.4184 0.2504 -0.8664 0.2408 -1.3168v-0.48c-0.9536 -5.2728 -3.6216 -10.0832 -7.5896 -13.684 -3.968 -3.6008 -9.0144 -5.7896 -14.3544 -6.228V73.13608c0 -1.944 -1.464 -3.4 -3.896 -3.888h-7.32c-1.944 0 -3.408 1.456 -3.896 3.888V84.304c-14.632 1.936 -23.888 11.648 -23.888 23.792 0 16.016 9.744 22.328 30.224 24.76 13.656 2.424 18.04 5.344 18.04 13.112 0 7.76 -6.824 13.104 -16.088 13.104 -12.68 0 -17.064 -5.336 -18.528 -12.624 -0.48 -1.936 -1.952 -2.912 -3.416 -2.912h-8.288c-0.4504 -0.0112 -0.8976 0.0696 -1.3152 0.2368 -0.4184 0.1664 -0.7976 0.4168 -1.1168 0.7344 -0.3184 0.3176 -0.5688 0.6968 -0.7368 1.1144 -0.168 0.4176 -0.2496 0.8648 -0.2392 1.3144v0.48c1.944 12.144 9.752 20.88 25.84 23.312v11.656c0 1.936 1.464 3.4 3.896 3.88h7.32c1.944 0 3.408 -1.456 3.896 -3.88V170.72c14.632 -2.424 24.376 -12.624 24.376 -25.736v0.008Z" stroke-width="8"></path>
  <path fill="#ffffff" d="M103.136 195.976c-38.03168 -13.6 -57.53568 -55.84 -43.39168 -93.224 7.312 -20.4 23.39968 -35.928 43.39168 -43.216 1.952 -0.968 2.92 -2.424 2.92 -4.856v-6.8c0 -1.936 -0.968 -3.392 -2.92 -3.88 -0.488 0 -1.464 0 -1.952 0.48 -10.972 3.42656 -21.1584 8.98984 -29.97232 16.36936 -8.81368 7.3796 -16.08048 16.42968 -21.38216 26.62904 -5.30168 10.2 -8.53344 21.3472 -9.50912 32.8008 -0.97568 11.4536 0.32392 22.9872 3.82392 33.9368 8.768 27.2 29.736 48.08 57.03968 56.816 1.952 0.968 3.904 0 4.384 -1.944 0.488 -0.48 0.488 -0.976 0.488 -1.944v-6.8c0 -1.456 -1.456 -3.392 -2.92 -4.368Zm51.68 -151.488c-1.952 -0.976 -3.904 0 -4.384 1.936 -0.488 0.488 -0.488 0.976 -0.488 1.944v6.8c0 1.944 1.456 3.88 2.92 4.856 38.032 13.6 57.536 55.84 43.392 93.224 -7.312 20.4 -23.4 35.928 -43.392 43.216 -1.952 0.968 -2.92 2.424 -2.92 4.856v6.8c0 1.936 0.968 3.392 2.92 3.88 0.488 0 1.464 0 1.952 -0.48 10.9728 -3.4264 21.1592 -8.9896 29.9728 -16.3696 8.8136 -7.3792 16.0808 -16.4296 21.3824 -26.6288 5.3016 -10.2 8.5336 -21.3472 9.5088 -32.8008 0.976 -11.4536 -0.324 -22.9872 -3.824 -33.9368 -8.768 -27.68 -30.224 -48.56 -57.04 -57.296Z" stroke-width="8"></path>
</svg>
`;

// src/testnets/optimism-sepolia/tokens/usdc.ts
var USDC = {
  name: "USD Coin",
  chainId: import_chains2.optimismSepolia.id,
  address: deployments_default[import_chains2.optimismSepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default = { [USDC.address]: USDC };

// src/testnets/optimism-sepolia/tokens/usdt.ts
var import_chains3 = require("viem/chains");

// src/utils/usdt-image.ts
var USDT_IMG = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" id="Usdt--Streamline-Cryptocurrency" height="16" width="16">
  <desc>
    Usdt Streamline Icon: https://streamlinehq.com
  </desc>
  <path fill="#26a17b" d="M8 16c4.4183 0 8 -3.5817 8 -8 0 -4.41828 -3.5817 -8 -8 -8C3.58172 0 0 3.58172 0 8c0 4.4183 3.58172 8 8 8Z" stroke-width="0.5"></path>
  <path fill="#ffffff" fill-rule="evenodd" d="M8.961 8.6915v-0.001c-0.055 0.004 -0.3385 0.021 -0.971 0.021 -0.505 0 -0.8605 -0.015 -0.9855 -0.021v0.0015c-1.944 -0.0855 -3.394975 -0.424 -3.394975 -0.829 0 -0.4045 1.450975 -0.743 3.394975 -0.83v1.322c0.127 0.009 0.491 0.0305 0.994 0.0305 0.6035 0 0.906 -0.025 0.9625 -0.03v-1.3215c1.94 0.0865 3.3875 0.425 3.3875 0.829 0 0.405 -1.4475 0.7425 -3.3875 0.8285Zm0 -1.795v-1.183h2.707V3.909485H4.297525V5.7135H7.0045v1.1825c-2.199975 0.101 -3.854475 0.537 -3.854475 1.059 0 0.522 1.6545 0.9575 3.854475 1.059v3.791h1.9565v-3.792c2.1965 -0.101 3.847 -0.5365 3.847 -1.058 0 -0.5215 -1.6505 -0.957 -3.847 -1.0585Z" clip-rule="evenodd" stroke-width="0.5"></path>
</svg>
`;

// src/testnets/optimism-sepolia/tokens/usdt.ts
var USDT = {
  name: "Tether USD",
  chainId: import_chains3.optimismSepolia.id,
  address: deployments_default[import_chains3.optimismSepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default = { [USDT.address]: USDT };

// src/testnets/optimism-sepolia/index.ts
var tokens = __spreadValues(__spreadValues(__spreadValues({}, usdc_default), usdt_default), dai_default);
var optimismSepoliaChainConfig = {
  [import_chains4.optimismSepolia.id]: {
    attpAddress: deployments_default[import_chains4.optimismSepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens)
  }
};

// src/config/testnet.ts
var testnetConfig = __spreadValues({}, optimismSepoliaChainConfig);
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
  USDT_IMG
};
var index_default = attpConfig;
//# sourceMappingURL=index.js.map