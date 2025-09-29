// Sample vehicle data
let vehicles = [
    {
        id: 1,
        category: 'car',
        make: 'Toyota',
        model: 'Camry',
        year: 2018,
        price: 18500,
        mileage: 45000,
        condition: 'excellent',
        description: 'Well-maintained Toyota Camry with excellent fuel economy. Single owner, all service records available.',
        images: ['https://cars.usnews.com/static/images/Auto/izmo/i33960654/2018_toyota_camry_angularfront.jpg'],
        seller: {
            name: 'John Smith',
            phone: '(555) 123-4567',
            email: 'john@email.com'
        },
        specs: {
            engine: '2.5L 4-Cylinder',
            transmission: 'Automatic',
            drivetrain: 'FWD',
            fuelType: 'Gasoline',
            mpg: '28 city / 39 highway',
            color: 'Silver',
            doors: 4,
            seats: 5
        }
    },
    {
        id: 2,
        category: 'truck',
        make: 'Ford',
        model: 'F-150',
        year: 2019,
        price: 32000,
        mileage: 35000,
        condition: 'good',
        description: 'Powerful Ford F-150 perfect for work and play. Towing package included.',
        images: ['https://d2v1gjawtegg5z.cloudfront.net/posts/preview_images/000/015/499/original/2024_Ford_F-150.jpg?1725030127'],
        seller: {
            name: 'Mike Johnson',
            phone: '(555) 987-6543',
            email: 'mike@email.com'
        },
        specs: {
            engine: '3.5L V6 EcoBoost',
            transmission: '10-Speed Automatic',
            drivetrain: '4WD',
            fuelType: 'Gasoline',
            mpg: '20 city / 26 highway',
            color: 'Gray',
            doors: 4,
            seats: 6,
            towingCapacity: '11,500 lbs'
        }
    },
    {
        id: 3,
        category: 'motorcycle',
        make: 'Harley-Davidson',
        model: 'Street 750',
        year: 2020,
        price: 7500,
        mileage: 8000,
        condition: 'excellent',
        description: 'Beautiful Harley-Davidson Street 750. Perfect for city riding and weekend adventures.',
        images: ['https://fasterwheeler.com/product_images/webp/Street-750-2022_1.webp'],
        seller: {
            name: 'Sarah Wilson',
            phone: '(555) 456-7890',
            email: 'sarah@email.com'
        },
        specs: {
            engine: '749cc V-Twin',
            transmission: '6-Speed',
            fuelType: 'Gasoline',
            mpg: '50 combined',
            color: 'Black',
            weight: '489 lbs',
            seatHeight: '28.0 in'
        }
    },
    {
        id: 4,
        category: 'bicycle',
        make: 'Trek',
        model: 'Domane SL 5',
        year: 2021,
        price: 2200,
        mileage: 500,
        condition: 'excellent',
        description: 'High-performance road bike perfect for long rides. Carbon frame with Shimano 105 components.',
        images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3wWs5DkFwse_XP3hwnzsFFygTIMDQ_WQ5jQ&s'],
        seller: {
            name: 'David Brown',
            phone: '(555) 321-0987',
            email: 'david@email.com'
        },
        specs: {
            frame: 'Carbon Fiber',
            groupset: 'Shimano 105',
            wheels: '700c',
            weight: '18.5 lbs',
            color: 'Blue',
            size: '56cm'
        }
    },
    {
        id: 5,
        category: 'car',
        make: 'Honda',
        model: 'Civic',
        year: 2017,
        price: 16000,
        mileage: 52000,
        condition: 'good',
        description: 'Reliable Honda Civic with great gas mileage. Perfect first car or daily commuter.',
        images: ['https://parkers-images.bauersecure.com/wp-images/17214/cut-out/930x620/honda-civic-sportline-01.jpg'],
        seller: {
            name: 'Lisa Garcia',
            phone: '(555) 654-3210',
            email: 'lisa@email.com'
        },
        specs: {
            engine: '2.0L 4-Cylinder',
            transmission: 'CVT Automatic',
            drivetrain: 'FWD',
            fuelType: 'Gasoline',
            mpg: '32 city / 42 highway',
            color: 'White',
            doors: 4,
            seats: 5
        }
    },
    {
        id: 6,
        category: 'truck',
        make: 'Chevrolet',
        model: 'Silverado 1500',
        year: 2020,
        price: 35000,
        mileage: 28000,
        condition: 'excellent',
        description: 'Like-new Chevrolet Silverado with all the latest features. Crew cab with leather interior.',
        images: ['https://img.linemedia.com/img/s/pick-up-Chevrolet-SILVERADO---1758650281673972507_common--25092320580144635400.jpg'],
        seller: {
            name: 'Robert Taylor',
            phone: '(555) 789-0123',
            email: 'robert@email.com'
        },
        specs: {
            engine: '5.3L V8',
            transmission: '8-Speed Automatic',
            drivetrain: '4WD',
            fuelType: 'Gasoline',
            mpg: '16 city / 22 highway',
            color: 'Black',
            doors: 4,
            seats: 6,
            towingCapacity: '11,600 lbs'
        }
    },
    {
        id: 7,
        category: 'motorcycle',
        make: 'BMW',
        model: 'R1000',
        year: 2019,
        price: 18000,
        mileage: 13000,
        condition: 'excellent',
        description: 'High-performance motorcycle with a sleek design. Perfect for off-road adventures.',
        images: ['https://cdn.bigboytoyz.com/new-version/products/product/s1000rr-bmw-01.jpg'],
        seller: {
            name: 'Emily Davis',
            phone: '(555) 987-6543',
            email: 'emily@email.com'
        },
        specs: {
            engine: '998cc V-Twin',
            transmission: '6-Speed',
            fuelType: 'Gasoline',
            mpg: '50 combined',
            color: 'Black',
            weight: '489 lbs',
            seatHeight: '28.0 in'
        }
        },
        {
    id: 8,
    category: 'car',
    make: 'Honda',
    model: 'Accord',
    year: 2020,
    price: 25000,
    mileage: 20000,
    condition: 'excellent',
    description: 'Reliable Honda Accord with low mileage. Fully serviced and ready to go.',
    images: ['https://static.overfuel.com/photos/387/266888/d2a536c1b77f409da60b807d22f16c20.webp'],
    seller: {
        name: 'Samantha Davis',
        phone: '(555) 555-5555',
        email: 'samantha@email.com'
    },
    specs: {
        engine: '2.0L 4-Cylinder',
        transmission: 'CVT',
        drivetrain: 'FWD',
        fuelType: 'Gasoline',
        mpg: '29 city / 36 highway',
        color: 'White',
        doors: 4,
        seats: 5
    }
},

{
    id: 9,
    category: 'motorcycle',
    make: 'Harley-Davidson',
    model: 'Electra Glide',
    year: 2017,
    price: 15000,
    mileage: 50000,
    condition: 'good',
    description: 'Classic Harley-Davidson Electra Glide with touring package. Perfect for long rides.',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH4m17bAc1JgqxDJ9c0BdUUyVQ8aNuiZXNlg&s'],
    seller: {
        name: 'David Wilson',
        phone: '(555) 888-8888',
        email: 'david@email.com'
    },
    specs: {
        engine: '107ci V-Twin',
        transmission: '6-Speed',
        drivetrain: 'Belt',
        fuelType: 'Gasoline',
        mpg: '45',
        color: 'Black',
        seats: 2
    }
},

{
    id: 10,
    category: 'bicycle',
    make: 'Trek',
    model: 'Fuel EX',
    year: 2021,
    price: 800,
    mileage: 0,
    condition: 'new',
    description: 'High-performance Trek Fuel EX mountain bike with suspension. Perfect for off-road adventures.',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuDcB0bKPVXfSnYqYBr8M-bUFHm4QX654_uA&s'],
    seller: {
        name: 'Emily Thompson',
        phone: '(555) 999-9999',
        email: 'emily@email.com'
    },
    specs: {
        frame: 'Aluminum',
        suspension: 'Front and rear suspension',
        wheelSize: '29',
        drivetrain: 'Shimano 10-Speed',
        color: 'Red',
        seats: 1
    }
},
{
    id: 11,
    category: 'truck',
    make: 'Kenworth',
    model: 'T680',
    year: 2020,
    price: 150000,
    mileage: 50000,
    condition: 'good',
    description: 'High-performance Kenworth T680 semi-truck with advanced safety features and fuel efficiency. Perfect for long hauls.',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwn2xt7BqQQd2DT1jP4U6SIYzKiby2xFhFFg&s'],
    seller: {
        name: 'John Smith',
        phone: '(555) 123-4567',
        email: 'john@email.com'
    },
    specs: {
        engine: 'L9 500 hp',
        transmission: '13-Speed Automated',
        drivetrain: 'Diesel',
        fuelType: 'Diesel',
        mpg: '6',
        color: 'White',
        capacity: 80
    }
},

{
    id: 12,
    category: 'truck',
    make: 'Peterbilt',
    model: '570',
    year: 2019,
    price: 120000,
    mileage: 30000,
    condition: 'excellent',
    description: 'High-performance PeterBILT 570 semi-truck with advanced safety features and fuel efficiency. Perfect for long hauls.',
    images: ['https://cdn.powergo.ca/media/inventory/2024/16/31b3dedfdd50463f95320087883eecab_1024x768_webp/2019-peterbilt-579-0.webp'],
    seller: {
        name: 'Michael Johnson',
        phone: '(555) 456-7890',
        email: 'michael@email.com'
    },
    specs: {
        engine: 'PACCAR MX-13 550 hp',
        transmission: '12-Speed Automated',
        drivetrain: 'Diesel',
        fuelType: 'Diesel',
        mpg: '6',
        color: 'White',
        capacity: 80
    }
},
{
    id: 13,
    category: 'car',
    make: 'Porsche',
    model: '911 Turbo',
    year: 2020,
    price: 200000,
    mileage: 0,
    condition: 'new',
    description: 'High-performance Porsche 911 Turbo with all-wheel drive and advanced safety features. Perfect for racing.',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzFiCAOMlTLUUZxWCd49InOJUarPTTaDEdpQ&s'], 
    seller: {
        name: 'James Smith',
        phone: '(555) 123-4567',
        email: 'james@email.com'
    },
    specs: {
        engine: '3.0L Twin-Turbocharged Flat-6',
        transmission: '7-Speed Manual or PDK',
        drivetrain: 'All-Wheel Drive',
        fuelType: 'Gasoline',
        mpg: '20',
        color: 'Blue',
        seats: 2
    }
}
   
];

