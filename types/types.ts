import { Token } from "./token"

export type AttpAddress = string
export type Tokens = Record<string, Token>
export type ChainConfig = Record<number, Tokens>