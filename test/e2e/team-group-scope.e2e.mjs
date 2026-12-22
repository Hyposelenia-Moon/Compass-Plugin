import { a, b, ask, create, close } from "./_team.mjs"

export const meta = { name: "群间隔离，同一用户在两群分别带队" }

export default async function ({ peer }) {
  const other = "200000002"
  const first = await create(peer, a, "樱花")
  await ask(peer, b, "#上车 " + first, /未找到 .*这一队/, other)
  const second = await create(peer, a, "钓鱼", other)
  await ask(peer, b, "#上车" + second, /钓鱼」.*2\/4/, other)
  await close(peer, a, first, 1)
  await close(peer, "10000002", second, 2, other)
}
