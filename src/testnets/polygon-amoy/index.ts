import { polygonAmoy } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../json/deployments.json"
import dai from "./tokens/dai";
import usdc from "./tokens/usdc";
import usdt from "./tokens/usdt";
import eth from "./tokens/matic";

const tokens: Tokens = {
    ...eth,
    ...usdc,
    ...usdt,
    ...dai
}

export const polygonAmoyChainConfig: ChainConfig = {
    [polygonAmoy.id]: {
        attpAddress: deployments[polygonAmoy.id].addresses.address,
        tokens: {
            ...tokens
        }
    }
}