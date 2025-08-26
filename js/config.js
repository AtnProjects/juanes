// ======================================================
// CONFIGURACIÓN DEL USUARIO
// Edita este archivo para añadir/modificar perfiles,
// dorks y bangs de búsqueda.
// ======================================================

const userConfig = {
    // URL de tu instancia de SearXNG (si usas una)
    searx_url: "http://localhost:8088",

// Perfiles de búsqueda que aparecen al hacer clic en el ícono
search_profiles: [
    { id: 'searx',    icon: '⚙️', name: 'SearX',    placeholder: 'Busca en la web con SearX...' },
    { id: 'firmware', icon: '💾', name: 'Firmware', placeholder: 'Explora stocks en MiFirm...' },
    { id: 'xda',      icon: '📱', name: 'XDA',      placeholder: 'Busca en XDA-Developers...' },
],

// Dorks asociados a los 'id' de los perfiles de arriba
dorks: {
    firmware: "site:mifirm.net",
    xda:      "site:xda-developers.com",
},

    // Comandos rápidos (bangs) con descripciones para el autocompletado
    bangs: {
        // --- DESARROLLO Y IA ---
        ':gpt':  { url: 'https://chatgpt.com/', description: 'Iniciar un nuevo chat en ChatGPT' },
        ':pp':   { url: 'https://www.perplexity.ai/search?q=', description: 'Buscar en Perplexity AI' },
        ':so':   { url: 'https://stackoverflow.com/search?q=', description: 'Buscar en Stack Overflow' },
        ':mdn':  { url: 'https://developer.mozilla.org/en-US/search?q=', description: 'Buscar en MDN Web Docs' },
        ':npm':  { url: 'https://www.npmjs.com/search?q=', description: 'Buscar paquetes en NPM' },
        ':gh':   { url: 'https://github.com/search?q=', description: 'Buscar en GitHub' },
        ':gts':  { url: 'https://github.com/topics/', description: 'Buscar temas en GitHub' },
        ':aur':  { url: 'https://aur.archlinux.org/packages?K=', description: 'Buscar paquetes en AUR' },

        // --- CIBERSEGURIDAD ---
        ':cve':    { url: 'https://cve.mitre.org/cgi-bin/cvename.cgi?name=', description: 'Buscar vulnerabilidad en MITRE' },
        ':exploit':{ url: 'https://www.exploit-db.com/search?q=', description: 'Buscar en Exploit-DB' },
        
        // --- ENTRETENIMIENTO Y UTILIDADES ---
        ':yt':   { url: 'https://www.youtube.com/results?search_query=', description: 'Buscar en YouTube' },
        ':rd':   { url: 'https://www.reddit.com/search/?q=', description: 'Buscar en Reddit' },
        ':mal':  { url: 'https://myanimelist.net/search/all?q=', description: 'Buscar en MyAnimeList' },
        ':imdb': { url: 'https://www.imdb.com/find/?q=', description: 'Buscar en IMDb' },
        ':dic':  { url: 'https://dle.rae.es/', description: 'Buscar en el Diccionario de la RAE' }, // <-- ¡NUEVO BANG AÑADIDO!
        ':wiki': { url: 'https://es.wikipedia.org/w/index.php?search=', description: 'Buscar en Wikipedia (Español)' },
        ':tres': { url: 'https://translate.google.com/?sl=auto&tl=es&text=', description: 'Traducir a Español' },
        ':ad': { url: 'file:///home/rootkit/.config/tu-dashboard/bus.html', description: 'Buscador Avanzado' },
        ':ov': { url: 'https://www.overleaf.com/project', description: 'overleaf' },
        ':gpto': { url: 'https://gtfobins.github.io/#', description: 'GTFOBins – Abusar de binarios en Linux para escalación' }, // <-- NUEVO BANG
        
    }
};

