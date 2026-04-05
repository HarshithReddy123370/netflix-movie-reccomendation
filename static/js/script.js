document.addEventListener('DOMContentLoaded', () => {

    const loader = document.getElementById('loader');
    const resultsSection = document.getElementById('results-section');
    const moviesGrid = document.getElementById('movies-grid');
    const navbar = document.querySelector('.navbar');
    const resultsTitle = document.getElementById('results-title');
    
    // Category selection logic
    const categoryBtns = document.querySelectorAll('.category-btn');
    let currentCategory = 'All';

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 17, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Fetch on initial load
    fetchRecommendations(currentCategory);

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            
            // Remove active class from all
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');
            
            // Update current category and fetch
            currentCategory = btn.getAttribute('data-category');
            
            // Update title
            resultsTitle.textContent = currentCategory === 'All' ? 'Recommended for you' : `Top matching in ${currentCategory}`;
            
            fetchRecommendations(currentCategory);
        });
    });

    async function fetchRecommendations(category) {
        // Reset UI
        moviesGrid.innerHTML = '';
        resultsSection.classList.add('hidden');
        loader.style.display = 'flex';
        
        // Remove old error message if any
        const oldError = document.querySelector('.error-msg');
        if(oldError) oldError.remove();

        try {
            const response = await fetch('/api/recommend', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ category })
            });

            const data = await response.json();

            if (data.success && data.data.length > 0) {
                renderMovies(data.data);
                resultsSection.classList.remove('hidden');
            } else {
                showError(data.error || 'No recommendations found for this category.');
            }
        } catch (error) {
            console.error('Error fetching recommendations:', error);
            showError('Failed to connect to the server. Please try again later.');
        } finally {
            loader.style.display = 'none';
        }
    }

    function renderMovies(movies) {
        moviesGrid.innerHTML = '';
        
        movies.forEach((movie, index) => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            // slight delay based on index for the animation
            card.style.animationDelay = `${index * 0.1}s`;

            // Setup proper encoded search URL for Netflix
            const netflixSearchUrl = `https://www.netflix.com/search?q=${encodeURIComponent(movie.title)}`;
            const categoryBadge = movie.category ? `<div class="card-category-badge">${movie.category}</div>` : '';

            card.innerHTML = `
                <div class="movie-img-container">
                    <img src="${movie.image || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=60'}" 
                         alt="${movie.title}" class="movie-img" loading="lazy">
                    ${categoryBadge}
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="match-score">${movie.match || '90%'} Match</span>
                        <span class="movie-year">${movie.year || ''}</span>
                    </div>
                    <p class="movie-desc">${movie.description || 'A brilliant masterpiece that will keep you on the edge of your seat from start to finish.'}</p>
                    
                    <a href="${netflixSearchUrl}" target="_blank" rel="noopener noreferrer" class="netflix-btn">
                        <i class="fa-solid fa-play"></i> Watch on Netflix
                    </a>
                </div>
            `;
            
            moviesGrid.appendChild(card);
        });
    }

    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-msg';
        errorDiv.textContent = message;
        resultsSection.parentNode.insertBefore(errorDiv, resultsSection);
    }
});
