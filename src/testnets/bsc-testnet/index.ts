import { bscTestnet } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import bnb from "./tokens/bnb";

const tokens: Tokens = {
    ...bnb,
    ...usdc
}

export const bscTestnetChainConfig: ChainConfig = {
    [bscTestnet.id]: {
        attpAddress: deployments[bscTestnet.id].mainAddress,
        oracleRegistryAddress: deployments[bscTestnet.id].oracleRegistryAddress,
        swapperAddress: deployments[bscTestnet.id].swapperAddress,
        blockNumber: deployments[bscTestnet.id].blockNumber,
        tokens: {
            ...tokens
        }
    }
}