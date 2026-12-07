/* Map: markers are built from the contacts table, so the data lives in one place. */
const mapBox = document.querySelector('.map');
if (mapBox && window.L) {
  mapBox.hidden = false;
  const map = L.map(mapBox, { scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  const places = new Map();
  document.querySelectorAll('tr[data-lat]').forEach((row) => {
    const position = `${row.dataset.lat},${row.dataset.lng}`;
    const [name, address, hours] = [...row.cells].map((cell) => cell.textContent.trim());
    const info = document.createElement('div');
    info.className = 'map-place';
    [['strong', name], ['span', address], ['span', hours]].forEach(([tag, text]) => {
      const line = document.createElement(tag);
      line.textContent = text;
      info.append(line);
    });
    if (!places.has(position)) places.set(position, { names: [], popup: document.createElement('div') });
    places.get(position).names.push(name);
    places.get(position).popup.append(info);
  });
  const points = [];
  places.forEach(({ names, popup }, position) => {
    const point = position.split(',').map(Number);
    points.push(point);
    /* A CSS pin needs no image files, so it cannot show up as a broken picture. */
    const icon = L.divIcon({
      className: 'map-pin',
      html: `<span><b>${points.length}</b></span>`,
      iconSize: [34, 34],
      iconAnchor: [17, 41],
      popupAnchor: [0, -38],
      tooltipAnchor: [0, -38]
    });
    L.marker(point, { icon, title: names.join(', '), alt: names.join(', ') })
      .addTo(map)
      .bindTooltip(names.join(' · '), { direction: 'top' })
      .bindPopup(popup);
  });
  map.fitBounds(points, { padding: [30, 30] });
}

/* My route: saved place ids are kept in this browser. */
const route = document.querySelector('.my-route');
if (route) {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('route')) || []; } catch (e) {}
  const cards = [...document.querySelectorAll('.place-card')];
  saved = saved.filter((id) => cards.some((card) => card.id === id));
  const list = route.querySelector('.route-list');
  const printButton = route.querySelector('.route-print');
  const buttons = new Map();

  const toggle = (id) => {
    saved = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    try { localStorage.setItem('route', JSON.stringify(saved)); } catch (e) {}
    render();
  };

  function render() {
    list.replaceChildren(...saved.map((id) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${id}`;
      link.textContent = document.querySelector(`#${id} h3`).textContent;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.addEventListener('click', () => toggle(id));
      item.append(link, ' ', remove);
      return item;
    }));
    buttons.forEach((button, id) => {
      const on = saved.includes(id);
      button.textContent = on ? '✓ Saved' : 'Save to my route';
      button.setAttribute('aria-pressed', String(on));
    });
    route.querySelector('.route-empty').hidden = saved.length > 0;
    printButton.hidden = saved.length === 0;
  }

  cards.forEach((card) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'save-place';
    button.addEventListener('click', () => toggle(card.id));
    card.querySelector('.place-body').append(button);
    buttons.set(card.id, button);
  });
  printButton.addEventListener('click', () => {
    document.body.classList.add('printing-route');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-route'));
  route.hidden = false;
  render();
}

/* Weather: one request to Open-Meteo for two points. */
const weather = document.querySelector('.weather');
if (weather) {
  weather.hidden = false;
  const output = weather.querySelector('.weather-list');
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=43.2389,43.1283&longitude=76.8897,77.0806&elevation=800,2260&current=temperature_2m,wind_speed_10m&timezone=auto';
  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error('Weather request failed');
      return response.json();
    })
    .then((data) => {
      output.replaceChildren(...data.map((place, index) => {
        const item = document.createElement('li');
        const { temperature_2m: temperature, wind_speed_10m: wind } = place.current;
        item.textContent = `${['Almaty', 'Shymbulak'][index]}: ${Math.round(temperature)} °C, wind ${Math.round(wind)} km/h`;
        return item;
      }));
    })
    .catch(() => { output.textContent = 'Weather is unavailable right now.'; });
}
