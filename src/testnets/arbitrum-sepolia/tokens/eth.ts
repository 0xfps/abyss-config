import { arbitrumSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import { ZeroAddress } from "ethers";
import { ETH_IMG } from "../../../utils/asset-imgs";

const ETH: Token = {
    name: "Ether",
    chainId: arbitrumSepolia.id,
    address: ZeroAddress,
    symbol: "ETH",
    image: ETH_IMG
}

export default { [ETH.address]: ETH }