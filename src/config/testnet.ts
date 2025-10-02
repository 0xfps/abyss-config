import { NetworkConfig } from "../../types/network-config"
import { chains } from "../testnets/_chains"
import { arbitrumSepoliaChainConfig } from "../testnets/arbitrum-sepolia"
import { avalancheFujiChainConfig } from "../testnets/avalanche-fuji"
import { baseSepoliaChainConfig } from "../testnets/base-sepolia"
import { bscTestnetChainConfig } from "../testnets/bsc-testnet"
import { optimismSepoliaChainConfig } from "../testnets/optimism-sepolia"
import { polygonAmoyChainConfig } from "../testnets/polygon-amoy"
import { sepoliaChainConfig } from "../testnets/sepolia"

const testnetConfig: NetworkConfig = {
    chains,
    chainsConfig: {
        ...avalancheFujiChainConfig,
        ...arbitrumSepoliaChainConfig,
        ...baseSepoliaChainConfig,
        ...bscTestnetChainConfig,
        ...optimismSepoliaChainConfig,
        ...polygonAmoyChainConfig,
        ...sepoliaChainConfig
    }
}

export default testnetConfig