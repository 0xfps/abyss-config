var __defProp = Object.defineProperty;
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

// src/config/mainnet.ts
var mainnetConfig = {};
var mainnet_default = mainnetConfig;

// src/testnets/_chains/index.ts
import {
  arbitrumSepolia,
  avalancheFuji,
  baseSepolia,
  bscTestnet,
  optimismSepolia,
  polygonAmoy,
  sepolia
} from "viem/chains";
var chains = [
  arbitrumSepolia,
  avalancheFuji,
  baseSepolia,
  bscTestnet,
  optimismSepolia,
  polygonAmoy,
  sepolia
];

// src/testnets/arbitrum-sepolia/index.ts
import { arbitrumSepolia as arbitrumSepolia6 } from "wagmi/chains";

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
import { arbitrumSepolia as arbitrumSepolia2 } from "viem/chains";

// src/utils/asset-imgs.ts
import path from "path";
function resolveAssetFile(fileName) {
  return path.join(__dirname, `../assets/${fileName}.svg`);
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
  chainId: arbitrumSepolia2.id,
  address: deployments_default[arbitrumSepolia2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default = { [DAI.address]: DAI };

// src/testnets/arbitrum-sepolia/tokens/usdc.ts
import { arbitrumSepolia as arbitrumSepolia3 } from "viem/chains";
var USDC = {
  name: "USD Coin",
  chainId: arbitrumSepolia3.id,
  address: deployments_default[arbitrumSepolia3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default = { [USDC.address]: USDC };

// src/testnets/arbitrum-sepolia/tokens/usdt.ts
import { arbitrumSepolia as arbitrumSepolia4 } from "viem/chains";
var USDT = {
  name: "Tether USD",
  chainId: arbitrumSepolia4.id,
  address: deployments_default[arbitrumSepolia4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default = { [USDT.address]: USDT };

// src/testnets/arbitrum-sepolia/tokens/eth.ts
import { arbitrumSepolia as arbitrumSepolia5 } from "viem/chains";

// ../../node_modules/ethers/lib.esm/constants/addresses.js
var ZeroAddress = "0x0000000000000000000000000000000000000000";

// src/testnets/arbitrum-sepolia/tokens/eth.ts
var ETH = {
  name: "Ether",
  chainId: arbitrumSepolia5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default = { [ETH.address]: ETH };

// src/testnets/arbitrum-sepolia/index.ts
var tokens = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default), usdc_default), usdt_default), dai_default);
var arbitrumSepoliaChainConfig = {
  [arbitrumSepolia6.id]: {
    attpAddress: deployments_default[arbitrumSepolia6.id].addresses.address,
    tokens: __spreadValues({}, tokens)
  }
};

// src/testnets/avalanche-fuji/index.ts
import { avalancheFuji as avalancheFuji6 } from "wagmi/chains";

// src/testnets/avalanche-fuji/tokens/dai.ts
import { avalancheFuji as avalancheFuji2 } from "viem/chains";
var DAI2 = {
  name: "Dai Coin",
  chainId: avalancheFuji2.id,
  address: deployments_default[avalancheFuji2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default2 = { [DAI2.address]: DAI2 };

// src/testnets/avalanche-fuji/tokens/usdc.ts
import { avalancheFuji as avalancheFuji3 } from "viem/chains";
var USDC2 = {
  name: "USD Coin",
  chainId: avalancheFuji3.id,
  address: deployments_default[avalancheFuji3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default2 = { [USDC2.address]: USDC2 };

// src/testnets/avalanche-fuji/tokens/usdt.ts
import { avalancheFuji as avalancheFuji4 } from "viem/chains";
var USDT2 = {
  name: "Tether USD",
  chainId: avalancheFuji4.id,
  address: deployments_default[avalancheFuji4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default2 = { [USDT2.address]: USDT2 };

// src/testnets/avalanche-fuji/tokens/avax.ts
import { avalancheFuji as avalancheFuji5 } from "viem/chains";
var AVAX = {
  name: "Avax",
  chainId: avalancheFuji5.id,
  address: ZeroAddress,
  symbol: "AVAX",
  image: AVAX_IMG
};
var avax_default = { [AVAX.address]: AVAX };

// src/testnets/avalanche-fuji/index.ts
var tokens2 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, avax_default), usdc_default2), usdt_default2), dai_default2);
var avalancheFujiChainConfig = {
  [avalancheFuji6.id]: {
    attpAddress: deployments_default[avalancheFuji6.id].addresses.address,
    tokens: __spreadValues({}, tokens2)
  }
};

// src/testnets/base-sepolia/index.ts
import { baseSepolia as baseSepolia6 } from "wagmi/chains";

// src/testnets/base-sepolia/tokens/dai.ts
import { baseSepolia as baseSepolia2 } from "viem/chains";
var DAI3 = {
  name: "Dai Coin",
  chainId: baseSepolia2.id,
  address: deployments_default[baseSepolia2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default3 = { [DAI3.address]: DAI3 };

// src/testnets/base-sepolia/tokens/usdc.ts
import { baseSepolia as baseSepolia3 } from "viem/chains";
var USDC3 = {
  name: "USD Coin",
  chainId: baseSepolia3.id,
  address: deployments_default[baseSepolia3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default3 = { [USDC3.address]: USDC3 };

// src/testnets/base-sepolia/tokens/usdt.ts
import { baseSepolia as baseSepolia4 } from "viem/chains";
var USDT3 = {
  name: "Tether USD",
  chainId: baseSepolia4.id,
  address: deployments_default[baseSepolia4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default3 = { [USDT3.address]: USDT3 };

// src/testnets/base-sepolia/tokens/eth.ts
import { baseSepolia as baseSepolia5 } from "viem/chains";
var ETH2 = {
  name: "Ether",
  chainId: baseSepolia5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default2 = { [ETH2.address]: ETH2 };

// src/testnets/base-sepolia/index.ts
var tokens3 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default2), usdc_default3), usdt_default3), dai_default3);
var baseSepoliaChainConfig = {
  [baseSepolia6.id]: {
    attpAddress: deployments_default[baseSepolia6.id].addresses.address,
    tokens: __spreadValues({}, tokens3)
  }
};

// src/testnets/bsc-testnet/index.ts
import { bscTestnet as bscTestnet6 } from "wagmi/chains";

// src/testnets/bsc-testnet/tokens/dai.ts
import { bscTestnet as bscTestnet2 } from "viem/chains";
var DAI4 = {
  name: "Dai Coin",
  chainId: bscTestnet2.id,
  address: deployments_default[bscTestnet2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default4 = { [DAI4.address]: DAI4 };

// src/testnets/bsc-testnet/tokens/usdc.ts
import { bscTestnet as bscTestnet3 } from "viem/chains";
var USDC4 = {
  name: "USD Coin",
  chainId: bscTestnet3.id,
  address: deployments_default[bscTestnet3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default4 = { [USDC4.address]: USDC4 };

// src/testnets/bsc-testnet/tokens/usdt.ts
import { bscTestnet as bscTestnet4 } from "viem/chains";
var USDT4 = {
  name: "Tether USD",
  chainId: bscTestnet4.id,
  address: deployments_default[bscTestnet4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default4 = { [USDT4.address]: USDT4 };

// src/testnets/bsc-testnet/tokens/bnb.ts
import { bscTestnet as bscTestnet5 } from "viem/chains";
var BNB = {
  name: "Ether",
  chainId: bscTestnet5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: BNB_IMG
};
var bnb_default = { [BNB.address]: BNB };

// src/testnets/bsc-testnet/index.ts
var tokens4 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, bnb_default), usdc_default4), usdt_default4), dai_default4);
var bscTestnetChainConfig = {
  [bscTestnet6.id]: {
    attpAddress: deployments_default[bscTestnet6.id].addresses.address,
    tokens: __spreadValues({}, tokens4)
  }
};

// src/testnets/optimism-sepolia/index.ts
import { optimismSepolia as optimismSepolia6 } from "wagmi/chains";

// src/testnets/optimism-sepolia/tokens/dai.ts
import { optimismSepolia as optimismSepolia2 } from "viem/chains";
var DAI5 = {
  name: "Dai Coin",
  chainId: optimismSepolia2.id,
  address: deployments_default[optimismSepolia2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default5 = { [DAI5.address]: DAI5 };

// src/testnets/optimism-sepolia/tokens/usdc.ts
import { optimismSepolia as optimismSepolia3 } from "viem/chains";
var USDC5 = {
  name: "USD Coin",
  chainId: optimismSepolia3.id,
  address: deployments_default[optimismSepolia3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default5 = { [USDC5.address]: USDC5 };

// src/testnets/optimism-sepolia/tokens/usdt.ts
import { optimismSepolia as optimismSepolia4 } from "viem/chains";
var USDT5 = {
  name: "Tether USD",
  chainId: optimismSepolia4.id,
  address: deployments_default[optimismSepolia4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default5 = { [USDT5.address]: USDT5 };

// src/testnets/optimism-sepolia/tokens/eth.ts
import { optimismSepolia as optimismSepolia5 } from "viem/chains";
var ETH3 = {
  name: "Ether",
  chainId: optimismSepolia5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default3 = { [ETH3.address]: ETH3 };

// src/testnets/optimism-sepolia/index.ts
var tokens5 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default3), usdc_default5), usdt_default5), dai_default5);
var optimismSepoliaChainConfig = {
  [optimismSepolia6.id]: {
    attpAddress: deployments_default[optimismSepolia6.id].addresses.address,
    tokens: __spreadValues({}, tokens5)
  }
};

// src/testnets/polygon-amoy/index.ts
import { polygonAmoy as polygonAmoy6 } from "wagmi/chains";

// src/testnets/polygon-amoy/tokens/dai.ts
import { polygonAmoy as polygonAmoy2 } from "viem/chains";
var DAI6 = {
  name: "Dai Coin",
  chainId: polygonAmoy2.id,
  address: deployments_default[polygonAmoy2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default6 = { [DAI6.address]: DAI6 };

// src/testnets/polygon-amoy/tokens/usdc.ts
import { polygonAmoy as polygonAmoy3 } from "viem/chains";
var USDC6 = {
  name: "USD Coin",
  chainId: polygonAmoy3.id,
  address: deployments_default[polygonAmoy3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default6 = { [USDC6.address]: USDC6 };

// src/testnets/polygon-amoy/tokens/usdt.ts
import { polygonAmoy as polygonAmoy4 } from "viem/chains";
var USDT6 = {
  name: "Tether USD",
  chainId: polygonAmoy4.id,
  address: deployments_default[polygonAmoy4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default6 = { [USDT6.address]: USDT6 };

// src/testnets/polygon-amoy/tokens/matic.ts
import { polygonAmoy as polygonAmoy5 } from "viem/chains";
var MATIC = {
  name: "Ether",
  chainId: polygonAmoy5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: MATIC_IMG
};
var matic_default = { [MATIC.address]: MATIC };

// src/testnets/polygon-amoy/index.ts
var tokens6 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, matic_default), usdc_default6), usdt_default6), dai_default6);
var polygonAmoyChainConfig = {
  [polygonAmoy6.id]: {
    attpAddress: deployments_default[polygonAmoy6.id].addresses.address,
    tokens: __spreadValues({}, tokens6)
  }
};

// src/testnets/sepolia/index.ts
import { sepolia as sepolia6 } from "wagmi/chains";

// src/testnets/sepolia/tokens/dai.ts
import { sepolia as sepolia2 } from "viem/chains";
var DAI7 = {
  name: "Dai Coin",
  chainId: sepolia2.id,
  address: deployments_default[sepolia2.id].addresses.usdc,
  symbol: "DAI",
  image: DAI_IMG
};
var dai_default7 = { [DAI7.address]: DAI7 };

// src/testnets/sepolia/tokens/usdc.ts
import { sepolia as sepolia3 } from "viem/chains";
var USDC7 = {
  name: "USD Coin",
  chainId: sepolia3.id,
  address: deployments_default[sepolia3.id].addresses.usdc,
  symbol: "USDC",
  image: USDC_IMG
};
var usdc_default7 = { [USDC7.address]: USDC7 };

// src/testnets/sepolia/tokens/usdt.ts
import { sepolia as sepolia4 } from "viem/chains";
var USDT7 = {
  name: "Tether USD",
  chainId: sepolia4.id,
  address: deployments_default[sepolia4.id].addresses.usdt,
  symbol: "USDT",
  image: USDT_IMG
};
var usdt_default7 = { [USDT7.address]: USDT7 };

// src/testnets/sepolia/tokens/eth.ts
import { sepolia as sepolia5 } from "viem/chains";
var ETH4 = {
  name: "Ether",
  chainId: sepolia5.id,
  address: ZeroAddress,
  symbol: "ETH",
  image: ETH_IMG
};
var eth_default4 = { [ETH4.address]: ETH4 };

// src/testnets/sepolia/index.ts
var tokens7 = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, eth_default4), usdc_default7), usdt_default7), dai_default7);
var sepoliaChainConfig = {
  [sepolia6.id]: {
    attpAddress: deployments_default[sepolia6.id].addresses.address,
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
export {
  index_default as default
};
//# sourceMappingURL=index.mjs.map