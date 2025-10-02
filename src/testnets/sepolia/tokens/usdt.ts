import { sepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { USDT_IMG } from "../../../utils/asset-imgs";

const USDT: Token = {
    name: "Tether USD",
    chainId: sepolia.id,
    address: deployments[sepolia.id].addresses.usdt,
    symbol: "USDT",
    image: USDT_IMG
}

export default { [USDT.address]: USDT }