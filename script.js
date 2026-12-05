        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        taupe: '#8A7368',
                        'taupe-dark': '#6E5A50',
                        caramel: '#D8B48F',
                        oat: '#CEC5BA',
                        'lavender-mist': '#D4BBE5',
                        'lavender-vivid': '#AF88CE',
                        cream: '#FAF8F6'
                    },
                    fontFamily: {
                        serif: ['"Playfair Display"', 'Georgia', 'serif'],
                        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                    }
                }
            }
        }

// Base de datos de productos artesanales de Dulce Amor
const productsData = [
    {
        id: 1,
        name: "Pie de Limón con Frambuesas Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "500g • 1 a 2 porciones",
        shortDesc: "Masa de repostería horneada, rellena de leche condensada y abundantes frambuesas frescas, coronada con una suave capa de merengue.",
        fullDesc: "Delicada masa de repostería, rellena de leche condensada y abundantes frambuesas frescas, coronada con una suave capa de merengue. Una combinación equilibrada de dulzura y acidez.",
        ingredients: ["Harina", "Azúcar flor", "Mantequilla", "Huevos", "Leche Condensada", "Frambuesas", "Merengue "],
        allergens: "Contiene gluten, huevo y lácteos.",
        badge: "Más Vendido",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRna0F5tPeCnKPXdsosZbVOksbXG7hNbTJG6-4U0ZgD2MuIOkThT3c_7vur&s=10"
    },
    {
        id: 2,
        name: "Pie de limón individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "1.8 kg • 14 porciones",
        shortDesc: "Masa de repostería delicadamente horneada, con cremoso relleno de limón y una suave cubierta de merengue.",
        fullDesc: "Nuestra versión clásica del pie de limón. Elaborado con una delicada masa de repostería, relleno de una cremosa preparación de limón fresco y leche condensada, coronado con merengue suavemente dorado.",
        ingredients: ["Harina", "Azúcar flor", "Mantequilla", "Huevos", "Leche Condensada", "Merengue "],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Especialidad",
        image: "https://i.pinimg.com/736x/7d/3d/4d/7d3d4d9c44bcf8b100943208f3a85dae.jpg"
    },
    {
        id: 3,
        name: "Kuchen de Miga individual ",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "1.4 kg • 10 a 12 porciones",
        shortDesc: "Suave masa horneada con un delicado relleno de crema pastelera con berries y una cubierta crocante de migas dulces.",
        fullDesc: "Una delicada combinación de suave crema pastelera y berries seleccionados, sobre una fina base de masa de repostería y cubierta con migas dulces horneadas hasta alcanzar un dorado perfecto.",
        ingredients: ["Harina", "Mantequilla", "Azúcar", " Huevo", "crema pastelera", "berries de temporada"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Artesanal",
        image: "https://tofuu.getjusto.com/orioneat-local/resized2/GSDH8LYQTWmY7mwgA-1024-x.webp"
    },
    {
        id: 4,
        name: "Kuchen de nuez individual",
        category: "Pies & Kuchen",
        price: 3300,
        weight: "1.7 kg • 14 porciones",
        shortDesc: "Masa de repostería delicada con un cremoso relleno de leche condensada y nueces.",
        fullDesc: "Delicada masa de repostería elaborada con mantequilla y azúcar flor, rellena de una exquisita preparación de leche condensada y nueces, que combina una textura suave con un toque crocante.",
        ingredients: ["Harina", "Mantequilla", "Azúcar flor", "Nueces ", "Leche Condensada"],
        allergens: "Contiene gluten, lácteos y frutos secos (nueces).",
        badge: "Premium",
        image: "https://cloudfront-us-east-1.images.arcpublishing.com/copesa/O2PR2TDBAZAN5O243OR6WSOB34.jpg"
    },
    {
        id: 5,
        name: "Kuchen Sureño Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "850 g • Pieza entera",
        shortDesc: "Suave masa de repostería con un cremoso relleno de yogur natural, leche condensada y frambuesas.",
        fullDesc: "Tradicional kuchen sureño, elaborado sobre una delicada masa de repostería y relleno con una cremosa mezcla de yogur natural, leche condensada y frambuesas, logrando un equilibrio entre dulzura y frescura.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar", "Huevo", "Yogur natural", "Leche condensada", "Frambuesas"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Masa Madre",
        image: "https://www.midiariodecocina.com/wp-content/uploads/2024/10/Kuchen-suren%CC%83o02.jpg"
    },
    {
        id: 6,
        name: "Kuchen de Manzana Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "750 g • Pieza entera",
        shortDesc: "Delicada masa de repostería con un suave relleno de manzanas y una dulce cubierta horneada.",
        fullDesc: "Tradicional kuchen de manzana, elaborado sobre una delicada masa de repostería, relleno de manzanas seleccionadas y una suave preparación cremosa, horneado hasta conseguir un dorado perfecto.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar", "Huevo", "Manzanas"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Artesanal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8jRkajgvDxzaf5uqACnGxMhS2uXnkovJjIx1ZyXeqyZ-NPe60LnSnZXM&s=10"
    },
    {
        id: 7,
        name: "Focaccia de queso , tomate & cebolla morada",
        category: "Panadería Artesanal",
        price: 3000,
        weight: "650 g • Porción familiar",
        shortDesc: "Masa de alta hidratación con aceite de oliva extra virgen, tomate cherry, queso, cebolla morada y oregano.",
        fullDesc: "Masa artesanal de alta hidratación, elaborada con aceite de oliva extra virgen y horneada con tomates cherry, queso, cebolla morada y un toque de orégano, logrando una combinación de sabores mediterráneos.",
        ingredients: ["Harina de trigo", "Agua", "Aceite de oliva extra virgen", "Tomate cherry", "Queso", "Cebolla morada", "Orégano"],
        allergens: "Contiene gluten y lácteos.",
        badge: "Italiano Clásico",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr6Uqvfus43LD3OPzt6QJsTWf3u3agPp4e1Wcgm6kpgt8H7wjWvLl4rZA&s=10"
    },
    {
        id: 8,
        name: "Hogaza de masa madre",
        category: "Panadería Artesanal",
        price: 3000,
        weight: "110 g • Unidad",
        shortDesc: "Pan artesanal de masa madre, con una mezcla de semillas que aporta textura y sabor.",
        fullDesc: "Hogaza artesanal de fermentación natural, elaborada con masa madre y enriquecida con semillas de linaza y otras variedades, que aportan un toque crujiente y un sabor rústico.",
        ingredients: ["Harina de trigo", "Masa madre natural", "Agua filtrada", "Semillas de linaza", "Mezcla de semillas", "Sal de mar"],
        allergens: "Contiene gluten. Puede contener trazas de otros alérgenos dependiendo de la mezcla de semillas..",
        badge: "Masa madre",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxqKMim4K7EGtQVDZAg4BML-6J0pSSt8EdGwAcw1G82X5GNDBheBfImqU&s=10"
    },
    {
        id: 9,
        name: "Pan de masa madre integral con semillas",
        category: "Panadería Artesanal",
        price: 3500,
        weight: "160 g • Unidad",
        shortDesc: "Pan artesanal de masa madre integral, enriquecido con semillas y avena para una textura rústica y nutritiva.",
        fullDesc: "Hogaza artesanal de fermentación natural, elaborada con harina integral y masa madre, enriquecida con semillas de maravilla, zapallo y linaza, además de avena, que aportan textura, sabor y un toque crujiente.",
        ingredients: ["Harina integral de trigo", "Masa madre natural", "Agua filtrada", "Semillas de maravilla", "Semillas de zapallo", "Semillas de linaza", "Avena", "Sal de mar"],
        allergens: "Contiene gluten (trigo y avena). Puede contener trazas de otros frutos secos o semillas.",
        badge: "Masa madre integral",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy0T8t0m8V1hzfEsVsnqQFbznWbpNCE7hGt2JvqHUznFMPscH5fduYjlj-&s=10"
    },
    {
        id: 10,
        name: "Alfajor Chileno Tradicional",
        category: "Alfajorres & otros",
        price: 1500,
        weight: "160 g • Unidad",
        shortDesc: "Dos delicadas tapas de masa, unidas por un suave relleno de manjar y espolvoreadas con azúcar flor.",
        fullDesc: "Tradicional alfajor chileno, elaborado con delicadas tapas de masa horneada, rellenas de abundante manjar y terminadas con un toque de azúcar flor. Una receta clásica que destaca por su textura suave y dulzura equilibrada.",
        ingredients: ["Harina de trigo", "Huevos", "Mantequilla", "Azúcar flor", "Manjar", "Polvos de hornear"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "dulce tipico chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPH2kKpqlYb3OhsnT3z5_uFZ1GQUNkOneWCfOyNHvd6aMiROLEcq6kUo0&s=10"
    },
    {
        id: 11,
        name: "Mendocino Artesanal",
        category: "Alfajorres & otros",
        price: 1500,
        weight: "160 g • Unidad",
        shortDesc: "Delicioso pastel de capas suaves, relleno de manjar y cubierto de chocolate.",
        fullDesc: "Una exquisita combinación de suaves capas de bizcocho, intercaladas con generosas capas de manjar y cubiertas con una delicada cobertura de chocolate, logrando un equilibrio perfecto de sabores y texturas.",
        ingredients: ["Harina de trigo", "Huevos", "Azúcar", "Manjar", "Chocolate"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "dulce tipico chileno",
        image: "https://tofuu.getjusto.com/orioneat-local/resized2/WaKnkGtB6RuKquLtc-300-x.webp"
    },
        {
        id: 12,
        name: "Alfajor Delicia de Corazón",
        category: "Alfajorres & otros",
        price: 1500,
        weight: "160 g • Unidad",
        shortDesc: "Delicado alfajor relleno de manjar, con un corazón decorativo en el centro.",
        fullDesc: "Suaves tapas de masa horneada, unidas por un cremoso relleno de manjar y decoradas con un delicado corazón en el centro, que aporta un toque especial a esta dulce preparación.",
        ingredients:["Harina de trigo", "Mantequilla", "Azúcar", "Huevos", "Manjar"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "dulce tipico chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmThRPumo8VOSR8SPI9KwJBvRscBJGWN2dsZ7r5OZFKYL3FgKy9s8xCk&s=10"
    }
];

// Estado de filtros
let currentCategory = 'Todos';
let searchQuery = '';

// Formateador de moneda (Pesos Chilenos)
function formatPrice(amount) {
    return '$' + amount.toLocaleString('es-CL');
}

// Renderizado de tarjetas del catálogo
function renderProducts() {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-state');

    const filtered = productsData.filter(product => {
        const matchesCategory = currentCategory === 'Todos' || product.category === currentCategory;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = !q || 
            product.name.toLowerCase().includes(q) || 
            product.shortDesc.toLowerCase().includes(q) ||
            product.ingredients.some(ing => ing.toLowerCase().includes(q));
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(product => `
        <article onclick="openProductModal(${product.id})" class="bg-cream rounded-3xl overflow-hidden border border-oat/70 shadow-xs card-hover flex flex-col justify-between group cursor-pointer">
            <div>
                <!-- Imagen del producto -->
                <div class="relative aspect-[4/3] overflow-hidden bg-oat/30">
                    <img 
                        src="${product.image}" 
                        alt="${product.name}"
                        onerror="this.src='https://placehold.co/600x450/CEC5BA/8A7368?text=${encodeURIComponent(product.name)}'"
                        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    >
                    <!-- Etiqueta superior izquierda -->
                    <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-cream/95 backdrop-blur-xs text-taupe text-xs font-bold shadow-xs border border-oat/50">
                        ${product.badge}
                    </span>
                    <!-- Precio flotante -->
                    <span class="absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-2xl bg-lavender-vivid text-white font-bold text-sm shadow-md">
                        ${formatPrice(product.price)}
                    </span>
                </div>

                <!-- Contenido de la tarjeta -->
                <div class="p-6">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-[11px] font-bold uppercase tracking-wider text-lavender-vivid">${product.category}</span>
                        <span class="text-xs text-taupe/70 font-medium">${product.weight}</span>
                    </div>
                    <h3 class="font-serif text-xl font-bold text-taupe mb-2 group-hover:text-lavender-vivid transition-colors">
                        ${product.name}
                    </h3>
                    <p class="text-sm text-taupe/80 line-clamp-3 leading-relaxed">
                        ${product.shortDesc}
                    </p>
                </div>
            </div>

            <!-- Botón informativo -->
            <div class="px-6 pb-6 pt-2">
                <button 
                    type="button"
                    class="w-full py-3 px-4 rounded-2xl bg-oat/35 group-hover:bg-lavender-vivid text-taupe group-hover:text-white font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 border border-oat/60 group-hover:border-lavender-vivid"
                >
                    <span>Ver descripción completa</span>
                    <i class="fa-solid fa-arrow-right text-xs"></i>
                </button>
            </div>
        </article>
    `).join('');
}

// Configurar filtros de categorías
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('bg-lavender-vivid', 'text-white', 'shadow-xs');
            b.classList.add('text-taupe', 'hover:bg-lavender-mist/40');
        });
        btn.classList.add('bg-lavender-vivid', 'text-white', 'shadow-xs');
        btn.classList.remove('text-taupe', 'hover:bg-lavender-mist/40');
        
        currentCategory = btn.getAttribute('data-category');
        renderProducts();
    });
});

