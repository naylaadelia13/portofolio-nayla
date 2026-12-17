/* =========================================================
   CONTACT.JS — Validasi formulir + kirim pesan ke Supabase
   Bergantung pada: js/config.js, js/supabase-client.js
   ========================================================= */

(function () {
  "use strict";

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));

  const form = $("#contactForm");
  if (!form) return;

  const SITE = window.SITE || {};
  const contactCfg = SITE.contact || {};

  const submitBtn = $("#submitBtn");
  const submitText = $("span", submitBtn);
  const fallbackBox = document.createElement("p");
  fallbackBox.className = "form-note";
  fallbackBox.style.marginTop = "14px";
  fallbackBox.style.display = "none";

  /* Catatan formulir dari config */
  const formNote = $(".contact-card > p");
  if (formNote && contactCfg.formNote) formNote.textContent = contactCfg.formNote;

  /* Info kontak dari config */
  const infoEmail = $("#infoEmail");
  const infoPhone = $("#infoPhone");
  const infoLocation = $("#infoLocation");
  if (infoEmail && contactCfg.email) {
    infoEmail.textContent = contactCfg.email;
    infoEmail.href = "mailto:" + contactCfg.email;
  }
  if (infoPhone && contactCfg.phone) {
    infoPhone.textContent = contactCfg.phone;
    infoPhone.href = contactCfg.phoneUrl || "#";
    if (/^https?:/.test(contactCfg.phoneUrl || "")) {
      infoPhone.target = "_blank";
      infoPhone.rel = "noopener noreferrer";
    }
  }
  if (infoLocation && contactCfg.location) infoLocation.textContent = contactCfg.location;

  /* =========================================================
     ATURAN VALIDASI
     ========================================================= */
  const RULES = {
    fullName: {
      required: true,
      min: 2,
      messages: {
        required: "Nama lengkap wajib diisi.",
        min: "Nama minimal 2 karakter."
      }
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/,
      messages: {
        required: "Alamat email wajib diisi.",
        pattern: "Format email tidak valid (contoh: nama@email.com)."
      }
    },
    subject: {
      required: true,
      min: 3,
      messages: {
        required: "Subject wajib diisi.",
        min: "Subject minimal 3 karakter."
      }
    },
    message: {
      required: true,
      min: 10,
      messages: {
        required: "Pesan wajib diisi.",
        min: "Pesan minimal 10 karakter."
      }
    }
  };

  function getValue(name) {
    const el = document.getElementById(name);
    return el ? el.value.trim() : "";
  }

  function validateField(name) {
    const rule = RULES[name];
    if (!rule) return true;

    const value = getValue(name);
    const field = document.getElementById(name).closest(".form-field");
    const errorEl = $('[data-error-for="' + name + '"]', field);

    let message = "";

    if (rule.required && !value) {
      message = rule.messages.required;
    } else if (value && rule.min && value.length < rule.min) {
      message = rule.messages.min;
    } else if (value && rule.pattern && !rule.pattern.test(value)) {
      message = rule.messages.pattern;
    }

    field.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message;

    return !message;
  }

  function validateAll() {
    return Object.keys(RULES).map(validateField).every(Boolean);
  }

  /* Validasi saat mengetik & meninggalkan field */
  Object.keys(RULES).forEach((name) => {
    const el = document.getElementById(name);
    if (!el) return;
    el.addEventListener("blur", () => validateField(name));
    el.addEventListener("input", () => {
      const field = el.closest(".form-field");
      if (field.classList.contains("has-error")) validateField(name);
    });
  });

  /* =========================================================
     TOAST RINGAN (mandiri, agar contact.js tidak bergantung penuh ke main.js)
     ========================================================= */
  function toast(type, title, message, duration) {
    const el = $("#toast");
    if (!el) return;
    const icons = {
      success: "fa-solid fa-circle-check",
      error: "fa-solid fa-circle-exclamation",
      info: "fa-solid fa-circle-info"
    };
    const icon = $("i", el);
    icon.className = icons[type] || icons.info;
    el.classList.remove("success", "error", "info");
    el.classList.add(type);
    $("#toastTitle").textContent = title;
    $("#toastMsg").textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), duration || 4600);
  }

  /* =========================================================
     FALLBACK: kirim lewat email bila backend belum siap
     ========================================================= */
  function showMailFallback(data) {
    const email = contactCfg.email || "email@example.com";
    const subject = encodeURIComponent("[Website] " + data.subject);
    const body = encodeURIComponent(
      "Nama: " + data.full_name + "\n" +
      "Email: " + data.email + "\n\n" +
      data.message
    );

    fallbackBox.innerHTML =
      '<i class="fa-regular fa-envelope"></i> Alternatif: ' +
      '<a href="mailto:' + email + "?subject=" + subject + "&body=" + body + '" ' +
      'style="color:var(--pink-dusty);text-decoration:underline">kirim pesan ini melalui email</a>.';
    fallbackBox.style.display = "block";
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    submitText.textContent = isLoading ? "Mengirim..." : "Send Message";
    const icon = $("i", submitBtn);
    if (icon) icon.className = isLoading ? "fa-solid fa-spinner fa-spin" : "fa-regular fa-paper-plane";
  }

  /* =========================================================
     SUBMIT
     ========================================================= */
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validateAll()) {
      toast("error", "Formulir belum lengkap", "Silakan periksa kembali kolom yang ditandai.");
      const firstError = $(".form-field.has-error .input");
      if (firstError) firstError.focus();
      return;
    }

    const data = {
      full_name: getValue("fullName"),
      email: getValue("email"),
      subject: getValue("subject"),
      message: getValue("message")
    };

    setLoading(true);
    fallbackBox.style.display = "none";

    const result = (window.SupabaseClient)
      ? await window.SupabaseClient.saveMessage(data)
      : { ok: false, error: "Modul Supabase tidak ditemukan." };

    setLoading(false);

    if (result.ok) {
      toast("success", "Pesan berhasil dikirim", "Terima kasih, " + data.full_name + ". Pesan Anda sudah tersimpan.");
      form.reset();
      $$(".form-field").forEach((f) => f.classList.remove("has-error"));
    } else {
      toast("error", "Pesan gagal dikirim", result.error || "Terjadi kesalahan. Silakan coba lagi.");
      showMailFallback(data);
    }
  });

  /* Tempatkan kotak fallback di dalam form */
  const footer = $(".form-footer");
  if (footer) footer.parentNode.insertBefore(fallbackBox, footer.nextSibling);
  else form.appendChild(fallbackBox);
})();
