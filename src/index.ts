import { abyssAbi, oracleRegistryAbi, swapperAbi } from "./abis";
import mainnetConfig from "./config/mainnet";
import testnetConfig from "./config/testnet";
import { Token } from "../types/token";

import {
    AVAX_IMG,
    BNB_IMG,
    DAI_IMG,
    ETH_IMG,
    MATIC_IMG,
    OP_IMG,
    USDC_IMG,
    USDT_IMG
} from "./utils/asset-imgs";

const abyssConfig = {
    abyssAbi,
    oracleRegistryAbi,
    swapperAbi,
    mainnetConfig,
    testnetConfig,
    AVAX_IMG,
    BNB_IMG,
    DAI_IMG,
    ETH_IMG,
    MATIC_IMG,
    OP_IMG,
    USDC_IMG,
    USDT_IMG
}

export { Token }
export default abyssConfig