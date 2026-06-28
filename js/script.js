// ===== CONFIGURACIÓN INICIAL CON JQUERY =====
$(document).ready(function () {
    initializeTheme();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeForm();
    initializePortfolioTitle();
    initializeJQueryEffects();
    initializeMobileMenu();
    initializeModernTypewriter();
    initializeDynamicAge();
});

// ===== GESTIÓN DE TEMA CLARO/OSCURO CON JQUERY =====
function initializeTheme() {
    const $themeToggleDesktop = $('#theme-toggle');
    const $themeToggleMobile = $('#theme-toggle-mobile');
    const $html = $('html');

    // Verificar preferencia guardada o usar tema claro por defecto
    const currentTheme = localStorage.getItem('theme') || 'light';
    $html.toggleClass('dark', currentTheme === 'dark');

    // Función para cambiar tema
    function toggleTheme($button) {
        $html.toggleClass('dark');
        const newTheme = $html.hasClass('dark') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);

        // Animación mejorada con jQuery
        $button.animate({
            transform: 'scale(0.9)'
        }, 100).animate({
            transform: 'scale(1.1)'
        }, 100).animate({
            transform: 'scale(1)'
        }, 100);

        // Efecto de transición suave en toda la página
        $('body').fadeOut(100).fadeIn(200);
    }

    // Event listeners para ambos botones de tema
    $themeToggleDesktop.on('click', function () {
        toggleTheme($(this));
    });

    $themeToggleMobile.on('click', function () {
        toggleTheme($(this));
    });

    // Efectos hover mejorados con jQuery para ambos botones
    $themeToggleDesktop.hover(
        function () { $(this).animate({ transform: 'scale(1.1)' }, 200); },
        function () { $(this).animate({ transform: 'scale(1)' }, 200); }
    );

    $themeToggleMobile.hover(
        function () { $(this).animate({ transform: 'scale(1.1)' }, 200); },
        function () { $(this).animate({ transform: 'scale(1)' }, 200); }
    );
}

// ===== NAVEGACIÓN SUAVE CON JQUERY =====
function initializeSmoothScrolling() {
    // Smooth scrolling mejorado con jQuery
    $('a[href^="#"]').on('click', function (e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));

        if (target.length) {
            const offsetTop = target.offset().top - 80;

            // Animación suave con jQuery
            $('html, body').animate({
                scrollTop: offsetTop
            }, 800, 'easeInOutCubic');

            // Efecto visual en el enlace clickeado
            $(this).addClass('clicked').delay(200).queue(function () {
                $(this).removeClass('clicked').dequeue();
            });
        }
    });

    // Efecto hover mejorado para enlaces de navegación
    $('nav a').hover(
        function () {
            $(this).animate({ paddingBottom: '8px' }, 200);
        },
        function () {
            $(this).animate({ paddingBottom: '0px' }, 200);
        }
    );
}

// ===== ANIMACIONES AL HACER SCROLL CON JQUERY =====
function initializeAnimations() {
    // Configuración del Intersection Observer mejorado
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Callback mejorado con jQuery
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const $element = $(entry.target);

                // Animación de entrada con jQuery
                $element.animate({
                    opacity: 1,
                    transform: 'translateY(0px)'
                }, 600, 'easeOutCubic');

                // Efecto adicional para skill-cards
                if ($element.hasClass('skill-card')) {
                    $element.delay(200).queue(function () {
                        $(this).addClass('animate-in').dequeue();
                    });
                }

                // Efecto especial para contact-cards
                if ($element.hasClass('contact-card')) {
                    $element.delay(100).animate({
                        transform: 'scale(1.05)'
                    }, 200).animate({
                        transform: 'scale(1)'
                    }, 200);
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Preparar elementos con jQuery
    $('.animate-slide-up, .skill-card, .contact-card').each(function (index) {
        const $el = $(this);

        // Estado inicial con jQuery
        $el.css({
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
        });

        // Delay escalonado para mejor efecto visual
        setTimeout(() => {
            observer.observe(this);
        }, index * 50);
    });
}

// ===== GESTIÓN DEL FORMULARIO =====
function initializeForm() {
    const form = document.querySelector('form');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Obtener datos del formulario
            const nombre = form.querySelector('input[type="text"]').value;
            const email = form.querySelector('input[type="email"]').value;
            const mensaje = form.querySelector('textarea').value;

            // Validación básica
            if (!nombre || !email || !mensaje) {
                showNotification('Por favor, completa todos los campos.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un email válido.', 'error');
                return;
            }

            // Simular envío exitoso
            showNotification('¡Gracias por tu mensaje! Te contactaré pronto.', 'success');
            form.reset();
        });

        // Mejorar UX con validación en tiempo real
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }
}

