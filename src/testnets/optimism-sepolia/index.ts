import { optimismSepolia } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import dai from "./tokens/dai";
import usdc from "./tokens/usdc";
import usdt from "./tokens/usdt";

const tokens: Tokens = {
    ...usdc,
    ...usdt,
    ...dai
}

export const optimismSepoliaChainConfig: ChainConfig = {
    [optimismSepolia.id]: tokens
}