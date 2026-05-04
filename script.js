document.addEventListener('DOMContentLoaded', () => {
    const menuSearch = document.getElementById('menuSearch');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const addBtns = document.querySelectorAll('.add-btn');

    // Filter Logic
    function filterItems() {
        const searchTerm = menuSearch.value.toLowerCase().trim();
        const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');

        menuItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            const category = item.getAttribute('data-category');
            
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;

            if (matchesSearch && matchesCategory) {
                item.style.display = 'flex'; // Use flex to match the grid item structure
                // Use a small timeout to trigger the animation
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                // Hide after transition
                item.addEventListener('transitionend', function handler() {
                    if (item.style.opacity === '0') {
                        item.style.display = 'none';
                    }
                    item.removeEventListener('transitionend', handler);
                });
            }
        });

        // Hide section titles if no items match in that section
        const sections = document.querySelectorAll('.menu-section');
        sections.forEach(section => {
            const grid = section.querySelector('.menu-grid');
            const visibleItems = Array.from(grid.querySelectorAll('.menu-item')).filter(item => item.style.display !== 'none');
            const title = section.querySelector('.section-title');
            
            if (visibleItems.length === 0 && searchTerm !== '') {
                // section.style.display = 'none';
            } else {
                // section.style.display = 'block';
            }
        });
    }

    // Category Click Event
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterItems();
            
            // Scroll to top of menu on mobile when category changes
            if (window.innerWidth < 768) {
                window.scrollTo({
                    top: document.querySelector('.menu-section').offsetTop - 150,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Search Input Event
    if (menuSearch) {
        menuSearch.addEventListener('input', filterItems);
    }

    // Add to Tray Interaction
    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-mug-hot"></i> Added to Tray';
            btn.style.background = 'var(--primary-accent)';
            btn.style.color = 'var(--cafe-espresso)';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = 'transparent';
                btn.style.color = 'var(--primary-accent)';
            }, 1500);
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    menuItems.forEach(item => {
        // Initial state set by CSS
        observer.observe(item);
    });
});