// ===== TÍTULO DEL PORTAFOLIO CON JQUERY =====
function initializePortfolioTitle() {
    const $portfolioTitle = $('#portfolio-title');

    if ($portfolioTitle.length) {
        // Efecto especial al hacer clic con jQuery
        $portfolioTitle.on('click', function (e) {
            e.preventDefault();

            // Animación de click mejorada con jQuery
            $portfolioTitle.animate({ transform: 'scale(0.95)' }, 100)
                .animate({ transform: 'scale(1.1)' }, 100)
                .animate({ transform: 'scale(1)' }, 100);

            // Scroll suave al inicio con jQuery
            $('html, body').animate({ scrollTop: 0 }, 800, 'easeInOutCubic');

            // Efecto de pulso en el hero
            $('#inicio').fadeOut(200).fadeIn(400);

            // Mostrar notificación con jQuery
            showJQueryNotification('¡Bienvenido de vuelta al inicio!', 'info');
        });

        // Efecto hover mejorado con jQuery
        $portfolioTitle.hover(
            function () {
                $(this).animate({ transform: 'scale(1.05)' }, 200);
            },
            function () {
                $(this).animate({ transform: 'scale(1)' }, 200);
            }
        );
    }
}

// ===== EFECTOS JQUERY AVANZADOS =====
function initializeJQueryEffects() {
    // Efecto parallax suave en el hero
    $(window).on('scroll', throttle(function () {
        const scrolled = $(this).scrollTop();
        const parallax = scrolled * 0.5;
        $('#inicio .container').css('transform', `translateY(${parallax}px)`);
    }, 16));

    // Efectos hover mejorados para skill-cards
    $('.skill-card').hover(
        function () {
            $(this).stop().animate({
                transform: 'translateY(-12px) scale(1.05) rotate(2deg)'
            }, 300, 'easeOutCubic');

            // Efecto glow
            $(this).addClass('glow-effect');
        },
        function () {
            $(this).stop().animate({
                transform: 'translateY(0px) scale(1) rotate(0deg)'
            }, 300, 'easeOutCubic');

            $(this).removeClass('glow-effect');
        }
    );

    // Efectos hover para contact-cards
    $('.contact-card').hover(
        function () {
            $(this).stop().animate({
                transform: 'translateY(-8px) scale(1.02)'
            }, 250, 'easeOutCubic');

            // Efecto shimmer
            $(this).addClass('shimmer-effect');
        },
        function () {
            $(this).stop().animate({
                transform: 'translateY(0px) scale(1)'
            }, 250, 'easeOutCubic');

            $(this).removeClass('shimmer-effect');
        }
    );

    // Efecto de typing en el título principal
    const $mainTitle = $('#inicio h1');
    if ($mainTitle.length) {
        const originalText = $mainTitle.text();
        $mainTitle.text('');

        let i = 0;
        const typeWriter = setInterval(function () {
            $mainTitle.text(originalText.substring(0, i + 1));
            i++;
            if (i >= originalText.length) {
                clearInterval(typeWriter);
                // Efecto de pulso al completar
                $mainTitle.animate({ transform: 'scale(1.05)' }, 200)
                    .animate({ transform: 'scale(1)' }, 200);
            }
        }, 100);
    }

    // Efecto de contador animado para la edad
    animateCounter();

    // Efectos de entrada escalonada para las secciones
    $('.animate-slide-up').each(function (index) {
        $(this).delay(index * 100).queue(function () {
            $(this).addClass('fade-in-up').dequeue();
        });
    });
}

// ===== FUNCIONES JQUERY AUXILIARES =====

// Sistema de notificaciones con jQuery
function showJQueryNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };

    const $notification = $(`
        <div class="fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg ${colors[type]} text-white transform translate-x-full transition-transform duration-300">
            <div class="flex items-center space-x-2">
                <i class="fas ${icons[type]}"></i>
                <span>${message}</span>
            </div>
        </div>
    `);

    // Agregar al DOM con jQuery
    $('body').append($notification);

    // Animar entrada con jQuery
    setTimeout(() => {
        $notification.css('transform', 'translateX(0)');
    }, 100);

    // Auto-remover con jQuery
    setTimeout(() => {
        $notification.animate({
            transform: 'translateX(100%)',
            opacity: 0
        }, 300, function () {
            $(this).remove();
        });
    }, 4000);
}

// Contador animado para la edad
function animateCounter() {
    const $ageElement = $('span:contains("23 años")');
    if ($ageElement.length) {
        let currentAge = 0;
        const targetAge = 23;
        const increment = targetAge / 30; // 30 frames de animación

        const counter = setInterval(function () {
            currentAge += increment;
            if (currentAge >= targetAge) {
                currentAge = targetAge;
                clearInterval(counter);
            }
            $ageElement.html($ageElement.html().replace(/\d+/, Math.floor(currentAge)));
        }, 50);
    }
}

