import { getStore } from "@netlify/blobs"
import type { Handler } from "@netlify/functions"
import initialData from "../../db.json"

type Task = (typeof initialData.tasks)[number] & { createdAt?: string }

const headers = { "Content-Type": "application/json" }

function response(statusCode: number, body?: unknown) {
  return {
    statusCode,
    headers,
    body: body === undefined ? "" : JSON.stringify(body),
  }
}

function parseBody(body: string | null): Record<string, unknown> | null {
  if (!body) return null

  try {
    const value: unknown = JSON.parse(body)
    return value && typeof value === "object" && !Array.isArray(value)
      ? value as Record<string, unknown>
      : null
  } catch {
    return null
  }
}

export const handler: Handler = async (event) => {
  const taskId = event.queryStringParameters?.id ?? ""
  const taskStore = getStore({ name: "task-management-dashboard" })
  const storedTasks = await taskStore.get("tasks", { type: "json" }) as Task[] | null
  const tasks = storedTasks ?? initialData.tasks.map((task) => ({ ...task }))

  if (!storedTasks) await taskStore.setJSON("tasks", tasks)

  if (event.httpMethod === "GET" && !taskId) {
    return response(200, tasks)
  }

  if (event.httpMethod === "POST" && !taskId) {
    const task = parseBody(event.body)
    if (!task) return response(400, { message: "A valid task is required." })

    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
    } as Task
    const updatedTasks = [...tasks, newTask]
    await taskStore.setJSON("tasks", updatedTasks)
    return response(201, newTask)
  }

  const taskIndex = tasks.findIndex((task) => task.id === taskId)
  if (taskIndex === -1) return response(404, { message: "Task not found." })

  if (event.httpMethod === "PATCH") {
    const changes = parseBody(event.body)
    if (!changes) return response(400, { message: "Valid task changes are required." })

    const updatedTask = { ...tasks[taskIndex], ...changes, id: taskId }
    const updatedTasks = [...tasks]
    updatedTasks[taskIndex] = updatedTask
    await taskStore.setJSON("tasks", updatedTasks)
    return response(200, updatedTask)
  }

  if (event.httpMethod === "DELETE") {
    await taskStore.setJSON("tasks", tasks.filter((task) => task.id !== taskId))
    return response(204)
  }

  return response(405, { message: "Method not allowed." })
}
