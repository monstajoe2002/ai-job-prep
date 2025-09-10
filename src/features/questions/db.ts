import { QuestionTable } from "@/drizzle/schema";
import { revalidateQuestionCache } from "./dbCache";
import { db } from "@/drizzle/db";

export async function insertQuestion(
  interview: typeof QuestionTable.$inferInsert
) {
  const [newQuestion] = await db
    .insert(QuestionTable)
    .values(interview)
    .returning({ id: QuestionTable.id, jobInfoId: QuestionTable.jobInfoId });

  revalidateQuestionCache({
    id: newQuestion.id,
    jobInfoId: newQuestion.jobInfoId,
  });

  return newQuestion;
}