// Efecto de escritura mejorado
function typeWriterEffect(element, text, speed = 100) {
    const $element = $(element);
    $element.text('');

    let i = 0;
    const typeWriter = setInterval(function () {
        $element.text(text.substring(0, i + 1));
        i++;
        if (i >= text.length) {
            clearInterval(typeWriter);
            // Efecto de pulso al completar
            $element.animate({ transform: 'scale(1.05)' }, 200)
                .animate({ transform: 'scale(1)' }, 200);
        }
    }, speed);
}

// ===== EFECTOS JQUERY ADICIONALES =====
function initializeJQueryEffects() {
    // Efecto parallax suave en elementos flotantes
    $(window).scroll(function () {
        const scrolled = $(this).scrollTop();
        const parallax = scrolled * 0.5;

        $('.animate-float').css('transform', `translateY(${parallax}px)`);
    });

    // Hover effects mejorados para skill cards
    $('.skill-card').hover(
        function () {
            $(this).stop().animate({
                marginTop: '-10px'
            }, 200, 'easeOutBack');
        },
        function () {
            $(this).stop().animate({
                marginTop: '0px'
            }, 200, 'easeOutBack');
        }
    );

    // Efecto de aparición secuencial para las tarjetas de contacto
    $('.contact-card').each(function (index) {
        $(this).delay(index * 100).fadeIn(600, 'easeOutQuart');
    });

    // Smooth scroll mejorado con jQuery
    $('a[href^="#"]').click(function (e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));

        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800, 'easeInOutQuart');
        }
    });

    // Efecto de typing para el título principal
    const $heroTitle = $('.hero-title');
    if ($heroTitle.length) {
        const text = $heroTitle.text();
        $heroTitle.text('');

        let i = 0;
        const typeWriter = setInterval(function () {
            $heroTitle.text(text.slice(0, i));
            i++;
            if (i > text.length) {
                clearInterval(typeWriter);
            }
        }, 100);
    }
}

// ===== MENÚ MÓVIL CON JQUERY =====
function initializeMobileMenu() {
    const $mobileToggle = $('#mobile-menu-toggle');
    const $mobileMenu = $('#mobile-menu');
    const $mobileIcon = $mobileToggle.find('i');

    // Toggle del menú móvil
    $mobileToggle.on('click', function() {
        $mobileMenu.slideToggle(300, 'easeInOutCubic');
        
        // Cambiar icono con animación
        if ($mobileIcon.hasClass('fa-bars')) {
            $mobileIcon.removeClass('fa-bars').addClass('fa-times');
            $mobileToggle.addClass('menu-open');
        } else {
            $mobileIcon.removeClass('fa-times').addClass('fa-bars');
            $mobileToggle.removeClass('menu-open');
        }
    });

    // Cerrar menú al hacer clic en un enlace
    $mobileMenu.find('a').on('click', function() {
        $mobileMenu.slideUp(300);
        $mobileIcon.removeClass('fa-times').addClass('fa-bars');
        $mobileToggle.removeClass('menu-open');
    });

    // Cerrar menú al hacer scroll
    $(window).on('scroll', debounce(function() {
        if ($mobileMenu.is(':visible')) {
            $mobileMenu.slideUp(300);
            $mobileIcon.removeClass('fa-times').addClass('fa-bars');
            $mobileToggle.removeClass('menu-open');
        }
    }, 100));

    // Cerrar menú al cambiar tamaño de ventana
    $(window).on('resize', debounce(function() {
        if ($(window).width() >= 768) {
            $mobileMenu.hide();
            $mobileIcon.removeClass('fa-times').addClass('fa-bars');
            $mobileToggle.removeClass('menu-open');
        }
    }, 250));
}

// ===== FUNCIONES AUXILIARES =====

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validar campo individual
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();

    // Remover errores previos
    clearFieldError(e);

    if (!value) {
        showFieldError(field, 'Este campo es requerido');
    } else if (field.type === 'email' && !isValidEmail(value)) {
        showFieldError(field, 'Email no válido');
    }
}

// Mostrar error en campo
function showFieldError(field, message) {
    field.classList.add('border-red-500');

    // Crear o actualizar mensaje de error
    let errorMsg = field.parentNode.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message text-red-500 text-sm mt-1 block';
        field.parentNode.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
}

