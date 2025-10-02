import { avalancheFuji } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../json/deployments.json"
import dai from "./tokens/dai";
import usdc from "./tokens/usdc";
import usdt from "./tokens/usdt";
import avax from "./tokens/avax";

const tokens: Tokens = {
    ...avax,
    ...usdc,
    ...usdt,
    ...dai
}

export const avalancheFujiChainConfig: ChainConfig = {
    [avalancheFuji.id]: {
        attpAddress: deployments[avalancheFuji.id].addresses.address,
        tokens: {
            ...tokens
        }
    }
}