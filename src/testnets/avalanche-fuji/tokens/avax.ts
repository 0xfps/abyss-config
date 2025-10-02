import { avalancheFuji } from "viem/chains";
import { Token } from "../../../../types/token";
import { ZeroAddress } from "ethers";
import { AVAX_IMG } from "../../../utils/asset-imgs";

const AVAX: Token = {
    name: "Avax",
    chainId: avalancheFuji.id,
    address: ZeroAddress,
    symbol: "AVAX",
    image: AVAX_IMG
}

export default { [AVAX.address]: AVAX }