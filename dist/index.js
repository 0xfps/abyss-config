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
  import_chains.arbitrumSepolia,
  import_chains.avalancheFuji,
  import_chains.baseSepolia,
  import_chains.bscTestnet,
  import_chains.optimismSepolia,
  import_chains.polygonAmoy,
  import_chains.sepolia
];

// src/testnets/arbitrum-sepolia/index.ts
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

// src/testnets/arbitrum-sepolia/tokens/dai.ts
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

// src/testnets/arbitrum-sepolia/tokens/dai.ts
var DAI = {
  name: "Dai Coin",
  chainId: import_chains2.arbitrumSepolia.id,
  address: deployments_default[import_chains2.arbitrumSepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default = { [DAI.address]: DAI };

// src/testnets/arbitrum-sepolia/tokens/usdc.ts
var import_chains3 = require("viem/chains");
var USDC = {
  name: "USD Coin",
  chainId: import_chains3.arbitrumSepolia.id,
  address: deployments_default[import_chains3.arbitrumSepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default = { [USDC.address]: USDC };

// src/testnets/arbitrum-sepolia/tokens/usdt.ts
var import_chains4 = require("viem/chains");
var USDT = {
  name: "Tether USD",
  chainId: import_chains4.arbitrumSepolia.id,
  address: deployments_default[import_chains4.arbitrumSepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default = { [USDT.address]: USDT };

// src/testnets/arbitrum-sepolia/tokens/eth.ts
var import_chains5 = require("viem/chains");

// ../../node_modules/ethers/lib.esm/constants/addresses.js
var ZeroAddress = "0x0000000000000000000000000000000000000000";

// src/testnets/arbitrum-sepolia/tokens/eth.ts
var ETH = {
  name: "Ether",
  chainId: import_chains5.arbitrumSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default = { [ETH.address]: ETH };

// src/testnets/arbitrum-sepolia/index.ts
var tokens = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default), usdc_default), usdt_default), dai_default);
var arbitrumSepoliaChainConfig = {
  [import_chains6.arbitrumSepolia.id]: {
    attpAddress: deployments_default[import_chains6.arbitrumSepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens)
  }
};

// src/testnets/avalanche-fuji/index.ts
var import_chains11 = require("wagmi/chains");

// src/testnets/avalanche-fuji/tokens/dai.ts
var import_chains7 = require("viem/chains");
var DAI2 = {
  name: "Dai Coin",
  chainId: import_chains7.avalancheFuji.id,
  address: deployments_default[import_chains7.avalancheFuji.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default2 = { [DAI2.address]: DAI2 };

// src/testnets/avalanche-fuji/tokens/usdc.ts
var import_chains8 = require("viem/chains");
var USDC2 = {
  name: "USD Coin",
  chainId: import_chains8.avalancheFuji.id,
  address: deployments_default[import_chains8.avalancheFuji.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default2 = { [USDC2.address]: USDC2 };

// src/testnets/avalanche-fuji/tokens/usdt.ts
var import_chains9 = require("viem/chains");
var USDT2 = {
  name: "Tether USD",
  chainId: import_chains9.avalancheFuji.id,
  address: deployments_default[import_chains9.avalancheFuji.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default2 = { [USDT2.address]: USDT2 };

// src/testnets/avalanche-fuji/tokens/avax.ts
var import_chains10 = require("viem/chains");
var AVAX = {
  name: "Avax",
  chainId: import_chains10.avalancheFuji.id,
  address: ZeroAddress,
  symbol: "AVAX",
  image: AVAX_IMG
};
var avax_default = { [AVAX.address]: AVAX };

// src/testnets/avalanche-fuji/index.ts
var tokens2 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, avax_default), usdc_default2), usdt_default2), dai_default2);
var avalancheFujiChainConfig = {
  [import_chains11.avalancheFuji.id]: {
    attpAddress: deployments_default[import_chains11.avalancheFuji.id].addresses.address,
    tokens: __spreadValues({}, tokens2)
  }
};

// src/testnets/base-sepolia/index.ts
var import_chains16 = require("wagmi/chains");

// src/testnets/base-sepolia/tokens/dai.ts
var import_chains12 = require("viem/chains");
var DAI3 = {
  name: "Dai Coin",
  chainId: import_chains12.baseSepolia.id,
  address: deployments_default[import_chains12.baseSepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default3 = { [DAI3.address]: DAI3 };

// src/testnets/base-sepolia/tokens/usdc.ts
var import_chains13 = require("viem/chains");
var USDC3 = {
  name: "USD Coin",
  chainId: import_chains13.baseSepolia.id,
  address: deployments_default[import_chains13.baseSepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default3 = { [USDC3.address]: USDC3 };

// src/testnets/base-sepolia/tokens/usdt.ts
var import_chains14 = require("viem/chains");
var USDT3 = {
  name: "Tether USD",
  chainId: import_chains14.baseSepolia.id,
  address: deployments_default[import_chains14.baseSepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default3 = { [USDT3.address]: USDT3 };

// src/testnets/base-sepolia/tokens/eth.ts
var import_chains15 = require("viem/chains");
var ETH2 = {
  name: "Ether",
  chainId: import_chains15.baseSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default2 = { [ETH2.address]: ETH2 };

// src/testnets/base-sepolia/index.ts
var tokens3 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default2), usdc_default3), usdt_default3), dai_default3);
var baseSepoliaChainConfig = {
  [import_chains16.baseSepolia.id]: {
    attpAddress: deployments_default[import_chains16.baseSepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens3)
  }
};

// src/testnets/bsc-testnet/index.ts
var import_chains21 = require("wagmi/chains");

// src/testnets/bsc-testnet/tokens/dai.ts
var import_chains17 = require("viem/chains");
var DAI4 = {
  name: "Dai Coin",
  chainId: import_chains17.bscTestnet.id,
  address: deployments_default[import_chains17.bscTestnet.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default4 = { [DAI4.address]: DAI4 };

// src/testnets/bsc-testnet/tokens/usdc.ts
var import_chains18 = require("viem/chains");
var USDC4 = {
  name: "USD Coin",
  chainId: import_chains18.bscTestnet.id,
  address: deployments_default[import_chains18.bscTestnet.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default4 = { [USDC4.address]: USDC4 };

// src/testnets/bsc-testnet/tokens/usdt.ts
var import_chains19 = require("viem/chains");
var USDT4 = {
  name: "Tether USD",
  chainId: import_chains19.bscTestnet.id,
  address: deployments_default[import_chains19.bscTestnet.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default4 = { [USDT4.address]: USDT4 };

// src/testnets/bsc-testnet/tokens/bnb.ts
var import_chains20 = require("viem/chains");
var BNB = {
  name: "Ether",
  chainId: import_chains20.bscTestnet.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: BNB_IMG
};
var bnb_default = { [BNB.address]: BNB };

// src/testnets/bsc-testnet/index.ts
var tokens4 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, bnb_default), usdc_default4), usdt_default4), dai_default4);
var bscTestnetChainConfig = {
  [import_chains21.bscTestnet.id]: {
    attpAddress: deployments_default[import_chains21.bscTestnet.id].addresses.address,
    tokens: __spreadValues({}, tokens4)
  }
};

// src/testnets/optimism-sepolia/index.ts
var import_chains26 = require("wagmi/chains");

// src/testnets/optimism-sepolia/tokens/dai.ts
var import_chains22 = require("viem/chains");
var DAI5 = {
  name: "Dai Coin",
  chainId: import_chains22.optimismSepolia.id,
  address: deployments_default[import_chains22.optimismSepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default5 = { [DAI5.address]: DAI5 };

// src/testnets/optimism-sepolia/tokens/usdc.ts
var import_chains23 = require("viem/chains");
var USDC5 = {
  name: "USD Coin",
  chainId: import_chains23.optimismSepolia.id,
  address: deployments_default[import_chains23.optimismSepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default5 = { [USDC5.address]: USDC5 };

// src/testnets/optimism-sepolia/tokens/usdt.ts
var import_chains24 = require("viem/chains");
var USDT5 = {
  name: "Tether USD",
  chainId: import_chains24.optimismSepolia.id,
  address: deployments_default[import_chains24.optimismSepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default5 = { [USDT5.address]: USDT5 };

// src/testnets/optimism-sepolia/tokens/eth.ts
var import_chains25 = require("viem/chains");
var ETH3 = {
  name: "Ether",
  chainId: import_chains25.optimismSepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default3 = { [ETH3.address]: ETH3 };

// src/testnets/optimism-sepolia/index.ts
var tokens5 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default3), usdc_default5), usdt_default5), dai_default5);
var optimismSepoliaChainConfig = {
  [import_chains26.optimismSepolia.id]: {
    attpAddress: deployments_default[import_chains26.optimismSepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens5)
  }
};

// src/testnets/polygon-amoy/index.ts
var import_chains31 = require("wagmi/chains");

// src/testnets/polygon-amoy/tokens/dai.ts
var import_chains27 = require("viem/chains");
var DAI6 = {
  name: "Dai Coin",
  chainId: import_chains27.polygonAmoy.id,
  address: deployments_default[import_chains27.polygonAmoy.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default6 = { [DAI6.address]: DAI6 };

// src/testnets/polygon-amoy/tokens/usdc.ts
var import_chains28 = require("viem/chains");
var USDC6 = {
  name: "USD Coin",
  chainId: import_chains28.polygonAmoy.id,
  address: deployments_default[import_chains28.polygonAmoy.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default6 = { [USDC6.address]: USDC6 };

// src/testnets/polygon-amoy/tokens/usdt.ts
var import_chains29 = require("viem/chains");
var USDT6 = {
  name: "Tether USD",
  chainId: import_chains29.polygonAmoy.id,
  address: deployments_default[import_chains29.polygonAmoy.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default6 = { [USDT6.address]: USDT6 };

// src/testnets/polygon-amoy/tokens/matic.ts
var import_chains30 = require("viem/chains");
var MATIC = {
  name: "Ether",
  chainId: import_chains30.polygonAmoy.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: MATIC_IMG
};
var matic_default = { [MATIC.address]: MATIC };

// src/testnets/polygon-amoy/index.ts
var tokens6 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, matic_default), usdc_default6), usdt_default6), dai_default6);
var polygonAmoyChainConfig = {
  [import_chains31.polygonAmoy.id]: {
    attpAddress: deployments_default[import_chains31.polygonAmoy.id].addresses.address,
    tokens: __spreadValues({}, tokens6)
  }
};

// src/testnets/sepolia/index.ts
var import_chains36 = require("wagmi/chains");

// src/testnets/sepolia/tokens/dai.ts
var import_chains32 = require("viem/chains");
var DAI7 = {
  name: "Dai Coin",
  chainId: import_chains32.sepolia.id,
  address: deployments_default[import_chains32.sepolia.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default7 = { [DAI7.address]: DAI7 };

// src/testnets/sepolia/tokens/usdc.ts
var import_chains33 = require("viem/chains");
var USDC7 = {
  name: "USD Coin",
  chainId: import_chains33.sepolia.id,
  address: deployments_default[import_chains33.sepolia.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default7 = { [USDC7.address]: USDC7 };

// src/testnets/sepolia/tokens/usdt.ts
var import_chains34 = require("viem/chains");
var USDT7 = {
  name: "Tether USD",
  chainId: import_chains34.sepolia.id,
  address: deployments_default[import_chains34.sepolia.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default7 = { [USDT7.address]: USDT7 };

// src/testnets/sepolia/tokens/eth.ts
var import_chains35 = require("viem/chains");
var ETH4 = {
  name: "Ether",
  chainId: import_chains35.sepolia.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default4 = { [ETH4.address]: ETH4 };

// src/testnets/sepolia/index.ts
var tokens7 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default4), usdc_default7), usdt_default7), dai_default7);
var sepoliaChainConfig = {
  [import_chains36.sepolia.id]: {
    attpAddress: deployments_default[import_chains36.sepolia.id].addresses.address,
    tokens: __spreadValues({}, tokens7)
  }
};

// src/config/testnet.ts
var testnetConfig = {
  chains,
  chainsConfig: __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, avalancheFujiChainConfig), arbitrumSepoliaChainConfig), baseSepoliaChainConfig), bscTestnetChainConfig), optimismSepoliaChainConfig), polygonAmoyChainConfig), sepoliaChainConfig)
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