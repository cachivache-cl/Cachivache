const CONTACTO = {
  whatsapp: "56972716873",
  instagram: "canalcachivache"
};

const PORTAFOLIO = [
  // --- 1) Podcast "La Borra" (YouTube - Horizontales) ---
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=tsBb6s-u_Pw", titulo: "La Borra con Benoit de Café Francés", detalle: "Podcast" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=nToqz5kxJng", titulo: "La Borra Deportiva — Copa Juan Batalla", detalle: "Especial Deportivo" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=ddInpJz81pI", titulo: "La Borra con Amiga Parrillera", detalle: "Podcast" },
  { cat: "borra", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=V-nM66BydnY", titulo: "La Borra con Francis Acuña — Fecunda Fest", detalle: "Podcast" },

  // --- 2) Cobertura Deportiva (YouTube - Horizontales) ---
  { cat: "eventos", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=k_4QkAjy_zE", titulo: "Solteros vs Casados 2026 | Estadio Municipal de Los Ángeles", detalle: "Producción deportiva" },
  { cat: "eventos", tipo: "youtube", fuente: "https://www.youtube.com/watch?v=vUJhsTB_apY", titulo: "Solteras vs Casadas 2026 | Estadio Municipal de Los Ángeles", detalle: "Producción deportiva" },

  // --- 3) Reels, Clips de Podcast y Eventos (Instagram) ---
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/p/DdSNkBcp7nD/", titulo: "Resumen La Borra — Café Francés", detalle: "Clip Podcast", portada: "assets/portadas/benito.png", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/p/Dd2WRMyJtjB/", titulo: "Resumen La Borra — De Mi Tierra Pizzas", detalle: "Clip Podcast", portada: "assets/portadas/lili.png", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/p/De_922Uq1e2/", titulo: "Resumen La Borra — Siste Maria Shawarma", detalle: "Clip Podcast", portada: "assets/portadas/mario.png", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/reel/DganaC6Bim7/", titulo: "Reel para BEAT Training Center", detalle: "Centro deportivo", portada: "assets/portadas/beat.png", vertical: true },
  { cat: "reels", tipo: "instagram", fuente: "https://www.instagram.com/reel/DefobslRzoW/", titulo: "Cortometraje — Siste Maria Shawarma", detalle: "Gastronomía", portada: "assets/portadas/siste.png", vertical: true },
  { cat: "eventos", tipo: "instagram", fuente: "https://www.instagram.com/reel/DfI21lqgp0-/", titulo: "Palabras de Abuela", detalle: "Cobertura cultural", portada: "assets/portadas/abuela.png", vertical: true }
];

const $ = s => document.querySelector(s);

function ytId(u) {
  const m = u.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function igEmbed(u) {
  const m = u.match(/instagram\.com\/(?:p|reel|tv)\/([\w-]+)/);
  return m ? `https://www.instagram.com/p/${m[1]}/embed/` : null;
}

function dibujar() {
  const grid = $("#grid");
  if (!grid) return;

  grid.innerHTML = PORTAFOLIO.map((w, i) => {
    const id = w.tipo === "youtube" ? ytId(w.fuente) : null;
    const bg = w.portada || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "");
    return `
      <button type="button" class="work${w.vertical ? " v" : ""}" data-cat="${w.cat}" data-i="${i}">
        <span class="thumb" style="${bg ? `background-image:url('${bg}')` : ""}">
          <span class="play" aria-hidden="true">▶</span>
        </span>
        <b>${w.titulo}</b>
        <small>${w.detalle}</small>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".work").forEach(btn => {
    btn.addEventListener("click", () => abrir(Number(btn.dataset.i)));
  });
}

function abrir(i) {
  const w = PORTAFOLIO[i];
  if (!w) return;

  const player = $("#player");
  const modal = $("#modal");
  player.className = w.tipo === "instagram" ? "ig" : (w.vertical ? "v" : "");

  if (w.tipo === "youtube") {
    const id = ytId(w.fuente);
    player.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="${w.titulo}"></iframe>`;
  } else if (w.tipo === "instagram") {
    const src = igEmbed(w.fuente);
    player.innerHTML = `<iframe src="${src}" allowtransparency="true" allowfullscreen title="${w.titulo}"></iframe>`;
  } else {
    player.innerHTML = `<video src="${w.fuente}" controls autoplay playsinline></video>`;
  }

  $("#mTitulo").textContent = w.titulo;

  const l = $("#mLink");
  if (l) {
    l.hidden = !(w.tipo === "instagram" && w.fuente);
    if (!l.hidden) l.href = w.fuente;
  }

  modal.showModal();
}

// Dibujar portafolio de inmediato
dibujar();

// Modal
const modal = $("#modal");
if (modal) {
  const cerrarModal = () => {
    modal.close();
    $("#player").innerHTML = "";
  };
  $("#cerrar").addEventListener("click", cerrarModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) cerrarModal();
  });
  modal.addEventListener("close", () => {
    $("#player").innerHTML = "";
  });
}

// Filtros
document.querySelectorAll(".filters .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filters .chip").forEach(c => c.classList.remove("on"));
    chip.classList.add("on");
    const f = chip.dataset.f;
    document.querySelectorAll("#grid .work").forEach(card => {
      card.classList.toggle("out", f !== "todos" && card.dataset.cat !== f);
    });
  });
});

// Menú móvil y sombra barra
const burger = $("#burger");
const menu = $("#menu");
if (burger && menu) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

window.addEventListener("scroll", () => {
  const nav = $("#nav");
  if (nav) nav.classList.toggle("sombra", window.scrollY > 12);
}, { passive: true });

// Formulario de cotización
const form = $("#form");
if (form) {
  const armarMensaje = () => {
    const serv = form.querySelector("input[name='servicio']:checked")?.value || "un proyecto";
    const nombre = $("#nombre").value.trim();
    const idea = $("#idea").value.trim();
    return `Hola Cachivache, soy ${nombre || "un interesado"}. Me gustaría cotizar ${serv}.${idea ? ` Idea: ${idea}` : ""}`;
  };

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = $("#nombre");
    if (!nombre.value.trim()) {
      $("#status").textContent = "Por favor escribe tu nombre o marca antes de enviar.";
      nombre.focus();
      return;
    }
    $("#status").textContent = "Abriendo WhatsApp...";
    window.open(`https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(armarMensaje())}`, "_blank", "noopener");
  });

  const btnCopiar = $("#copiar");
  if (btnCopiar) {
    btnCopiar.addEventListener("click", async () => {
      const msg = armarMensaje();
      try {
        await navigator.clipboard.writeText(msg);
        $("#status").textContent = "Mensaje copiado. Pégalo en nuestro DM de Instagram @canalcachivache.";
      } catch {
        $("#status").textContent = msg;
      }
    });
  }
}

// Animación scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".sec, .marcas-section").forEach(el => {
  el.classList.add("rev");
  io.observe(el);
});

// Enlaces dinámicos WhatsApp y año
document.querySelectorAll("a.wa").forEach(a => {
  a.href = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(a.dataset.msg || "")}`;
});

const elAnio = $("#anio");
if (elAnio) elAnio.textContent = new Date().getFullYear();

// Instagram informa la altura real de su embed; ajustamos el iframe a ese alto
addEventListener("message", e => {
  const f = document.querySelector("#player iframe");
  if (!f || e.source !== f.contentWindow) return;
  try {
    const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
    if (d && d.type === "MEASURE" && d.details && d.details.height) f.style.height = d.details.height + "px";
  } catch {}
});
