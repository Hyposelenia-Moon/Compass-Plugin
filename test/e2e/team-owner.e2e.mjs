import { a, b, ask, create } from "./_team.mjs"

export const meta = { name: "车头转交后旧队长失去管理权限" }

export default async function ({ peer }) {
  const id = await create(peer, a, "天赋本")
  await ask(peer, b, "#上车 " + id, /天赋本」.*2\/4/)
  await ask(peer, a, "#下车 " + id, /车头顺延.*0004 带队/)
  await ask(peer, a, "#组队结束 " + id, /仅发起人或管理员可结束/)
  await ask(peer, b, "#组队结束 " + id, /天赋本」已收车，共 1 人，已计入本群战绩/)
}
