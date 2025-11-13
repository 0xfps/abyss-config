import { optimismSepolia } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../../json/deployments.json"
import usdc from "./tokens/usdc";
import eth from "./tokens/eth";
import { OP_IMG } from "../../utils/asset-imgs";

const tokens: Tokens = {
    ...eth,
    ...usdc
}

export const optimismSepoliaChainConfig: ChainConfig = {
    [optimismSepolia.id]: {
        abyssAddress: deployments[optimismSepolia.id].mainAddress,
        oracleRegistryAddress: deployments[optimismSepolia.id].oracleRegistryAddress,
        swapperAddress: deployments[optimismSepolia.id].swapperAddress,
        blockNumber: deployments[optimismSepolia.id].blockNumber,
        image: OP_IMG,
        tokens: {
            ...tokens
        }
    }
}