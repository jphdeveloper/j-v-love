/**
 * MyLove - JavaScript Principal
 * Animaciones e interactividad para Juan & Valentina
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌹 Bienvenido a Juan & Valentina');
    
    // ===== INICIALIZACIÓN =====
    calculateDaysTogether();
    if (!window.DISABLE_TULIPANES) {
        initializeTulipanes();
    }
    initializeButtons();
    initializeScrollAnimations();
    
    // ===== FUNCIONES =====
    
    /**
     * Calcula los días que llevan juntos desde el 4 de diciembre de 2025
     */
    function calculateDaysTogether() {
        // Fecha de inicio: 4 de diciembre de 2025
        const startDate = new Date(2025, 11, 4); // Diciembre es mes 11 (0-indexado)
        const today = new Date();
        
        // Calcular diferencia en milisegundos y convertir a días
        const differenceTime = Math.abs(today - startDate);
        const differenceDays = Math.ceil(differenceTime / (1000 * 60 * 60 * 24));
        
        // Actualizar el elemento con el número de días
        const counter = document.getElementById('days-counter');
        if (counter) {
            // Animación de conteo
            let current = 0;
            const increment = Math.ceil(differenceDays / 200);
            const interval = setInterval(() => {
                current += increment;
                if (current >= differenceDays) {
                    counter.textContent = differenceDays;
                    clearInterval(interval);
                } else {
                    counter.textContent = current;
                }
            }, 30);
        }
    }
    
    /**
     * Inicializa los tulipanes animados en cascada
     */
    function initializeTulipanes() {
        const container = document.getElementById('tulipanes-container');
        const tulipanCount = 50; // Cantidad de tulipanes
        
        // Crear tulipanes iniciales
        for (let i = 0; i < tulipanCount; i++) {
            createTulipan(container);
        }
        
        // Crear nuevos tulipanes continuamente
        setInterval(() => {
            // Eliminar tulipanes antiguos
            const tulipanes = container.querySelectorAll('.tulipan');
            if (tulipanes.length > tulipanCount) {
                tulipanes[0].remove();
            }
            createTulipan(container);
        }, 200);
    }
    
    /**
     * Crea un tulipán individual y lo anima
     */
    function createTulipan(container) {
        const tulipan = document.createElement('img');
        // Usar tulipan2.png si está definida la variable global, si no usa tulipan.png
        const tulipanImage = window.TULIPAN_IMAGE || 'tulipan.png';
        
        // Detectar si estamos en una página dentro de /pages/
        const isInPages = window.location.pathname.includes('/pages/');
        const basePath = isInPages ? '../public/assets/icons/' : 'public/assets/icons/';
        
        tulipan.src = basePath + tulipanImage;
        tulipan.alt = 'Tulipán';
        tulipan.className = 'tulipan';
        
        // Posición horizontal aleatoria
        const randomX = Math.random() * window.innerWidth;
        tulipan.style.left = randomX + 'px';
        
        // Duración de la caída aleatoria (entre 8 y 15 segundos)
        const duration = 8 + Math.random() * 7;
        tulipan.style.animationDuration = duration + 's';
        
        // Rotación aleatoria
        const randomRotation = Math.random() * 360;
        tulipan.style.setProperty('--rotation', randomRotation);
        
        container.appendChild(tulipan);
        
        // Remover elemento después de que termine la animación
        setTimeout(() => {
            tulipan.remove();
        }, duration * 1000);
    }
    
    /**
     * Inicializa los botones con eventos y animaciones
     */
    function initializeButtons() {
        const buttons = document.querySelectorAll('.btn-link');
        
        buttons.forEach((button, index) => {
            // Animación de entrada escalonada
            button.style.animation = `slideInUp 0.8s ease-out ${index * 0.1}s backwards`;
            
            // Agregar sonido al hover (opcional)
            button.addEventListener('mouseenter', function() {
                // Aquí podemos agregar efectos de sonido en el futuro
                console.log('Hover en botón:', this.textContent);
            });
            
            // Evento click (será expandido cuando creemos las páginas)
            button.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                console.log('Clic en:', buttonText);
                // Aquí añadiremos la navegación después
            });
        });
    }
    
    /**
     * Inicializa animaciones al hacer scroll
     */
    function initializeScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeIn');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        // Observar elementos animables
        document.querySelectorAll('[data-animate]').forEach(el => {
            observer.observe(el);
        });
    }
    
    /**
     * Función para navegación
     */
    window.navigateTo = function(page) {
        console.log('Navegando a:', page);
        // window.location.href = `pages/${page}.html`;
    };
    
    /**
     * Función para reproducir sonidos 
     */
    window.playSound = function(soundName) {
        // Aquí irán los sonidos personalizados
        console.log('Reproduciendo sonido:', soundName);
    };
});

// ===== UTILIDADES =====

/**
 * Detecta si el dispositivo es móvil
 */
function isMobile() {
    return window.innerWidth < 768;
}

/**
 * Función para detectar cuando el documento está listo
 */
function onDocumentReady(callback) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }
}
