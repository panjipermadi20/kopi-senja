document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Tahun otomatis di footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Header berubah saat scroll ---------- */
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("visible", window.scrollY > 500);
    updateActiveNav();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Menu navigasi mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Highlight nav aktif sesuai section ---------- */
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-link")];

  function updateActiveNav() {
    let current = sections[0]?.id;
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) current = section.id;
    });

    navItems.forEach(item => {
      item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
    });
  }

  /* ---------- Tab menu produk ---------- */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".menu-panel");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      document.querySelector(`.menu-panel[data-panel="${btn.dataset.tab}"]`).classList.add("active");
    });
  });

  /* ---------- Galeri lightbox ---------- */
  const galleryImgs = document.querySelectorAll(".gallery-img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryImgs.forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- Validasi form kontak (sisi klien) ---------- */
  const form = document.getElementById("kontakForm");
  const status = document.getElementById("formStatus");

  function setError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const wrapper = field.closest(".form-field");
    const errorEl = form.querySelector(`[data-error="${fieldName}"]`);
    wrapper.classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message || "";
  }

  function validate() {
    let valid = true;
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nama.length < 2) {
      setError("nama", "Nama minimal 2 karakter.");
      valid = false;
    } else setError("nama", "");

    if (!emailPattern.test(email)) {
      setError("email", "Masukkan email yang valid.");
      valid = false;
    } else setError("email", "");

    if (pesan.length < 5) {
      setError("pesan", "Pesan terlalu singkat.");
      valid = false;
    } else setError("pesan", "");

    return valid;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validate()) {
      status.textContent = "Periksa kembali data yang diisi.";
      status.style.color = "#A9462F";
      return;
    }
    status.style.color = "";
    status.textContent = "Mengirim...";
    setTimeout(() => {
      status.textContent = "Terima kasih! Pesanmu sudah kami terima.";
      form.reset();
    }, 700);
  });

  /* ---------- Reveal saat discroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.classList.remove("pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    // Baru sembunyikan elemen setelah observer siap, supaya kalau ada
    // error di tengah jalan, konten tidak pernah "terjebak" tak terlihat.
    revealEls.forEach(el => {
      el.classList.add("pending");
      observer.observe(el);
    });
  }
  /* Jika IntersectionObserver tidak didukung, elemen .reveal tetap
     terlihat karena tidak diberi class "pending". */

});