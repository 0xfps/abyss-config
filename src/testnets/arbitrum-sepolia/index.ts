import { arbitrumSepolia } from "wagmi/chains"
import { ChainConfig } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";
import { ARBITRUM_IMG } from "../../utils/asset-imgs";
import { Token } from "../../../types/token";

const tokens: Token[] = [eth, usdc]

export const arbitrumSepoliaChainConfig: ChainConfig = {
    [arbitrumSepolia.id]: {
        abyssAddress: deployments[arbitrumSepolia.id].mainAddress,
        oracleRegistryAddress: deployments[arbitrumSepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[arbitrumSepolia.id].swapperAddress,
        blockNumber: deployments[arbitrumSepolia.id].blockNumber,
        image: ARBITRUM_IMG,
        tokens,
        indexerURL: "https://api.studio.thegraph.com/query/1723004/arbitrum-sepolia/version/latest"
    }
}