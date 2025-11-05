import { Token } from "./token"

export type Addresses = {
    attpAddress: string
    oracleRegistryAddress: string
    swapperAddress: string
    blockNumber: number,
    image: string
    tokens: Tokens
}
export type Tokens = Record<string, Token>
export type ChainConfig = Record<number, Addresses>