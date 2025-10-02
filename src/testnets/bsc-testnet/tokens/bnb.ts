import { bscTestnet } from "viem/chains";
import { Token } from "../../../../types/token";
import { ZeroAddress } from "ethers";
import { BNB_IMG } from "../../../utils/asset-imgs";

const BNB: Token = {
    name: "Ether",
    chainId: bscTestnet.id,
    address: ZeroAddress,
    symbol: "ETH",
    image: BNB_IMG
}

export default { [BNB.address]: BNB }