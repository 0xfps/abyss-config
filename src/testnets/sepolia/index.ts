import { sepolia } from "wagmi/chains"
import { ChainConfig} from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";
import { ETH_IMG } from "../../utils/asset-imgs";
import { Token } from "../../../types/token";

const tokens: Token[] = [eth, usdc]

export const sepoliaChainConfig: ChainConfig = {
    [sepolia.id]: {
        abyssAddress: deployments[sepolia.id].mainAddress,
        oracleRegistryAddress: deployments[sepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[sepolia.id].swapperAddress,
        blockNumber: deployments[sepolia.id].blockNumber,
        image: ETH_IMG,
        tokens,
        indexerURL: ""
    }
}