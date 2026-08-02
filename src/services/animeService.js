import { supabase } from "../lib/supabase";

export async function getAnimeList(userId) {
  const { data, error } = await supabase
    .from("anime")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data ?? [];
}

export async function addAnime(userId, anime) {
  const { data, error } = await supabase
    .from("anime")
    .insert({
      user_id: userId,
      title: anime.title,
      year: anime.releaseYear ? Number(anime.releaseYear) : null,
      platform: anime.platform,
      status: anime.status,
      thoughts: anime.review,
      memo: anime.note,
      characters: anime.characters,
      cover: anime.cover,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateAnime(userId, anime) {
  const { data, error } = await supabase
    .from("anime")
    .update({
      title: anime.title,
      year: anime.releaseYear ? Number(anime.releaseYear) : null,
      platform: anime.platform,
      status: anime.status,
      thoughts: anime.review,
      memo: anime.note,
      characters: anime.characters,
      cover: anime.cover,
    })
    .eq("id", anime.id)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteAnime(userId, id) {
  const { error } = await supabase
    .from("anime")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw error;
}
