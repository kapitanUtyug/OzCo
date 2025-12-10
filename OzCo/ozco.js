document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768 && link.getAttribute('href').startsWith('#')) {
                    nav.classList.remove('active');
                }
            });
        });
    }

    const tickerElement = document.getElementById('crypto-ticker');
    const priceValue = tickerElement ? tickerElement.querySelector('.value') : null;
    const priceChange = tickerElement ? tickerElement.querySelector('.change') : null;
    
    function updateTicker() {
        if (!priceValue || !priceChange) return;

        const minPrice = 1.00;
        const maxPrice = 1.15;
        const priceRange = maxPrice - minPrice;
        
        const currentPrice = minPrice + (Math.random() * priceRange); 
        
        const change = (Math.random() * 0.5 - 0.25); 

        priceValue.textContent = `$${currentPrice.toFixed(4)}`;
        priceChange.textContent = `${change.toFixed(2)}%`;

        if (change >= 0) {
            priceChange.style.color = '#00FF00';
        } else {
            priceChange.style.color = '#FF4500';
        }
    }

    if (tickerElement) {
        updateTicker(); 
        setInterval(updateTicker, 3000);
    }
});