const tutorialVideos = [
  {
    title: 'Proceso para Genera Clips',
    description: 'Sigue estos pasos para generar clips y crecer en las redes sociales.',
    url: 'https://www.tiktok.com/@iaproductsteec/video/7623282753039142167?is_from_webapp=1&sender_device=pc&web_id=7617311108232480277'
  },
  {
    title: 'Transcribir el video',
    description: 'Recupera el guion de tu video para generar clips de forma rápida y sencilla.',
    url: 'https://www.tiktok.com/@iaproductsteec/video/7623804655365016854?is_from_webapp=1&sender_device=pc&web_id=7617311108232480277'
  },
  {
    title: 'Recortar Clips',
    description: 'Genera clips de forma rapida a partir de tu video original utilizando un txt con los timestamps.',
    url: 'https://www.tiktok.com/@iaproductsteec/video/7623826852498492694?is_from_webapp=1&sender_device=pc&web_id=7617311108232480277'
  },
  {
    title: 'Editor Visual de Clips',
    description: 'Personaliza tus clips con nuestro editor visual, ajusta el formato, añade texto y hazlo mas atractivo para tus seguidores.',
    url: 'https://www.tiktok.com/@iaproductsteec/video/7624195504468970774?is_from_webapp=1&sender_device=pc&web_id=7617311108232480277'
  }
];

const videoGrid = document.getElementById('videoGrid');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const payhipUrl = 'https://payhip.com/b/Wcq4J';

function getTikTokVideoId(url) {
  const match = url.match(/\/video\/(\d+)/);
  return match ? match[1] : '';
}

function getTikTokEmbedUrl(url) {
  const videoId = getTikTokVideoId(url);

  if (!videoId) return '';

  const params = new URLSearchParams({
    controls: '1',
    progress_bar: '1',
    play_button: '1',
    volume_control: '1',
    fullscreen_button: '1',
    timestamp: '1',
    description: '0',
    music_info: '0',
    autoplay: '0',
    loop: '0'
  });

  return `https://www.tiktok.com/player/v1/${videoId}?${params.toString()}`;
}

function renderVideos() {
  if (!videoGrid) return;

  videoGrid.innerHTML = tutorialVideos.map(video => {
    const embedUrl = getTikTokEmbedUrl(video.url);

    return `
      <article class="video-card">
        <div class="video-embed-wrap">
          ${embedUrl ? `
            <iframe
              class="video-embed"
              src="${embedUrl}"
              title="${video.title}"
              allow="fullscreen"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
          ` : `
            <div class="video-thumb">${video.title}</div>
          `}
        </div>
        <h3>${video.title}</h3>
        <p>${video.description}</p>
        <div class="video-actions">
          <a class="btn btn-secondary" href="${video.url}" target="_blank" rel="noopener noreferrer">Ver en TikTok</a>
          <a class="btn btn-primary" href="${payhipUrl}" target="_blank" rel="noopener noreferrer">Comprar · $15</a>
        </div>
      </article>
    `;
  }).join('');
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('is-open');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('is-open'));
  });
}

renderVideos();
