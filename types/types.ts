import { Token } from "./token"

export type Addresses = {
    attpAddress: string
    oracleRegistryAddress: string
    swapperAddress: string
    blockNumber: string,
    image: string
}
export type Tokens = Record<string, Token>
export type ChainConfig = Record<number, Addresses | Record<string, string | Tokens>>