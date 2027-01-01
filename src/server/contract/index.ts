import { adminContract } from "./admin"
import { healthContract } from "./health"

export const contract = {
  admin: adminContract,
  health: healthContract,
}

export type Contract = typeof contract
