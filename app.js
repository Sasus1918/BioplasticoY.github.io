// Bioplástico de Yuca - JavaScript Application
(function() {
    'use strict';

    // Yuca project color palette for charts
    const yucaColors = [
        '#87A96B', // Sage Green
        '#5D6C57', // Deep Forest
        '#8B7355', // Earth Brown
        '#F4E4BC', // Yuca Natural
        '#4ADE80', // Eco Accent
        '#F59E0B', // Warning
        '#64748B', // Medium Gray
        '#1A1D29', // Dark Text
        '#E2E8F0', // Neutral
        '#FDF5E6'  // Yuca Cream
    ];

    // Global variables
    let chartsInitialized = false;
    let scrollAnimationElements = [];

    // Global scroll to section function (make it immediately available)
    window.scrollToSection = function(sectionId) {
        console.log('Scrolling to section:', sectionId);
        const target = document.getElementById(sectionId);
        if (target) {
            const navHeight = 80;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        } else {
            console.warn('Section not found:', sectionId);
        }
    };

    // Initialize app when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        console.log('🌱 Bioplástico de Yuca app initialized');
        
        initNavigation();
        initMobileMenu();
        initResourceTabs();
        initScrollAnimations();
        initContactButtons();
        initSmoothScrolling();
        
        // Initialize charts after a brief delay to ensure Chart.js is loaded
        setTimeout(initCharts, 100);
    });

    // Navigation functionality
    function initNavigation() {
        const navLinks = document.querySelectorAll('.nav__link');
        
        // Handle navigation clicks
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                console.log('Navigation clicked:', href);
                
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    window.scrollToSection(targetId);
                    
                    // Close mobile menu if open
                    const menu = document.querySelector('.nav__menu');
                    const toggle = document.querySelector('.nav__toggle');
                    if (menu && menu.classList.contains('active')) {
                        menu.classList.remove('active');
                        toggle.classList.remove('active');
                    }
                }
            });
        });
        
        // Highlight active section on scroll
        function updateActiveNav() {
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                const id = section.getAttribute('id');
                const link = document.querySelector(`.nav__link[href="#${id}"]`);
                
                if (scrollPos >= top && scrollPos <= bottom) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    if (link) link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', updateActiveNav);
        updateActiveNav(); // Call once on init
    }

    // Mobile menu functionality
    function initMobileMenu() {
        const toggle = document.querySelector('.nav__toggle');
        const menu = document.querySelector('.nav__menu');
        
        if (toggle && menu) {
            toggle.addEventListener('click', function() {
                menu.classList.toggle('active');
                toggle.classList.toggle('active');
            });

            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                    menu.classList.remove('active');
                    toggle.classList.remove('active');
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && menu.classList.contains('active')) {
                    menu.classList.remove('active');
                    toggle.classList.remove('active');
                }
            });
        }
    }

    // Resource tabs functionality
    function initResourceTabs() {
        const tabs = document.querySelectorAll('.tab');
        const contents = document.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remove active class from all tabs and contents
                tabs.forEach(t => t.classList.remove('tab--active'));
                contents.forEach(c => c.classList.remove('tab-content--active'));
                
                // Add active class to clicked tab and corresponding content
                this.classList.add('tab--active');
                const targetContent = document.querySelector(`[data-content="${targetTab}"]`);
                if (targetContent) {
                    targetContent.classList.add('tab-content--active');
                }
            });
        });
    }

    // Smooth scrolling functionality
    function initSmoothScrolling() {
        // Handle CTA button
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('CTA button clicked');
                window.scrollToSection('proyecto');
            });
        }
        
        // Handle all internal links
        const internalLinks = document.querySelectorAll('a[href^="#"]');
        internalLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    window.scrollToSection(targetId);
                }
            });
        });
    }

    // Contact buttons functionality
    function initContactButtons() {
        const contactButton = document.querySelector('.btn-contact');
        if (contactButton) {
            contactButton.addEventListener('click', function(e) {
                e.preventDefault();
                const subject = encodeURIComponent('Consulta sobre proyecto bioplástico de yuca');
                const body = encodeURIComponent('Hola Ana María,\n\nMe interesa conocer más sobre tu proyecto de bioplástico de yuca.\n\nSaludos.');
                window.open(`mailto:contacto@liceofesan.edu.co?subject=${subject}&body=${body}`, '_blank');
            });
        }

        // Handle all external links
        const resourceLinks = document.querySelectorAll('.resource-link');
        resourceLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const url = this.getAttribute('href');
                if (url && url.startsWith('http')) {
                    window.open(url, '_blank');
                }
            });
        });
    }

    // Scroll animations
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(`
            .card,
            .material,
            .timeline__item,
            .result-card,
            .chart-card,
            .conclusion-item,
            .objective-item,
            .advisor,
            .researcher
        `);

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });

        // Stagger animation for grouped elements
        const groups = [
            document.querySelectorAll('.material'),
            document.querySelectorAll('.result-card'),
            document.querySelectorAll('.chart-card')
        ];

        groups.forEach(group => {
            group.forEach((el, index) => {
                el.style.transitionDelay = `${index * 100}ms`;
            });
        });
    }

    // Chart.js configuration and initialization
    function initCharts() {
        if (chartsInitialized || typeof Chart === 'undefined') {
            console.log('Charts already initialized or Chart.js not available');
            return;
        }

        console.log('🎯 Initializing charts with yuca color palette...');

        // Survey data from the project
        const surveyData = {
            chart1: {
                title: 'Frecuencia de uso bolsas plásticas',
                labels: ['A veces', 'Rara vez', 'Siempre'],
                data: [46.2, 26.9, 26.9],
                type: 'doughnut'
            },
            chart2: {
                title: 'Conciencia del impacto ambiental',
                labels: ['Muy conscientes', 'Algo conscientes', 'Poco conscientes', 'Nada conscientes'],
                data: [53.8, 30.8, 11.5, 3.8],
                type: 'bar'
            },
            chart3: {
                title: 'Familiaridad con biodegradables',
                labels: ['Sí', 'No'],
                data: [80.8, 19.2],
                type: 'doughnut'
            },
            chart5: {
                title: 'Interés por bolsas de yuca',
                labels: ['Sí', 'Tal vez', 'No'],
                data: [84.6, 11.5, 3.8],
                type: 'doughnut'
            },
            chart7: {
                title: 'Disposición a pagar más',
                labels: ['Dispuesto', 'Otros'],
                data: [53.8, 46.2],
                type: 'doughnut'
            },
            chart9: {
                title: 'Opinión sobre almidón de yuca',
                labels: ['Excelente idea', 'Tienen dudas', 'Otros'],
                data: [57.7, 34.6, 7.7],
                type: 'doughnut'
            }
        };

        // Create each chart
        Object.keys(surveyData).forEach((chartId, index) => {
            try {
                createChart(chartId, surveyData[chartId], index);
            } catch (error) {
                console.error(`Error creating chart ${chartId}:`, error);
            }
        });

        chartsInitialized = true;
    }

    // Create individual charts
    function createChart(chartId, data, colorOffset = 0) {
        const canvas = document.getElementById(chartId);
        if (!canvas) {
            console.warn(`Canvas with id ${chartId} not found`);
            return;
        }

        const ctx = canvas.getContext('2d');
        const colors = yucaColors.slice(colorOffset, colorOffset + data.data.length).concat(yucaColors.slice(0, Math.max(0, data.data.length - (yucaColors.length - colorOffset))));

        const baseConfig = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: data.type === 'doughnut' ? 'bottom' : 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    return {
                                        text: `${label}: ${value}%`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        strokeStyle: data.datasets[0].backgroundColor[i],
                                        pointStyle: 'circle',
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 29, 41, 0.9)',
                    titleColor: '#FFFFFF',
                    bodyColor: '#FFFFFF',
                    borderColor: '#87A96B',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            },
            animation: {
                duration: 1200,
                easing: 'easeOutQuart'
            }
        };

        const config = {
            type: data.type,
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.data,
                    backgroundColor: colors,
                    borderColor: colors.map(color => color + '80'),
                    borderWidth: data.type === 'doughnut' ? 0 : 2,
                    borderRadius: data.type === 'bar' ? 6 : 0,
                }]
            },
            options: baseConfig
        };

        // Specific configurations for different chart types
        if (data.type === 'doughnut') {
            config.options.cutout = '60%';
            config.options.elements = {
                arc: {
                    borderWidth: 0
                }
            };
        } else if (data.type === 'bar') {
            config.options.scales = {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#E2E8F0',
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            family: 'Inter, sans-serif'
                        },
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            family: 'Inter, sans-serif'
                        },
                        maxRotation: 0
                    }
                }
            };
        }

        try {
            new Chart(ctx, config);
            console.log(`✅ Chart ${chartId} created successfully`);
            
            // Add subtle entrance animation to chart container
            const container = canvas.closest('.chart-card');
            if (container) {
                setTimeout(() => {
                    container.style.transform = 'translateY(0)';
                    container.style.opacity = '1';
                }, 100 * colorOffset);
            }
        } catch (error) {
            console.error(`❌ Error creating chart ${chartId}:`, error);
            showChartError(canvas);
        }
    }

    // Show error message for failed charts
    function showChartError(canvas) {
        const container = canvas.closest('.chart-card');
        if (container) {
            const errorDiv = document.createElement('div');
            errorDiv.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: center;
                height: 200px;
                color: #64748B;
                font-family: Inter, sans-serif;
                text-align: center;
            `;
            errorDiv.innerHTML = '📊<br>Error al cargar gráfico';
            container.appendChild(errorDiv);
            canvas.style.display = 'none';
        }
    }

    // Add interactive hover effects
    function addHoverEffects() {
        // Card hover effects
        const cards = document.querySelectorAll('.card, .material, .result-card, .advisor');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });

        // Resource link hover effects
        const resourceLinks = document.querySelectorAll('.resource-link');
        resourceLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                const arrow = this.querySelector('.resource-link__arrow');
                if (arrow) {
                    arrow.style.transform = 'translateX(4px)';
                }
            });
            
            link.addEventListener('mouseleave', function() {
                const arrow = this.querySelector('.resource-link__arrow');
                if (arrow) {
                    arrow.style.transform = 'translateX(0)';
                }
            });
        });
    }

    // Initialize additional interactions when page loads
    window.addEventListener('load', function() {
        console.log('🚀 Page fully loaded, adding final touches...');
        
        addHoverEffects();
        
        // Retry chart initialization if it failed
        if (!chartsInitialized && typeof Chart !== 'undefined') {
            setTimeout(initCharts, 500);
        }
        
        // Add loaded class to body for CSS transitions
        document.body.classList.add('loaded');
        
        // Trigger scroll event to initialize nav highlighting
        setTimeout(() => {
            window.dispatchEvent(new Event('scroll'));
        }, 100);
    });

    // Handle chart.js loading errors
    window.addEventListener('error', function(e) {
        if (e.target && e.target.tagName === 'SCRIPT' && e.target.src.includes('chart.js')) {
            console.error('❌ Chart.js failed to load');
            
            // Show fallback message for all chart containers
            const chartContainers = document.querySelectorAll('.chart-card');
            chartContainers.forEach(container => {
                const canvas = container.querySelector('canvas');
                if (canvas) {
                    showChartError(canvas);
                }
            });
        }
    });

    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        // Navigate with arrow keys in tabs
        if (e.target.classList.contains('tab')) {
            const tabs = Array.from(document.querySelectorAll('.tab'));
            const currentIndex = tabs.indexOf(e.target);
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % tabs.length;
                tabs[nextIndex].focus();
                tabs[nextIndex].click();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + tabs.length) % tabs.length;
                tabs[prevIndex].focus();
                tabs[prevIndex].click();
            }
        }
    });

    // Performance optimization: Throttle scroll events
    let scrollTimeout;
    
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            // Handle scroll-based functionality
            const navLinks = document.querySelectorAll('.nav__link');
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                const id = section.getAttribute('id');
                const link = document.querySelector(`.nav__link[href="#${id}"]`);
                
                if (scrollPos >= top && scrollPos <= bottom) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    if (link) link.classList.add('active');
                }
            });
        }, 16); // ~60fps
    }, { passive: true });

    // Expose global functions for debugging
    window.BioplasticoYuca = {
        version: '2.0.0',
        scrollToSection: window.scrollToSection,
        initCharts: initCharts,
        colors: yucaColors
    };

    // Add some console styling for branding
    console.log('%c🌱 Bioplástico de Yuca', 'color: #87A96B; font-size: 16px; font-weight: bold;');
    console.log('%cProyecto desarrollado por Ana María Tovar Morales - Liceo Fesan 2025', 'color: #64748B; font-size: 12px;');
    
})();