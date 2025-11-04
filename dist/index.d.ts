import { Chain } from 'viem';

type Token = {
    address: string;
    chainId: number;
    image: string | `https://${string}`;
    name: string;
    symbol: string;
};

type Addresses = {
    attpAddress: string;
    oracleRegistryAddress: string;
    swapperAddress: string;
    blockNumber: string;
    image: string;
    tokens: Tokens;
};
type Tokens = Record<string, Token>;
type ChainConfig = Record<number, Addresses>;

type NetworkConfig = {
    chains: Chain[];
    chainsConfig: ChainConfig;
};

declare const attpConfig: {
    attpAbi: ({
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        payable: boolean;
        gas: null;
        name?: undefined;
        anonymous?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        payable?: undefined;
        gas?: undefined;
        anonymous?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            indexed: boolean;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        anonymous: boolean;
        payable?: undefined;
        gas?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        constant: boolean;
        outputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        stateMutability: string;
        payable: boolean;
        gas: null;
        anonymous?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: {
                    name: string;
                    type: string;
                    baseType: string;
                    components: null;
                    arrayLength: null;
                    arrayChildren: null;
                }[];
                arrayLength: null;
                arrayChildren: null;
            };
        }[];
        name: string;
        constant: boolean;
        outputs: never[];
        stateMutability: string;
        payable: boolean;
        gas: null;
        anonymous?: undefined;
    } | {
        type: string;
        inputs: never[];
        name: string;
        constant: boolean;
        outputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            };
        }[];
        stateMutability: string;
        payable: boolean;
        gas: null;
        anonymous?: undefined;
    } | {
        type: string;
        inputs: ({
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        } | {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            };
        } | {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: number;
                arrayChildren: {
                    name: string;
                    type: string;
                    baseType: string;
                    components: null;
                    arrayLength: null;
                    arrayChildren: null;
                };
            };
        })[];
        name: string;
        constant: boolean;
        outputs: never[];
        stateMutability: string;
        payable: boolean;
        gas: null;
        anonymous?: undefined;
    } | {
        type: string;
        inputs: never[];
        payable: boolean;
        gas?: undefined;
        name?: undefined;
        anonymous?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    })[];
    oracleRegistryAbi: ({
        type: string;
        inputs: ({
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        } | {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: {
                    name: string;
                    type: string;
                    baseType: string;
                    components: null;
                    arrayLength: null;
                    arrayChildren: null;
                }[];
                arrayLength: null;
                arrayChildren: null;
            };
        })[];
        payable: boolean;
        gas: null;
        name?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: never[];
        name: string;
        payable?: undefined;
        gas?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: {
                    name: string;
                    type: string;
                    baseType: string;
                    components: null;
                    arrayLength: null;
                    arrayChildren: null;
                }[];
                arrayLength: null;
                arrayChildren: null;
            };
        }[];
        name: string;
        constant: boolean;
        outputs: never[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        constant: boolean;
        outputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            };
        }[];
        name: string;
        constant: boolean;
        outputs: never[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    })[];
    swapperAbi: ({
        type: string;
        inputs: ({
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        } | {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            };
        })[];
        payable: boolean;
        gas: null;
        name?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        payable?: undefined;
        gas?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        constant: boolean;
        outputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: number;
            arrayChildren: {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            };
        }[];
        name: string;
        constant: boolean;
        outputs: {
            name: string;
            type: string;
            baseType: string;
            components: null;
            arrayLength: null;
            arrayChildren: null;
        }[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    } | {
        type: string;
        inputs: {
            name: string;
            type: string;
            baseType: string;
            components: ({
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: null;
                arrayChildren: null;
            } | {
                name: string;
                type: string;
                baseType: string;
                components: null;
                arrayLength: number;
                arrayChildren: {
                    name: string;
                    type: string;
                    baseType: string;
                    components: null;
                    arrayLength: null;
                    arrayChildren: null;
                };
            })[];
            arrayLength: null;
            arrayChildren: null;
        }[];
        name: string;
        constant: boolean;
        outputs: never[];
        stateMutability: string;
        payable: boolean;
        gas: null;
    } | {
        type: string;
        inputs: never[];
        payable: boolean;
        gas?: undefined;
        name?: undefined;
        constant?: undefined;
        outputs?: undefined;
        stateMutability?: undefined;
    })[];
    mainnetConfig: {};
    testnetConfig: NetworkConfig;
    AVAX_IMG: string;
    BNB_IMG: string;
    DAI_IMG: string;
    ETH_IMG: string;
    MATIC_IMG: string;
    OP_IMG: string;
    USDC_IMG: string;
    USDT_IMG: string;
};

export { type Token, attpConfig as default };
