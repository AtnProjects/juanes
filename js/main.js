document.addEventListener('DOMContentLoaded', () => {
    if (typeof userConfig === 'undefined') {
        alert("Error: No se pudo cargar el archivo config.js.");
        return;
    }

    // --- Elementos del DOM ---
    const body = document.body;
    const themeSwitcher = document.getElementById('theme-switcher');
    const greetingElement = document.getElementById('dynamicGreeting');
    const dateElement = document.getElementById('date');
    const clockElement = document.getElementById('clock');
    const searchForm = document.getElementById('searchForm');
    const searchPrefix = document.getElementById('search-prefix');
    const searchQuery = document.getElementById('searchQuery');
    const sidebarButton = document.getElementById('sidebar-button');
    const sidebar = document.getElementById('sidebar');
    const notesTextarea = document.getElementById('notes-textarea');
    const sidebarTabs = document.querySelectorAll('.sidebar-tab');
    const sidebarContents = document.querySelectorAll('.sidebar-content');
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    const monthYearSpan = document.getElementById('month-year-span');
    const calendarDays = document.getElementById('calendar-days');
    const calendarWeekdays = document.getElementById('calendar-weekdays');
    const dorkOperators = document.querySelectorAll('.dork-pill');
    const dorkConstructor = document.getElementById('dork-constructor');
    const dorkMainQuery = document.getElementById('dork-main-query');
    const dorkPreview = document.getElementById('dork-preview');
    const dorkSearchBtn = document.getElementById('dork-search-btn');
    const bangSuggestions = document.getElementById('bang-suggestions');

    // --- Variables de estado ---
    let currentProfileIndex = 0;
    let currentDate = new Date();
    let suggestionIndex = -1;

    // --- LÓGICA DE AUTOCOMPLETADO DE BANGS ---
    const updateBangSuggestions = () => {
        const query = searchQuery.value;
        bangSuggestions.innerHTML = '';
        bangSuggestions.style.display = 'none';
        suggestionIndex = -1;

        if (query.startsWith(':') && !query.includes(' ')) {
            const filteredBangs = Object.keys(userConfig.bangs).filter(b => b.startsWith(query));

            if (filteredBangs.length > 0) {
                const ul = document.createElement('ul');
                filteredBangs.forEach(bangKey => {
                    const li = document.createElement('li');
                    li.dataset.bang = bangKey; // Guardamos el bang para usarlo
                    li.innerHTML = `<strong>${bangKey}</strong> <span>${userConfig.bangs[bangKey].description}</span>`;
                    li.addEventListener('click', () => {
                        searchQuery.value = bangKey + ' ';
                        searchQuery.focus();
                        bangSuggestions.style.display = 'none';
                    });
                    ul.appendChild(li);
                });
                bangSuggestions.appendChild(ul);
                bangSuggestions.style.display = 'block';
            }
        }
    };

    const handleKeyboardNav = (e) => {
        if (bangSuggestions.style.display === 'none') return;
        
        const suggestions = bangSuggestions.querySelectorAll('li');
        if (suggestions.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (suggestionIndex < suggestions.length - 1) {
                suggestionIndex++;
                suggestions.forEach(s => s.classList.remove('active-suggestion'));
                suggestions[suggestionIndex].classList.add('active-suggestion');
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (suggestionIndex > 0) {
                suggestionIndex--;
                suggestions.forEach(s => s.classList.remove('active-suggestion'));
                suggestions[suggestionIndex].classList.add('active-suggestion');
            }
        } else if (e.key === 'Enter' && suggestionIndex > -1) {
            e.preventDefault(); // Previene que el formulario se envíe
            searchQuery.value = suggestions[suggestionIndex].dataset.bang + ' ';
            bangSuggestions.style.display = 'none';
        } else if (e.key === 'Escape') {
            bangSuggestions.style.display = 'none';
        }
    };

    // --- OTRAS FUNCIONES ---
    const handleSearch = (e) => {
        e.preventDefault();
        const query = searchQuery.value.trim();
        if (query === '') return;

        const queryParts = query.split(' ');
        const bang = queryParts[0];

        if (userConfig.bangs && userConfig.bangs.hasOwnProperty(bang)) {
            const searchTerm = queryParts.slice(1).join(' ');
            window.open(userConfig.bangs[bang].url + encodeURIComponent(searchTerm), '_blank');
            return;
        }
        
        const profile = userConfig.search_profiles[currentProfileIndex];
        let url;
        if (profile.id === 'searx') {
            url = `${userConfig.searx_url}/search?q=${encodeURIComponent(query)}`;
        } else {
            const dork = userConfig.dorks[profile.id] || '';
            url = `https://www.google.com/search?q=${encodeURIComponent(`${query} ${dork}`)}`;
        }
        window.open(url, '_blank');
    };

    const applyTheme = (theme) => {
        body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    const updateTime = () => {
        const now = new Date();
        const currentHour = now.getHours();
        let greetingText = "Buenas noches";
        if (currentHour < 12 && currentHour >= 5) greetingText = "Buenos días";
        else if (currentHour >= 12 && currentHour < 20) greetingText = "Buenas tardes";
        greetingElement.innerHTML = `${greetingText}, <span class="accent-text">rootkit</span>.`;
        clockElement.textContent = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
        dateElement.textContent = `Hoy es ${now.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
    };

    const updateSearchProfile = () => {
        const profile = userConfig.search_profiles[currentProfileIndex];
        searchPrefix.textContent = profile.icon;
        searchPrefix.title = `Buscando con ${profile.name}. Click para cambiar.`;
        searchQuery.placeholder = profile.placeholder + " o usa un comando como :yt...";
    };

    const renderCalendar = () => {
        if (!monthYearSpan || !calendarDays || !calendarWeekdays) return;
        const today = new Date();
        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const weekdays = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'];
        
        calendarWeekdays.innerHTML = weekdays.map(day => `<div>${day}</div>`).join('');
        monthYearSpan.textContent = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
        calendarDays.innerHTML = '';
        let dayOfWeek = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
        for (let i = 0; i < dayOfWeek; i++) calendarDays.innerHTML += `<div></div>`;
        for (let i = 1; i <= daysInMonth; i++) {
            const dayEl = document.createElement('div');
            dayEl.textContent = i;
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) dayEl.classList.add('current-day');
            calendarDays.appendChild(dayEl);
        }
    };

    const updateDorkPreview = () => {
        if (!dorkMainQuery || !dorkConstructor || !dorkPreview) return;
        const mainQuery = dorkMainQuery.value.trim();
        const pills = dorkConstructor.querySelectorAll('.constructed-pill');
        let dorkQuery = mainQuery;
        pills.forEach(pill => {
            const operator = pill.querySelector('span').textContent;
            const value = pill.querySelector('input').value.trim();
            if (value) {
                if (operator === '-') dorkQuery += ` -${value}`;
                else dorkQuery += ` ${operator}${value}`;
            }
        });
        dorkPreview.textContent = dorkQuery;
    };


    // --- INICIALIZACIÓN Y EVENT LISTENERS ---
    
    // Búsqueda y Autocompletado
    searchForm.addEventListener('submit', handleSearch);
    searchQuery.addEventListener('input', updateBangSuggestions);
    searchQuery.addEventListener('keydown', handleKeyboardNav);
    document.addEventListener('click', (e) => {
        if (!searchForm.contains(e.target)) {
            bangSuggestions.style.display = 'none';
        }
    });
    
    // Tema
    themeSwitcher.addEventListener('click', () => applyTheme(body.getAttribute('data-theme') === 'hyprland' ? 'terminal' : 'hyprland'));
    const savedTheme = localStorage.getItem('theme') || 'hyprland';
    applyTheme(savedTheme);

    // Reloj y saludo
    updateTime();
    setInterval(updateTime, 1000);

    // Perfiles
    searchPrefix.addEventListener('click', () => {
        currentProfileIndex = (currentProfileIndex + 1) % userConfig.search_profiles.length;
        updateSearchProfile();
    });
    updateSearchProfile();

    // Barra Lateral
    sidebarButton.addEventListener('click', () => sidebar.classList.toggle('is-open'));
    sidebarTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            sidebarTabs.forEach(t => t.classList.remove('active'));
            sidebarContents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    // Notas
    const savedNotes = localStorage.getItem('rootkit_notes');
    if (savedNotes) notesTextarea.value = savedNotes;
    notesTextarea.addEventListener('input', () => localStorage.setItem('rootkit_notes', notesTextarea.value));
    
    // Calendario
    prevMonthBtn.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); });
    nextMonthBtn.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); });
    renderCalendar();

    // Dork Builder
    dorkOperators.forEach(op => op.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', e.target.dataset.operator)));
    dorkConstructor.addEventListener('dragover', e => { e.preventDefault(); dorkConstructor.classList.add('drag-over'); });
    dorkConstructor.addEventListener('dragleave', () => dorkConstructor.classList.remove('drag-over'));
    dorkConstructor.addEventListener('drop', e => {
        e.preventDefault();
        dorkConstructor.classList.remove('drag-over');
        const operator = e.dataTransfer.getData('text/plain');
        const pill = document.createElement('div');
        pill.className = 'constructed-pill';
        const operatorText = (operator === '-') ? '-' : operator;
        pill.innerHTML = `<span>${operatorText}</span><input type="text" placeholder="valor..."><button class="remove-pill">&times;</button>`;
        pill.querySelector('input').addEventListener('input', updateDorkPreview);
        pill.querySelector('.remove-pill').addEventListener('click', () => { pill.remove(); updateDorkPreview(); });
        dorkConstructor.appendChild(pill);
        pill.querySelector('input').focus();
        updateDorkPreview();
    });
    dorkMainQuery.addEventListener('input', updateDorkPreview);
    dorkSearchBtn.addEventListener('click', () => {
        const query = dorkPreview.textContent;
        if (query) window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
    });
    updateDorkPreview();

    // Atajo global
    window.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            searchQuery.focus();
        }
    });
});
