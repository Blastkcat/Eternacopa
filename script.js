// modo claro/ocuro
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// local storage
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
};

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Tema cambiado a modo ${newTheme === 'light' ? 'claro' : 'oscuro'}`;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    });
}

// auth
const checkAuth = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userEmail = localStorage.getItem('userEmail') || '';
    const userName = localStorage.getItem('userName') || '';

    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const userNameDisplay = document.getElementById('user-name-display');

    if (isLoggedIn && authButtons && userMenu) {
        authButtons.style.display = 'none';
        userMenu.style.display = 'flex';
        if (userNameDisplay) {
            userNameDisplay.textContent = userEmail === 'admin@mundiales.com' ? 'Panel Admin' : 'Mi Perfil';
        }
    } else if (authButtons && userMenu) {
        authButtons.style.display = 'flex';
        userMenu.style.display = 'none';
    }

    return { isLoggedIn, userEmail, userName };
};


const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = 'index.html';
    });
}

const loginBtn = document.getElementById('login-btn');
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        window.location.href = 'login.html';
    });
}

const registerBtn = document.getElementById('register-btn');
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        window.location.href = 'register.html';
    });
}

const profileBtn = document.getElementById('profile-btn');
if (profileBtn) {

    profileBtn.addEventListener('click', () => {
        const { userEmail } = checkAuth();
        if (userEmail === 'admin@mundiales.com') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'profile.html';
        }
    });
}



const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const closeSearchBtn = document.getElementById('close-search');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

const openSearch = () => {
    if (searchModal) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        document.body.classList.add('no-scroll');
        
        searchModal.classList.add('active');
        searchModal.setAttribute('aria-hidden', 'false');
        if (searchInput) searchInput.focus();
    }
};

const closeSearch = () => {
    if (searchModal) {
        searchModal.classList.remove('active');
        searchModal.setAttribute('aria-hidden', 'true');
        if (searchInput) searchInput.value = '';
        
        document.body.classList.remove('no-scroll');
        document.body.style.paddingRight = '';
    }
};

if (searchBtn) {
    searchBtn.addEventListener('click', openSearch);
}

if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', closeSearch);
}

if (searchModal) {
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            closeSearch();
        }
    });
}

if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput?.value || '';
        window.location.href = `busqueda.html?q=${encodeURIComponent(query)}`;
    });
}


const searchTags = document.querySelectorAll('.search-tag');
searchTags.forEach(tag => {
    tag.addEventListener('click', () => {
        const term = tag.textContent;
        window.location.href = `busqueda.html?q=${encodeURIComponent(term)}`;
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal?.classList.contains('active')) {
        closeSearch();
    }
});

const btnPublicar = document.getElementById('btnPublicar');
const modalOverlay = document.getElementById('publicarModalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const publicarForm = document.getElementById('publicarForm');
const selectAnio = document.getElementById('anio');
const selectCategoria = document.getElementById('categoria');


const openPublicarModal = () => {
    if (modalOverlay) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        document.body.classList.add('no-scroll');
        modalOverlay.classList.add('active');
        document.getElementById('titulo').focus();
    }
};

const closePublicarModal = () => {
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
        document.body.style.paddingRight = '';
    }
};

const popularDropdowns = () => {
    if (selectAnio && typeof worldCupsData !== 'undefined') {
        selectAnio.innerHTML = '<option value="">Selecciona un año...</option>';
        worldCupsData.forEach(wc => {
            const option = document.createElement('option');
            option.value = wc.year;
            option.textContent = `${wc.year} - ${wc.country}`;
            selectAnio.appendChild(option);
        });
    }

    if (selectCategoria) {
        const categorias = ['Goles', 'Jugadas', 'Entrevistas', 'Partidos', 'Curiosidades', 'Análisis', 'Otro'];
        selectCategoria.innerHTML = '<option value="">Selecciona una categoría...</option>';
        categorias.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.toLowerCase();
            option.textContent = cat;
            selectCategoria.appendChild(option);
        });
    }
};

if (btnPublicar) {
    btnPublicar.addEventListener('click', openPublicarModal);
}
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closePublicarModal);
}
if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closePublicarModal();
        }
    });
}


if (publicarForm) {
    publicarForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Publicación enviada correctamente (simulación)');
        closePublicarModal();
        e.target.reset(); 
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('active')) {
        closePublicarModal();
    }
});


const renderWorldCups = () => {
    const grid = document.getElementById('worldcup-grid');
    if (!grid || !worldCupsData) return;
    
    const cupsToShow = worldCupsData.slice(-8).reverse();
    
    grid.innerHTML = cupsToShow.map((wc, index) => `
        <article 
            class="worldcup-card" 
            role="listitem"
            tabindex="0"
            aria-label="${wc.year} Mundial - ${wc.country}, Campeón: ${wc.winner}"
            style="animation-delay: ${index * 0.05}s"
        >
            <img 
                src="${wc.imageUrl}" 
                alt="Mundial ${wc.year} - ${wc.country}" 
                loading="lazy"
            />
            <div class="worldcup-overlay"></div>
            <div class="worldcup-flag" aria-hidden="true">${wc.flag}</div>
            <div class="worldcup-info">
                <div class="worldcup-year">${wc.year}</div>
                <div class="worldcup-country">${wc.country}</div>
                <div class="worldcup-winner">Campeón: ${wc.winner}</div>
            </div>
        </article>
    `).join('');
    
    const cards = grid.querySelectorAll('.worldcup-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = 'historia.html';
        });
        
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.location.href = 'historia.html';
            }
        });
    });
};

// publicacionea
const renderNews = () => {
    if (window.location.pathname.includes('busqueda.html')) {
        return;
    }

    const grid = document.getElementById('news-grid');
    if (!grid || !newsData) return;
    
    const likedNews = new Set(JSON.parse(localStorage.getItem('likedNews') || '[]'));
    
    grid.innerHTML = newsData.map((news, index) => {
        const isLiked = likedNews.has(news.id);
        const currentLikes = isLiked ? news.likes + 1 : news.likes;
        
        return `
            <article 
                class="news-card" 
                role="listitem"
                style="animation-delay: ${index * 0.1}s"
                data-news-id="${news.id}" 
                aria-label="Leer más sobre ${news.title}"
            >
                <div class="news-image-container">
                    <img 
                        src="${news.imageUrl}" 
                        alt="${news.title}" 
                        class="news-image"
                        loading="lazy"
                    />
                </div>
                
                <div class="news-content">
                    <h3 class="news-title">${news.title}</h3>
                    <p class="news-text">${news.content}</p>
                    
                    <div class="news-meta">
                        <div class="news-meta-item">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                            </svg>
                            <span>${news.author}</span>
                        </div>
                        <span aria-hidden="true">•</span>
                        <span>${news.date}</span>
                    </div>
                    
                    <div class="news-actions">
                        <button 
                            class="news-action ${isLiked ? 'liked' : ''}" 
                            data-news-id="${news.id}"
                            aria-label="${isLiked ? 'Quitar me gusta' : 'Me gusta'}"
                            aria-pressed="${isLiked}"
                        >
                            <svg class="icon" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                            </svg>
                            <span>${currentLikes}</span>
                        </button>
                        
                        <button class="news-action" aria-label="Ver comentarios">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                            </svg>
                            <span>${news.comments}</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
    
    const likeButtons = grid.querySelectorAll('.news-action[data-news-id]');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const newsId = btn.getAttribute('data-news-id');
            toggleLike(newsId);
        });
    });

    const newsCards = grid.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.style.cursor = 'pointer';

        card.addEventListener('click', (e) => {
            if (e.target.closest('button.news-action')) {
                return;
            }
            window.location.href = 'publicacion.html';
        });

        card.setAttribute('tabindex', '0'); 
        card.addEventListener('keypress', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button.news-action')) {
                e.preventDefault(); 
                window.location.href = 'publicacion.html';
            }
        });
    });
};

