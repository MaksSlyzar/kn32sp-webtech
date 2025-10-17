const container = document.getElementById('launchCard');
const refreshBtn = document.getElementById('refresh');

async function loadLatestLaunch() {
  container.innerHTML = "Завантаження...";

  try {
    const response = await axios.get("https://api.spacexdata.com/v5/launches/latest");
    const launchData = response.data;
    renderLaunch(launchData);
  } catch (error) {
    console.error("Помилка отримання даних:", error);
    container.innerHTML = "<p>Не вдалося завантажити дані.</p>";
  }
}

function renderLaunch(launchData) {
  container.innerHTML = `
        <img src="${launchData.links.patch.large || 'https://via.placeholder.com/400x200?text=No+Image'}" alt="${launchData.name}">
        <h2>${launchData.name}</h2>
        <div class="info">
          <p><strong>Дата запуску:</strong> ${new Date(launchData.date_utc).toLocaleString()}</p>
          <p><strong>Статус:</strong> ${launchData.success ? 'Успішний' : 'Невдалий'}</p>
          <p><strong>Екіпаж:</strong></p>
          <ul>
            ${launchData.crew && launchData.crew.length > 0
      ? launchData.crew.map(member => `<li>${member.role}</li>`).join('')
      : '<li>Без екіпажу</li>'}
          </ul>
        </div>
        <div class="links">
          ${launchData.links.webcast ? `<a href="${launchData.links.webcast}" target="_blank">🎥 Трансляція</a>` : ''}
          ${launchData.links.wikipedia ? `<a href="${launchData.links.wikipedia}" target="_blank">Wikipedia</a>` : ''}
        </div>
      `;
}

refreshBtn.addEventListener('click', loadLatestLaunch);

loadLatestLaunch();

