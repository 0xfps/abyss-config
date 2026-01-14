import { Token } from "./token"

export type Addresses = {
    abyssAddress: string
    oracleRegistryAddress: string
    swapperAddress: string
    blockNumber: number
    image: string
    tokens: Token[]
    indexerURL: string
}

export type ChainConfig = Record<number, Addresses>