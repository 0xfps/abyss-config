import { bscTestnet } from "wagmi/chains"
import { ChainConfig, Tokens } from "../../../types/types";
import deployments from "../../json/deployments.json"
import dai from "./tokens/dai";
import usdc from "./tokens/usdc";
import usdt from "./tokens/usdt";
import bnb from "./tokens/bnb";

const tokens: Tokens = {
    ...bnb,
    ...usdc,
    ...usdt,
    ...dai
}

export const bscTestnetChainConfig: ChainConfig = {
    [bscTestnet.id]: {
        attpAddress: deployments[bscTestnet.id].addresses.address,
        tokens: {
            ...tokens
        }
    }
}