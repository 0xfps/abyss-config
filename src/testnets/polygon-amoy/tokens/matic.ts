import { polygonAmoy } from "viem/chains";
import { Token } from "../../../../types/token";
import { ZeroAddress } from "ethers";
import { MATIC_IMG } from "../../../utils/asset-imgs";

const MATIC: Token = {
    name: "Ether",
    chainId: polygonAmoy.id,
    address: ZeroAddress,
    symbol: "ETH",
    image: MATIC_IMG
}

export default { [MATIC.address]:MATIC }