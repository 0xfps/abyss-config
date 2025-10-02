import path from "node:path"

function resolveAssetFile(fileName: string): string {
    return path.join(__dirname, `../assets/${fileName}.svg`) // Relative to dist folder.
}

export const DAI_IMG = resolveAssetFile("dai")
export const ETH_IMG = resolveAssetFile("eth")
export const OP_IMG = resolveAssetFile("op")
export const USDC_IMG = resolveAssetFile("usdc")
export const USDT_IMG = resolveAssetFile("usdt")
export const AVAX_IMG = resolveAssetFile("avax")
export const BNB_IMG = resolveAssetFile("bnb")
export const MATIC_IMG = resolveAssetFile("matic")