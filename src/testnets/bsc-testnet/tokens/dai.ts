import { bscTestnet } from "viem/chains";
import { Token } from "../../../../types/token";
import deployments from "../../../json/deployments.json"
import { DAI_IMG } from "../../../utils/asset-imgs";

const DAI: Token = {
    name: "Dai Coin",
    chainId: bscTestnet.id,
    address: deployments[bscTestnet.id].addresses.usdc,
    symbol: "DAI",
    image: DAI_IMG
}

export default { [DAI.address]: DAI }