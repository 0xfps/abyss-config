import { baseSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../../json/deployments.json"
import { USDC_IMG } from "../../../utils/asset-imgs";

const USDC: Token = {
    name: "USD Coin",
    chainId: baseSepolia.id,
    address: deployments[baseSepolia.id].stableTokenAddress,
    symbol: "USDC",
    image: USDC_IMG
}

export default { [USDC.address]: USDC }