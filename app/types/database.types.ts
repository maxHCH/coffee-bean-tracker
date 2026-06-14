// Supabase Database types — mirrors supabase/migrations/0001_init.sql.
// Hand-maintained (run `supabase gen types typescript` to regenerate from a
// live project). @nuxtjs/supabase picks this up automatically at ~/types/database.types.ts.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      beans: {
        Row: {
          id: string
          user_id: string
          brand: string
          name: string
          origin: string | null
          process: string | null
          roast_level: string | null
          roast_date: string | null
          buy_date: string | null
          price: number | null
          source: string | null
          flavor_tags: string[] | null
          image_url: string | null
          is_finished: boolean
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          brand: string
          name: string
          origin?: string | null
          process?: string | null
          roast_level?: string | null
          roast_date?: string | null
          buy_date?: string | null
          price?: number | null
          source?: string | null
          flavor_tags?: string[] | null
          image_url?: string | null
          is_finished?: boolean
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          brand?: string
          name?: string
          origin?: string | null
          process?: string | null
          roast_level?: string | null
          roast_date?: string | null
          buy_date?: string | null
          price?: number | null
          source?: string | null
          flavor_tags?: string[] | null
          image_url?: string | null
          is_finished?: boolean
          notes?: string | null
          created_at?: string
        }
        Relationships: []
      }
      brews: {
        Row: {
          id: string
          user_id: string
          bean_id: string | null
          brewed_at: string
          water_temp: number | null
          ratio: string | null
          grind_size: string | null
          brew_time: string | null
          coffee_dose: number | null
          water_amount: number | null
          method: string | null
          bloom_time: number | null
          rating: number | null
          flavor_notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bean_id?: string | null
          brewed_at?: string
          water_temp?: number | null
          ratio?: string | null
          grind_size?: string | null
          brew_time?: string | null
          coffee_dose?: number | null
          water_amount?: number | null
          method?: string | null
          bloom_time?: number | null
          rating?: number | null
          flavor_notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          bean_id?: string | null
          brewed_at?: string
          water_temp?: number | null
          ratio?: string | null
          grind_size?: string | null
          brew_time?: string | null
          coffee_dose?: number | null
          water_amount?: number | null
          method?: string | null
          bloom_time?: number | null
          rating?: number | null
          flavor_notes?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'brews_bean_id_fkey'
            columns: ['bean_id']
            referencedRelation: 'beans'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
