import { optimismSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { USDC_IMG } from "../../../utils/usdc-image";

const USDC: Token = {
    name: "USD Coin",
    chainId: optimismSepolia.id,
    address: deployments[optimismSepolia.id].addressAndTokens.usdc,
    symbol: "USDC",
    image: USDC_IMG
}

export default { [USDC.address]: USDC }