// Sample gallery data
const galleryData = [
  {
    id: 1,
    title: 'Mountain Vista',
    description: 'Breathtaking mountain landscape',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=600&fit=crop',
    category: 'landscape',
  },
  {
    id: 2,
    title: 'Ocean Waves',
    description: 'Serene beach scenery',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=600&fit=crop',
    category: 'landscape',
  },
  {
    id: 3,
    title: 'Urban Architecture',
    description: 'Modern city buildings',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=600&fit=crop',
    category: 'architecture',
  },
  {
    id: 4,
    title: 'Forest Path',
    description: 'Dense woodland trail',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=600&fit=crop',
    category: 'nature',
  },
  {
    id: 5,
    title: 'Sunset Sky',
    description: 'Golden hour photography',
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=500&h=600&fit=crop',
    category: 'landscape',
  },
  {
    id: 6,
    title: 'City Lights',
    description: 'Urban night photography',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&h=600&fit=crop',
    category: 'architecture',
  },
  {
    id: 7,
    title: 'Autumn Leaves',
    description: 'Seasonal fall colors',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop',
    category: 'nature',
  },
  {
    id: 8,
    title: 'Desert Dunes',
    description: 'Sandy landscape vista',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=600&fit=crop',
    category: 'landscape',
  },
];

// Initialize the gallery
function initGallery(): void {
  const gallery = document.getElementById('gallery');
  const filtersContainer = document.getElementById('filters');
  const searchInput = document.getElementById('searchInput') as HTMLInputElement;

  if (!gallery || !filtersContainer || !searchInput) {
    console.error('Required DOM elements not found');
    return;
  }

  let filteredData = [...galleryData];

  // Get unique categories
  const categories = ['all', ...new Set(galleryData.map((item) => item.category))];

  // Render filters
  function renderFilters(): void {
    filtersContainer.innerHTML = categories
      .map(
        (category) =>
          `<button class="filter-btn ${category === 'all' ? 'active' : ''}" data-category="${category}">
          ${category.charAt(0).toUpperCase() + category.slice(1)}
        </button>`
      )
      .join('');

    // Add filter click handlers
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', (e: Event) => {
        const target = e.target as HTMLButtonElement;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        target.classList.add('active');

        const selectedCategory = target.dataset.category;
        if (selectedCategory === 'all') {
          filteredData = [...galleryData];
        } else {
          filteredData = galleryData.filter((item) => item.category === selectedCategory);
        }
        renderGallery();
      });
    });
  }

  // Render gallery items
  function renderGallery(): void {
    gallery.innerHTML = filteredData
      .map(
        (item) =>
          `<div class="gallery-item" style="background-image: url('${item.image}')">
            <div class="gallery-item-content">
              <h3 class="gallery-item-title">${item.title}</h3>
              <p class="gallery-item-description">${item.description}</p>
              <button class="gallery-item-button">Save</button>
            </div>
          </div>`
      )
      .join('');
  }

  // Search functionality
  searchInput.addEventListener('input', (e: Event) => {
    const query = (e.target as HTMLInputElement).value.toLowerCase();
    filteredData = galleryData.filter((item) =>
      item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
    );
    renderGallery();
  });

  // Initial render
  renderFilters();
  renderGallery();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGallery);
} else {
  initGallery();
}
