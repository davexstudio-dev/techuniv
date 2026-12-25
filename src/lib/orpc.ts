import { createORPCClient } from "@orpc/client"
import { RPCLink } from "@orpc/client/fetch"
import type { ContractRouterClient } from "@orpc/contract"

import type { Contract } from "@/server/contract"

function baseUrl() {
  if (typeof window !== "undefined") return window.location.origin
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
}

const link = new RPCLink({ url: () => `${baseUrl()}/rpc` })

/** Client typé par le contrat : toute évolution du contrat se voit à la compilation. */
export const api: ContractRouterClient<Contract> = createORPCClient(link)
