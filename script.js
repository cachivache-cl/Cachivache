/* ============================================================
   1) CONTACTO — cambia estos datos
   ============================================================ */
const CONTACTO = {
  whatsapp: "56972716873",       // PEGA AQUÍ tu número con código de país, sin + ni espacios (Chile: 569XXXXXXXX)
  instagram: "canalcachivache"   // usuario de Instagram, sin @
};

/* ============================================================
   2) PORTAFOLIO — cada trabajo es un bloque { ... }
   cat:     "borra" | "reels" | "eventos"
   tipo:    "youtube" | "instagram" | "local"
   fuente:  YouTube    → pega el link completo o solo el ID (ej: "dQw4w9WgXcQ")
            Instagram  → pega el link del reel (ej: "https://www.instagram.com/reel/XXXX/")
            Local      → ruta del .mp4 que subiste al repositorio (ej: "assets/videos/beats.mp4")
   portada: (opcional, solo para "local" e "instagram") imagen para la tarjeta, ej: "assets/portadas/beats.jpg"
   vertical: true si el video es vertical (reels)
   Si dejas fuente vacía ("") la tarjeta sale como "Próximamente".
   ============================================================ */
const PORTAFOLIO = [
  // --- 1) Podcast "La Borra" (YouTube - Horizontales) ---
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=tsBb6s-u_Pw", titulo: "La Borra con Benoit de Café Francés", detalle: "Podcast" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=nToqz5kxJng", titulo: "La Borra Deportiva — Copa Juan Batalla", detalle: "Especial Deportivo" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=ddInpJz81pI", titulo: "La Borra con Amiga Parrillera", detalle: "Podcast" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=V-nM66BydnY", titulo: "La Borra con Francis Acuña — Fecunda Fest", detalle: "Podcast" },

  // --- 2) Cobertura Deportiva (YouTube - Horizontales) ---
  { cat: "eventos", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=k_4QkAjy_zE", titulo: "Solteros vs Casados 2026 | Estadio Municipal de Los Ángeles", detalle: "Producción deportiva" },
  { cat: "eventos", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=vUJhsTB_apY", titulo: "Solteras vs Casadas 2026 | Estadio Municipal de Los Ángeles", detalle: "Producción deportiva" },

  // --- 3) Clips de Podcast, Reels y Eventos (Instagram - todos con vertical: true para que el modal no se corte) ---
  { cat: "borra", tipo: "instagram", fuente: "https://www.instagram.com/p/DdSNkBcp7nD/", titulo: "Resumen La Borra — Café Francés", detalle: "Clip Podcast", portada: "assets/portadas/benito.jpg", vertical: true },
  { cat: "borra", tipo: "instagram", fuente: "https://www.instagram.com/p/Dd2WRMyJtjB/", titulo: "Resumen La Borra — De Mi Tierra Pizzas", detalle: "Clip Podcast", portada: "assets/portadas/lili.jpg", vertical: true },
  { cat: "borra", tipo: "instagram", fuente: "https://www.instagram.com/p/De_922Uq1e2/", titulo: "Resumen La Borra — Siste Maria Shawarma", detalle: "Clip Podcast", portada: "assets/portadas/mario.jpg", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/reel/DganaC6Bim7/", titulo: "Reel para Beats", detalle: "Centro deportivo", portada: "assets/portadas/beat.png", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/reel/DefobslRzoW/", titulo: "Cortometraje — Siste Maria Shawarma", detalle: "Gastronomía", portada: "assets/portadas/siste.png", vertical: true },
  { cat: "eventos", tipo: "instagram", fuente: "https://www.instagram.com/reel/DfI21lqgp0-/", titulo: "Palabras de Abuela", detalle: "Cobertura cultural", portada: "assets/portadas/abuela.png", vertical: true }
];

/* ============================================================
   Desde aquí no necesitas tocar nada
   ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const grid = $("#grid"), modal = $("#modal"), player = $("#player");

function ytId(s) {
  const m = String(s).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : (/^[\w-]{11}$/.test(s) ? s : "");
}
function igEmbed(url) { return url.split("?")[0].replace(/\/?$/, "/") + "embed"; }

function portada(w) {
  if (w.portada) return `style="background-image:url('${w.portada}')"`;
  if (w.tipo === "youtube" && ytId(w.fuente)) return `style="background-image:url('https://img.youtube.com/vi/${ytId(w.fuente)}/hqdefault.jpg')"`;
  return "";
}

function dibujar() {
  grid.innerHTML = PORTAFOLIO.map((w, i) => {
    const sinVideo = !w.fuente;
    const video = w.tipo === "local" && w.fuente && !w.portada ? `<video src="${w.fuente}#t=0.5" preload="metadata" muted playsinline></video>` : "";
    return `<button class="work rev ${w.vertical ? "v" : ""}" data-cat="${w.cat}" data-i="${i}">
      <span class="thumb" ${portada(w)}>${video}
        ${sinVideo ? '<span class="soon">Próximamente</span>' : ""}
        <span class="play" aria-hidden="true">▶</span></span>
      <b>${w.titulo}</b><small>${w.detalle || ""}</small></button>`;
  }).join("");
  observar();
}

function abrir(i) {
  const w = PORTAFOLIO[i];
  player.className = w.vertical ? "v" : "";
  $("#mTitulo").textContent = w.titulo;
  if (!w.fuente) player.innerHTML = "<p>Este video llega pronto.</p>";
  else if (w.tipo === "youtube") player.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId(w.fuente)}?autoplay=1&rel=0" title="${w.titulo}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  else if (w.tipo === "instagram") player.innerHTML = `<iframe src="${igEmbed(w.fuente)}" title="${w.titulo}" allowfullscreen></iframe>`;
  else player.innerHTML = `<video src="${w.fuente}" controls autoplay playsinline></video>`;
  modal.showModal();
}
function cerrar() { modal.close(); }
modal.addEventListener("close", () => { player.innerHTML = ""; }); // detiene el video
modal.addEventListener("click", e => { if (e.target === modal) cerrar(); });
$("#cerrar").addEventListener("click", cerrar);
grid.addEventListener("click", e => { const b = e.target.closest(".work"); if (b) abrir(b.dataset.i); });

// Filtros
document.querySelectorAll(".filters .chip").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filters .chip").forEach(b => b.classList.toggle("on", b === btn));
  const f = btn.dataset.f;
  grid.querySelectorAll(".work").forEach(c => c.classList.toggle("out", f !== "todos" && c.dataset.cat !== f));
}));

// Menú móvil y sombra de la barra
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
addEventListener("scroll", () => $("#nav").classList.toggle("sombra", scrollY > 10), { passive: true });

// Aparecer al hacer scroll
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 }) : null;
function observar() { document.querySelectorAll(".rev:not(.in),.cols>div,.sec>h2").forEach(el => { el.classList.add("rev"); io ? io.observe(el) : el.classList.add("in"); }); }

// Cotizador
function mensaje() {
  const servicio = document.querySelector('input[name="servicio"]:checked').value;
  const nombre = $("#nombre").value.trim(), idea = $("#idea").value.trim();
  return `Hola, soy ${nombre} y quiero cotizar ${servicio}.` + (idea ? `\n\nIdea: ${idea}` : "") + "\n\n(Mensaje enviado desde la web de Cachivache Producciones)";
}
const status = t => { $("#status").textContent = t; };
function validar() {
  if ($("#nombre").value.trim()) return true;
  status("Escribe tu nombre o el de tu marca para continuar."); $("#nombre").focus(); return false;
}
$("#form").addEventListener("submit", e => {
  e.preventDefault(); if (!validar()) return;
  open(`https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje())}`, "_blank", "noopener");
  status("Abrimos WhatsApp con tu mensaje listo.");
});
$("#copiar").addEventListener("click", async () => {
  if (!validar()) return;
  try { await navigator.clipboard.writeText(mensaje()); status("Mensaje copiado. Pégalo en nuestro DM de Instagram."); }
  catch { status("No pudimos copiar. Selecciona el texto y cópialo a mano."); }
  open(`https://ig.me/m/${CONTACTO.instagram}`, "_blank", "noopener");
});

dibujar();
observar();
