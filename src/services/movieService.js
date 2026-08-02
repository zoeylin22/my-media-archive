import { supabase } from "../lib/supabase";

export async function getMovieList(userId) {
  const { data, error } = await supabase
    .from("movie")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data ?? [];
}

export async function addMovie(userId, movie) {
  const { data, error } = await supabase
    .from("movie")
    .insert({
      user_id: userId,
      title: movie.title,
      year: movie.releaseYear ? Number(movie.releaseYear) : null,
      platform: movie.platform,
      status: movie.status,
      thoughts: movie.review,
      memo: movie.note,
      actors: movie.actors,
      cover: movie.cover,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateMovie(userId, movie) {
  const { data, error } = await supabase
    .from("movie")
    .update({
      title: movie.title,
      year: movie.releaseYear ? Number(movie.releaseYear) : null,
      platform: movie.platform,
      status: movie.status,
      thoughts: movie.review,
      memo: movie.note,
      actors: movie.actors,
      cover: movie.cover,
    })
    .eq("id", movie.id)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteMovie(userId, id) {
  const { error } = await supabase
    .from("movie")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw error;
}