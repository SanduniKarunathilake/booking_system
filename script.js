const eventsData = [
    {
        id: 1,
        title: "IT Workshop 2025",
        type: "IT Workshop",
        date: "2025-11-28",
        location: "NIBM, Galle",
        icon: "💻",
        attendees: 245,
        price: 750,
        popularity: "trending"
    },
    {
        id: 2,
        title: "Business Management Workshop",
        type: "Business Management",
        date: "2025-12-05",
        location: "NIBM, Galle",
        icon: "📊",
        attendees: 89,
        price: 650,
        popularity: "popular"
    },
    {
        id: 3,
        title: "Student Club Annual Meeting",
        type: "Student Club",
        date: "2025-12-12",
        location: "NIBM, Galle",
        icon: "🎓",
        attendees: 512,
        price: 500,
        popularity: "trending"
    },
    {
        id: 4,
        title: "Advanced IT Techniques",
        type: "IT Workshop",
        date: "2025-12-15",
        location: "NIBM, Galle",
        icon: "🔧",
        attendees: 156,
        price: 800,
        popularity: "new"
    },
    {
        id: 5,
        title: "Leadership Skills Development",
        type: "Business Management",
        date: "2025-12-20",
        location: "NIBM, Galle",
        icon: "👔",
        attendees: 334,
        price: 700,
        popularity: "popular"
    },
    {
        id: 6,
        title: "Student Networking Event",
        type: "Student Club",
        date: "2025-12-25",
        location: "NIBM, Galle",
        icon: "🤝",
        attendees: 78,
        price: 400,
        popularity: "new"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeEventsGrid();
    initializeFilters();
    initializeNotifications();
    initializeInteractions();
});

function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const pageName = item.getAttribute('data-page');
            
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.style.display = 'none');
            
            const selectedPage = document.getElementById(pageName);
            if (selectedPage) {
                selectedPage.style.display = 'block';
                updatePageHeader(pageName);
            }
        });
    });
}

function updatePageHeader(pageName) {
    const headerLeft = document.querySelector('.header-left');
    const titles = {
        overview: { title: 'Dashboard', subtitle: 'Welcome to EventHub' },
        browse: { title: 'Browse Events', subtitle: 'Discover and manage all your events' },
        details: { title: 'Event Details', subtitle: 'Tech Conference 2025' },
        insights: { title: 'Attendee Insights', subtitle: 'Analyze your attendees' }
    };
    
    const titleData = titles[pageName] || titles.overview;
    headerLeft.innerHTML = `
        <h2 class="page-title">${titleData.title}</h2>
        <p class="page-subtitle">${titleData.subtitle}</p>
    `;
}

function initializeEventsGrid() {
    renderEventsGrid(eventsData);
}

function renderEventsGrid(events) {
    const grid = document.getElementById('events-grid');
    
    if (events.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--gray);">No events found. Try adjusting your filters.</p>';
        return;
    }
    
    grid.innerHTML = events.map(event => `
        <div class="event-card">
            <div class="event-card-image">${event.icon}</div>
            <div class="event-card-content">
                <h3 class="event-card-title">${event.title}</h3>
                <div class="event-card-meta">
                    <span>📅 ${formatDate(event.date)}</span>
                    <span>📍 ${event.location}</span>
                    <span class="badge" style="display: inline-block; background: rgba(99, 102, 241, 0.1); color: var(--primary); padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem; text-transform: capitalize;">${event.type}</span>
                </div>
                <div class="event-card-stats">
                    <span>👥 ${event.attendees} attendees</span>
                    <span>💵 Rs. ${event.price}</span>
                </div>
                <div class="event-card-footer">
                    <button class="btn btn-secondary btn-sm" onclick="viewEventDetails(${event.id})">View</button>
                    <button class="btn btn-primary btn-sm">Register</button>
                </div>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
}

function viewEventDetails(eventId) {
    const detailsNav = document.querySelector('[data-page="details"]');
    detailsNav.click();
}

function initializeFilters() {
    const typeFilter = document.getElementById('type-filter');
    const dateFilter = document.getElementById('date-filter');
    const locationFilter = document.getElementById('location-filter');
    
    [typeFilter, dateFilter, locationFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function applyFilters() {
    const typeFilter = document.getElementById('type-filter')?.value || '';
    const dateFilter = document.getElementById('date-filter')?.value || '';
    const locationFilter = document.getElementById('location-filter')?.value || '';
    
    let filtered = eventsData;
    
    if (typeFilter) {
        filtered = filtered.filter(event => event.type === typeFilter);
    }
    
    if (dateFilter) {
        const today = new Date();
        filtered = filtered.filter(event => {
            const eventDate = new Date(event.date);
            if (dateFilter === 'upcoming') return eventDate > today;
            if (dateFilter === 'this-month') {
                return eventDate.getMonth() === today.getMonth() && 
                       eventDate.getFullYear() === today.getFullYear();
            }
            if (dateFilter === 'next-month') {
                const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
                return eventDate.getMonth() === nextMonth.getMonth() && 
                       eventDate.getFullYear() === nextMonth.getFullYear();
            }
            return true;
        });
    }
    
    renderEventsGrid(filtered);
}

function initializeNotifications() {
    const closeButtons = document.querySelectorAll('.notification-close');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const notification = e.target.closest('.notification-card');
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        });
    });
}

// Add slideOut animation
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function initializeInteractions() {
    const toggleViewBtn = document.getElementById('toggle-view');
    if (toggleViewBtn) {
        toggleViewBtn.addEventListener('click', () => {
            const isListView = toggleViewBtn.textContent.includes('List');
            if (isListView) {
                toggleViewBtn.textContent = '🔲 Grid View';
            } else {
                toggleViewBtn.textContent = '📋 List View';
            }
        });
    }
    
    const sortBtns = document.querySelectorAll('.sort-btn');
    sortBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            sortBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
    
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = eventsData.filter(event =>
                event.title.toLowerCase().includes(query) ||
                event.location.toLowerCase().includes(query)
            );
            
            const browsePage = document.getElementById('browse');
            if (browsePage && browsePage.style.display !== 'none') {
                renderEventsGrid(filtered);
            }
        });
    }
    
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            alert('You have 3 new notifications');
        });
    }
}

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add hover effects to interactive elements
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

console.log('EventHub Dashboard Loaded Successfully! 🎉');
console.log('Available pages: Overview, Browse Events, Event Details, Attendee Insights');