function toggleLike(newsId) {
    const likedNews = new Set(JSON.parse(localStorage.getItem('likedNews') || '[]'));
    
    if (likedNews.has(newsId)) {
        likedNews.delete(newsId);
    } else {
        likedNews.add(newsId);
    }
    
    localStorage.setItem('likedNews', JSON.stringify([...likedNews]));
    if (!window.location.pathname.includes('busqueda.html')) {
        renderNews();
    }
}

const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.section, .worldcup-card, .news-card').forEach(el => {
        observer.observe(el);
    });
};

const initKeyboardNav = () => {
    document.querySelectorAll('[tabindex="0"]').forEach(el => {
        if (el.classList.contains('news-card')) return; 

        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                el.click();
            }
        });
    });
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.focus();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
`;
document.head.appendChild(style);

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
}

//onboarding
const tourSteps = [
    {
        title: "¡Bienvenido a ETERNACOPA!",
        text: "Déjanos darte un tour rápido por las funciones principales del sitio.",
        target: null,
        fixBlur: false
    },
    {
        title: "Toda la Historia",
        text: "Aquí puedes explorar la historia de <strong>todos los mundiales</strong>, desde 1930 hasta hoy.",
        target: ".btn-history",
        fixBlur: true 
    },
    {
        title: "Noticias y Publicaciones",
        text: "En esta sección, encontrarás artículos, análisis y publicaciones de la comunidad. Haz clic en una para leerla.",
        target: "#news-section",
        fixBlur: false 
    },
    {
        title: "Únete a la Comunidad",
        text: "<strong>Regístrate</strong> o <strong>Inicia Sesión</strong> para publicar tus propios artículos y comentar.",
        target: "#auth-buttons",
        fixBlur: true 
    },
    {
        title: "Personaliza tu Vista",
        text: "Puedes cambiar entre el modo claro y oscuro cuando quieras.",
        target: "#theme-toggle",
        fixBlur: true 
    },
    {
        title: "Accesibilidad Universal",
        text: "Configura el tamaño de letra, contraste y más opciones desde este panel.",
        target: "#accessibility-btn",
        fixBlur: true
    }
];

let currentStep = 0;
let highlightedElement = null;

let originalStyles = { 
    position: '', 
    zIndex: '',
    transform: '' 
};
const tour = document.getElementById('onboarding-tour');
const tourOverlay = document.getElementById('onboarding-overlay');
const titleEl = document.getElementById('onboarding-title');
const textEl = document.getElementById('onboarding-text');
const btnNext = document.getElementById('onboarding-next');
const btnPrev = document.getElementById('onboarding-prev');
const btnSkip = document.getElementById('onboarding-skip');
const btnFinish = document.getElementById('onboarding-finish');


function startTour() {
    if (!tour || !tourOverlay) return; 
    currentStep = 0;
    tourOverlay.style.display = 'block';
    tour.style.display = 'block';
    setTimeout(() => {
        tourOverlay.classList.add('active');
        tour.classList.add('active');
    }, 10);
    showStep(currentStep);
    announceToScreenReader("Iniciando tour de bienvenida.");
}

function endTour() {
    if (!tour || !tourOverlay) return;
    
    tourOverlay.classList.remove('active');
    tour.classList.remove('active');
    
    if (highlightedElement) {
        highlightedElement.classList.remove('onboarding-highlight');
        highlightedElement.classList.remove('onboarding-fix-blur');
        highlightedElement.style.position = originalStyles.position;
        highlightedElement.style.zIndex = originalStyles.zIndex;
        highlightedElement.style.transform = originalStyles.transform;
        highlightedElement = null;
    }
    
    setTimeout(() => {
        tourOverlay.style.display = 'none';
        tour.style.display = 'none';
    }, 300); 
    
    localStorage.setItem('eteracopaTourComplete', 'true');
    announceToScreenReader("Tour finalizado.");
}

function showStep(stepIndex) {
    if (!tour) return;

    if (highlightedElement) {
        highlightedElement.classList.remove('onboarding-highlight');
        highlightedElement.classList.remove('onboarding-fix-blur');
        highlightedElement.style.position = originalStyles.position;
        highlightedElement.style.zIndex = originalStyles.zIndex;
        highlightedElement.style.transform = originalStyles.transform;
    }

    const step = tourSteps[stepIndex];
    if (!step) {
        endTour();
        return;
    }

    if(titleEl) titleEl.innerHTML = step.title;
    if(textEl) textEl.innerHTML = step.text;
    
    tour.style.display = 'block';
    tour.style.visibility = 'hidden';

    if (btnPrev) btnPrev.style.display = (stepIndex === 0) ? 'none' : 'inline-block';
    if (btnNext) btnNext.style.display = (stepIndex === tourSteps.length - 1) ? 'none' : 'inline-block';
    if (btnFinish) btnFinish.style.display = (stepIndex === tourSteps.length - 1) ? 'inline-block' : 'none';

    const targetElement = step.target ? document.querySelector(step.target) : null;

    if (targetElement) {
        
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center', 
            inline: 'nearest'
        });

        setTimeout(() => {
            highlightedElement = targetElement;
            
            const computedStyle = window.getComputedStyle(highlightedElement);
            originalStyles.position = highlightedElement.style.position;
            originalStyles.zIndex = highlightedElement.style.zIndex;
            originalStyles.transform = highlightedElement.style.transform;

            highlightedElement.classList.add('onboarding-highlight');
            
            if (step.fixBlur) {
                highlightedElement.classList.add('onboarding-fix-blur');
            }

            const position = computedStyle.position;
            
            if (position === 'static') {
                highlightedElement.style.position = 'relative';
            }
            highlightedElement.style.zIndex = '2002';
            
            positionTourBox(targetElement); 
            tour.style.visibility = 'visible';

            announceToScreenReader(`Paso ${stepIndex + 1}: ${step.title}. ${step.text.replace(/<[^>]*>?/gm, '')}`);
            
        }, 500); 

    } else {
        tour.style.top = '50%';
        tour.style.left = '50%';
        tour.style.transform = 'translate(-50%, -50%)';
        tour.style.visibility = 'visible'; 
        announceToScreenReader(`Paso ${stepIndex + 1}: ${step.title}. ${step.text.replace(/<[^>]*>?/gm, '')}`);
    }
}

function positionTourBox(element) {
    if (!tour) return;
    
    const rect = element.getBoundingClientRect(); 
    const tourHeight = tour.offsetHeight;
    const tourWidth = tour.offsetWidth;
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;
    const spacing = 15; 

    let top = rect.top - tourHeight - spacing; 
    if (top < spacing) { 
        top = rect.bottom + spacing; 
    }
    if (top + tourHeight > windowHeight - spacing) { 
        top = windowHeight - tourHeight - spacing; 
        if (top < spacing) {
            top = spacing; 
        }
    }
    
   
    let left = rect.left + (rect.width / 2) - (tourWidth / 2); 
    if (left < spacing) { 
        left = spacing;
    }
    if (left + tourWidth > windowWidth - spacing) { 
        left = windowWidth - tourWidth - spacing;
    }

    tour.style.top = `${top}px`;
    tour.style.left = `${left}px`;
    tour.style.transform = 'translate(0, 0)'; 
}


if(btnNext) {
    btnNext.addEventListener('click', () => {
        currentStep++;
        showStep(currentStep);
    });
}
if(btnPrev) {
    btnPrev.addEventListener('click', () => {
        currentStep--;
        showStep(currentStep);
    });
}
if(btnSkip) btnSkip.addEventListener('click', endTour);
if(btnFinish) btnFinish.addEventListener('click', endTour);


document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    checkAuth();
    renderWorldCups();
    renderNews(); 
    observeElements();
    initKeyboardNav();
    
    popularDropdowns(); 
    
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = 'Página cargada correctamente';
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);

    const path = window.location.pathname;
    const isIndex = path.endsWith('/') || path.endsWith('/index.html') || path === '';
    
    if (typeof startTour === 'function' && 
        localStorage.getItem('eteracopaTourComplete') !== 'true' &&
        isIndex) {
        setTimeout(startTour, 1000);
    }
});

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}