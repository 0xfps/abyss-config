import { baseSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { USDT_IMG } from "../../../utils/asset-imgs";

const USDT: Token = {
    name: "Tether USD",
    chainId: baseSepolia.id,
    address: deployments[baseSepolia.id].addresses.usdt,
    symbol: "USDT",
    image: USDT_IMG
}

export default { [USDT.address]: USDT }