// Configurar barra de búsqueda
document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

function resetFilters() {
    currentCategory = 'Todos';
    searchQuery = '';
    document.getElementById('search-input').value = '';
    document.querySelectorAll('.filter-btn').forEach((b, idx) => {
        if (idx === 0) {
            b.classList.add('bg-lavender-vivid', 'text-white', 'shadow-xs');
            b.classList.remove('text-taupe', 'hover:bg-lavender-mist/40');
        } else {
            b.classList.remove('bg-lavender-vivid', 'text-white', 'shadow-xs');
            b.classList.add('text-taupe', 'hover:bg-lavender-mist/40');
        }
    });
    renderProducts();
}

// Modal de detalle de producto (solo ficha informativa)
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <div class="md:col-span-5 bg-oat/30 relative min-h-[280px]">
            <img 
                src="${product.image}" 
                alt="${product.name}" 
                onerror="this.src='https://placehold.co/600x600/CEC5BA/8A7368?text=${encodeURIComponent(product.name)}'"
                class="w-full h-full object-cover"
            >
            <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-lavender-vivid text-white text-xs font-bold shadow-sm">
                ${product.category}
            </span>
        </div>
        <div class="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2 pr-8">
                    <span class="text-xs font-bold uppercase tracking-wider text-taupe bg-caramel/35 px-3 py-1 rounded-full">
                        ${product.weight}
                    </span>
                </div>
                <h3 class="font-serif text-2xl sm:text-3xl font-bold text-taupe mb-2">${product.name}</h3>
                <p class="font-serif text-2xl sm:text-3xl font-bold text-lavender-vivid mb-5">${formatPrice(product.price)}</p>
                
                <div class="space-y-4 text-sm text-taupe/90">
                    <div>
                        <h4 class="font-bold text-taupe uppercase text-xs tracking-wider mb-1.5">Descripción y Preparación</h4>
                        <p class="leading-relaxed">${product.fullDesc}</p>
                    </div>

                    <div>
                        <h4 class="font-bold text-taupe uppercase text-xs tracking-wider mb-2">Ingredientes Principales</h4>
                        <div class="flex flex-wrap gap-1.5">
                            ${product.ingredients.map(ing => `
                                <span class="px-2.5 py-1 rounded-lg bg-oat/40 text-taupe text-xs font-medium">${ing}</span>
                            `).join('')}
                        </div>
                    </div>

                    <div class="p-3.5 rounded-2xl bg-lavender-mist/30 border border-lavender-mist text-xs text-taupe flex items-start gap-2.5">
                        <i class="fa-solid fa-circle-info text-lavender-vivid mt-0.5"></i>
                        <span><strong>Información de Alérgenos:</strong> ${product.allergens}</span>
                    </div>
                </div>
            </div>

            <div class="pt-4 border-t border-oat/60 flex justify-end">
                <button 
                    type="button"
                    onclick="closeProductModal()" 
                    class="w-full sm:w-auto py-3 px-8 rounded-full bg-taupe hover:bg-lavender-vivid text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                    Volver al catálogo
                </button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

// Cerrar modal al hacer clic fuera del contenedor
document.getElementById('product-modal').addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') {
        closeProductModal();
    }
});

// Menú móvil
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('mobile-menu-icon');
    menu.classList.toggle('hidden');
    if (menu.classList.contains('hidden')) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    }
}

// Inicializar aplicación
window.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});