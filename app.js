// Perth Accessible Parking App

// Mock parking locations (in a real app, this would come from an API)
const parkingLocations = [
    {
        id: 1,
        name: "Perth Cultural Centre",
        address: "James Street, Northbridge",
        lat: -31.9505,
        lng: 115.8605,
        type: "acrod",
        spaces: 8,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "24/7",
        cost: "$3.50/hour"
    },
    {
        id: 2,
        name: "Elizabeth Quay",
        address: "The Esplanade, Perth",
        lat: -31.9570,
        lng: 115.8590,
        type: "reserved",
        spaces: 12,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "24/7",
        cost: "$4.00/hour"
    },
    {
        id: 3,
        name: "Kings Park",
        address: "Fraser Avenue, West Perth",
        lat: -31.9608,
        lng: 115.8333,
        type: "acrod",
        spaces: 15,
        free: true,
        facilities: {
            wheelchair: true,
            elevator: false,
            toilet: true
        },
        hours: "24/7",
        cost: "Free"
    },
    {
        id: 4,
        name: "Perth Concert Hall",
        address: "St Georges Terrace, Perth",
        lat: -31.9539,
        lng: 115.8595,
        type: "reserved",
        spaces: 6,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "8am - 10pm",
        cost: "$3.00/hour"
    },
    {
        id: 5,
        name: "Perth Train Station",
        address: "Wellington Street, Perth",
        lat: -31.9527,
        lng: 115.8604,
        type: "acrod",
        spaces: 10,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "24/7",
        cost: "$2.50/hour"
    },
    {
        id: 6,
        name: "Northbridge Piazza",
        address: "Lake Street, Northbridge",
        lat: -31.9475,
        lng: 115.8570,
        type: "wide",
        spaces: 5,
        free: true,
        facilities: {
            wheelchair: true,
            elevator: false,
            toilet: false
        },
        hours: "24/7",
        cost: "Free"
    },
    {
        id: 7,
        name: "Perth Arena",
        address: "Wellington Street, Perth",
        lat: -31.9472,
        lng: 115.8604,
        type: "acrod",
        spaces: 20,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "Event days only",
        cost: "$5.00/hour"
    },
    {
        id: 8,
        name: "WACA Ground",
        address: "Nelson Crescent, East Perth",
        lat: -31.9595,
        lng: 115.8791,
        type: "reserved",
        spaces: 18,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "Match days only",
        cost: "$10.00/day"
    },
    {
        id: 9,
        name: "Langley Park",
        address: "The Esplanade, Perth",
        lat: -31.9640,
        lng: 115.8670,
        type: "acrod",
        spaces: 8,
        free: true,
        facilities: {
            wheelchair: true,
            elevator: false,
            toilet: true
        },
        hours: "24/7",
        cost: "Free"
    },
    {
        id: 10,
        name: "Perth City Library",
        address: "Hay Street, Perth",
        lat: -31.9528,
        lng: 115.8589,
        type: "wide",
        spaces: 4,
        free: false,
        facilities: {
            wheelchair: true,
            elevator: true,
            toilet: true
        },
        hours: "Mon-Fri 9am-6pm",
        cost: "$2.00/hour"
    }
];

// App State
let map;
let markers = [];
let userLocation = null;
let filteredLocations = [...parkingLocations];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    renderLocationList();
    setupEventListeners();
    hideLoading();
});

// Initialize Mapbox map
function initMap() {
    // Note: In production, use your own Mapbox token
    // For now, using a public demo token (replace with your own)
    mapboxgl.accessToken = 'pk.eyJ1IjoiZXhhbXBsZXVzZXIiLCJhIjoiY2tjdGZtMDAwMDAwMDJ5cGVibXpkaHl1bCJ9.example';
    
    // If Mapbox token is not available, create a simple fallback
    if (!mapboxgl.accessToken || mapboxgl.accessToken.includes('example')) {
        createFallbackMap();
        return;
    }
    
    map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [115.8605, -31.9505], // Perth CBD
        zoom: 13
    });

    map.on('load', () => {
        addMarkersToMap();
    });

    map.addControl(new mapboxgl.NavigationControl());
}

// Fallback map for when Mapbox is not available
function createFallbackMap() {
    const mapContainer = document.getElementById('map');
    mapContainer.innerHTML = `
        <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; flex-direction: column; color: white; padding: 2rem; text-align: center;">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 1rem;">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Interactive Map</h3>
            <p style="opacity: 0.9; max-width: 400px;">Map visualization available in full version. Browse parking locations in the list below.</p>
        </div>
    `;
}

