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
      creators: {
        Row: {
          id: string
          full_name: string
          bio: string | null
          payout_wallet_info: string | null
          revenue_share_percent: number
          created_at: string
        }
        Insert: {
          id?: string
          full_name: string
          bio?: string | null
          payout_wallet_info?: string | null
          revenue_share_percent?: number
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          bio?: string | null
          payout_wallet_info?: string | null
          revenue_share_percent?: number
          created_at?: string
        }
      }
      series: {
        Row: {
          id: string
          creator_id: string
          title: string
          description: string | null
          cover_image_url: string | null
          category: string | null
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          title: string
          description?: string | null
          cover_image_url?: string | null
          category?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          title?: string
          description?: string | null
          cover_image_url?: string | null
          category?: string | null
          created_at?: string
        }
      }
      episodes: {
        Row: {
          id: string
          series_id: string
          vimeo_id: string
          episode_number: number
          title: string | null
          is_premium: boolean
          created_at: string
        }
        Insert: {
          id?: string
          series_id: string
          vimeo_id: string
          episode_number: number
          title?: string | null
          is_premium?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          series_id?: string
          vimeo_id?: string
          episode_number?: number
          title?: string | null
          is_premium?: boolean
          created_at?: string
        }
      }
      views: {
        Row: {
          id: string
          user_id: string
          episode_id: string
          series_id: string
          creator_id: string
          earned_revenue: number
          viewed_at: string
        }
        Insert: {
          id?: string
          user_id: string
          episode_id: string
          series_id: string
          creator_id: string
          earned_revenue?: number
          viewed_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          episode_id?: string
          series_id?: string
          creator_id?: string
          earned_revenue?: number
          viewed_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
