import { arbitrumSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../../json/deployments.json"
import { USDC_IMG } from "../../../utils/asset-imgs";

const USDC: Token = {
    name: "USD Coin",
    chainId: arbitrumSepolia.id,
    address: deployments[arbitrumSepolia.id].stableTokenAddress,
    symbol: "USDC",
    image: USDC_IMG
}

export default { [USDC.address]: USDC }