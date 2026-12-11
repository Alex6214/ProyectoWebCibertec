document.querySelectorAll('[data-year]').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const experienceGrid = document.getElementById('experienceGrid');
if (experienceGrid) {
  const cards = experienceGrid.querySelectorAll('[data-category]');
  const filters = document.querySelectorAll('button[data-filter]');

  function filterExperiences(selected) {
    filters.forEach((button) => {
      const active = button === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      card.classList.toggle('d-none', selected.dataset.filter !== 'all' &&
        card.dataset.category !== selected.dataset.filter);
    });
  }

  filters.forEach((button) => {
    button.addEventListener('click', () => filterExperiences(button));
  });
  filterExperiences(filters[0]);
}

(() => {
  const experienceForm = document.getElementById('experienceForm');
  if (!experienceForm) return;

  // Arreglos de experiencias y reservas.
  const experiencias = [
    { id: 'canotaje', nombre: 'Canotaje en Lunahuaná', precio: 90 },
    { id: 'trekking', nombre: 'Trekking en Lomas de Lúcumo', precio: 45 },
    { id: 'cuatrimotos', nombre: 'Cuatrimotos en Cieneguilla', precio: 120 },
    { id: 'parapente', nombre: 'Parapente en Costa Verde', precio: 250 },
    { id: 'fotografia', nombre: 'Ruta fotográfica', precio: 35 },
    { id: 'playa', nombre: 'Día de playa', precio: 30 },
  ];
  // Controles del formulario y del carrito.
  const maxPeople = 15;
  const storageKey = 'adrenalima.cart.v1';
  const byId = (id) => document.getElementById(id);
  const activity = byId('actividad');
  const dateInput = byId('fecha');
  const peopleInput = byId('personas');
  const cartList = byId('cartItems');
  const cartStatus = byId('cartStatus');
  const proceed = byId('continueCheckout');
  const checkout = byId('checkout');
  const checkoutForm = byId('checkoutForm');
  const result = byId('bookingResult');
  const summary = byId('requestSummary');
  const currency = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dateFormat = new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'UTC' });
  const todayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' });
  const money = (value) => 'S/ ' + currency.format(value);
  const today = () => todayFormat.format(new Date());
  const displayDate = (date) => dateFormat.format(new Date(date + 'T00:00:00Z'));
  const findItem = (items, id, date) => items.find((item) => item.id === id && item.date === date);

  function buscarExperiencia(id) {
    return experiencias.find((experiencia) => experiencia.id === id);
  }

  function validDate(date) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today()) return false;
    const parsed = new Date(date + 'T00:00:00Z');
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  }

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (!Array.isArray(saved)) return [];
      const items = [];
      for (const entry of saved) {
        if (!entry || !buscarExperiencia(entry.id) || !validDate(entry.date) ||
            !Number.isInteger(entry.people) || entry.people < 1 || entry.people > maxPeople) continue;
        const { id, date, people } = entry;
        if (!findItem(items, id, date)) items.push({ id, date, people });
      }
      return items;
    } catch {
      return [];
    }
  }

  let reservas = readCart();

  function calcularSubtotal(reserva) {
    const experiencia = buscarExperiencia(reserva.id);
    return experiencia.precio * reserva.people;
  }

  function calcularTotal() {
    let total = 0;
    reservas.forEach((reserva) => {
      total += calcularSubtotal(reserva);
    });
    return total;
  }

  function actualizarTotal() {
    byId('cartTotal').textContent = money(calcularTotal());
  }

  function invalidateSummary() {
    result.hidden = true;
    summary.value = '';
  }

  function mostrarReservas() {
    const rows = reservas.map((item, index) => {
      const row = byId('cartItemTemplate').content.firstElementChild.cloneNode(true);
      const experiencia = buscarExperiencia(item.id);
      const setText = (selector, value) => { row.querySelector(selector).textContent = value; };
      row.dataset.index = index;
      setText('[data-name]', experiencia.nombre);
      setText('[data-subtotal]', money(calcularSubtotal(item)));
      setText('[data-detail]', displayDate(item.date) + ' · ' + money(experiencia.precio) + ' por persona');
      setText('[data-quantity]', item.people);

      const decrease = row.querySelector('[data-decrease]');
      const increase = row.querySelector('[data-increase]');
      decrease.disabled = item.people === 1;
      increase.disabled = item.people === maxPeople;
      decrease.setAttribute('aria-label', 'Reducir personas para ' + experiencia.nombre);
      increase.setAttribute('aria-label', 'Aumentar personas para ' + experiencia.nombre);
      row.querySelector('[data-remove]').setAttribute('aria-label', 'Quitar ' + experiencia.nombre);
      return row;
    });
    cartList.replaceChildren(...rows);
    byId('emptyCart').hidden = reservas.length > 0;
    byId('cartCount').textContent = reservas.length + (reservas.length === 1 ? ' experiencia' : ' experiencias');
    actualizarTotal();
    proceed.disabled = reservas.length === 0;
    if (!reservas.length) checkout.hidden = true;
  }

  function guardarCarrito(message) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(reservas));
    } catch {
      message += ' El navegador no pudo guardar el carrito al recargar.';
    }
    invalidateSummary();
    mostrarReservas();
    cartStatus.textContent = message;
  }

  function checkDates() {
    if (reservas.every((item) => validDate(item.date))) return true;
    reservas = reservas.filter((item) => validDate(item.date));
    guardarCarrito('Se quitaron las experiencias con fechas vencidas.');
    activity.focus();
    return false;
  }

  function cargarExperiencias() {
    experiencias.forEach(({ id, nombre, precio }) => {
      const etiqueta = nombre + ' · desde ' + money(precio) + ' por persona';
      activity.add(new Option(etiqueta, id));
    });
  }

  function agregarReserva(event) {
    event.preventDefault();
    dateInput.min = today();
    if (!experienceForm.reportValidity() || !validDate(dateInput.value)) return;
    const id = activity.value;
    const fecha = dateInput.value;
    const personas = peopleInput.valueAsNumber;
    const experiencia = buscarExperiencia(id);

    if (!experiencia || !Number.isInteger(personas) || personas < 1 || personas > maxPeople) return;

    const reserva = findItem(reservas, id, fecha);

    if (reserva && reserva.people + personas > maxPeople) {
      cartStatus.textContent = 'Puedes agregar hasta 15 personas por experiencia y fecha.';
      peopleInput.focus();
      return;
    }
    if (reserva) {
      reserva.people += personas;
    } else {
      reservas.push({ id, date: fecha, people: personas });
    }
    guardarCarrito(experiencia.nombre + ' se agregó al carrito. Total estimado: ' + money(calcularTotal()) + '.');
  }

  // Eventos del formulario, edición del carrito y solicitud.
  experienceForm.addEventListener('submit', agregarReserva);

  cartList.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const index = Number(button.closest('li').dataset.index);
    const item = reservas[index];
    const name = buscarExperiencia(item.id).nombre;

    if (button.hasAttribute('data-remove')) {
      reservas.splice(index, 1);
      guardarCarrito(name + ' se quitó del carrito. Total estimado: ' + money(calcularTotal()) + '.');
      const nextButton = cartList.children[Math.min(index, reservas.length - 1)]?.querySelector('[data-remove]');
      (nextButton || activity).focus();
      return;
    }

    const increase = button.hasAttribute('data-increase');
    item.people += increase ? 1 : -1;
    guardarCarrito(name + ' se actualizó a ' + item.people + ' personas. Total estimado: ' + money(calcularTotal()) + '.');
    const row = cartList.children[index];
    const sameAction = row.querySelector(increase ? '[data-increase]' : '[data-decrease]');
    const oppositeAction = row.querySelector(increase ? '[data-decrease]' : '[data-increase]');
    (sameAction.disabled ? oppositeAction : sameAction).focus();
  });

  proceed.addEventListener('click', () => {
    if (!checkDates()) return;
    checkout.hidden = false;
    byId('checkoutTitle').focus();
  });

  checkoutForm.addEventListener('input', () => {
    byId('nombre').setCustomValidity('');
    invalidateSummary();
  });

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!reservas.length || !checkDates()) return;
    const fields = new FormData(checkoutForm);
    const name = fields.get('nombre').trim();
    if (!name) {
      byId('nombre').setCustomValidity('Escribe tu nombre completo.');
      byId('nombre').reportValidity();
      return;
    }

    const lines = reservas.map((reserva) => {
      const { id, date, people } = reserva;
      const { nombre } = buscarExperiencia(id);
      return '- ' + nombre + ' | ' + displayDate(date) + ' | ' + people +
        (people === 1 ? ' persona' : ' personas') + ' | ' + money(calcularSubtotal(reserva));
    });
    const request = [
      'Solicitud de reserva | AdrenaLima', '',
      'Nombre: ' + name, 'Correo: ' + fields.get('correo').trim(), '',
      ...lines, '', 'Total estimado: ' + money(calcularTotal()),
    ];
    const message = fields.get('mensaje').trim();
    if (message) request.push('', 'Mensaje: ' + message);
    request.push('', 'Solicitud pendiente de envío y confirmación de disponibilidad.');
    summary.value = request.join('\n');
    result.hidden = false;
    byId('resultTitle').focus();
  });

  byId('downloadRequest').addEventListener('click', () => {
    if (!summary.value || !checkDates()) return;
    const url = URL.createObjectURL(new Blob([summary.value], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'solicitud-adrenalima.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  cargarExperiencias();
  byId('experienceFields').disabled = false;
  dateInput.min = today();
  mostrarReservas();
})();
