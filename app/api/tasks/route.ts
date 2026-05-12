import { initDb, query } from "@/lib/db";

export async function GET() {
  await initDb();
  const tasks = await query(
    "SELECT * FROM tasks ORDER BY created_at DESC LIMIT 5"
  );
  return Response.json(tasks);
}

export async function POST(request: Request) {
  await initDb();
  const { title, description, assignee } = await request.json();

  if (!title?.trim()) {
    return Response.json({ error: "Title is required" }, { status: 400 });
  }

  const [task] = await query(
    "INSERT INTO tasks (title, description, assignee) VALUES ($1, $2, $3) RETURNING *",
    [title.trim(), description?.trim() ?? "", assignee?.trim() ?? ""]
  );

  return Response.json(task, { status: 201 });
}
