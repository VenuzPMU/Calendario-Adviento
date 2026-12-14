(() => {
  "use strict";

  const config = { year: 2026, timezone: "America/Lima", edition: "emily-peque-2026-final" };
  const sequence = [7, 15, 1, 22, 10, 24, 4, 13, 9, 20, 18, 2, 16, 11, 8, 5, 21, 3, 17, 14, 6, 19, 23, 12];
  const testMode = new URLSearchParams(location.search).has("prueba");
  const storageKey = `advent:${config.edition}:${testMode ? "test" : "real"}`;

  const el = (id) => document.getElementById(id);
  const grid = el("grid");
  const dialog = el("letter");
  const state = loadState();

  function loadState() {
    const empty = { choices: {}, ticketDates: {}, tickets: {} };
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return {
        choices: saved?.choices && typeof saved.choices === "object" ? saved.choices : {},
        ticketDates: saved?.ticketDates && typeof saved.ticketDates === "object" ? saved.ticketDates : {},
        tickets: saved?.tickets && typeof saved.tickets === "object" ? saved.tickets : {}
      };
    } catch {
      return empty;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // El calendario sigue funcionando aunque el navegador no permita guardar estado.
    }
  }

  function todayInPeru() {
    const parts = new Intl.DateTimeFormat("en", {
      timeZone: config.timezone,
      year: "numeric",
      month: "numeric",
      day: "numeric"
    }).formatToParts(new Date());
    const value = (type) => Number(parts.find((part) => part.type === type).value);
    return { year: value("year"), month: value("month"), day: value("day") };
  }

  function peruDateValue() {
    const { year, month, day } = todayInPeru();
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function unlockedThrough() {
    if (testMode) return 24;
    const now = todayInPeru();
    if (now.year > config.year) return 24;
    if (now.year < config.year || now.month !== 12) return 0;
    return Math.min(now.day, 24);
  }

  function makeDoor(day) {
    const button = document.createElement("button");
    const wide = [1, 9, 10, 15, 18, 22].includes(day);
    const tall = [4, 13, 20].includes(day);
    button.type = "button";
    button.className = "door";
    button.dataset.day = String(day);
    if (wide) button.classList.add("door-wide");
    if (tall) button.classList.add("door-tall");
    if (day === 24) button.classList.add("door-gift");
    if ([2, 5, 7, 10, 14, 17, 19, 22].includes(day)) button.classList.add("door-cream");
    if ([3, 6, 11, 16, 20, 23].includes(day)) button.classList.add("door-coral");
    if ([1, 8, 12, 18, 21].includes(day)) button.classList.add("door-green");

    const inside = document.createElement("span");
    inside.className = "door-interior";
    inside.setAttribute("aria-hidden", "true");
    inside.innerHTML = "<span>✦</span><small>PARA PEQUE</small>";

    const face = document.createElement("span");
    face.className = "door-face";
    const number = document.createElement("span");
    number.className = "door-number";
    number.textContent = String(day).padStart(2, "0");
    const seal = document.createElement("span");
    seal.className = "door-seal";
    seal.setAttribute("aria-hidden", "true");
    seal.textContent = day === 24 ? "✦" : "✧";
    const status = document.createElement("span");
    status.className = "door-status";
    status.setAttribute("aria-hidden", "true");
    face.append(number, seal, status);
    button.append(inside, face);
    button.addEventListener("click", () => openDoor(day, button));
    grid.append(button);
    return button;
  }

  const doorElements = new Map();
  sequence.forEach((day) => doorElements.set(day, makeDoor(day)));

  function updateBoard() {
    const limit = unlockedThrough();
    doorElements.forEach((button, day) => {
      const available = day <= limit;
      button.classList.remove("is-opened");
      button.classList.toggle("is-locked", !available);
      button.classList.toggle("is-today", day === limit && !testMode);
      button.setAttribute("aria-label", `Puerta ${day}, ${available ? "disponible" : "se abre el " + day + " de diciembre"}`);
      button.querySelector(".door-status").textContent = day === limit && !testMode ? "HOY" : "";
    });
    el("progress").textContent = limit ? `Hasta hoy: día ${limit}` : "Se abre el 1 de diciembre";
    el("test-note").hidden = !testMode;
  }

  function openDoor(day, button) {
    if (dialog.open || button.classList.contains("door-opening")) return;
    if (day > unlockedThrough()) {
      showLocked(day);
      return;
    }
    button.classList.add("door-opening");
    window.setTimeout(() => {
      button.classList.remove("door-opening");
      showLetter(day);
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 640);
  }

  function showLocked(day) {
    el("letter-date").textContent = `PUERTA ${String(day).padStart(2, "0")}`;
    el("letter-title").textContent = "Todavía no, Peque";
    el("letter-photo").hidden = true;
    el("letter-message").textContent = `Esta puerta se abre el ${day} de diciembre. Te guardo la sorpresa hasta entonces.`;
    el("letter-action").replaceChildren();
    el("letter-signature").hidden = true;
    dialog.showModal();
    el("close").focus();
  }

  function showLetter(day) {
    const item = calendarContent[day - 1];
    if (!item) return;
    el("letter-date").textContent = `DICIEMBRE · ${String(day).padStart(2, "0")}`;
    el("letter-title").textContent = item.title;
    el("letter-message").textContent = item.message;
    el("letter-signature").hidden = false;

    const photo = el("letter-photo");
    if (item.photo) {
      photo.src = item.photo;
      photo.alt = item.alt || "Foto de Emily";
      photo.hidden = false;
    } else {
      photo.hidden = true;
      photo.removeAttribute("src");
      photo.alt = "";
    }

    const actions = el("letter-action");
    actions.replaceChildren();
    if (item.choices) renderChoices(item, day, actions);
    if (item.revealLabel) renderReveal(item, actions);

    dialog.classList.toggle("is-final", Boolean(item.final));
    dialog.showModal();
    el("close").focus();
    updateBoard();
  }

  function renderChoices(item, day, parent) {
    const group = document.createElement("div");
    group.className = "choice-list";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Elige una opción");
    const response = document.createElement("p");
    response.className = "choice-response";
    response.setAttribute("aria-live", "polite");
    response.hidden = true;
    const ticketPanel = document.createElement("section");
    ticketPanel.className = "ticket-panel";

    function renderTicketPanel() {
      ticketPanel.replaceChildren();
      if (!item.ticket) return;
      const issued = state.tickets[day];

      if (issued) {
        const title = document.createElement("h3");
        title.className = "ticket-panel-title";
        title.textContent = "Tu ticket está listo";
        const details = document.createElement("p");
        details.className = "ticket-details";
        details.textContent = `${issued.choice} · ${formatTicketDate(issued.date)} · Código ${issued.code}`;
        const terms = document.createElement("p");
        terms.className = "ticket-terms";
        terms.textContent = `${item.ticket.terms} El estado del canje se guarda en este navegador.`;
        ticketPanel.append(title, details, terms);

        if (issued.redeemed) {
          const done = document.createElement("p");
          done.className = "ticket-redeemed";
          done.setAttribute("role", "status");
          done.textContent = "Este ticket ya figura como canjeado.";
          ticketPanel.append(done);
          return;
        }

        const download = document.createElement("a");
        download.className = "ticket-download";
        download.textContent = "Descargar ticket PNG";
        const fileName = `ticket-emily-${String(day).padStart(2, "0")}-${issued.code.toLowerCase()}.png`;
        const ticketUrl = downloadTicket(item, day, issued);
        if (ticketUrl) {
          download.href = ticketUrl;
          download.download = fileName;
          download.setAttribute("aria-label", `Descargar ${item.ticket.label} en PNG`);
          if (!("download" in download)) download.target = "_blank";
          window.setTimeout(() => URL.revokeObjectURL(ticketUrl), 5 * 60 * 1000);
        } else {
          download.textContent = "No se pudo preparar el PNG. Vuelve a intentarlo.";
          download.setAttribute("aria-disabled", "true");
        }
        const help = document.createElement("p");
        help.className = "ticket-terms";
        help.textContent = "Si tu celular abre la imagen en otra pestaña, mantenla pulsada y elige Guardar imagen.";
        const redeem = document.createElement("button");
        redeem.type = "button";
        redeem.className = "ticket-redeem";
        redeem.textContent = "Marcar como canjeado";
        redeem.addEventListener("click", () => {
          if (!window.confirm("¿Confirmas que este ticket ya fue usado? Solo se puede canjear una vez.")) return;
          issued.redeemed = true;
          issued.redeemedAt = new Date().toISOString();
          saveState();
          renderTicketPanel();
        });
        ticketPanel.append(download, help, redeem);
        return;
      }

      const selected = state.choices[day];
      if (!selected) {
        const prompt = document.createElement("p");
        prompt.className = "ticket-prompt";
        prompt.textContent = "Elige una opción para preparar tu ticket.";
        ticketPanel.append(prompt);
        return;
      }

      const label = document.createElement("label");
      label.className = "ticket-date-label";
      label.textContent = "¿Qué día quieres canjearlo?";
      const date = document.createElement("input");
      date.type = "date";
      date.className = "ticket-date";
      date.min = peruDateValue();
      date.value = state.ticketDates[day] || "";
      date.addEventListener("change", () => {
        state.ticketDates[day] = date.value;
        saveState();
        create.disabled = !date.value;
      });
      label.append(date);
      const terms = document.createElement("p");
      terms.className = "ticket-terms";
      terms.textContent = `${item.ticket.terms} El estado del canje se guarda en este navegador.`;
      const create = document.createElement("button");
      create.type = "button";
      create.className = "ticket-download";
      create.textContent = "Crear y descargar ticket PNG";
      create.disabled = !date.value;
      create.addEventListener("click", () => {
        if (!date.value || !state.choices[day] || state.tickets[day]) return;
        const issued = {
          code: makeTicketCode(day),
          choice: state.choices[day],
          date: date.value,
          redeemed: false
        };
        state.tickets[day] = issued;
        saveState();
        renderTicketPanel();
        const downloadLink = ticketPanel.querySelector("a.ticket-download[href]");
        if (downloadLink) downloadLink.click();
        group.querySelectorAll(".choice-button").forEach((button) => { button.disabled = true; });
      });
      ticketPanel.append(label, terms, create);
    }

    item.choices.forEach((choice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button";
      button.textContent = choice;
      button.setAttribute("aria-pressed", String(state.choices[day] === choice));
      button.disabled = Boolean(item.ticket && state.tickets[day]);
      button.addEventListener("click", () => {
        if (item.ticket && state.tickets[day]) return;
        state.choices[day] = choice;
        saveState();
        group.querySelectorAll(".choice-button").forEach((option) => {
          option.setAttribute("aria-pressed", String(option.textContent === choice));
        });
        response.textContent = item.answer || `Anotado: ${choice}.`;
        response.hidden = false;
        renderTicketPanel();
      });
      group.append(button);
    });

    if (state.choices[day]) {
      response.textContent = item.answer || `Tu elección: ${state.choices[day]}.`;
      response.hidden = false;
    }
    parent.append(group, response, ticketPanel);
    renderTicketPanel();
  }

  function makeTicketCode(day) {
    const random = Math.floor(Math.random() * 900000) + 100000;
    return `PEQUE-${String(day).padStart(2, "0")}-${random}`;
  }

  function formatTicketDate(value) {
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat("es-PE", {
      timeZone: config.timezone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines = 2) {
    const words = text.split(/\s+/);
    let line = "";
    let lineCount = 0;
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (context.measureText(next).width > maxWidth && line) {
        context.fillText(line, x, y);
        y += lineHeight;
        line = word;
        lineCount += 1;
        if (lineCount >= maxLines) break;
      } else {
        line = next;
      }
    }
    if (line && lineCount < maxLines) context.fillText(line, x, y);
  }

  function downloadTicket(item, day, ticket) {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 900;
    const context = canvas.getContext("2d");
    if (!context) return null;

    const card = { x: 36, y: 36, width: 1528, height: 828, radius: 22 };
    context.fillStyle = "#173a31";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#f1e4cc";
    roundedRectPath(context, card.x, card.y, card.width, card.height, card.radius);
    context.fill();
    context.save();
    roundedRectPath(context, card.x, card.y, card.width, card.height, card.radius);
    context.clip();
    context.fillStyle = "#31594b";
    context.fillRect(card.x, card.y, card.width, 138);
    context.fillStyle = "#9f3840";
    context.fillRect(card.x, card.y, 16, card.height);
    context.fillStyle = "#e5d4b4";
    context.fillRect(1124, card.y + 138, 440, card.height - 138);
    context.restore();

    context.fillStyle = "#efd49d";
    context.font = "700 25px sans-serif";
    context.fillText("DICIEMBRE CONTIGO", 92, 94);
    context.fillStyle = "#e0e7dd";
    context.font = "22px sans-serif";
    context.fillText("Un detalle para Emily · con cariño, Gabriel", 92, 128);
    context.textAlign = "right";
    context.fillStyle = "#f1e4cc";
    context.font = "700 22px sans-serif";
    context.fillText(`VALE ${String(day).padStart(2, "0")} / 24`, 1495, 101);
    context.textAlign = "left";

    context.strokeStyle = "#bca275";
    context.lineWidth = 2;
    context.setLineDash([5, 11]);
    context.beginPath();
    context.moveTo(1124, 196);
    context.lineTo(1124, 805);
    context.stroke();
    context.setLineDash([]);
    for (let y = 205; y < 800; y += 30) {
      context.beginPath();
      context.arc(1124, y, 7, 0, Math.PI * 2);
      context.fillStyle = "#f1e4cc";
      context.fill();
    }

    context.fillStyle = "#8a6238";
    context.font = "700 22px sans-serif";
    context.fillText("UN VALE PARA TI, PEQUE", 92, 222);
    context.fillStyle = "#263c32";
    context.font = "700 58px Georgia";
    wrapCanvasText(context, item.ticket.label, 92, 315, 950, 72, 2);
    context.fillStyle = "#876c49";
    context.font = "700 19px sans-serif";
    context.fillText("LO QUE ELEGISTE", 92, 496);
    context.fillStyle = "#42574a";
    context.font = "30px sans-serif";
    wrapCanvasText(context, ticket.choice, 92, 548, 940, 42, 2);
    context.fillStyle = "#8e4a4c";
    context.font = "italic 25px Georgia";
    context.fillText("Con cariño, Gabriel", 92, 752);
    context.fillStyle = "#69736b";
    context.font = "18px sans-serif";
    context.fillText("Un solo canje · válido únicamente en la fecha elegida · no reutilizable", 92, 800);

    context.fillStyle = "#876c49";
    context.font = "700 20px sans-serif";
    context.fillText("FECHA ELEGIDA", 1180, 255);
    context.fillStyle = "#263c32";
    context.font = "27px sans-serif";
    wrapCanvasText(context, formatTicketDate(ticket.date), 1180, 310, 310, 38, 3);
    context.fillStyle = "#876c49";
    context.font = "700 19px sans-serif";
    context.fillText("CÓDIGO DEL VALE", 1180, 496);
    context.fillStyle = "#263c32";
    context.font = "700 24px monospace";
    context.fillText(ticket.code, 1180, 538);
    context.fillStyle = "#6b7068";
    context.font = "17px sans-serif";
    context.fillText("Guárdalo y muéstramelo", 1180, 595);

    try {
      const dataUrl = canvas.toDataURL("image/png");
      const base64 = dataUrl.split(",")[1];
      const binary = window.atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
      return URL.createObjectURL(new Blob([bytes], { type: "image/png" }));
    } catch {
      return null;
    }
  }

  function roundedRectPath(context, x, y, width, height, radius) {
    context.beginPath();
    if (typeof context.roundRect === "function") {
      context.roundRect(x, y, width, height, radius);
      return;
    }
    context.moveTo(x + radius, y);
    context.lineTo(x + width - radius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + radius);
    context.lineTo(x + width, y + height - radius);
    context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    context.lineTo(x + radius, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
  }

  function renderReveal(item, parent) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reveal-button";
    button.textContent = item.revealLabel;
    const revealed = document.createElement("p");
    revealed.className = "revealed-copy";
    revealed.hidden = true;
    revealed.textContent = item.revealText;
    button.addEventListener("click", () => {
      button.hidden = true;
      revealed.hidden = false;
      revealed.classList.add("revealed-in");
    });
    parent.append(button, revealed);
  }

  el("enter").addEventListener("click", () => {
    const welcome = el("welcome");
    const calendar = el("calendar");
    const enter = el("enter");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    enter.disabled = true;
    enter.classList.add("is-opening");
    window.setTimeout(() => welcome.classList.add("welcome-leaving"), reduced ? 0 : 620);
    window.setTimeout(() => {
      welcome.hidden = true;
      calendar.hidden = false;
      calendar.classList.add("calendar-entering");
      updateBoard();
      window.setTimeout(() => calendar.classList.remove("calendar-entering"), 700);
      el("calendar-title").focus({ preventScroll: true });
    }, reduced ? 0 : 980);
  });

  el("today").addEventListener("click", () => {
    const day = unlockedThrough() || 1;
    doorElements.get(day)?.click();
  });
  el("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    el("letter-action").replaceChildren();
    dialog.classList.remove("is-final");
  });

  updateBoard();
})();