let filteredVehicles = [...vehicles];
let currentPage = 1;
const vehiclesPerPage = 6;


document.addEventListener('DOMContentLoaded', function() {
    populateFilterOptions();
    displayVehicles();
    setupEventListeners();
});


function setupEventListeners() {
    
    document.getElementById('sell-form').addEventListener('submit', handleSellFormSubmit);
    
    
    document.getElementById('sell-images').addEventListener('change', handleImageUpload);
    
    // Filter change events
    document.getElementById('filter-category').addEventListener('change', applyFilters);
    document.getElementById('filter-make').addEventListener('change', applyFilters);
    document.getElementById('filter-year').addEventListener('change', applyFilters);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


function toggleNav() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}


function populateFilterOptions() {
    const makeSelect = document.getElementById('filter-make');
    const yearSelect = document.getElementById('filter-year');
    
    // Get unique makes
    const makes = [...new Set(vehicles.map(v => v.make))].sort();
    makes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        option.textContent = make;
        makeSelect.appendChild(option);
    });
    
    
    const years = [...new Set(vehicles.map(v => v.year))].sort((a, b) => b - a);
    years.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    });
}

// Display vehicles
function displayVehicles() {
    const grid = document.getElementById('vehicle-grid');
    const startIndex = (currentPage - 1) * vehiclesPerPage;
    const endIndex = startIndex + vehiclesPerPage;
    const vehiclesToShow = filteredVehicles.slice(startIndex, endIndex);
    
    if (vehiclesToShow.length === 0) {
        grid.innerHTML = '<div class="no-results"><h3>No vehicles found</h3><p>Try adjusting your search criteria</p></div>';
        return;
    }
    
    grid.innerHTML = vehiclesToShow.map(vehicle => `
        <div class="vehicle-card" onclick="showVehicleDetails(${vehicle.id})">
            <div class="vehicle-image">
                ${vehicle.images && vehicle.images[0] ? 
                    `<img src="${vehicle.images[0]}" alt="${vehicle.make} ${vehicle.model}">` :
                    `<i class="fas fa-${getVehicleIcon(vehicle.category)}"></i>`
                }
            </div>
            <div class="vehicle-info">
                <div class="vehicle-title">${vehicle.year} ${vehicle.make} ${vehicle.model}</div>
                <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
                <div class="vehicle-details">
                    <span>${vehicle.mileage ? vehicle.mileage.toLocaleString() + ' miles' : 'N/A'}</span>
                    <span>${vehicle.condition}</span>
                </div>
                <div class="vehicle-description">${vehicle.description.substring(0, 100)}...</div>
            </div>
        </div>
    `).join('');
    
    displayPagination();
}

