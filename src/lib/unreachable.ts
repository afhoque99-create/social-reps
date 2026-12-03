/** For the impossible branch of a switch that covers every case; TypeScript proves it's dead. */
export function unreachable(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`)
}