// Limpiar error de campo
function clearFieldError(e) {
    const field = e.target;
    field.classList.remove('border-red-500');

    const errorMsg = field.parentNode.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;

    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Agregar al DOM
    document.body.appendChild(notification);

    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto-remover después de 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(full)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// ===== FUNCIONES DE UTILIDAD =====

// Detectar si el usuario prefiere menos animaciones
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Throttle para eventos de scroll (optimización de rendimiento)
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce para eventos de resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== ANIMACIÓN MODERNA DE ESCRITURA AUTOMÁTICA =====
function initializeModernTypewriter() {
    const $typedText = $('#typed-text');
    const $cursor = $('.typing-cursor');
    
    if ($typedText.length === 0) return;

    // Textos que se van a escribir y borrar
    const texts = [
        'Desarrollador Web',
        'Frontend Developer',
        'Backend Developer', 
        'Full Stack Developer',
        'Estudiante de Ingeniería',
        'Freelancer'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function typeWriter() {
        const currentText = texts[textIndex];
        
        if (!isDeleting && !isPaused) {
            // Escribiendo
            if (charIndex < currentText.length) {
                $typedText.text(currentText.substring(0, charIndex + 1));
                charIndex++;
                
                // Velocidad variable para hacer más natural
                const speed = Math.random() * 100 + 50;
                setTimeout(typeWriter, speed);
            } else {
                // Pausa al completar el texto
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    typeWriter();
                }, 2000); // Pausa de 2 segundos
            }
        } else if (isDeleting && !isPaused) {
            // Borrando
            if (charIndex > 0) {
                $typedText.text(currentText.substring(0, charIndex - 1));
                charIndex--;
                
                // Velocidad más rápida para borrar
                setTimeout(typeWriter, 30);
            } else {
                // Cambiar al siguiente texto
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                
                // Pausa antes de escribir el siguiente texto
                setTimeout(typeWriter, 500);
            }
        }
    }

    // Iniciar la animación después de un pequeño delay
    setTimeout(() => {
        typeWriter();
    }, 1000);

    // Efecto de parpadeo mejorado para el cursor
    setInterval(() => {
        $cursor.fadeOut(400).fadeIn(400);
    }, 800);

    // Efecto hover en el título completo
    $typedText.parent().hover(
        function() {
            $(this).animate({
                transform: 'scale(1.02)'
            }, 200);
        },
        function() {
            $(this).animate({
                transform: 'scale(1)'
            }, 200);
        }
    );
}

// ===== MEJORAS DE ACCESIBILIDAD =====

// Gestión de focus para navegación por teclado
document.addEventListener('keydown', function (e) {
    // Escape para cerrar modales o elementos activos
    if (e.key === 'Escape') {
        // Aquí se pueden agregar funciones para cerrar elementos
    }

    // Enter en elementos clickeables
    if (e.key === 'Enter' && e.target.classList.contains('clickeable')) {
        e.target.click();
    }
});

// Mejorar contraste en focus para accesibilidad
document.addEventListener('focusin', function (e) {
    if (e.target.matches('button, input, textarea, a')) {
        e.target.style.outline = '2px solid #3b82f6';
        e.target.style.outlineOffset = '2px';
    }
});

document.addEventListener('focusout', function (e) {
    if (e.target.matches('button, input, textarea, a')) {
        e.target.style.outline = '';
        e.target.style.outlineOffset = '';
    }
});

// ===== CÁLCULO DINÁMICO DE EDAD =====
function initializeDynamicAge() {
    console.log('Iniciando cálculo dinámico de edad...');
    const birthDate = new Date(2002, 3, 25); // 25 de abril de 2002 (mes 3 = abril, porque enero es 0)
    
    function calculateAge() {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        // Si no ha llegado el cumpleaños este año, restar 1
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        console.log(`Edad calculada: ${age} años`);
        return age;
    }
    
    function updateAge() {
        const currentAge = calculateAge();
        const $ageElement = $('#dynamic-age');
        
        console.log('Elemento encontrado:', $ageElement.length > 0);
        
        if ($ageElement.length) {
            console.log(`Actualizando edad de ${$ageElement.text()} a ${currentAge}`);
            // Animación suave al actualizar la edad
            $ageElement.fadeOut(300, function() {
                $(this).text(currentAge).fadeIn(300);
            });
        } else {
            console.error('No se encontró el elemento #dynamic-age');
        }
    }
    
    // Actualizar la edad inmediatamente
    updateAge();
    
    // Verificar cada día si cambió la edad (cada 24 horas)
    setInterval(updateAge, 24 * 60 * 60 * 1000);
    
    // También verificar cada minuto durante el día del cumpleaños
    const today = new Date();
    const isBirthday = today.getMonth() === birthDate.getMonth() && 
                      today.getDate() === birthDate.getDate();
    
    if (isBirthday) {
        // En el día del cumpleaños, verificar cada minuto por si cambia a medianoche
        setInterval(updateAge, 60 * 1000);
        
        // Mostrar mensaje especial de cumpleaños
        setTimeout(() => {
            showJQueryNotification('🎉 ¡Hoy es mi cumpleaños! 🎂', 'success');
        }, 2000);
    }
}