import { avalancheFuji } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import avax from "./tokens/avax";
import { AVAX_IMG } from "../../utils/asset-imgs";

const tokens: Tokens = {
    ...avax,
    ...usdc
}

export const avalancheFujiChainConfig: ChainConfig = {
    [avalancheFuji.id]: {
        attpAddress: deployments[avalancheFuji.id].mainAddress,
        oracleRegistryAddress: deployments[avalancheFuji.id].oracleRegistryAddress,
        swapperAddress: deployments[avalancheFuji.id].swapperAddress,
        blockNumber: deployments[avalancheFuji.id].blockNumber,
        image: AVAX_IMG,
        tokens: {
            ...tokens
        }
    }
}