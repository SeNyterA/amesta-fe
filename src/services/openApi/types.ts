import * as service from './config'

export type ApiInstance<K extends keyof typeof service> = {
  [M in keyof (typeof service)[K]]: (typeof service)[K][M] extends (...args: any) => any
    ? (typeof service)[K][M]
    : never
}

export type ApiMethods<K extends keyof typeof service> = {
  [M in keyof ApiInstance<K>]: ApiInstance<K>[M] extends (...args: any) => any ? M : never
}[keyof ApiInstance<K>]

export type ApiParams<K extends keyof typeof service, T extends ApiMethods<K>> = Parameters<
  ApiInstance<K>[T]
>[0]

export type AllApiMethods = {
  [K in keyof typeof service]: ApiMethods<K>
}[keyof typeof service]
