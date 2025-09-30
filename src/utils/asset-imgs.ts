import path from "node:path"

function resolve(filePath: string): string {
    return path.join(__dirname, filePath)
}

export const DAI_IMG = resolve("../assets/dai.svg") // Relative to dist folder.
export const ETH_IMG = resolve("../assets/eth.svg")
export const OP_IMG = resolve("../assets/op.svg")
export const USDC_IMG = resolve("../assets/usdc.svg")
export const USDT_IMG = resolve("../assets/usdt.svg")