// Add markers to map
function addMarkersToMap() {
    if (!map) return;
    
    // Clear existing markers
    markers.forEach(marker => marker.remove());
    markers = [];

    // Add new markers
    filteredLocations.forEach(location => {
        const el = document.createElement('div');
        el.className = 'marker';
        el.style.cssText = `
            width: 30px;
            height: 30px;
            background-color: ${location.free ? '#00C48C' : '#0066CC'};
            border: 3px solid white;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        `;

        const marker = new mapboxgl.Marker(el)
            .setLngLat([location.lng, location.lat])
            .addTo(map);

        el.addEventListener('click', () => {
            showLocationDetail(location);
        });

        markers.push(marker);
    });
}

// Calculate distance between two points
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance;
}

// Render location list
function renderLocationList() {
    const locationItems = document.getElementById('locationItems');
    const resultCount = document.getElementById('resultCount');
    
    if (filteredLocations.length === 0) {
        locationItems.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: var(--text-light);">
                <p>No parking locations match your filters.</p>
            </div>
        `;
        resultCount.textContent = '0 locations';
        return;
    }

    // Sort by distance if user location is available
    let sortedLocations = [...filteredLocations];
    if (userLocation) {
        sortedLocations.sort((a, b) => {
            const distA = calculateDistance(userLocation.lat, userLocation.lng, a.lat, a.lng);
            const distB = calculateDistance(userLocation.lat, userLocation.lng, b.lat, b.lng);
            return distA - distB;
        });
    }

    locationItems.innerHTML = sortedLocations.map(location => {
        let distanceText = '';
        if (userLocation) {
            const distance = calculateDistance(userLocation.lat, userLocation.lng, location.lat, location.lng);
            distanceText = `<span class="location-distance">${distance.toFixed(1)} km</span>`;
        }

        const typeLabel = location.type === 'acrod' ? 'ACROD' : 
                         location.type === 'reserved' ? 'Reserved' : 'Wide Bay';

        return `
            <div class="location-card" data-id="${location.id}">
                <div class="location-header">
                    <div>
                        <div class="location-name">${location.name}</div>
                        <div class="location-address">${location.address}</div>
                    </div>
                    ${distanceText}
                </div>
                <div class="location-features">
                    <span class="feature-badge primary">${typeLabel}</span>
                    <span class="feature-badge">${location.spaces} spaces</span>
                    ${location.free ? '<span class="feature-badge success">Free</span>' : ''}
                </div>
                <div class="location-info">
                    <span class="info-item">💰 ${location.cost}</span>
                    <span class="info-item">🕒 ${location.hours}</span>
                </div>
            </div>
        `;
    }).join('');

    resultCount.textContent = `${filteredLocations.length} location${filteredLocations.length !== 1 ? 's' : ''}`;

    // Add click handlers
    document.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            const location = parkingLocations.find(loc => loc.id === id);
            if (location) {
                showLocationDetail(location);
            }
        });
    });
}

// Show location detail modal
function showLocationDetail(location) {
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');

    const typeLabel = location.type === 'acrod' ? 'ACROD Parking Bay' : 
                     location.type === 'reserved' ? 'Reserved Accessible Space' : 'Wide Parking Bay';

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${location.name}</h2>
            <p class="modal-subtitle">${location.address}</p>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <h3>Parking Details</h3>
                <div class="modal-features">
                    <div class="modal-feature">
                        <div class="modal-feature-icon">🅿️</div>
                        <div>
                            <div class="modal-feature-text">${typeLabel}</div>
                        </div>
                    </div>
                    <div class="modal-feature">
                        <div class="modal-feature-icon">📊</div>
                        <div>
                            <div class="modal-feature-text">${location.spaces} Spaces</div>
                        </div>
                    </div>
                    <div class="modal-feature">
                        <div class="modal-feature-icon">💰</div>
                        <div>
                            <div class="modal-feature-text">${location.cost}</div>
                        </div>
                    </div>
                    <div class="modal-feature">
                        <div class="modal-feature-icon">🕒</div>
                        <div>
                            <div class="modal-feature-text">${location.hours}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-section">
                <h3>Facilities</h3>
                <div class="modal-features">
                    ${location.facilities.wheelchair ? `
                        <div class="modal-feature">
                            <div class="modal-feature-icon">♿</div>
                            <div class="modal-feature-text">Wheelchair Access</div>
                        </div>
                    ` : ''}
                    ${location.facilities.elevator ? `
                        <div class="modal-feature">
                            <div class="modal-feature-icon">🛗</div>
                            <div class="modal-feature-text">Elevator Available</div>
                        </div>
                    ` : ''}
                    ${location.facilities.toilet ? `
                        <div class="modal-feature">
                            <div class="modal-feature-icon">🚻</div>
                            <div class="modal-feature-text">Accessible Toilets</div>
                        </div>
                    ` : ''}
                </div>
            </div>
            <button class="btn-directions" onclick="getDirections(${location.lat}, ${location.lng})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2l9 20-9-7-9 7 9-20z"/>
                </svg>
                Get Directions
            </button>
        </div>
    `;

    modal.classList.add('active');
}

// Get directions
function getDirections(lat, lng) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
}

