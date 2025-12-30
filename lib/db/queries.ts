import { supabase } from './supabase';

export async function getProperties(
  page = 1,
  limit = 20,
  filters?: Record<string, any>
) {
  let query = supabase
    .from('properties')
    .select('*, users!inner(name, avatar_url), property_photos!inner(url, is_primary)', { count: 'exact' })
    .eq('status', 'active');

  if (filters?.property_type) {
    query = query.eq('property_type', filters.property_type);
  }

  if (filters?.city) {
    query = query.ilike('city', `%${filters.city}%`);
  }

  const start = (page - 1) * limit;
  const end = start + limit - 1;

  const { data, error, count } = await query
    .range(start, end)
    .order('bumped_at', { ascending: false });

  return { data, error, count, totalPages: Math.ceil((count || 0) / limit) };
}

export async function getPropertyById(id: string) {
  const { data, error } = await supabase
    .from('properties')
    .select('*, users!inner(*), property_photos(*)')
    .eq('id', id)
    .single();

  return { data, error };
}

export async function trackPropertyView(
  propertyId: string,
  userId?: string,
  sessionId?: string
) {
  // Insert view record
  await supabase.from('property_views').insert({
    property_id: propertyId,
    user_id: userId || null,
    session_id: sessionId,
  });

  // Update view count using SQL increment
  await supabase.rpc('increment_views', { 
    property_id: propertyId 
  });
}