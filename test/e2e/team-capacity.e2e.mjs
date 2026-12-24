import { a, b, guest, owner, ask, create, close } from "./_team.mjs"

export const meta = { name: "满员拒绝第五人，成员下车后可补位" }

export default async function ({ peer }) {
  const id = await create(peer, a, "材料收集")
  await ask(peer, b, "#上车 " + id, /材料收集」（2\/4）/)
  await ask(peer, guest, "#上车 " + id, /材料收集」（3\/4）/)
  await ask(peer, owner, "#上车 " + id, /4\/4）.*已满员/)
  await ask(peer, "10000007", "#上车 " + id, /已满员，请查看其他队伍/)
  await ask(peer, guest, "#下车 " + id, /材料收集」下车/)
  await ask(peer, "10000007", "#上车" + id, /4\/4）.*已满员/)
  await close(peer, a, id, 4)
}
