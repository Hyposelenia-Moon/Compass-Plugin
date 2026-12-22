import { a, create, close } from "./_team.mjs"

export const meta = { name: "私聊组队不写入群队伍" }

export default async function ({ peer }) {
  await peer.sendPrivateMessage({ user: a, text: "#组队 试跑" })
  await peer.expectPrivateReply({ user: a, match: /该命令仅支持在群聊中使用/ })
  const id = await create(peer, a, "群内试跑")
  await close(peer, a, id, 1)
}
