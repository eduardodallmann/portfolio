export interface Profile {
  name: string
  role: string
  introduction: string
}

export interface Balance {
  requestsPerMinute: number
  nodes: { name: string; share: number }[]
}

export interface Transfers {
  currency: string
  entries: { reference: string; recipient: string; amountCents: number }[]
}

/** Each remote owns its subtree and returns a disposer to the host. */
export type Mount = (host: HTMLElement) => Promise<() => void>
