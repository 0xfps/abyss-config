import { arbitrumSepolia } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../json/deployments.json"
import dai from "./tokens/dai";
import usdc from "./tokens/usdc";
import usdt from "./tokens/usdt";
import eth from "./tokens/eth";

const tokens: Tokens = {
    ...eth,
    ...usdc,
    ...usdt,
    ...dai
}

export const arbitrumSepoliaChainConfig: ChainConfig = {
    [arbitrumSepolia.id]: {
        attpAddress: deployments[arbitrumSepolia.id].addresses.address,
        tokens: {
            ...tokens
        }
    }
}