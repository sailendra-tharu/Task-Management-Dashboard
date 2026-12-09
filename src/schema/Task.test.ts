import { describe, expect, it } from "vitest"
import { createTaskSchema } from "./Task"

const validTask = {
  title: "Plan launch",
  description: "Prepare the release checklist",
  status: "pending" as const,
  priority: "high" as const,
  dueDate: "2026-12-20",
  assignee: "alex-morgan",
}

describe("createTaskSchema", () => {
  it("accepts a valid task", () => {
    expect(createTaskSchema.safeParse(validTask).success).toBe(true)
  })

  it("rejects an invalid calendar date", () => {
    const result = createTaskSchema.safeParse({ ...validTask, dueDate: "2026-02-30" })
    expect(result.success).toBe(false)
  })

  it("requires a title and assignee", () => {
    const result = createTaskSchema.safeParse({ ...validTask, title: "", assignee: "" })
    expect(result.success).toBe(false)
  })

  it("requires a description", () => {
    const result = createTaskSchema.safeParse({ ...validTask, description: "" })
    expect(result.success).toBe(false)
  })
})
