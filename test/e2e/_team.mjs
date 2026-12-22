import assert from "node:assert/strict"

export const a = "10000003"
export const b = "10000004"
export const guest = "10000006"
export const owner = "10000002"
export const group = "200000001"

export async function ask(peer, user, text, match, target = group) {
  await peer.sendGroupMessage({ group: target, user, text })
  return peer.expectGroupReply({ group: target, match })
}

export async function create(peer, user, goal, target = group) {
  const reply = await ask(peer, user, "#组队 " + goal, /已开队 #\d+/, target)
  assert.ok(reply.text.includes("「" + goal + "」"), reply.text)
  return reply.text.match(/已开队 #(\d+)/)[1]
}

export async function close(peer, user, id, count, target = group) {
  const reply = await ask(peer, user, "#组队解散 " + id, /已解散/, target)
  assert.ok(reply.text.includes("#" + id + "「"), reply.text)
  assert.ok(reply.text.includes("已解散（" + count + " 人），不计入战绩"), reply.text)
}
