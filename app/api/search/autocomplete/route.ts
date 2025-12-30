import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/db/supabase';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q')?.toLowerCase();

    if (!query || query.length < 2) {
      return NextResponse.json({ suggestions: [] });
    }

    // Get city suggestions
    const { data: cities } = await supabaseAdmin
      .from('properties')
      .select('city')
      .ilike('city', `%${query}%`)
      .limit(10);

    // Get property name suggestions
    const { data: properties } = await supabaseAdmin
      .from('properties')
      .select('name, city')
      .or(`name.ilike.%${query}%,city.ilike.%${query}%`)
      .limit(10);

    const suggestions = [
      ...(cities || []).map((city: any) => ({
        type: 'city' as const,
        value: city.city,
        label: city.city,
      })),
      ...(properties || []).map((prop: any) => ({
        type: 'property' as const,
        value: prop.name,
        label: `${prop.name}, ${prop.city}`,
      })),
    ];

    // Remove duplicates
    const uniqueSuggestions = suggestions.filter(
      (s, i, arr) => arr.findIndex(t => t.label === s.label) === i
    ).slice(0, 10);

    return NextResponse.json({ suggestions: uniqueSuggestions });
  } catch (error) {
    console.error('Autocomplete error:', error);
    return NextResponse.json(
      { error: 'Autocomplete failed' },
      { status: 500 }
    );
  }
}