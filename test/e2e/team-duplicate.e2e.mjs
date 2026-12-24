import { a, b, ask, create, close } from "./_team.mjs"

export const meta = { name: "同一成员不能同时开队或重复加入" }

export default async function ({ peer }) {
  const id = await create(peer, a, "跑图")
  await ask(peer, a, "#组队 挖矿", /跑图」中，请先 #下车 再发起/)
  await ask(peer, b, "#上车 " + id, /跑图」.*2\/4/)
  await ask(peer, b, "#上车" + id, /跑图」中，请先 #下车 再加入/)
  await close(peer, a, id, 2)
}
