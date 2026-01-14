import { optimismSepolia } from "wagmi/chains"
import { ChainConfig } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";
import { OP_IMG } from "../../utils/asset-imgs";
import { Token } from "../../../types/token";

const tokens: Token[] = [eth,usdc]

export const optimismSepoliaChainConfig: ChainConfig = {
    [optimismSepolia.id]: {
        abyssAddress: deployments[optimismSepolia.id].mainAddress,
        oracleRegistryAddress: deployments[optimismSepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[optimismSepolia.id].swapperAddress,
        blockNumber: deployments[optimismSepolia.id].blockNumber,
        image: OP_IMG,
        tokens,
        indexerURL: "https://api.studio.thegraph.com/query/1723004/optimism-sepolia/version/latest"
    }
}