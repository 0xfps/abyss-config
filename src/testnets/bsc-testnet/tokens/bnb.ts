import { bscTestnet } from "viem/chains";
import { Token } from "../../../../types/token";
import { ZeroAddress } from "ethers";
import { BNB_IMG } from "../../../utils/asset-imgs";

const BNB: Token = {
    name: "BNB",
    chainId: bscTestnet.id,
    address: ZeroAddress,
    symbol: "BNB",
    image: BNB_IMG
}

export default { [BNB.address]: BNB }