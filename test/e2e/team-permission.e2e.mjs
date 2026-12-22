import { a, b, owner, ask, create, close } from "./_team.mjs"

export const meta = { name: "无关成员不能代解散，群主可管理" }

export default async function ({ peer }) {
  const id = await create(peer, a, "锄地")
  await ask(peer, b, "#组队解散 " + id, /仅发起人或管理员可解散/)
  await ask(peer, b, "#下车 " + id, /你不在 #\d+ 中/)
  await close(peer, owner, id, 1)
}
