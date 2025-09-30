import { optimismSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { USDT_IMG } from "../../../utils/usdt-image";

const USDT: Token = {
    name: "Tether USD",
    chainId: optimismSepolia.id,
    address: deployments[optimismSepolia.id].addressAndTokens.usdt,
    symbol: "USDT",
    image: USDT_IMG
}

export default { [USDT.address]: USDT }