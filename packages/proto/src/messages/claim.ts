import * as claim from '../proto/realionetwork/claim/v1/tx'

export function createMsgLinkAddress(
  admin: string,
  oldAddress: string,
  newAddress: string,
) {
  const message = new claim.realionetwork.claim.v1.MsgLinkAddress({
    admin,
    old_address: oldAddress,
    new_address: newAddress,
  })
  return {
    message,
    path: 'realionetwork.claim.v1.MsgLinkAddress',
  }
}

export function createMsgClaimDelegations(admin: string, oldAddress: string) {
  const message = new claim.realionetwork.claim.v1.MsgClaimDelegations({
    admin,
    old_address: oldAddress,
  })
  return {
    message,
    path: 'realionetwork.claim.v1.MsgClaimDelegations',
  }
}

export function createMsgMigrateBankBalance(admin: string, oldAddress: string) {
  const message = new claim.realionetwork.claim.v1.MsgMigrateBankBalance({
    admin,
    old_address: oldAddress,
  })
  return {
    message,
    path: 'realionetwork.claim.v1.MsgMigrateBankBalance',
  }
}
