import mainnetConfig from "./config/mainnet";
import testnetConfig from "./config/testnet";
import { abi as attpAbi } from "./json/abi.json";
import { DAI_IMG, OP_IMG, USDC_IMG, USDT_IMG } from "./utils/asset-imgs";

const attpConfig = {
    attpAbi,
    mainnetConfig,
    testnetConfig,
    USDC_IMG,
    USDT_IMG,
    DAI_IMG,
    OP_IMG,
}

export default attpConfig