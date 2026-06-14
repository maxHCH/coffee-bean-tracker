// Domain types mirroring the Supabase schema (see supabase/migrations).

export interface Bean {
  id: string
  user_id: string
  brand: string
  name: string
  origin: string | null
  process: string | null
  roast_level: string | null
  roast_date: string | null // ISO date
  buy_date: string | null // ISO date
  price: number | null
  source: string | null
  flavor_tags: string[] | null
  image_url: string | null
  is_finished: boolean
  notes: string | null
  created_at: string
}

// Fields the user supplies when creating/editing a bean.
export type BeanInput = Omit<Bean, 'id' | 'user_id' | 'created_at'>

export interface Brew {
  id: string
  user_id: string
  bean_id: string
  brewed_at: string
  water_temp: number | null
  ratio: string | null // e.g. "1:15"
  grind_size: string | null // e.g. "中細 #18"
  brew_time: string | null // Postgres interval string
  coffee_dose: number | null
  water_amount: number | null
  method: string | null
  bloom_time: number | null // seconds
  rating: number | null // 1–5
  flavor_notes: string | null
  created_at: string
}

export type BrewInput = Omit<Brew, 'id' | 'user_id' | 'created_at'>
