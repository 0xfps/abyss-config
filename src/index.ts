import mainnetConfig from "./config/mainnet";
import testnetConfig from "./config/testnet";
import { abi as attpAbi } from "./json/abi.json";
import { USDC_IMG } from "./utils/usdc-image";
import { USDT_IMG } from "./utils/usdt-image";

const attpConfig = {
    attpAbi,
    mainnetConfig,
    testnetConfig,
    USDC_IMG,
    USDT_IMG
}

export default attpConfig