// Get vehicle icon based on category
function getVehicleIcon(category) {
    const icons = {
        car: 'car',
        truck: 'truck',
        motorcycle: 'motorcycle',
        bicycle: 'bicycle'
    };
    return icons[category] || 'car';
}

// Display pagination
function displayPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredVehicles.length / vehiclesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `<button onclick="changePage(${currentPage - 1})">Previous</button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `<button class="active">${i}</button>`;
        } else {
            paginationHTML += `<button onclick="changePage(${i})">${i}</button>`;
        }
    }
    
    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `<button onclick="changePage(${currentPage + 1})">Next</button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    currentPage = page;
    displayVehicles();
    document.getElementById('vehicles').scrollIntoView({ behavior: 'smooth' });
}

// Apply filters
function applyFilters() {
    const category = document.getElementById('filter-category').value;
    const make = document.getElementById('filter-make').value;
    const year = document.getElementById('filter-year').value;
    const minPrice = document.getElementById('filter-price-min').value;
    const maxPrice = document.getElementById('filter-price-max').value;
    const maxMileage = document.getElementById('filter-mileage').value;
    
    filteredVehicles = vehicles.filter(vehicle => {
        return (!category || vehicle.category === category) &&
               (!make || vehicle.make === make) &&
               (!year || vehicle.year == year) &&
               (!minPrice || vehicle.price >= parseInt(minPrice)) &&
               (!maxPrice || vehicle.price <= parseInt(maxPrice)) &&
               (!maxMileage || !vehicle.mileage || vehicle.mileage <= parseInt(maxMileage));
    });
    
    currentPage = 1;
    displayVehicles();
}

