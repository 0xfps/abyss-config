import { baseSepolia } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";

const tokens: Tokens = {
    ...eth,
    ...usdc
}

export const baseSepoliaChainConfig: ChainConfig = {
    [baseSepolia.id]: {
        attpAddress: deployments[baseSepolia.id].mainAddress,
        oracleRegistryAddress: deployments[baseSepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[baseSepolia.id].swapperAddress,
        blockNumber: deployments[baseSepolia.id].blockNumber,
        tokens: {
            ...tokens
        }
    }
}