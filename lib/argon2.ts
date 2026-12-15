import { hash, verify, type Options } from "@node-rs/argon2";

const opts: Options = {
  memoryCost: 19456,
  timeCost: 2,
  outputLen: 32,
  parallelism: 1,
};

export const argon2 = {
  hashPassword: async (password: string) => await hash(password, opts),
  verifyPassword: async (password: string, hash: string) =>
    await verify(hash, password, opts),
};
