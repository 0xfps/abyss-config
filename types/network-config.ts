import { Chain } from "viem"
import { ChainConfig } from "./types"

export type NetworkConfig = {
    chains: Chain[],
    chainsConfig: ChainConfig
}