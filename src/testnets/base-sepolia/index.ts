import { baseSepolia } from "wagmi/chains"
import { ChainConfig } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";
import { BASE_IMG } from "../../utils/asset-imgs";
import { Token } from "../../../types/token";

const tokens: Token[] = [eth, usdc]

export const baseSepoliaChainConfig: ChainConfig = {
    [baseSepolia.id]: {
        abyssAddress: deployments[baseSepolia.id].mainAddress,
        oracleRegistryAddress: deployments[baseSepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[baseSepolia.id].swapperAddress,
        blockNumber: deployments[baseSepolia.id].blockNumber,
        image: BASE_IMG,
        tokens,
        indexerURL: "https://api.studio.thegraph.com/query/1723004/base-sepolia/version/latest"
    }
}