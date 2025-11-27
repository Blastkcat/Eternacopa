
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q') || '';
    
    const titleElement = document.getElementById('search-results-title');
    const descriptionElement = document.getElementById('search-results-description');
    const sortCriteriaSelect = document.getElementById('sortCriteria');
    const sortOrderSelect = document.getElementById('sortOrder');
    
    if (titleElement) {
        if (query) {
            titleElement.textContent = `Resultados para: "${query}"`;
        } else {
            titleElement.textContent = 'Todas las publicaciones';
            descriptionElement.textContent = 'No se especificó un término de búsqueda. Mostrando todas las publicaciones disponibles.';
        }
    }
    
    let currentFilteredNews = newsData.filter(news => {
        if (!query) return true;
        const queryLower = query.toLowerCase();
        const titleLower = news.title.toLowerCase();
        const contentLower = news.content.toLowerCase();
        const authorLower = news.author.toLowerCase();
        
        return titleLower.includes(queryLower) || 
               contentLower.includes(queryLower) ||
               authorLower.includes(queryLower);
    });

    const sortNews = () => {
        const criteria = sortCriteriaSelect ? sortCriteriaSelect.value : 'relevancia';
        const order = sortOrderSelect ? sortOrderSelect.value : 'desc';
        const multiplier = order === 'asc' ? 1 : -1;

        currentFilteredNews.sort((a, b) => {
            switch (criteria) {
                case 'usuario': 
                    return a.author.localeCompare(b.author) * multiplier;
                
                case 'likes': 
                    return (a.likes - b.likes) * multiplier;
                case 'fecha': 
                    return (parseSpanishDate(a.date) - parseSpanishDate(b.date)) * multiplier;
                
                case 'anio': 
                    const yearA = parseSpanishDate(a.date).getFullYear();
                    const yearB = parseSpanishDate(b.date).getFullYear();
                    return (yearA - yearB) * multiplier;
                
                case 'mundial': 
                case 'seleccion': 
                    return a.title.localeCompare(b.title) * multiplier;

                case 'relevancia':
                default:
                    return (parseInt(a.id) - parseInt(b.id)) * multiplier; 
            }
        });

        renderFilteredNews(currentFilteredNews);
    };

    if (sortCriteriaSelect) {
        sortCriteriaSelect.addEventListener('change', sortNews);
    }
    if (sortOrderSelect) {
        sortOrderSelect.addEventListener('change', sortNews);
    }

    sortNews(); 
});

function parseSpanishDate(dateString) {
    const months = {
        'Ene': 0, 'Feb': 1, 'Mar': 2, 'Abr': 3, 'May': 4, 'Jun': 5,
        'Jul': 6, 'Ago': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dic': 11
    };
    
    const parts = dateString.split(' ');
    if (parts.length === 3) {
        const day = parseInt(parts[0]);
        const monthStr = parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase(); // Normalizar
        const month = months[monthStr] !== undefined ? months[monthStr] : 0;
        const year = parseInt(parts[2]);
        return new Date(year, month, day);
    }
    return new Date(); 
}


function renderFilteredNews(filteredData) {
    const grid = document.getElementById('news-grid');
    if (!grid) return;

    // sin resultados
    if (filteredData.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align:center; padding: 2rem;">
                <p style="color: var(--text-secondary);">No se encontraron publicaciones que coincidan con tu búsqueda.</p>
            </div>`;
        return;
    }

    const likedNews = new Set(JSON.parse(localStorage.getItem('likedNews') || '[]'));
    
    grid.innerHTML = filteredData.map((news, index) => {
        const isLiked = likedNews.has(news.id);
        const currentLikes = isLiked ? news.likes + 1 : news.likes;
        
        return `
            <article 
                class="news-card" 
                role="listitem"
                style="animation-delay: ${index * 0.05}s" 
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
    
    addNewsCardListeners();
}

function addNewsCardListeners() {
    const grid = document.getElementById('news-grid');
    if (!grid) return;
    const likeButtons = grid.querySelectorAll('.news-action[data-news-id]');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const newsId = btn.getAttribute('data-news-id');
            
            if (typeof toggleLike === 'function') {
                toggleLike(newsId);
                
                const sortCriteriaSelect = document.getElementById('sortCriteria');
                if(sortCriteriaSelect) {
                     sortCriteriaSelect.dispatchEvent(new Event('change'));
                }
            }
        });
    });

    // Click carrd
    const newsCards = grid.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('button.news-action')) return;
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
}