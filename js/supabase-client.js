/* =========================================================
   SUPABASE-CLIENT.JS
   Menginisialisasi koneksi Supabase.
   Kredensial diambil dari js/config.js (bagian `supabase`).
   ========================================================= */

(function () {
  "use strict";

  const cfg = (window.SITE && window.SITE.supabase) || {};

  const Client = {
    /** @type {object|null} instance Supabase */
    instance: null,

    /** true jika url & anonKey sudah diisi */
    get isConfigured() {
      return Boolean(
        cfg.url &&
        cfg.anonKey &&
        cfg.url.startsWith("http") &&
        window.supabase &&
        typeof window.supabase.createClient === "function"
      );
    },

    /** Nama tabel tujuan penyimpanan pesan */
    get table() {
      return cfg.table || "messages";
    },

    /** Membuat client (hanya sekali) */
    init() {
      if (this.instance) return this.instance;
      if (!this.isConfigured) return null;

      try {
        this.instance = window.supabase.createClient(cfg.url, cfg.anonKey, {
          auth: { persistSession: false }
        });
      } catch (err) {
        console.error("[Supabase] Gagal membuat client:", err);
        this.instance = null;
      }
      return this.instance;
    },

    /**
     * Menyimpan pesan dari formulir kontak.
     * @param {{full_name:string,email:string,subject:string,message:string}} payload
     * @returns {Promise<{ok:boolean, error?:string}>}
     */
    async saveMessage(payload) {
      const client = this.init();

      if (!client) {
        return {
          ok: false,
          error: "Supabase belum dikonfigurasi. Isi `supabase.url` dan `supabase.anonKey` pada js/config.js."
        };
      }

      try {
        const { error } = await client.from(this.table).insert([payload]);
        if (error) {
          console.error("[Supabase] Insert error:", error);
          return { ok: false, error: error.message || "Gagal menyimpan pesan." };
        }
        return { ok: true };
      } catch (err) {
        console.error("[Supabase] Unexpected error:", err);
        return { ok: false, error: "Tidak dapat terhubung ke server. Periksa koneksi internet Anda." };
      }
    }
  };

  window.SupabaseClient = Client;
})();
