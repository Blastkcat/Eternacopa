
(function() {
    
    
    document.addEventListener('DOMContentLoaded', () => {
        renderTimeline();
        observeHistoryElements(); 
        
        const urlParams = new URLSearchParams(window.location.search);
        const yearParam = urlParams.get('year');
        if (yearParam) {
            const year = parseInt(yearParam);
            if (typeof worldCupsData !== 'undefined' && worldCupsData.find(wc => wc.year === year)) {
                selectWorldCup(year);
            }
        }
        
        announceToScreenReader('Página de historia de mundiales cargada');
    });

    let selectedYear = null;

    const renderTimeline = () => {
        const grid = document.getElementById('timeline-grid');
        if (!grid || typeof worldCupsData === 'undefined') return;
        
        grid.innerHTML = worldCupsData.map((wc, index) => `
            <button 
                class="timeline-btn ${selectedYear === wc.year ? 'active' : ''}" 
                data-year="${wc.year}"
                aria-label="Mundial ${wc.year} en ${wc.country}"
                aria-pressed="${selectedYear === wc.year}"
                style="animation-delay: ${index * 0.03}s"
            >
                <span class="timeline-flag" aria-hidden="true">${wc.flag}</span>
                <div class="timeline-year">${wc.year}</div>
                <div class="timeline-country">${wc.country}</div>
            </button>
        `).join('');
        
        const buttons = grid.querySelectorAll('.timeline-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const year = parseInt(btn.getAttribute('data-year'));
                selectWorldCup(year);
            });
            
            btn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const year = parseInt(btn.getAttribute('data-year'));
                    selectWorldCup(year);
                }
            });
        });
    };

    const selectWorldCup = (year) => {
        if (selectedYear === year) {
            selectedYear = null;
            hideDetails();
        } else {
            selectedYear = year;
            showDetails(year);
        }
        renderTimeline();
    };

    const showDetails = (year) => {
        const wc = worldCupsData.find(w => w.year === year);
        if (!wc) return;
        
        const selectedSection = document.getElementById('selected-worldcup');
        const emptyState = document.getElementById('empty-state');
        
        if (selectedSection && emptyState) {
            selectedSection.style.display = 'block';
            emptyState.style.display = 'none';
            
            const img = document.getElementById('detail-image');
            if(img) {
                img.src = wc.imageUrl;
                img.alt = `Mundial ${wc.year} - ${wc.country}`;
            }
            document.getElementById('detail-flag').textContent = wc.flag;
            document.getElementById('detail-title').textContent = `Copa Mundial de la FIFA ${wc.country} ${wc.year}`;
            document.getElementById('detail-champion').textContent = wc.winner;
            document.getElementById('detail-country').textContent = wc.country;
            document.getElementById('detail-player').textContent = wc.bestPlayer;
            document.getElementById('detail-description').textContent = wc.description;
            document.getElementById('detail-badge').textContent = `Mundial ${wc.year}`;
        
            selectedSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            announceToScreenReader(`Mostrando detalles del Mundial ${wc.year} en ${wc.country}`);
        }
    };

    const hideDetails = () => {
        const selectedSection = document.getElementById('selected-worldcup');
        const emptyState = document.getElementById('empty-state');
        
        if (selectedSection && emptyState) {
            selectedSection.style.display = 'none';
            emptyState.style.display = 'block';
            announceToScreenReader('Detalles ocultados');
        }
    };

    const announceToScreenReader = (message) => {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && selectedYear) {
            selectWorldCup(selectedYear);
        }
        
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            if(typeof worldCupsData === 'undefined') return;
            
            const currentIndex = worldCupsData.findIndex(wc => wc.year === selectedYear);
            if (currentIndex !== -1) {
                const newIndex = e.key === 'ArrowLeft' 
                    ? Math.max(0, currentIndex - 1)
                    : Math.min(worldCupsData.length - 1, currentIndex + 1);
                
                selectWorldCup(worldCupsData[newIndex].year);
                
                const btn = document.querySelector(`[data-year="${worldCupsData[newIndex].year}"]`);
                if (btn) btn.focus();
            }
        }
    });

    const observeHistoryElements = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        document.querySelectorAll('.timeline-btn, .stat-card').forEach(el => {
            observer.observe(el);
        });
    };

    if (!document.getElementById('sr-only-style')) {
        const style = document.createElement('style');
        style.id = 'sr-only-style';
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
    }

})(); 