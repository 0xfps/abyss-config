import { NetworkConfig } from "../../types/network-config"
import { chains } from "../testnets/_chains"
import { optimismSepoliaChainConfig } from "../testnets/optimism-sepolia"

const testnetConfig: NetworkConfig = {
    chains,
    chainsConfig: {
        ...optimismSepoliaChainConfig
    }
}

export default testnetConfig