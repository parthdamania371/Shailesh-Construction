// --- THE MASTER DATABASE ---
// --- THE MASTER DATABASE ---
// --- THE MASTER DATABASE ---
const properties = [
    // === ROYAL RESIDENCE ===
    { 
        id: 101, 
        project: "Royal Residence", 
        title: "Residence A - Flat 101", 
        type: "Ready to Sale",
        price: "$450,000", 
        bhk: "2 BHK", 
        sqft: "1,200 sq ft",
        loc: "Sector 45",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800" 
    },
    { 
        id: 102, 
        project: "Royal Residence", 
        title: "Sky View Penthouse", 
        type: "Ready to Sale",
        price: "$850,000", 
        bhk: "4 BHK", 
        sqft: "2,500 sq ft",
        loc: "Sector 45",
        img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
    },
    { 
        id: 103, 
        project: "Royal Residence", 
        title: "Residence B - Flat 302", 
        type: "Sold",
        price: "$420,000", 
        bhk: "2 BHK", 
        sqft: "1,150 sq ft",
        loc: "Sector 45",
        img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800"
    },

    // === ROYAL GARDEN ===
    { 
        id: 201, 
        project: "Royal Garden", 
        title: "Garden Block - Unit 01", 
        type: "Ready to Sale",
        price: "$390,000", 
        bhk: "2 BHK", 
        sqft: "1,100 sq ft",
        loc: "Greenway Blvd",
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
    },
    { 
        id: 202, 
        project: "Royal Garden", 
        title: "Luxury Villa V-12", 
        type: "Ready to Sale",
        price: "$1.2M", 
        bhk: "5 BHK", 
        sqft: "4,200 sq ft",
        loc: "Greenway Blvd",
        img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800"
    },
    { 
        id: 203, 
        project: "Royal Garden", 
        title: "Studio Apt S-4", 
        type: "For Rent",
        price: "$1,200/mo", 
        bhk: "1 BHK", 
        sqft: "650 sq ft",
        loc: "Greenway Blvd",
        img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
    },

    // === ROYAL BLISS ===
    { 
        id: 301, 
        project: "Royal Bliss", 
        title: "Sea Facing Flat 4A", 
        type: "Ready to Sale",
        price: "$750,000", 
        bhk: "3 BHK", 
        sqft: "2,100 sq ft",
        loc: "Marina Coast",
        img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
    },
    { 
        id: 302, 
        project: "Royal Bliss", 
        title: "Ocean View Studio", 
        type: "For Rent",
        price: "$2,500/mo", 
        bhk: "1 BHK", 
        sqft: "800 sq ft",
        loc: "Marina Coast",
        img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"
    },
    { 
        id: 303, 
        project: "Royal Bliss", 
        title: "The Marina Penthouse", 
        type: "Sold",
        price: "$2.5M", 
        bhk: "6 BHK", 
        sqft: "5,500 sq ft",
        loc: "Marina Coast",
        img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
    },

    // === ROYAL HARMONY ===
    { 
        id: 401, 
        project: "Royal Harmony", 
        title: "City View Apt 901", 
        type: "Ready to Sale",
        price: "$550,000", 
        bhk: "2 BHK", 
        sqft: "1,350 sq ft",
        loc: "Downtown Central",
        img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
    },
    { 
        id: 402, 
        project: "Royal Harmony", 
        title: "Executive Loft", 
        type: "For Rent",
        price: "$3,200/mo", 
        bhk: "2 BHK", 
        sqft: "1,500 sq ft",
        loc: "Downtown Central",
        img: "https://images.unsplash.com/photo-1536376074432-af7de120a1f4?w=800"
    },

    // === ROYAL PARK ===
    { 
        id: 501, 
        project: "Royal Park", 
        title: "Parkside Unit 101", 
        type: "Ready to Sale",
        price: "$415,000", 
        bhk: "2 BHK", 
        sqft: "1,180 sq ft",
        loc: "Parkside Hills",
        img: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800"
    },
    { 
        id: 502, 
        project: "Royal Park", 
        title: "Family Suite F-2", 
        type: "Sold",
        price: "$620,000", 
        bhk: "4 BHK", 
        sqft: "2,200 sq ft",
        loc: "Parkside Hills",
        img: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800"
    }
];

// ... rest of your initPage and renderProperties functions remain the same
function initPage() {
    const container = document.getElementById('property-list');
    const searchInput = document.getElementById('propertySearch');
    
    if (!container) return;

    // Identify which page we are on via data-attributes
    const targetProject = container.getAttribute('data-project');
    const pageStatus = container.getAttribute('data-page'); 

    let currentList = properties;

    // Filter by Building Folder
    if (targetProject && targetProject !== 'all') {
        currentList = currentList.filter(p => p.project === targetProject);
    }
    
    // Filter by Status (Sold/Rent/Sale)
    if (pageStatus && pageStatus !== 'all') {
        currentList = currentList.filter(p => p.type === pageStatus);
    }

    renderProperties(currentList, container);

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const searchResults = currentList.filter(p => 
                p.title.toLowerCase().includes(term) || 
                p.bhk.toLowerCase().includes(term)
            );
            renderProperties(searchResults, container);
        });
    }
}

function renderProperties(items, target) {
    if (items.length === 0) {
        target.innerHTML = `<p style="color:white; text-align:center; grid-column:1/-1; padding: 50px;">No units available in this category.</p>`;
        return;
    }

    target.innerHTML = items.map(p => `
        <div class="card">
            <div class="image-container">
                <img src="${p.img}" alt="${p.title}" class="card-img" loading="lazy">
                <span class="status-badge">${p.type}</span>
            </div>
            <div class="card-info">
                <h3>${p.title}</h3>
                <p class="location"><i class='bx bx-map'></i> ${p.loc}</p>
                <div class="specs-grid">
                    <div class="spec-item"><i class='bx bx-bed'></i> ${p.bhk}</div>
                    <div class="spec-item"><i class='bx bx-area'></i> ${p.sqft}</div>
                </div>
                <span class="price-tag">${p.price}</span>
                <a href="https://wa.me/918401788353?text=Interested in ${p.title}" class="whatsapp-btn">Inquire Now</a>
            </div>
        </div>
    `).join('');
}

window.addEventListener('DOMContentLoaded', initPage);

const themeToggle = document.getElementById('theme-toggle');

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});