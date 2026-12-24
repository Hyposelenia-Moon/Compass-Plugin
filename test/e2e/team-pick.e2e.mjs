import { a, b, guest, ask, create, close } from "./_team.mjs"

export const meta = { name: "多队需给编号，单队可省略编号" }

export default async function ({ peer }) {
  const first = await create(peer, a, "圣遗物")
  const second = await create(peer, b, "水晶")
  await ask(peer, guest, "#上车", /本群有 2 队正在等人，请带上编号/)
  await close(peer, b, second, 1)
  await ask(peer, b, "#上车", /圣遗物」.*2\/4/)
  await close(peer, a, first, 2)
}
