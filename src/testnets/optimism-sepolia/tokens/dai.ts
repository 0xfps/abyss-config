import { optimismSepolia } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { DAI_IMG } from "../../../utils/dai-img";

const DAI: Token = {
    name: "Dai Coin",
    chainId: optimismSepolia.id,
    address: deployments[optimismSepolia.id].addressAndTokens.usdc,
    symbol: "DAI",
    image: DAI_IMG
}

export default { [DAI.address]: DAI }