// Salla Digital Dark Theme - Main JavaScript

(function() {
    'use strict';

    // DOM Ready
    document.addEventListener('DOMContentLoaded', function() {
        initializeTheme();
    });

    /**
     * Initialize Theme
     */
    function initializeTheme() {
        handleProductGallery();
        handleAddToCart();
        handleCartQuantity();
        handleMobileMenu();
        handleThumbnailClick();
        handleFilterSubmit();
        handleSortChange();
        handleSearchSubmit();
    }

    /**
     * Product Gallery - Thumbnail Click Handler
     */
    function handleProductGallery() {
        const mainImage = document.querySelector('.product-main-img');
        if (!mainImage) return;

        const thumbnails = document.querySelectorAll('.thumbnail');
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                const fullImageUrl = this.getAttribute('data-full') || this.src;
                mainImage.src = fullImageUrl;
                
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    /**
     * Thumbnail Click Handler (Alternative)
     */
    function handleThumbnailClick() {
        const thumbnails = document.querySelectorAll('.thumbnail');
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                const mainImage = document.querySelector('.main-image img');
                if (mainImage) {
                    mainImage.src = this.src;
                }
            });
        });
    }

    /**
     * Add to Cart Handler
     */
    function handleAddToCart() {
        const addToCartButtons = document.querySelectorAll('.btn-add-to-cart, [type="submit"][class*="add-to-cart"]');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Show loading state
                const originalText = this.textContent;
                this.textContent = 'جاري الإضافة...';
                this.disabled = true;

                // Simulate processing
                setTimeout(() => {
                    this.textContent = originalText;
                    this.disabled = false;
                    showNotification('تم إضافة المنتج إلى السلة بنجاح', 'success');
                }, 500);
            });
        });
    }

    /**
     * Cart Quantity Handler
     */
    function handleCartQuantity() {
        const quantityInputs = document.querySelectorAll('.quantity-input');
        
        quantityInputs.forEach(input => {
            input.addEventListener('change', function() {
                if (this.value < 1) {
                    this.value = 1;
                    showNotification('الكمية يجب أن تكون على الأقل 1', 'warning');
                }
            });
        });
    }

    /**
     * Mobile Menu Handler
     */
    function handleMobileMenu() {
        const menuButton = document.querySelector('.mobile-menu-btn');
        const mainNav = document.querySelector('.main-nav');
        
        if (menuButton && mainNav) {
            menuButton.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                this.classList.toggle('active');
            });
        }
    }

    /**
     * Filter Submit Handler
     */
    function handleFilterSubmit() {
        const filterBtn = document.querySelector('.filter-group .btn');
        if (!filterBtn) return;

        filterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Collect filter values
            const filters = {};
            const filterInputs = document.querySelectorAll('.filter-group input, .filter-group select');
            
            filterInputs.forEach(input => {
                if (input.type === 'checkbox' && input.checked) {
                    filters[input.name] = input.value;
                } else if (input.type === 'range' || input.tagName === 'SELECT') {
                    filters[input.name] = input.value;
                }
            });

            // Apply filters (integrate with backend API)
            console.log('Applied Filters:', filters);
            showNotification('تم تطبيق الفلاتر', 'success');
        });
    }

    /**
     * Sort Change Handler
     */
    function handleSortChange() {
        const sortSelect = document.querySelector('.sort-select');
        if (!sortSelect) return;

        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            console.log('Sort by:', sortValue);
            
            // Integrate with backend API
            showNotification('تم ترتيب المنتجات', 'success');
        });
    }

    /**
     * Search Submit Handler
     */
    function handleSearchSubmit() {
        const searchForm = document.querySelector('.search-form');
        if (!searchForm) return;

        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const query = this.querySelector('.search-input').value.trim();
            if (!query) {
                showNotification('الرجاء إدخال نص للبحث', 'warning');
                return;
            }

            // Redirect to search results
            window.location.href = this.action + '?q=' + encodeURIComponent(query);
        });
    }

    /**
     * Show Notification
     */
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 9999;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    /**
     * Get Notification Color
     */
    function getNotificationColor(type) {
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#3498db'
        };
        return colors[type] || colors.info;
    }

    /**
     * Add CSS Animations
     */
    function addAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Add animations on load
    addAnimations();

    /**
     * Lazy Load Images
     */
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }

    lazyLoadImages();

    /**
     * Format Price
     */
    function formatPrice(price) {
        return new Intl.NumberFormat('ar-SA', {
            style: 'currency',
            currency: 'SAR'
        }).format(price);
    }

    /**
     * Debounce Function
     */
    function debounce(func, delay) {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }

    /**
     * Handle RTL
     */
    function handleRTL() {
        const htmlElement = document.documentElement;
        const isRTL = htmlElement.getAttribute('dir') === 'rtl';
        
        // Apply RTL-specific JavaScript if needed
        if (isRTL) {
            document.body.style.direction = 'rtl';
        }
    }

    handleRTL();

})();
