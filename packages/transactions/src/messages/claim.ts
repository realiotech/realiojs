import {
  createMsgLinkAddress as protoMsgLinkAddress,
  createMsgLinkAddresses as protoMsgLinkAddresses,
  createMsgClaimDelegations as protoMsgClaimDelegations,
  createMsgMigrateBankBalance as protoMsgMigrateBankBalance,
  createTransaction,
  LinkAddressPair,
} from '@realiotech/proto'

import { Chain, Fee, Sender } from './common'

// Every x/claim message is signed by the module's admin, so the sender is
// the admin.

export interface MsgLinkAddressParams {
  oldAddress: string
  newAddress: string
}

export function createTxMsgLinkAddress(
  chain: Chain,
  sender: Sender,
  fee: Fee,
  memo: string,
  params: MsgLinkAddressParams,
) {
  const protoMessage = protoMsgLinkAddress(
    sender.accountAddress,
    params.oldAddress,
    params.newAddress,
  )
  const tx = createTransaction(
    protoMessage,
    memo,
    fee.amount,
    fee.denom,
    parseInt(fee.gas, 10),
    sender.pubkey,
    sender.sequence,
    sender.accountNumber,
    chain.cosmosChainId,
  )

  return {
    signDirect: tx.signDirect,
    legacyAmino: tx.legacyAmino,
  }
}

export interface MsgLinkAddressesParams {
  links: LinkAddressPair[]
}

export function createTxMsgLinkAddresses(
  chain: Chain,
  sender: Sender,
  fee: Fee,
  memo: string,
  params: MsgLinkAddressesParams,
) {
  const protoMessage = protoMsgLinkAddresses(
    sender.accountAddress,
    params.links,
  )
  const tx = createTransaction(
    protoMessage,
    memo,
    fee.amount,
    fee.denom,
    parseInt(fee.gas, 10),
    sender.pubkey,
    sender.sequence,
    sender.accountNumber,
    chain.cosmosChainId,
  )

  return {
    signDirect: tx.signDirect,
    legacyAmino: tx.legacyAmino,
  }
}

export interface MsgClaimDelegationsParams {
  oldAddress: string
}

export function createTxMsgClaimDelegations(
  chain: Chain,
  sender: Sender,
  fee: Fee,
  memo: string,
  params: MsgClaimDelegationsParams,
) {
  const protoMessage = protoMsgClaimDelegations(
    sender.accountAddress,
    params.oldAddress,
  )
  const tx = createTransaction(
    protoMessage,
    memo,
    fee.amount,
    fee.denom,
    parseInt(fee.gas, 10),
    sender.pubkey,
    sender.sequence,
    sender.accountNumber,
    chain.cosmosChainId,
  )

  return {
    signDirect: tx.signDirect,
    legacyAmino: tx.legacyAmino,
  }
}

export interface MsgMigrateBankBalanceParams {
  oldAddress: string
}

export function createTxMsgMigrateBankBalance(
  chain: Chain,
  sender: Sender,
  fee: Fee,
  memo: string,
  params: MsgMigrateBankBalanceParams,
) {
  const protoMessage = protoMsgMigrateBankBalance(
    sender.accountAddress,
    params.oldAddress,
  )
  const tx = createTransaction(
    protoMessage,
    memo,
    fee.amount,
    fee.denom,
    parseInt(fee.gas, 10),
    sender.pubkey,
    sender.sequence,
    sender.accountNumber,
    chain.cosmosChainId,
  )

  return {
    signDirect: tx.signDirect,
    legacyAmino: tx.legacyAmino,
  }
}