// Clear filters
function clearFilters() {
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-make').value = '';
    document.getElementById('filter-year').value = '';
    document.getElementById('filter-price-min').value = '';
    document.getElementById('filter-price-max').value = '';
    document.getElementById('filter-mileage').value = '';
    
    filteredVehicles = [...vehicles];
    currentPage = 1;
    displayVehicles();
}

 
function filterByCategory(category) {
    document.getElementById('filter-category').value = category;
    applyFilters();
    document.getElementById('vehicles').scrollIntoView({ behavior: 'smooth' });
}

// Perform search
function performSearch() {
    const category = document.getElementById('hero-category').value;
    const searchTerm = document.getElementById('hero-search').value.toLowerCase();
    
    filteredVehicles = vehicles.filter(vehicle => {
        const matchesCategory = !category || vehicle.category === category;
        const matchesSearch = !searchTerm || 
            vehicle.make.toLowerCase().includes(searchTerm) ||
            vehicle.model.toLowerCase().includes(searchTerm) ||
            vehicle.description.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesSearch;
    });
    
    // Update filter form
    if (category) {
        document.getElementById('filter-category').value = category;
    }
    
    currentPage = 1;
    displayVehicles();
    document.getElementById('vehicles').scrollIntoView({ behavior: 'smooth' });
}

