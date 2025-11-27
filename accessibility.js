//panel
const createAccessibilityPanel = () => {
    const panel = document.createElement('div');
    panel.id = 'accessibility-panel';
    panel.className = 'accessibility-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'accessibility-title');
    panel.setAttribute('aria-hidden', 'true');
    
    panel.innerHTML = `
        <div class="accessibility-overlay"></div>
        <div class="accessibility-content">
            <div class="accessibility-header">
                <h2 id="accessibility-title" class="accessibility-title">
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                    Opciones de Accesibilidad
                </h2>
                <button id="close-accessibility" class="close-btn" aria-label="Cerrar panel de accesibilidad">
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
            
            <div class="accessibility-body">
                <!-- texto -->
                <section class="accessibility-section" aria-labelledby="text-size-title">
                    <h3 id="text-size-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                        Tamaño de Texto
                    </h3>
                    <div class="control-group" role="group" aria-label="Controles de tamaño de texto">
                        <button class="control-btn" id="decrease-text" aria-label="Disminuir tamaño de texto">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                            </svg>
                            A-
                        </button>
                        <button class="control-btn" id="reset-text" aria-label="Restablecer tamaño de texto">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                            </svg>
                            A
                        </button>
                        <button class="control-btn" id="increase-text" aria-label="Aumentar tamaño de texto">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                            </svg>
                            A+
                        </button>
                    </div>
                    <div class="current-value" aria-live="polite">
                        Tamaño actual: <span id="text-size-value">100%</span>
                    </div>
                </section>

                <!-- lineas -->
                <section class="accessibility-section" aria-labelledby="line-height-title">
                    <h3 id="line-height-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                        </svg>
                        Espaciado de Líneas
                    </h3>
                    <div class="control-group" role="group" aria-label="Controles de espaciado de líneas">
                        <button class="control-btn" id="decrease-line-height" aria-label="Disminuir espaciado de líneas">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                            </svg>
                            Reducir
                        </button>
                        <button class="control-btn" id="reset-line-height" aria-label="Restablecer espaciado de líneas">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                            </svg>
                            Normal
                        </button>
                        <button class="control-btn" id="increase-line-height" aria-label="Aumentar espaciado de líneas">
                            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                            </svg>
                            Ampliar
                        </button>
                    </div>
                    <div class="current-value" aria-live="polite">
                        Espaciado actual: <span id="line-height-value">Normal</span>
                    </div>
                </section>

                <!-- letras -->
                <section class="accessibility-section" aria-labelledby="letter-spacing-title">
                    <h3 id="letter-spacing-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/>
                        </svg>
                        Espaciado de Letras
                    </h3>
                    <div class="control-group" role="group" aria-label="Controles de espaciado de letras">
                        <button class="control-btn" id="decrease-letter-spacing" aria-label="Disminuir espaciado de letras">
                            Reducir
                        </button>
                        <button class="control-btn" id="reset-letter-spacing" aria-label="Restablecer espaciado de letras">
                            Normal
                        </button>
                        <button class="control-btn" id="increase-letter-spacing" aria-label="Aumentar espaciado de letras">
                            Ampliar
                        </button>
                    </div>
                </section>

                <!-- contraste -->
                <section class="accessibility-section" aria-labelledby="contrast-title">
                    <h3 id="contrast-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                        </svg>
                        Modo de Contraste
                    </h3>
                    <div class="toggle-group">
                        <label class="toggle-label">
                            <input type="checkbox" id="high-contrast-toggle" class="toggle-input" aria-label="Activar modo de alto contraste">
                            <span class="toggle-slider"></span>
                            <span class="toggle-text">Alto Contraste</span>
                        </label>
                    </div>
                </section>

                <!-- dislexia -->
                <section class="accessibility-section" aria-labelledby="dyslexia-title">
                    <h3 id="dyslexia-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                        </svg>
                        Fuente para Dislexia
                    </h3>
                    <div class="toggle-group">
                        <label class="toggle-label">
                            <input type="checkbox" id="dyslexia-font-toggle" class="toggle-input" aria-label="Activar fuente amigable para dislexia">
                            <span class="toggle-slider"></span>
                            <span class="toggle-text">OpenDyslexic</span>
                        </label>
                    </div>
                </section>

                <!-- foco -->
                <section class="accessibility-section" aria-labelledby="focus-title">
                    <h3 id="focus-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
                        </svg>
                        Indicadores de Foco
                    </h3>
                    <div class="toggle-group">
                        <label class="toggle-label">
                            <input type="checkbox" id="enhanced-focus-toggle" class="toggle-input" aria-label="Mejorar indicadores de foco" checked>
                            <span class="toggle-slider"></span>
                            <span class="toggle-text">Indicadores Mejorados</span>
                        </label>
                    </div>
                </section>

                <!-- animacion -->
                <section class="accessibility-section" aria-labelledby="animations-title">
                    <h3 id="animations-title" class="section-subtitle">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        Animaciones
                    </h3>
                    <div class="toggle-group">
                        <label class="toggle-label">
                            <input type="checkbox" id="reduce-motion-toggle" class="toggle-input" aria-label="Reducir movimiento y animaciones">
                            <span class="toggle-slider"></span>
                            <span class="toggle-text">Reducir Animaciones</span>
                        </label>
                    </div>
                </section>

                <!-- reset -->
                <section class="accessibility-section">
                    <button id="reset-all-accessibility" class="btn-secondary btn-full" aria-label="Restablecer todas las configuraciones de accesibilidad">
                        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                        Restablecer Todo
                    </button>
                </section>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    return panel;
};

const initAccessibility = () => {
    
    let panel = document.getElementById('accessibility-panel');
    if (!panel) {
        panel = createAccessibilityPanel();
    }
    
    loadAccessibilitySettings();
    
    setupAccessibilityListeners();
};

const loadAccessibilitySettings = () => {
    const settings = {
        textSize: parseInt(localStorage.getItem('a11y-text-size') || '100'),
        lineHeight: localStorage.getItem('a11y-line-height') || 'normal',
        letterSpacing: localStorage.getItem('a11y-letter-spacing') || 'normal',
        highContrast: localStorage.getItem('a11y-high-contrast') === 'true',
        dyslexiaFont: localStorage.getItem('a11y-dyslexia-font') === 'true',
        enhancedFocus: localStorage.getItem('a11y-enhanced-focus') !== 'false',
        reduceMotion: localStorage.getItem('a11y-reduce-motion') === 'true'
    };
    
    applyAccessibilitySettings(settings);
};

const applyAccessibilitySettings = (settings) => {
    const root = document.documentElement;
    
    // Texto
    root.style.fontSize = `${settings.textSize}%`;
    updateTextSizeDisplay(settings.textSize);
    
    root.setAttribute('data-line-height', settings.lineHeight);
    updateLineHeightDisplay(settings.lineHeight);
    
    // espaciado
    root.setAttribute('data-letter-spacing', settings.letterSpacing);
    
    // contraste
    root.setAttribute('data-high-contrast', settings.highContrast);
    const highContrastToggle = document.getElementById('high-contrast-toggle');
    if (highContrastToggle) highContrastToggle.checked = settings.highContrast;
    
    // Dislexia
    root.setAttribute('data-dyslexia-font', settings.dyslexiaFont);
    const dyslexiaToggle = document.getElementById('dyslexia-font-toggle');
    if (dyslexiaToggle) dyslexiaToggle.checked = settings.dyslexiaFont;
    
    // foco
    root.setAttribute('data-enhanced-focus', settings.enhancedFocus);
    const focusToggle = document.getElementById('enhanced-focus-toggle');
    if (focusToggle) focusToggle.checked = settings.enhancedFocus;
    
    // animacion
    root.setAttribute('data-reduce-motion', settings.reduceMotion);
    const motionToggle = document.getElementById('reduce-motion-toggle');
    if (motionToggle) motionToggle.checked = settings.reduceMotion;
};

// eventos
const setupAccessibilityListeners = () => {
    
    const openBtn = document.getElementById('accessibility-btn');
    const closeBtn = document.getElementById('close-accessibility');
    const overlay = document.querySelector('.accessibility-overlay');
    const panel = document.getElementById('accessibility-panel');
    
    const openPanel = () => {
        if (panel) {
            panel.classList.add('active');
            panel.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            closeBtn?.focus();
        }
    };
    
    const closePanel = () => {
        if (panel) {
            panel.classList.remove('active');
            panel.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            openBtn?.focus();
        }
    };
    
    openBtn?.addEventListener('click', openPanel);
    closeBtn?.addEventListener('click', closePanel);
    overlay?.addEventListener('click', closePanel);
    
    
    document.getElementById('decrease-text')?.addEventListener('click', () => {
        const currentSize = parseInt(document.documentElement.style.fontSize) || 100;
        const newSize = Math.max(80, currentSize - 10);
        document.documentElement.style.fontSize = `${newSize}%`;
        localStorage.setItem('a11y-text-size', newSize.toString());
        updateTextSizeDisplay(newSize);
    });
    
    document.getElementById('increase-text')?.addEventListener('click', () => {
        const currentSize = parseInt(document.documentElement.style.fontSize) || 100;
        const newSize = Math.min(150, currentSize + 10);
        document.documentElement.style.fontSize = `${newSize}%`;
        localStorage.setItem('a11y-text-size', newSize.toString());
        updateTextSizeDisplay(newSize);
    });
    
    document.getElementById('reset-text')?.addEventListener('click', () => {
        document.documentElement.style.fontSize = '100%';
        localStorage.setItem('a11y-text-size', '100');
        updateTextSizeDisplay(100);
    });
    
    document.getElementById('decrease-line-height')?.addEventListener('click', () => {
        setLineHeight('compact');
    });
    
    document.getElementById('reset-line-height')?.addEventListener('click', () => {
        setLineHeight('normal');
    });
    
    document.getElementById('increase-line-height')?.addEventListener('click', () => {
        setLineHeight('relaxed');
    });
    
    document.getElementById('decrease-letter-spacing')?.addEventListener('click', () => {
        setLetterSpacing('compact');
    });
    
    document.getElementById('reset-letter-spacing')?.addEventListener('click', () => {
        setLetterSpacing('normal');
    });
    
    document.getElementById('increase-letter-spacing')?.addEventListener('click', () => {
        setLetterSpacing('wide');
    });
    
    document.getElementById('high-contrast-toggle')?.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        document.documentElement.setAttribute('data-high-contrast', enabled);
        localStorage.setItem('a11y-high-contrast', enabled);
    });
    
    document.getElementById('dyslexia-font-toggle')?.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        document.documentElement.setAttribute('data-dyslexia-font', enabled);
        localStorage.setItem('a11y-dyslexia-font', enabled);
    });
    
    document.getElementById('enhanced-focus-toggle')?.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        document.documentElement.setAttribute('data-enhanced-focus', enabled);
        localStorage.setItem('a11y-enhanced-focus', enabled);
    });
    
    document.getElementById('reduce-motion-toggle')?.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        document.documentElement.setAttribute('data-reduce-motion', enabled);
        localStorage.setItem('a11y-reduce-motion', enabled);
    });
    
    document.getElementById('reset-all-accessibility')?.addEventListener('click', () => {
        if (confirm('¿Está seguro de que desea restablecer todas las configuraciones de accesibilidad?')) {
            localStorage.removeItem('a11y-text-size');
            localStorage.removeItem('a11y-line-height');
            localStorage.removeItem('a11y-letter-spacing');
            localStorage.removeItem('a11y-high-contrast');
            localStorage.removeItem('a11y-dyslexia-font');
            localStorage.removeItem('a11y-enhanced-focus');
            localStorage.removeItem('a11y-reduce-motion');
            
            loadAccessibilitySettings();
            
            alert('Configuraciones de accesibilidad restablecidas');
        }
    });
    
    document.addEventListener('keydown', (e) => {
        
        if (e.altKey && e.key === 'a') {
            e.preventDefault();
            openPanel();
        }
        
        if (e.key === 'Escape' && panel?.classList.contains('active')) {
            closePanel();
        }
    });
};

function setLineHeight(value) {
    document.documentElement.setAttribute('data-line-height', value);
    localStorage.setItem('a11y-line-height', value);
    updateLineHeightDisplay(value);
}

function setLetterSpacing(value) {
    document.documentElement.setAttribute('data-letter-spacing', value);
    localStorage.setItem('a11y-letter-spacing', value);
}

function updateTextSizeDisplay(size) {
    const display = document.getElementById('text-size-value');
    if (display) display.textContent = `${size}%`;
}

function updateLineHeightDisplay(value) {
    const display = document.getElementById('line-height-value');
    if (display) {
        const labels = {
            'compact': 'Compacto',
            'normal': 'Normal',
            'relaxed': 'Relajado'
        };
        display.textContent = labels[value] || 'Normal';
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccessibility);
} else {
    initAccessibility();
}
