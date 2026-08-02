import { supabase } from "../lib/supabase";

export async function getSeriesList(userId) {
  const { data, error } = await supabase
    .from("series")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data ?? [];
}

export async function addSeries(userId, series) {
  const { data, error } = await supabase
    .from("series")
    .insert({
      user_id: userId,
      title: series.title,
      year: series.releaseYear ? Number(series.releaseYear) : null,
      platform: series.platform,
      status: series.status,
      thoughts: series.review,
      memo: series.note,
      actors: series.actors,
      cover: series.cover,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateSeries(userId, series) {
  const { data, error } = await supabase
    .from("series")
    .update({
      title: series.title,
      year: series.releaseYear ? Number(series.releaseYear) : null,
      platform: series.platform,
      status: series.status,
      thoughts: series.review,
      memo: series.note,
      actors: series.actors,
      cover: series.cover,
    })
    .eq("id", series.id)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteSeries(userId, id) {
  const { error } = await supabase
    .from("series")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw error;
}