// Setup event listeners
function setupEventListeners() {
    // Filter toggle
    const filterToggle = document.getElementById('filterToggle');
    const filterPanel = document.getElementById('filterPanel');
    const applyFilters = document.getElementById('applyFilters');

    filterToggle.addEventListener('click', () => {
        filterPanel.classList.toggle('active');
    });

    applyFilters.addEventListener('click', () => {
        applyFiltersHandler();
        filterPanel.classList.remove('active');
    });

    // Click outside to close filter
    filterPanel.addEventListener('click', (e) => {
        if (e.target === filterPanel) {
            filterPanel.classList.remove('active');
        }
    });

    // Modal close
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('detailModal');

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // Location button
    const locationBtn = document.getElementById('locationBtn');
    locationBtn.addEventListener('click', getUserLocation);
}

// Apply filters
function applyFiltersHandler() {
    const filterACROD = document.getElementById('filterACROD').checked;
    const filterReserved = document.getElementById('filterReserved').checked;
    const filterWide = document.getElementById('filterWide').checked;
    const filterWheelchair = document.getElementById('filterWheelchair').checked;
    const filterElevator = document.getElementById('filterElevator').checked;
    const filterToilet = document.getElementById('filterToilet').checked;
    const filterFree = document.getElementById('filterFree').checked;
    const filterPaid = document.getElementById('filterPaid').checked;

    filteredLocations = parkingLocations.filter(location => {
        // Type filter
        const typeMatch = (filterACROD && location.type === 'acrod') ||
                         (filterReserved && location.type === 'reserved') ||
                         (filterWide && location.type === 'wide');
        
        if (!typeMatch && (filterACROD || filterReserved || filterWide)) {
            return false;
        }

        // Facilities filter
        if (filterWheelchair && !location.facilities.wheelchair) return false;
        if (filterElevator && !location.facilities.elevator) return false;
        if (filterToilet && !location.facilities.toilet) return false;

        // Cost filter
        if (filterFree && !filterPaid && !location.free) return false;
        if (filterPaid && !filterFree && location.free) return false;

        return true;
    });

    renderLocationList();
    if (map) addMarkersToMap();
}

// Handle search
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (!query) {
        filteredLocations = [...parkingLocations];
    } else {
        filteredLocations = parkingLocations.filter(location => 
            location.name.toLowerCase().includes(query) ||
            location.address.toLowerCase().includes(query)
        );
    }

    renderLocationList();
    if (map) addMarkersToMap();
}

// Get user location
function getUserLocation() {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser');
        return;
    }

    const locationBtn = document.getElementById('locationBtn');
    locationBtn.disabled = true;
    locationBtn.innerHTML = `
        <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
        </svg>
    `;

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            // Center map on user location
            if (map) {
                map.flyTo({
                    center: [userLocation.lng, userLocation.lat],
                    zoom: 14
                });

                // Add user location marker
                new mapboxgl.Marker({ color: '#FF6B35' })
                    .setLngLat([userLocation.lng, userLocation.lat])
                    .addTo(map);
            }

            renderLocationList();
            locationBtn.disabled = false;
            locationBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="10" cy="10" r="3"/>
                    <path d="M10 1V4M10 16V19M1 10H4M16 10H19"/>
                </svg>
            `;
        },
        (error) => {
            alert('Unable to get your location');
            locationBtn.disabled = false;
            locationBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="10" cy="10" r="3"/>
                    <path d="M10 1V4M10 16V19M1 10H4M16 10H19"/>
                </svg>
            `;
        }
    );
}

// Hide loading
function hideLoading() {
    setTimeout(() => {
        const loading = document.getElementById('loading');
        loading.classList.add('hidden');
    }, 1000);
}
