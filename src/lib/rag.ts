import { supabase } from "./db";
import { getEmbedding } from "./embeddings";

export async function searchKnowledge(
  userQuery: string,
  locale: string,
  limit = 6
): Promise<string[]> {
  // Callers treat "nothing found" and "search is down" alike: the assistant
  // still answers from its built-in facts instead of failing the whole reply.
  try {
    const embedding = await getEmbedding(userQuery);

    const { data, error } = await supabase.rpc("match_knowledge", {
      query_embedding: embedding,
      query_locale: locale,
      match_limit: limit,
      match_threshold: 0.28,
    });
    if (error) throw error;

    return (data || []).map((row: { content: string }) => row.content);
  } catch (error) {
    console.error("RAG search error:", error);
    return [];
  }
}
