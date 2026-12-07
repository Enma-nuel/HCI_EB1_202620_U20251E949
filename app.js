document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // ESTADO DE LA APLICACIÓN
  // =========================================================
  const state = {
    currentScreen: "estudiantes",
    isSaved: false,
    isAppliedStudent: false,
    activeChips: ["Carrera afín", "Híbrido"],
    showEmpleo3: false,
    privacy: {
      cvOnlyOnApply: true,
      hideTitlesUntilInterview: false
    },
    priorityPreference: "Equilibrado (Salario + Modalidad)"
  };

  // =========================================================
  // UTILIDADES: MODAL Y TOAST
  // =========================================================
  const modal = document.getElementById("appModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const modalOkBtn = document.getElementById("modalOkBtn");
  const toastEl = document.getElementById("toast");
  let toastTimeout;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2600);
  }

  function openModal(title, htmlContent, okText = "Entendido", onOk = null) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modalOkBtn.textContent = okText;
    modal.classList.remove("hidden");

    modalOkBtn.onclick = () => {
      if (typeof onOk === "function") onOk();
      closeModal();
    };
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // =========================================================
  // NAVEGACIÓN ENTRE PANTALLAS (SEGMENTO 1 Y SEGMENTO 2)
  // =========================================================
  const segmentBtns = document.querySelectorAll(".segment-btn");
  const screens = {
    estudiantes: document.getElementById("screen-estudiantes"),
    profesionales: document.getElementById("screen-profesionales")
  };
  const navSecondLabel = document.getElementById("navSecondLabel");
  const navItems = document.querySelectorAll(".nav-item");

  function switchScreen(screenName) {
    state.currentScreen = screenName;

    segmentBtns.forEach((btn) => {
      const active = btn.dataset.screen === screenName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active);
    });

    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === screenName);
    });

    navSecondLabel.textContent = screenName === "profesionales" ? "Comparar" : "Buscar";

    navItems.forEach((item) => {
      const isActive =
        (screenName === "estudiantes" && item.dataset.nav === "inicio") ||
        (screenName === "profesionales" && item.dataset.nav === "comparar");
      item.classList.toggle("active", isActive);
    });
  }

  segmentBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchScreen(btn.dataset.screen));
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const target = item.dataset.nav;
      if (target === "inicio") {
        switchScreen("estudiantes");
      } else if (target === "comparar") {
        switchScreen("profesionales");
      } else if (target === "mensajes") {
        showToast("Tienes 2 mensajes de reclutadores");
      } else if (target === "perfil") {
        showToast("Perfil actualizado al 90%");
      }
    });
  });

  document.getElementById("btnNotificaciones").addEventListener("click", () => {
    openModal(
      "Notificaciones",
      `<ul>
        <li><strong>Empresa X</strong> revisó tu perfil hace 2 horas.</li>
        <li>Nueva oferta compatible (91%) disponible para comparar.</li>
      </ul>`
    );
  });

  document.getElementById("btnPerfilHeader").addEventListener("click", () => {
    showToast("Sesión activa en Conecta Empleo");
  });

  // =========================================================
  // PANTALLA 1: ESTUDIANTES / RECIÉN EGRESADOS
  // =========================================================
  const subTabs = document.querySelectorAll(".sub-tab");
  const tabPanels = {
    explorar: document.getElementById("tab-explorar"),
    guardadas: document.getElementById("tab-guardadas"),
    postulaciones: document.getElementById("tab-postulaciones")
  };

  subTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      subTabs.forEach((t) => t.classList.toggle("active", t === tab));
      Object.entries(tabPanels).forEach(([key, panel]) => {
        panel.classList.toggle("active", key === target);
      });
    });
  });

  // Buscador en tiempo real
  const searchInput = document.getElementById("searchInput");
  const mainJobCard = document.getElementById("mainJobCard");

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    const searchable = "practicante de marketing empresa x híbrido lima";
    mainJobCard.classList.toggle("hidden", query.length > 0 && !searchable.includes(query));
  });

  // Guardar oferta
  const btnGuardarOferta = document.getElementById("btnGuardarOferta");
  const countGuardadas = document.getElementById("countGuardadas");
  const guardadasList = document.getElementById("guardadasList");

  function renderGuardadas() {
    countGuardadas.textContent = state.isSaved ? "1" : "0";
    if (state.isSaved) {
      guardadasList.className = "card";
      guardadasList.innerHTML = `
        <div class="job-card-header">
          <div>
            <h3 class="job-title">Practicante de Marketing</h3>
            <p class="job-meta">Empresa X • Híbrido • Lima</p>
          </div>
          <span class="badge-match-sm">82%</span>
        </div>
        <p class="salary-text">S/ 1,200 - S/ 1,500</p>
      `;
    } else {
      guardadasList.className = "empty-state card";
      guardadasList.innerHTML = `
        <p class="empty-title">Aún no tienes ofertas guardadas</p>
        <p class="empty-sub">Toca el ícono de marcador en una oferta para guardarla aquí.</p>
      `;
    }
  }

  btnGuardarOferta.addEventListener("click", () => {
    state.isSaved = !state.isSaved;
    btnGuardarOferta.classList.toggle("saved", state.isSaved);
    btnGuardarOferta.setAttribute("aria-pressed", state.isSaved);
    renderGuardadas();
    showToast(state.isSaved ? "Oferta guardada" : "Oferta quitada de guardadas");
  });

  // Ver requisitos
  document.getElementById("btnVerRequisitos").addEventListener("click", () => {
    openModal(
      "Requisitos — Practicante de Marketing",
      `<p><strong>Empresa X</strong> • Modalidad Híbrida (Lima)</p>
       <ul>
         <li>Estudiante de últimos ciclos o recién egresado de Marketing, Comunicaciones o afines.</li>
         <li>Manejo básico de redes sociales, Canva y Excel.</li>
         <li>Disponibilidad para 30 horas semanales.</li>
         <li>Beneficios: Seguro FOLA, mentoría y línea de carrera.</li>
       </ul>`
    );
  });

  // Postular (Pantalla 1)
  const btnPostularEstudiante = document.getElementById("btnPostularEstudiante");
  const countPostulaciones = document.getElementById("countPostulaciones");
  const postulacionesList = document.getElementById("postulacionesList");

  function renderPostulaciones() {
    countPostulaciones.textContent = state.isAppliedStudent ? "1" : "0";
    if (state.isAppliedStudent) {
      postulacionesList.className = "card";
      postulacionesList.innerHTML = `
        <div class="job-card-header">
          <div>
            <h3 class="job-title">Practicante de Marketing</h3>
            <p class="job-meta">Empresa X • Enviada hoy</p>
          </div>
          <span class="badge-match-sm">En revisión</span>
        </div>
        <p class="empty-sub">Tu perfil fue compartido con el equipo de selección.</p>
      `;
    }
  }

  btnPostularEstudiante.addEventListener("click", () => {
    if (state.isAppliedStudent) {
      showToast("Ya postulaste a esta oferta");
      return;
    }
    state.isAppliedStudent = true;
    btnPostularEstudiante.textContent = "Postulado ✓";
    btnPostularEstudiante.classList.add("applied");
    renderPostulaciones();
    openModal(
      "¡Postulación enviada!",
      `<p>Tu postulación a <strong>Practicante de Marketing</strong> en <strong>Empresa X</strong> se registró correctamente.</p>
       <p style="margin-top:8px;">Puedes ver el estado en la pestaña <strong>Postulaciones</strong>.</p>`
    );
  });

  // Tarjeta IA: Chips removibles, Ajustar criterios y No me interesa
  const aiChipsContainer = document.getElementById("aiChipsContainer");
  const aiRecommendCard = document.getElementById("aiRecommendCard");
  const aiDismissedBanner = document.getElementById("aiDismissedBanner");

  function renderChips() {
    if (state.activeChips.length === 0) {
      aiChipsContainer.innerHTML = `<span class="empty-sub">Sin criterios activos. Usa "Ajustar criterios" para agregar.</span>`;
      return;
    }
    aiChipsContainer.innerHTML = state.activeChips
      .map(
        (chip) => `
        <span class="chip" data-chip="${chip}">
          ${chip}
          <button class="chip-remove" aria-label="Quitar criterio ${chip}">&times;</button>
        </span>`
      )
      .join("");
  }

  aiChipsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("chip-remove")) {
      const chipValue = e.target.parentElement.dataset.chip;
      state.activeChips = state.activeChips.filter((c) => c !== chipValue);
      renderChips();
      showToast(`Criterio "${chipValue}" eliminado`);
    }
  });

  document.getElementById("btnAjustarCriterios").addEventListener("click", () => {
    const allOptions = ["Carrera afín", "Híbrido", "Sin experiencia previa", "Lima"];
    const checkboxesHtml = allOptions
      .map(
        (opt) => `
        <label style="display:flex;align-items:center;gap:8px;margin-bottom:8px;cursor:pointer;">
          <input type="checkbox" class="criteria-check" value="${opt}" ${
          state.activeChips.includes(opt) ? "checked" : ""
        } />
          <span>${opt}</span>
        </label>`
      )
      .join("");

    openModal(
      "Ajustar criterios de IA",
      `<p style="margin-bottom:10px;">Elige qué factores priorizar en tus recomendaciones:</p>${checkboxesHtml}`,
      "Guardar criterios",
      () => {
        const selected = Array.from(document.querySelectorAll(".criteria-check:checked")).map(
          (cb) => cb.value
        );
        state.activeChips = selected;
        renderChips();
        showToast("Criterios actualizados");
      }
    );
  });

  document.getElementById("btnNoMeInteresa").addEventListener("click", () => {
    aiRecommendCard.classList.add("hidden");
    aiDismissedBanner.classList.remove("hidden");
    showToast("Recomendación ocultada");
  });

  document.getElementById("btnDeshacerOcultar").addEventListener("click", () => {
    aiRecommendCard.classList.remove("hidden");
    aiDismissedBanner.classList.add("hidden");
  });

  // =========================================================
  // PANTALLA 2: PROFESIONALES CON EXPERIENCIA
  // =========================================================
  const btnToggleEmpleo3 = document.getElementById("btnToggleEmpleo3");
  const colsEmpleo3 = document.querySelectorAll(".col-empleo-3");
  const copilotSummary = document.getElementById("copilotSummary");

  function updateCopilotText() {
    if (state.showEmpleo3) {
      copilotSummary.innerHTML = `<strong>Empleo 3</strong> lidera en salario (S/ 6,200) y compatibilidad (91%), mientras <strong>Empleo 2</strong> sigue siendo la mejor opción si priorizas modalidad 100% remota. <br><small style="color:#475569;">Prioridad actual: ${state.priorityPreference}</small>`;
    } else {
      copilotSummary.innerHTML = `<strong>Empleo 2</strong> ofrece un 10% más de salario y modalidad 100% remota (0 min de traslado), mientras <strong>Empleo 1</strong> mantiene mayor afinidad directa con tu rol actual (88%). <br><small style="color:#475569;">Prioridad actual: ${state.priorityPreference}</small>`;
    }
  }

  btnToggleEmpleo3.addEventListener("click", () => {
    state.showEmpleo3 = !state.showEmpleo3;
    colsEmpleo3.forEach((cell) => cell.classList.toggle("hidden", !state.showEmpleo3));
    btnToggleEmpleo3.classList.toggle("added", state.showEmpleo3);
    btnToggleEmpleo3.textContent = state.showEmpleo3 ? "✓ Empleo 3" : "+ Empleo 3";
    updateCopilotText();
    showToast(state.showEmpleo3 ? "Empleo 3 agregado a la tabla" : "Empleo 3 ocultado");
  });

  // Interruptores del Centro de privacidad
  const toggleCv = document.getElementById("toggleCv");
  const statusCvToggle = document.getElementById("statusCvToggle");
  const toggleTitulos = document.getElementById("toggleTitulos");
  const statusTitulosToggle = document.getElementById("statusTitulosToggle");

  toggleCv.addEventListener("change", () => {
    state.privacy.cvOnlyOnApply = toggleCv.checked;
    statusCvToggle.textContent = toggleCv.checked ? "Activo" : "Inactivo";
    showToast(
      toggleCv.checked
        ? "Tu CV solo se enviará al postular"
        : "Tu CV es visible para reclutadores verificados"
    );
  });

  toggleTitulos.addEventListener("change", () => {
    state.privacy.hideTitlesUntilInterview = toggleTitulos.checked;
    statusTitulosToggle.textContent = toggleTitulos.checked ? "Activo" : "Inactivo";
    showToast(
      toggleTitulos.checked
        ? "Títulos ocultos hasta etapa de entrevista"
        : "Títulos visibles en tu perfil"
    );
  });

  // Botón Postular con datos precargados
  document.getElementById("btnPostularPrecargado").addEventListener("click", () => {
    const empleosEnviados = state.showEmpleo3 ? "Empleo 1, Empleo 2 y Empleo 3" : "Empleo 1 y Empleo 2";
    openModal(
      "Postulación enviada con éxito",
      `<p>Se enviaron tus datos precargados para <strong>${empleosEnviados}</strong>.</p>
       <ul>
         <li><strong>CV solo al postular:</strong> ${state.privacy.cvOnlyOnApply ? "Activado" : "Desactivado"}</li>
         <li><strong>Ocultar títulos hasta entrevista:</strong> ${
           state.privacy.hideTitlesUntilInterview ? "Activado" : "Desactivado"
         }</li>
       </ul>`
    );
  });

  // Copiloto IA: Editar preferencias y Verificar
  document.getElementById("btnEditarPreferencias").addEventListener("click", () => {
    const options = [
      "Equilibrado (Salario + Modalidad)",
      "Priorizar mayor salario",
      "Priorizar trabajo 100% remoto"
    ];
    const radiosHtml = options
      .map(
        (opt) => `
        <label style="display:flex;align-items:center;gap:8px;margin-bottom:8px;cursor:pointer;">
          <input type="radio" name="prefRadio" value="${opt}" ${
          state.priorityPreference === opt ? "checked" : ""
        } />
          <span>${opt}</span>
        </label>`
      )
      .join("");

    openModal(
      "Editar preferencias del Copiloto",
      `<p style="margin-bottom:10px;">Selecciona qué criterio debe pesar más en el análisis:</p>${radiosHtml}`,
      "Aplicar",
      () => {
        const chosen = document.querySelector('input[name="prefRadio"]:checked');
        if (chosen) {
          state.priorityPreference = chosen.value;
          updateCopilotText();
          showToast("Preferencias actualizadas");
        }
      }
    );
  });

  document.getElementById("btnVerificarDatos").addEventListener("click", () => {
    openModal(
      "Fuentes de verificación",
      `<p>Los datos mostrados en la tabla comparativa provienen de:</p>
       <ul>
         <li><strong>Salario y modalidad:</strong> Publicaciones verificadas por las empresas en Conecta Empleo (actualizado hace 24 h).</li>
         <li><strong>Distancia estimada:</strong> Cálculo de tiempo promedio desde tu distrito registrado en Lima en hora punta.</li>
         <li><strong>Compatibilidad (%):</strong> Coincidencia entre tus habilidades declaradas y los requisitos obligatorios del puesto.</li>
       </ul>`
    );
  });
});
