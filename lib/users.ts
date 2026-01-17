import { db } from "./db";

export async function getUserById(id: string) {
  const result = await db.execute({
    sql: "SELECT * FROM users WHERE id = ?",
    args: [id],
  });
  return result.rows[0];
}

export async function createUser(user: {
  id: string;
  email: string;
  name?: string;
  image?: string;
  provider: string;
}) {
  await db.execute({
    sql: "INSERT INTO users (id, email, name, image, provider) VALUES (?, ?, ?, ?, ?)",
    args: [user.id, user.email, user.name, user.image, user.provider],
  });
}

export async function getLearningSettings(userId: string) {
  const result = await db.execute({
    sql: "SELECT * FROM learning_settings WHERE user_id = ?",
    args: [userId],
  });
  return result.rows[0];
}

export async function updateLearningSettings(
  userId: string,
  settings: {
    goal?: string;
    dailyTarget?: number;
    difficulty?: string;
    contents?: string;
    topics?: string;
  }
) {
  // JSON文字列に変換
  const contents = settings.contents
    ? JSON.stringify(settings.contents)
    : undefined;
  const topics = settings.topics ? JSON.stringify(settings.topics) : undefined;

  await db.execute({
    sql: `INSERT INTO learning_settings (user_id, goal, daily_target, difficulty, contents, topics, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET
            goal = COALESCE(?, goal),
            daily_target = COALESCE(?, daily_target),
            difficulty = COALESCE(?, difficulty),
            contents = COALESCE(?, contents),
            topics = COALESCE(?, topics),
            updated_at = CURRENT_TIMESTAMP`,
    args: [
      userId,
      settings.goal,
      settings.dailyTarget,
      settings.difficulty,
      contents,
      topics,
      settings.goal,
      settings.dailyTarget,
      settings.difficulty,
      contents,
      topics,
    ],
  });
}
