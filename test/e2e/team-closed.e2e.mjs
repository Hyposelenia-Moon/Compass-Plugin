import { a, b, ask, create } from "./_team.mjs"

export const meta = { name: "收车后旧编号不能再次加入或重复结算" }

export default async function ({ peer }) {
  const id = await create(peer, a, "地脉")
  await ask(peer, a, "#组队结束 " + id, /地脉」已收车，共 1 人/)
  await ask(peer, b, "#上车 " + id, /未找到 .*这一队/)
  await ask(peer, a, "#组队结束" + id, /未找到 .*这一队/)
}
