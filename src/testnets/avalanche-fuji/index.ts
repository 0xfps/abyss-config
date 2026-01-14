import { avalancheFuji } from "wagmi/chains"
import { ChainConfig } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import avax from "./tokens/avax";
import { AVALANCHE_IMG } from "../../utils/asset-imgs";
import { Token } from "../../../types/token";

const tokens: Token[] =[avax, usdc]

export const avalancheFujiChainConfig: ChainConfig = {
    [avalancheFuji.id]: {
        abyssAddress: deployments[avalancheFuji.id].mainAddress,
        oracleRegistryAddress: deployments[avalancheFuji.id].oracleRegistryAddress,
        swapperAddress: deployments[avalancheFuji.id].swapperAddress,
        blockNumber: deployments[avalancheFuji.id].blockNumber,
        image: AVALANCHE_IMG,
        tokens,
        indexerURL: ""
    }
}