// Show vehicle details in modal
function showVehicleDetails(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="vehicle-gallery">
            <img src="${vehicle.images[0] || 'https://via.placeholder.com/400x300/333/fff?text=' + vehicle.make + '+' + vehicle.model}" 
                 alt="${vehicle.make} ${vehicle.model}" class="main-image" id="main-image">
            <div class="thumbnail-grid">
                ${vehicle.images.slice(0, 4).map((img, index) => `
                    <img src="${img}" alt="Image ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                         onclick="changeMainImage('${img}', this)">
                `).join('')}
            </div>
        </div>
        
        <div class="vehicle-header">
            <h2>${vehicle.year} ${vehicle.make} ${vehicle.model}</h2>
            <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
        </div>
        
        <div class="vehicle-description">
            <p>${vehicle.description}</p>
        </div>
        
        <div class="vehicle-specs">
            <div class="spec-group">
                <h3>Vehicle Details</h3>
                <div class="spec-item">
                    <span>Year:</span>
                    <span>${vehicle.year}</span>
                </div>
                <div class="spec-item">
                    <span>Make:</span>
                    <span>${vehicle.make}</span>
                </div>
                <div class="spec-item">
                    <span>Model:</span>
                    <span>${vehicle.model}</span>
                </div>
                <div class="spec-item">
                    <span>Mileage:</span>
                    <span>${vehicle.mileage ? vehicle.mileage.toLocaleString() + ' miles' : 'N/A'}</span>
                </div>
                <div class="spec-item">
                    <span>Condition:</span>
                    <span>${vehicle.condition}</span>
                </div>
            </div>
            
            <div class="spec-group">
                <h3>Specifications</h3>
                ${Object.entries(vehicle.specs || {}).map(([key, value]) => `
                    <div class="spec-item">
                        <span>${key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                        <span>${value}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="contact-seller">
            <h3>Contact Seller</h3>
            <div class="contact-info">
                <div>
                    <strong>Name:</strong> ${vehicle.seller.name}<br>
                    <strong>Phone:</strong> ${vehicle.seller.phone}<br>
                    <strong>Email:</strong> ${vehicle.seller.email}
                </div>
            </div>
            <button class="contact-btn" onclick="contactSeller('${vehicle.seller.phone}')">
                <i class="fas fa-phone"></i> Call Seller
            </button>
            <button class="contact-btn" onclick="emailSeller('${vehicle.seller.email}', '${vehicle.year} ${vehicle.make} ${vehicle.model}')">
                <i class="fas fa-envelope"></i> Email Seller
            </button>
        </div>
    `;
    
    document.getElementById('vehicle-modal').style.display = 'block';
}

// Change main image in gallery
function changeMainImage(src, thumbnail) {
    document.getElementById('main-image').src = src;
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('vehicle-modal').style.display = 'none';
}

// Contact seller functions
function contactSeller(phone) {
    window.location.href = `tel:${phone}`;
}

function emailSeller(email, subject) {
    window.location.href = `mailto:${email}?subject=Interested in ${subject}`;
}

// Handle sell form submission
function handleSellFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        category: document.getElementById('sell-category').value,
        make: document.getElementById('sell-make').value,
        model: document.getElementById('sell-model').value,
        year: parseInt(document.getElementById('sell-year').value),
        price: parseInt(document.getElementById('sell-price').value),
        mileage: parseInt(document.getElementById('sell-mileage').value) || null,
        condition: document.getElementById('sell-condition').value,
        description: document.getElementById('sell-description').value,
        seller: {
            name: document.getElementById('sell-name').value,
            phone: document.getElementById('sell-phone').value,
            email: document.getElementById('sell-email').value
        }
    };
    
    // Get uploaded images
    const imageFiles = document.getElementById('sell-images').files;
    const images = [];
    
    // In a real application, you would upload these images to a server
    // For this demo, we'll use placeholder images
    for (let i = 0; i < imageFiles.length; i++) {
        images.push(`https://via.placeholder.com/400x300/333/fff?text=${formData.make}+${formData.model}`);
    }
    
    // Create new vehicle object
    const newVehicle = {
        id: vehicles.length + 1,
        ...formData,
        images: images.length > 0 ? images : [`https://via.placeholder.com/400x300/333/fff?text=${formData.make}+${formData.model}`],
        specs: generateSpecs(formData.category)
    };
    
    // Add to vehicles array
    vehicles.unshift(newVehicle);
    filteredVehicles = [...vehicles];
    
    // Show success message
    showSuccessMessage('Your vehicle has been listed successfully!');
    
    // Reset form
    document.getElementById('sell-form').reset();
    document.getElementById('image-preview').innerHTML = '';
    
    // Refresh display
    displayVehicles();
    
    // Scroll to vehicles section
    setTimeout(() => {
        document.getElementById('vehicles').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
}

// Generate basic specs based on category
function generateSpecs(category) {
    const specs = {};
    
    switch (category) {
        case 'car':
            specs.doors = 4;
            specs.seats = 5;
            specs.drivetrain = 'FWD';
            specs.fuelType = 'Gasoline';
            break;
        case 'truck':
            specs.doors = 4;
            specs.seats = 6;
            specs.drivetrain = '4WD';
            specs.fuelType = 'Gasoline';
            break;
        case 'motorcycle':
            specs.fuelType = 'Gasoline';
            specs.weight = 'N/A';
            break;
        case 'bicycle':
            specs.frame = 'Aluminum';
            specs.weight = 'N/A';
            break;
    }
    
    return specs;
}

// Handle image upload preview
function handleImageUpload(e) {
    const files = e.target.files;
    const preview = document.getElementById('image-preview');
    preview.innerHTML = '';
    
    for (let i = 0; i < files.length && i < 6; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            preview.appendChild(img);
        };
        
        reader.readAsDataURL(file);
    }
}

// Show success message
function showSuccessMessage(message) {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.textContent = message;
    
    // Insert after sell form
    const sellForm = document.getElementById('sell-form');
    sellForm.parentNode.insertBefore(successDiv, sellForm);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Handle contact form submission
function submitContactForm(e) {
    e.preventDefault();
    showSuccessMessage('Thank you for your message! We\'ll get back to you soon.');
    e.target.reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('vehicle-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Handle keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('vehicle-modal');
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Lazy loading for images 
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}


document.addEventListener('DOMContentLoaded', lazyLoadImages);
