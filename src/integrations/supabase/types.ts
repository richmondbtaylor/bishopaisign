export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          document_id: string
          id: string
          ip_address: string | null
          metadata: Json | null
          user_agent: string | null
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          document_id: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          document_id?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_batches: {
        Row: {
          created_at: string
          id: string
          org_id: string | null
          row_count: number
          sender_id: string
          status: string
          template_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          org_id?: string | null
          row_count?: number
          sender_id: string
          status?: string
          template_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string | null
          row_count?: number
          sender_id?: string
          status?: string
          template_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulk_batches_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_batches_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_recipients: {
        Row: {
          batch_id: string
          created_at: string
          document_id: string | null
          email: string
          error: string | null
          id: string
          name: string
          status: string
        }
        Insert: {
          batch_id: string
          created_at?: string
          document_id?: string | null
          email: string
          error?: string | null
          id?: string
          name: string
          status?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          document_id?: string | null
          email?: string
          error?: string | null
          id?: string
          name?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulk_recipients_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "bulk_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_recipients_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          last_used_at: string
          name: string | null
          owner_id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          last_used_at?: string
          name?: string | null
          owner_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          last_used_at?: string
          name?: string | null
          owner_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      deleted_documents: {
        Row: {
          deleted_at: string
          document_id: string
          id: string
          owner_id: string
          signer_emails: string[]
          status_at_deletion: string
          title: string
        }
        Insert: {
          deleted_at?: string
          document_id: string
          id?: string
          owner_id: string
          signer_emails?: string[]
          status_at_deletion: string
          title: string
        }
        Update: {
          deleted_at?: string
          document_id?: string
          id?: string
          owner_id?: string
          signer_emails?: string[]
          status_at_deletion?: string
          title?: string
        }
        Relationships: []
      }
      document_ai_summaries: {
        Row: {
          clauses: Json
          created_at: string
          deadlines: Json
          document_id: string
          error_message: string | null
          id: string
          model: string
          obligations: Json
          overview: string | null
          status: string
          updated_at: string
        }
        Insert: {
          clauses?: Json
          created_at?: string
          deadlines?: Json
          document_id: string
          error_message?: string | null
          id?: string
          model: string
          obligations?: Json
          overview?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          clauses?: Json
          created_at?: string
          deadlines?: Json
          document_id?: string
          error_message?: string | null
          id?: string
          model?: string
          obligations?: Json
          overview?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_ai_summaries_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_fields: {
        Row: {
          created_at: string
          document_id: string
          h_pct: number | null
          height: number
          id: string
          label: string | null
          options: Json | null
          page_number: number
          placeholder: string | null
          required: boolean
          signature_data: Json | null
          signer_id: string | null
          type: string
          updated_at: string
          value: string | null
          w_pct: number | null
          width: number
          x: number
          x_pct: number | null
          y: number
          y_pct: number | null
        }
        Insert: {
          created_at?: string
          document_id: string
          h_pct?: number | null
          height: number
          id?: string
          label?: string | null
          options?: Json | null
          page_number?: number
          placeholder?: string | null
          required?: boolean
          signature_data?: Json | null
          signer_id?: string | null
          type: string
          updated_at?: string
          value?: string | null
          w_pct?: number | null
          width: number
          x: number
          x_pct?: number | null
          y: number
          y_pct?: number | null
        }
        Update: {
          created_at?: string
          document_id?: string
          h_pct?: number | null
          height?: number
          id?: string
          label?: string | null
          options?: Json | null
          page_number?: number
          placeholder?: string | null
          required?: boolean
          signature_data?: Json | null
          signer_id?: string | null
          type?: string
          updated_at?: string
          value?: string | null
          w_pct?: number | null
          width?: number
          x?: number
          x_pct?: number | null
          y?: number
          y_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "document_fields_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_fields_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "document_signers"
            referencedColumns: ["id"]
          },
        ]
      }
      document_reminders: {
        Row: {
          attempt: number
          created_at: string
          document_id: string
          id: string
          scheduled_for: string
          sent_at: string | null
          signer_id: string
        }
        Insert: {
          attempt?: number
          created_at?: string
          document_id: string
          id?: string
          scheduled_for: string
          sent_at?: string | null
          signer_id: string
        }
        Update: {
          attempt?: number
          created_at?: string
          document_id?: string
          id?: string
          scheduled_for?: string
          sent_at?: string | null
          signer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_reminders_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_reminders_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "document_signers"
            referencedColumns: ["id"]
          },
        ]
      }
      document_signers: {
        Row: {
          auth_method: string
          created_at: string
          decline_reason: string | null
          declined_at: string | null
          document_id: string
          email: string
          id: string
          ip_address: string | null
          name: string | null
          phone_number: string | null
          signature_font: string | null
          signed_at: string | null
          signing_order: number
          sms_code: string | null
          sms_verified: boolean | null
          status: string
          token: string
          updated_at: string
          user_agent: string | null
          viewed_at: string | null
        }
        Insert: {
          auth_method?: string
          created_at?: string
          decline_reason?: string | null
          declined_at?: string | null
          document_id: string
          email: string
          id?: string
          ip_address?: string | null
          name?: string | null
          phone_number?: string | null
          signature_font?: string | null
          signed_at?: string | null
          signing_order?: number
          sms_code?: string | null
          sms_verified?: boolean | null
          status?: string
          token?: string
          updated_at?: string
          user_agent?: string | null
          viewed_at?: string | null
        }
        Update: {
          auth_method?: string
          created_at?: string
          decline_reason?: string | null
          declined_at?: string | null
          document_id?: string
          email?: string
          id?: string
          ip_address?: string | null
          name?: string | null
          phone_number?: string | null
          signature_font?: string | null
          signed_at?: string | null
          signing_order?: number
          sms_code?: string | null
          sms_verified?: boolean | null
          status?: string
          token?: string
          updated_at?: string
          user_agent?: string | null
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_signers_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          completed_at: string | null
          completed_file_path: string | null
          created_at: string
          decline_reason: string | null
          declined_by_signer_id: string | null
          expires_at: string | null
          file_path: string | null
          finalized_at: string | null
          id: string
          organization_id: string | null
          sender_id: string
          signing_mode: string
          sms_auth_required: boolean
          status: string
          template_id: string | null
          title: string
          updated_at: string
          void_reason: string | null
          voided_at: string | null
          voided_by: string | null
          voided_file_path: string | null
        }
        Insert: {
          completed_at?: string | null
          completed_file_path?: string | null
          created_at?: string
          decline_reason?: string | null
          declined_by_signer_id?: string | null
          expires_at?: string | null
          file_path?: string | null
          finalized_at?: string | null
          id?: string
          organization_id?: string | null
          sender_id: string
          signing_mode?: string
          sms_auth_required?: boolean
          status?: string
          template_id?: string | null
          title: string
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
          voided_file_path?: string | null
        }
        Update: {
          completed_at?: string | null
          completed_file_path?: string | null
          created_at?: string
          decline_reason?: string | null
          declined_by_signer_id?: string | null
          expires_at?: string | null
          file_path?: string | null
          finalized_at?: string | null
          id?: string
          organization_id?: string | null
          sender_id?: string
          signing_mode?: string
          sms_auth_required?: boolean
          status?: string
          template_id?: string | null
          title?: string
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
          voided_file_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          document_id: string | null
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          signer_id: string | null
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          document_id?: string | null
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          signer_id?: string | null
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          document_id?: string | null
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          signer_id?: string | null
          status?: string
          template_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_send_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_send_log_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "document_signers"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      organization_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          id: string
          invited_by: string
          organization_id: string
          role: Database["public"]["Enums"]["org_role"]
          status: string
          token: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          id?: string
          invited_by: string
          organization_id: string
          role?: Database["public"]["Enums"]["org_role"]
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          invited_by?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["org_role"]
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: Database["public"]["Enums"]["org_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role?: Database["public"]["Enums"]["org_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["org_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          billing_cycle_start: string | null
          created_at: string
          document_limit: number
          documents_used: number
          id: string
          logo_url: string | null
          name: string
          primary_color: string | null
          subscription_tier: string
          updated_at: string
        }
        Insert: {
          billing_cycle_start?: string | null
          created_at?: string
          document_limit?: number
          documents_used?: number
          id?: string
          logo_url?: string | null
          name: string
          primary_color?: string | null
          subscription_tier?: string
          updated_at?: string
        }
        Update: {
          billing_cycle_start?: string | null
          created_at?: string
          document_limit?: number
          documents_used?: number
          id?: string
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          subscription_tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          organization_id: string | null
          updated_at: string
          user_id: string
          welcome_email_sent_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          organization_id?: string | null
          updated_at?: string
          user_id: string
          welcome_email_sent_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          organization_id?: string | null
          updated_at?: string
          user_id?: string
          welcome_email_sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reissue_rate_limits: {
        Row: {
          created_at: string
          document_id: string | null
          email: string | null
          id: string
          ip_hash: string
        }
        Insert: {
          created_at?: string
          document_id?: string | null
          email?: string | null
          id?: string
          ip_hash: string
        }
        Update: {
          created_at?: string
          document_id?: string | null
          email?: string | null
          id?: string
          ip_hash?: string
        }
        Relationships: []
      }
      saved_pdfs: {
        Row: {
          created_at: string
          display_name: string
          file_path: string
          hidden: boolean
          id: string
          owner_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_name: string
          file_path: string
          hidden?: boolean
          id?: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          file_path?: string
          hidden?: boolean
          id?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          billing_interval: string | null
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          plan: string | null
          price_id: string
          product_id: string | null
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          trial_ends_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          billing_interval?: string | null
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          plan?: string | null
          price_id: string
          product_id?: string | null
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          trial_ends_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_interval?: string | null
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          plan?: string | null
          price_id?: string
          product_id?: string | null
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          trial_ends_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      template_fields: {
        Row: {
          created_at: string
          height: number
          id: string
          label: string | null
          options: Json | null
          page_number: number
          placeholder: string | null
          required: boolean
          signer_index: number
          template_id: string
          type: string
          width: number
          x: number
          y: number
        }
        Insert: {
          created_at?: string
          height: number
          id?: string
          label?: string | null
          options?: Json | null
          page_number?: number
          placeholder?: string | null
          required?: boolean
          signer_index?: number
          template_id: string
          type: string
          width: number
          x: number
          y: number
        }
        Update: {
          created_at?: string
          height?: number
          id?: string
          label?: string | null
          options?: Json | null
          page_number?: number
          placeholder?: string | null
          required?: boolean
          signer_index?: number
          template_id?: string
          type?: string
          width?: number
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "template_fields_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
        ]
      }
      templates: {
        Row: {
          created_at: string
          creator_id: string
          description: string | null
          file_path: string | null
          id: string
          name: string
          organization_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          creator_id: string
          description?: string | null
          file_path?: string | null
          id?: string
          name: string
          organization_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          description?: string | null
          file_path?: string | null
          id?: string
          name?: string
          organization_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_org_invitation: { Args: { _token: string }; Returns: string }
      create_organization: { Args: { _name: string }; Returns: string }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_org_admin: { Args: { _org: string; _user: string }; Returns: boolean }
      is_org_member: { Args: { _org: string; _user: string }; Returns: boolean }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "member"
      org_role: "admin" | "member"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "member"],
      org_role: ["admin", "member"],
    },
  },
} as const
