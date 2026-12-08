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
};

// Número de WhatsApp de Dulce Amor (mismo enlace del footer)
const WHATSAPP_NUMBER = "56912345678";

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
        name: "Pie de Limón Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "180 g aprox. • 1 porción",
        shortDesc: "Base de masa dulce horneada con cremoso relleno cítrico de limón y cubierta suave de merengue.",
        fullDesc: "Versión individual de nuestro clásico pie de limón. Elaborado con masa de repostería horneada, relleno cremoso de limón y leche condensada y coronado con merengue suavemente dorado.",
        ingredients: ["Harina de trigo", "Azúcar flor", "Mantequilla", "Huevos", "Leche condensada", "Jugo de limón", "Merengue"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Clásico Individual",
        image: "https://i.pinimg.com/736x/7d/3d/4d/7d3d4d9c44bcf8b100943208f3a85dae.jpg"
    },
    {
        id: 3,
        name: "Kuchen de Miga Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "190 g aprox. • 1 porción",
        shortDesc: "Kuchen individual con suave relleno de crema pastelera y berries, coronado con migas dulces doradas.",
        fullDesc: "Porción individual de kuchen de miga elaborado sobre base de repostería con crema pastelera y berries de temporada, terminado con una cubierta crujiente de migas dulces horneadas.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar", "Huevo", "Crema pastelera", "Berries de temporada"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Porción Individual",
        image: "https://tofuu.getjusto.com/orioneat-local/resized2/GSDH8LYQTWmY7mwgA-1024-x.webp"
    },
    {
        id: 4,
        name: "Kuchen de Nuez Individual",
        category: "Pies & Kuchen",
        price: 3300,
        weight: "190 g aprox. • 1 porción",
        shortDesc: "Kuchen individual con relleno cremoso de leche condensada y nueces seleccionadas.",
        fullDesc: "Formato individual de kuchen de nuez sobre base de repostería casera, relleno de leche condensada y trozos de nuez que aportan textura y sabor tostado.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar flor", "Nueces", "Leche condensada"],
        allergens: "Contiene gluten, lácteos y frutos secos (nueces).",
        badge: "Porción Individual",
        image: "https://cloudfront-us-east-1.images.arcpublishing.com/copesa/O2PR2TDBAZAN5O243OR6WSOB34.jpg"
    },
    {
        id: 5,
        name: "Kuchen Sureño Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "190 g aprox. • 1 porción",
        shortDesc: "Kuchen sureño individual con relleno suave de yogur natural, leche condensada y frambuesas.",
        fullDesc: "Porción individual de kuchen sureño horneado sobre masa de repostería, con relleno cremoso de yogur natural y leche condensada acompañado de frambuesas.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar", "Huevo", "Yogur natural", "Leche condensada", "Frambuesas"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Tradición Sureña",
        image: "https://www.midiariodecocina.com/wp-content/uploads/2024/10/Kuchen-suren%CC%83o02.jpg"
    },
    {
        id: 6,
        name: "Kuchen de Manzana Individual",
        category: "Pies & Kuchen",
        price: 2500,
        weight: "190 g aprox. • 1 porción",
        shortDesc: "Kuchen individual de manzana con láminas tiernas y cubierta suave horneada al punto.",
        fullDesc: "Porción individual de kuchen de manzana en base de repostería casera, relleno con manzanas seleccionadas y horneado hasta lograr un dorado parejo.",
        ingredients: ["Harina de trigo", "Mantequilla", "Azúcar", "Huevo", "Manzanas"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Porción Individual",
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
        name: "Hogaza de Masa Madre con Semillas",
        category: "Panadería Artesanal",
        price: 3000,
        weight: "650 g aprox. • Hogaza",
        shortDesc: "Hogaza de masa madre de corteza crujiente y miga alveolada con mezcla de semillas.",
        fullDesc: "Hogaza artesanal de fermentación natural con masa madre y semillas seleccionadas, horneada para lograr corteza dorada y crujiente con miga suave.",
        ingredients: ["Harina de trigo", "Masa madre natural", "Agua filtrada", "Semillas de linaza", "Mezcla de semillas", "Sal de mar"],
        allergens: "Contiene gluten. Puede contener trazas de semillas o frutos secos.",
        badge: "Masa Madre",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxqKMim4K7EGtQVDZAg4BML-6J0pSSt8EdGwAcw1G82X5GNDBheBfImqU&s=10"
    },
    {
        id: 9,
        name: "Pan de Masa Madre Integral con Semillas",
        category: "Panadería Artesanal",
        price: 3500,
        weight: "700 g aprox. • Hogaza",
        shortDesc: "Pan de masa madre integral con avena y semillas de maravilla, zapallo y linaza.",
        fullDesc: "Pan artesanal de masa madre elaborado con harina integral y avena, enriquecido con semillas de maravilla, zapallo y linaza para una textura rústica y nutritiva.",
        ingredients: ["Harina integral de trigo", "Masa madre natural", "Agua filtrada", "Semillas de maravilla", "Semillas de zapallo", "Semillas de linaza", "Avena", "Sal de mar"],
        allergens: "Contiene gluten (trigo y avena). Puede contener trazas de frutos secos o semillas.",
        badge: "Masa Madre Integral",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy0T8t0m8V1hzfEsVsnqQFbznWbpNCE7hGt2JvqHUznFMPscH5fduYjlj-&s=10"
    },
    {
        id: 10,
        name: "Alfajor Chileno Tradicional",
        category: "Alfajores & Otros",
        price: 1500,
        weight: "90 g aprox. • Unidad",
        shortDesc: "Dos delicadas tapas de masa, unidas por un suave relleno de manjar y espolvoreadas con azúcar flor.",
        fullDesc: "Tradicional alfajor chileno, elaborado con delicadas tapas de masa horneada, rellenas de abundante manjar y terminadas con un toque de azúcar flor. Una receta clásica que destaca por su textura suave y dulzura equilibrada.",
        ingredients: ["Harina de trigo", "Huevos", "Mantequilla", "Azúcar flor", "Manjar", "Polvos de hornear"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Dulce Típico Chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPH2kKpqlYb3OhsnT3z5_uFZ1GQUNkOneWCfOyNHvd6aMiROLEcq6kUo0&s=10"
    },
    {
        id: 11,
        name: "Mendocino Artesanal",
        category: "Alfajores & Otros",
        price: 1500,
        weight: "90 g aprox. • Unidad",
        shortDesc: "Delicioso pastel de capas suaves, relleno de manjar y cubierto de chocolate.",
        fullDesc: "Una exquisita combinación de suaves capas de bizcocho, intercaladas con generosas capas de manjar y cubiertas con una delicada cobertura de chocolate, logrando un equilibrio perfecto de sabores y texturas.",
        ingredients: ["Harina de trigo", "Huevos", "Azúcar", "Manjar", "Chocolate"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Dulce Típico Chileno",
        image: "https://tofuu.getjusto.com/orioneat-local/resized2/WaKnkGtB6RuKquLtc-300-x.webp"
    },
    {
        id: 12,
        name: "Alfajor Delicia de Corazón",
        category: "Alfajores & Otros",
        price: 1500,
        weight: "90 g aprox. • Unidad",
        shortDesc: "Delicado alfajor relleno de manjar, con un corazón decorativo en el centro.",
        fullDesc: "Suaves tapas de masa horneada, unidas por un cremoso relleno de manjar y decoradas con un delicado corazón en el centro, que aporta un toque especial a esta dulce preparación.",
        ingredients:["Harina de trigo", "Mantequilla", "Azúcar", "Huevos", "Manjar"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Dulce Típico Chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmThRPumo8VOSR8SPI9KwJBvRscBJGWN2dsZ7r5OZFKYL3FgKy9s8xCk&s=10"
    },
    {
        id: 13,
        name: "Marraqueta Crujiente de Panadería",
        category: "Panes Chilenos",
        price: 1800,
        weight: "1 kg aprox. • 8 a 10 unidades",
        shortDesc: "Pan batido tradicional chileno de corteza dorada y crujiente con miga suave y alveolada, recién horneado.",
        fullDesc: "Clásica marraqueta o pan batido chileno horneado al punto, con corteza tostada y crujiente y miga tierna por dentro. Ideal para el desayuno o la once.",
        ingredients: ["Harina de trigo", "Agua", "Levadura", "Sal", "Manteca vegetal"],
        allergens: "Contiene gluten.",
        badge: "Clásico Chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2tX3y8o5v1g8P9k3L4m6N7o8P9q0R1s2T3u&s=10"
    },
    {
        id: 14,
        name: "Hallulla Artesanal con Mantequilla",
        category: "Panes Chilenos",
        price: 2000,
        weight: "1 kg aprox. • 10 a 12 unidades",
        shortDesc: "Hallulla redonda tradicional de textura suave y tierna, perfecta para acompañar con queso, palta o manjar.",
        fullDesc: "Hallulla tradicional chilena de masa suave y aroma casero, horneada hasta lograr un tono dorado parejo. Muy versátil para cualquier hora del día.",
        ingredients: ["Harina de trigo", "Agua", "Mantequilla", "Levadura", "Sal"],
        allergens: "Contiene gluten y lácteos.",
        badge: "Once Chilena",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9s8T7u6V5w4X3y2Z1a0B9c8D7e6F5g4H3i2J&s=10"
    },
    {
        id: 15,
        name: "Dobladita Casera Tradicional",
        category: "Panes Chilenos",
        price: 2200,
        weight: "800 g aprox. • 8 unidades",
        shortDesc: "Masa doblada tradicional con mantequilla y un toque de azúcar o sal, suave por dentro y dorada por fuera.",
        fullDesc: "Tradicional dobladita chilena preparada con dobleces que le entregan una textura suave y delicada, ideal para disfrutar tibia con té o café.",
        ingredients: ["Harina de trigo", "Mantequilla", "Agua", "Polvos de hornear", "Sal"],
        allergens: "Contiene gluten y lácteos.",
        badge: "Receta Casera",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1a2B3c4D5e6F7g8H9i0J1k2L3m4N5o6P7q&s=10"
    },
    {
        id: 16,
        name: "Torta Amor Chilena (Hojarasca y Manjar)",
        category: "Tortas Nacionales",
        price: 22000,
        weight: "1.6 kg • 12 a 15 porciones",
        shortDesc: "Capas de hojarasca crujiente rellenas con abundante manjar y crema pastelera, coronada con frambuesas o frutillas.",
        fullDesc: "Nuestra Torta Amor inspirada en la pastelería tradicional chilena: capas crocantes de hojarasca intercaladas con manjar y crema, con un acabado dulce y festivo.",
        ingredients: ["Harina de trigo", "Manjar", "Crema pastelera", "Mantequilla", "Frambuesas"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Tradición Nacional",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcU5v6W7x8Y9z0A1b2C3d4E5f6G7h8I9j0K1l&s=10"
    },
    {
        id: 17,
        name: "Torta Mil Hojas Tradicional",
        category: "Tortas Nacionales",
        price: 24000,
        weight: "1.8 kg • 14 a 16 porciones",
        shortDesc: "Delgadas láminas crujientes de hojarasca con abundante manjar casero y cobertura clásica.",
        fullDesc: "Clásica torta mil hojas de repostería chilena, elaborada con finas capas de masa horneada y generoso manjar que se suaviza deliciosamente.",
        ingredients: ["Harina de trigo", "Manjar", "Mantequilla", "Huevo", "Azúcar flor"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Clásico Chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcV7w8X9y0Z1a2B3c4D5e6F7g8H9i0J1k2L3m&s=10"
    },
    {
        id: 18,
        name: "Torta Panqueque Naranja o Chocolate",
        category: "Tortas Nacionales",
        price: 23000,
        weight: "1.7 kg • 12 a 15 porciones",
        shortDesc: "Finos panqueques caseros intercalados con manjar y toque cítrico de naranja o chocolate artesanal.",
        fullDesc: "Torta de panqueques caseros hecha a mano, con capas suaves y un relleno equilibrado de manjar y sabor tradicional chileno.",
        ingredients: ["Harina de trigo", "Huevos", "Leche", "Manjar", "Azúcar"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Especialidad Nacional",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcW9x0Y1z2A3b4C5d6E7f8G9h0I1j2K3l4M5n&s=10"
    },
    {
        id: 19,
        name: "Pan de Masa Madre de Molde con Nuez",
        category: "Panadería Artesanal",
        price: 4200,
        weight: "700 g aprox. • Molde familiar",
        shortDesc: "Pan de molde de fermentación natural con masa madre y trozos de nuez tostada, miga tierna y corteza dorada.",
        fullDesc: "Pan de molde artesanal elaborado con masa madre natural y nueces seleccionadas. Su formato en molde entrega una miga suave y parejita, ideal para sándwiches, tostadas o desayunos.",
        ingredients: ["Harina de trigo", "Masa madre natural", "Nueces", "Agua filtrada", "Sal de mar"],
        allergens: "Contiene gluten y frutos secos (nueces).",
        badge: "Masa Madre y Nuez",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1a2B3c4D5e6F7g8H9i0J1k2L3m4N5o6P7q8R&s=10"
    },
    {
        id: 20,
        name: "Ciabatta Artesanal",
        category: "Panadería Artesanal",
        price: 2200,
        weight: "250 g aprox. • Unidad",
        shortDesc: "Pan italiano de masa hidratada con corteza fina y crujiente y miga abierta con grandes alvéolos.",
        fullDesc: "Ciabatta artesanal horneada a la piedra, de corteza ligera y tostada y miga húmeda con alvéolos irregulares. Excelente para preparar sándwiches gourmet o acompañar comidas.",
        ingredients: ["Harina de trigo", "Agua", "Levadura o masa madre", "Aceite de oliva", "Sal"],
        allergens: "Contiene gluten.",
        badge: "Artesanal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3b4C5d6E7f8G9h0I1j2K3l4M5n6O7p8Q9r0S&s=10"
    },
    {
        id: 21,
        name: "Pan Toscana con Aceitunas Verdes",
        category: "Panadería Artesanal",
        price: 3400,
        weight: "500 g aprox. • Pieza",
        shortDesc: "Pan toscano artesanal con aceitunas verdes, corteza firme y miga suave y sabrosa.",
        fullDesc: "Pan toscano horneado con aceitunas verdes integradas a la masa, de corteza dorada y miga tierna. Ideal para acompañar comidas, picoteos o tablas.",
        ingredients: ["Harina de trigo", "Aceitunas verdes", "Agua", "Levadura o masa madre", "Sal"],
        allergens: "Contiene gluten.",
        badge: "Aceitunas Verdes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcU5c6D7e8F9g0H1i2J3k4L5m6N7o8P9q0R1s2T&s=10"
    },
    {
        id: 22,
        name: "Pan Amasado Chileno Tradicional",
        category: "Panes Chilenos",
        price: 2000,
        weight: "1 kg aprox. • 8 a 10 unidades",
        shortDesc: "Clásico pan amasado chileno de masa suave, dorada y reconfortante, perfecto para la once o el desayuno.",
        fullDesc: "Pan amasado tradicional chileno preparado de forma casera, con textura tierna por dentro y suave dorado por fuera. Un infaltable en la mesa chilena.",
        ingredients: ["Harina de trigo", "Manteca o mantequilla", "Agua tibia", "Levadura o polvos de hornear", "Sal"],
        allergens: "Contiene gluten (y lácteos según preparación).",
        badge: "Clásico Chileno",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcV7d8E9f0G1h2I3j4K5l6M7n8O9p0Q1r2S3t4U&s=10"
    },
    {
        id: 23,
        name: "Pañuelos de Manjar con Azúcar Flor",
        category: "Alfajores & Otros",
        price: 1600,
        weight: "110 g aprox. • Unidad",
        shortDesc: "Masa hojaldrada rellena de manjar y espolvoreada por arriba con azúcar flor.",
        fullDesc: "Clásicos pañuelos dulces rellenos con manjar casero y terminados por arriba con una capa de azúcar flor. Textura tierna y dulce equilibrado.",
        ingredients: ["Harina de trigo", "Manjar", "Mantequilla", "Azúcar flor", "Huevo"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Con Azúcar Flor",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r&s=10"
    },
    {
        id: 24,
        name: "Pañuelos de Crema Pastelera con Azúcar Flor",
        category: "Alfajores & Otros",
        price: 1600,
        weight: "110 g aprox. • Unidad",
        shortDesc: "Masa dulce rellena de crema pastelera y espolvoreada por arriba con azúcar flor.",
        fullDesc: "Delicados pañuelos rellenos de suave crema pastelera y espolvoreados por arriba con azúcar flor. Ideales para acompañar el té o café.",
        ingredients: ["Harina de trigo", "Crema pastelera", "Leche", "Yemas", "Azúcar flor"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Con Azúcar Flor",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcB2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s&s=10"
    },
    {
        id: 25,
        name: "Torta de Piña Clásica Chilena",
        category: "Tortas Nacionales",
        price: 22500,
        weight: "1.6 kg • 12 a 15 porciones",
        shortDesc: "Torta clásica chilena con bizcocho suave, crema y trozos de piña dulce y fresca.",
        fullDesc: "Tradicional torta chilena de piña preparada con bizcocho esponjoso, crema suave y trozos de piña que aportan frescura en cada porción.",
        ingredients: ["Harina de trigo", "Huevos", "Azúcar", "Piña", "Crema"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Clásica Chilena",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcC3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t&s=10"
    },
    {
        id: 26,
        name: "Torta Pompadour Clásica Chilena",
        category: "Tortas Nacionales",
        price: 23500,
        weight: "1.7 kg • 12 a 15 porciones",
        shortDesc: "Clásica torta chilena de capas suaves con manjar y crema pastelera tradicional.",
        fullDesc: "Torta pompadour de inspiración chilena, elaborada con capas tiernas y relleno cremoso de manjar y crema pastelera.",
        ingredients: ["Harina de trigo", "Huevos", "Manjar", "Crema pastelera", "Azúcar"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Clásica Chilena",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcD4e5F6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u&s=10"
    },
    {
        id: 27,
        name: "Pie de Maracuyá Individual",
        category: "Pies & Kuchen",
        price: 2600,
        weight: "180 g aprox. • 1 porción",
        shortDesc: "Base de masa de repostería con relleno cremoso y aromático de maracuyá y cobertura suave.",
        fullDesc: "Porción individual de pie de maracuyá con base horneada y relleno cremoso que equilibra el dulzor con el aroma y toque cítrico característico del maracuyá.",
        ingredients: ["Harina de trigo", "Mantequilla", "Maracuyá", "Leche condensada", "Huevos"],
        allergens: "Contiene gluten, lácteos y huevo.",
        badge: "Cítrico Individual",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcE5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t0U1v&s=10"
    },
    {
        id: 28,
        name: "Queque de Frambuesa",
        category: "Alfajores & Otros",
        price: 3800,
        weight: "450 g aprox. • Unidad",
        shortDesc: "Queque casero de miga tierna y húmeda con frambuesas en su interior.",
        fullDesc: "Queque artesanal preparado con masa esponjosa y frambuesas frescas o de temporada, ideal para desayunos y once.",
        ingredients: ["Harina de trigo", "Frambuesas", "Huevos", "Mantequilla o aceite", "Azúcar", "Polvos de hornear"],
        allergens: "Contiene gluten, huevo y lácteos.",
        badge: "Queque Casero",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcF6g7H8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w&s=10"
    },
    {
        id: 29,
        name: "Queque de Arándano",
        category: "Alfajores & Otros",
        price: 3800,
        weight: "450 g aprox. • Unidad",
        shortDesc: "Queque suave y esponjoso con arándanos distribuidos en toda la miga.",
        fullDesc: "Queque casero de textura tierna con arándanos que aportan jugosidad y un sabor frutal equilibrado.",
        ingredients: ["Harina de trigo", "Arándanos", "Huevos", "Mantequilla o aceite", "Azúcar", "Polvos de hornear"],
        allergens: "Contiene gluten, huevo y lácteos.",
        badge: "Queque Casero",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcG7h8I9j0K1l2M3n4O5p6Q7r8S9t0U1v2W3x&s=10"
    },
    {
        id: 30,
        name: "Queque con Chispas de Chocolate",
        category: "Alfajores & Otros",
        price: 3800,
        weight: "450 g aprox. • Unidad",
        shortDesc: "Queque casero de miga suave con chispas de chocolate en cada porción.",
        fullDesc: "Queque tradicional de textura esponjosa salpicado con chispas de chocolate, perfecto para acompañar con leche, café o té.",
        ingredients: ["Harina de trigo", "Chispas de chocolate", "Huevos", "Mantequilla o aceite", "Azúcar", "Polvos de hornear"],
        allergens: "Contiene gluten, huevo y lácteos (puede contener trazas de frutos secos).",
        badge: "Queque Casero",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcH8i9J0k1L2m3N4o5P6q7R8s9T0u1V2w3X4y&s=10"
    }
];

// Estado de filtros y carrito de pedidos
let currentCategory = 'Todos';
let searchQuery = '';
let orderCart = []; // [{ id, quantity }]

// Formateador de moneda (Pesos Chilenos)
function formatPrice(amount) {
    return '$' + amount.toLocaleString('es-CL');
}

// ==================== FUNCIONES DE PEDIDOS ====================
function addToOrder(productId, event) {
    if (event) event.stopPropagation();
    const existing = orderCart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        orderCart.push({ id: productId, quantity: 1 });
    }
    renderOrderPanel();
    renderProducts();
}

function updateOrderQuantity(productId, delta) {
    const idx = orderCart.findIndex(item => item.id === productId);
    if (idx === -1) return;
    orderCart[idx].quantity += delta;
    if (orderCart[idx].quantity <= 0) {
        orderCart.splice(idx, 1);
    }
    renderOrderPanel();
    renderProducts();
}

function clearOrder() {
    orderCart = [];
    const notesInput = document.getElementById('order-notes');
    if (notesInput) notesInput.value = '';
    renderOrderPanel();
    renderProducts();
}

function renderOrderPanel() {
    const listEl = document.getElementById('order-items-list');
    const emptyEl = document.getElementById('order-empty-msg');
    const footerEl = document.getElementById('order-footer');
    const totalEl = document.getElementById('order-total-price');
    const pillEl = document.getElementById('order-count-pill');
    const navBadge = document.getElementById('nav-cart-badge');

    const totalItems = orderCart.reduce((acc, item) => acc + item.quantity, 0);
    pillEl.textContent = `${totalItems} ${totalItems === 1 ? 'ítem' : 'ítems'}`;

    if (navBadge) {
        if (totalItems > 0) {
            navBadge.textContent = totalItems;
            navBadge.classList.remove('hidden');
        } else {
            navBadge.classList.add('hidden');
        }
    }

    const mobileBar = document.getElementById('mobile-order-bar');
    const mobileCount = document.getElementById('mobile-bar-count');
    const mobileTotal = document.getElementById('mobile-bar-total');

    if (orderCart.length === 0) {
        listEl.innerHTML = '';
        emptyEl.classList.remove('hidden');
        footerEl.classList.add('hidden');
        if (mobileBar) mobileBar.classList.add('hidden');
        return;
    }

    emptyEl.classList.add('hidden');
    footerEl.classList.remove('hidden');

    let grandTotal = 0;
    listEl.innerHTML = orderCart.map(item => {
        const product = productsData.find(p => p.id === item.id);
        if (!product) return '';
        const subtotal = product.price * item.quantity;
        grandTotal += subtotal;

        return `
            <div class="p-3 rounded-2xl bg-oat/25 border border-oat/60 flex items-center justify-between gap-3">
                <div class="min-w-0 flex-1">
                    <p class="font-serif font-bold text-sm text-taupe truncate">${product.name}</p>
                    <p class="text-xs text-taupe/75">${formatPrice(product.price)} c/u • <strong class="text-lavender-vivid">${formatPrice(subtotal)}</strong></p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0 bg-cream rounded-xl p-1 border border-oat">
                    <button type="button" onclick="updateOrderQuantity(${product.id}, -1)" aria-label="Quitar uno" class="w-7 h-7 rounded-lg hover:bg-lavender-mist/40 text-taupe font-bold flex items-center justify-center transition-colors cursor-pointer">
                        <i class="fa-solid fa-minus text-[10px]"></i>
                    </button>
                    <span class="w-6 text-center text-xs font-bold text-taupe">${item.quantity}</span>
                    <button type="button" onclick="updateOrderQuantity(${product.id}, 1)" aria-label="Agregar uno" class="w-7 h-7 rounded-lg hover:bg-lavender-mist/40 text-taupe font-bold flex items-center justify-center transition-colors cursor-pointer">
                        <i class="fa-solid fa-plus text-[10px]"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    totalEl.textContent = formatPrice(grandTotal);
    if (mobileBar && mobileCount && mobileTotal) {
        mobileCount.textContent = totalItems;
        mobileTotal.textContent = formatPrice(grandTotal);
        mobileBar.classList.remove('hidden');
    }
}

function sendOrderWhatsApp() {
    if (orderCart.length === 0) return;

    let total = 0;
    const lines = [
        "¡Hola Dulce Amor! Quiero realizar el siguiente pedido:",
        ""
    ];

    orderCart.forEach(item => {
        const product = productsData.find(p => p.id === item.id);
        if (product) {
            const sub = product.price * item.quantity;
            total += sub;
            lines.push(`• ${item.quantity}x ${product.name} (${formatPrice(sub)})`);
        }
    });

    lines.push("");
    lines.push(`*Total estimado:* ${formatPrice(total)}`);

    const notes = document.getElementById('order-notes').value.trim();
    if (notes) {
        lines.push(`*Nota / Retiro:* ${notes}`);
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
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
    grid.innerHTML = filtered.map(product => {
        const inCart = orderCart.find(i => i.id === product.id);
        const qtyBadge = inCart ? ` (${inCart.quantity})` : '';

        return `
        <article onclick="openProductModal(${product.id})" class="bg-cream rounded-2xl sm:rounded-3xl overflow-hidden border border-oat/70 shadow-xs card-hover flex flex-col justify-between group cursor-pointer">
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
                    <span class="hidden sm:inline-block absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-cream/95 backdrop-blur-xs text-taupe text-xs font-bold shadow-xs border border-oat/50">
                        ${product.badge}
                    </span>
                    <!-- Precio flotante -->
                    <span class="absolute bottom-2 right-2 sm:bottom-3.5 sm:right-3.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl bg-lavender-vivid text-white font-bold text-xs sm:text-sm shadow-md">
                        ${formatPrice(product.price)}
                    </span>
                </div>

                <!-- Contenido de la tarjeta -->
                <div class="p-3 sm:p-6">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 mb-1 sm:mb-2">
                        <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-lavender-vivid truncate">${product.category}</span>
                        <span class="hidden sm:inline text-xs text-taupe/70 font-medium">${product.weight}</span>
                    </div>
                    <h3 class="font-serif text-sm sm:text-xl font-bold text-taupe mb-1 sm:mb-2 line-clamp-2 group-hover:text-lavender-vivid transition-colors leading-snug">
                        ${product.name}
                    </h3>
                    <p class="text-[11px] sm:text-sm text-taupe/80 line-clamp-2 sm:line-clamp-3 leading-snug sm:leading-relaxed">
                        ${product.shortDesc}
                    </p>
                </div>
            </div>

            <!-- Botones de acción -->
            <div class="px-3 pb-3 sm:px-6 sm:pb-6 pt-1 sm:pt-2 space-y-1.5 sm:space-y-2">
                <button 
                    type="button"
                    onclick="addToOrder(${product.id}, event)"
                    class="w-full py-2 sm:py-3 px-2.5 sm:px-4 rounded-xl sm:rounded-2xl bg-lavender-vivid hover:bg-taupe text-white font-semibold text-[11px] sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs cursor-pointer"
                >
                    <i class="fa-solid fa-plus text-[10px] sm:text-xs"></i>
                    <span class="truncate">Agregar${qtyBadge}</span>
                </button>
                <button 
                    type="button"
                    class="w-full py-1.5 sm:py-2.5 px-2 sm:px-4 rounded-xl sm:rounded-2xl bg-oat/35 group-hover:bg-caramel/35 text-taupe font-semibold text-[10px] sm:text-xs transition-all flex items-center justify-center gap-1 sm:gap-2 border border-oat/60 cursor-pointer"
                >
                    <span class="truncate">Ver detalle</span>
                    <i class="fa-solid fa-arrow-right text-[10px] sm:text-xs"></i>
                </button>
            </div>
        </article>
        `;
    }).join('');
}

function setActiveCategory(categoryName) {
    currentCategory = categoryName || 'Todos';
    document.querySelectorAll('.filter-btn').forEach(b => {
        const isMatch = b.getAttribute('data-category') === currentCategory;
        if (isMatch) {
            b.classList.add('bg-lavender-vivid', 'text-white', 'shadow-xs');
            b.classList.remove('text-taupe', 'hover:bg-lavender-mist/40');
            b.setAttribute('aria-pressed', 'true');
        } else {
            b.classList.remove('bg-lavender-vivid', 'text-white', 'shadow-xs');
            b.classList.add('text-taupe', 'hover:bg-lavender-mist/40');
            b.setAttribute('aria-pressed', 'false');
        }
    });
    renderProducts();
}

function initCategoryFilters() {
    const filtersContainer = document.getElementById('category-filters');
    if (filtersContainer) {
        filtersContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            const categoryName = btn.getAttribute('data-category');
            setActiveCategory(categoryName);
        });
    }
}

function resetFilters() {
    searchQuery = '';
    setActiveCategory('Todos');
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

            <div class="pt-4 border-t border-oat/60 flex flex-col sm:flex-row justify-end gap-3">
                <button 
                    type="button"
                    onclick="addToOrder(${product.id}, event); closeProductModal();" 
                    class="w-full sm:w-auto py-3 px-6 rounded-full bg-lavender-vivid hover:bg-taupe text-white font-semibold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                    <i class="fa-solid fa-plus text-xs"></i>
                    <span>Agregar al pedido</span>
                </button>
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

// ==================== TALLER INTERACTIVO: CREA TU PROPIA TORTA ====================
// Primero se elige Hojarasca o Bizcocho, luego el tamaño (con precio según baseType).
// Si es Hojarasca, se omite la elección de sabor de masa y se usa Hojarasca dorada tradicional.
const BASE_TYPE_OPTIONS = [
    { id: 'bizcocho', name: 'Bizcocho', desc: 'Capas esponjosas y suaves horneadas desde cero', icon: 'fa-bread-slice' },
    { id: 'hojarasca', name: 'Hojarasca', desc: 'Finas láminas doradas y crocantes estilo tradicional chileno', icon: 'fa-layer-group' }
];

const SIZE_PRICES_BY_BASE = {
    bizcocho: {
        pequena: 16000,
        mediana: 22000,
        grande: 29000
    },
    hojarasca: {
        pequena: 18500,
        mediana: 25500,
        grande: 33500
    }
};

const SIZE_BASE_OPTIONS = [
    { id: 'pequena', name: 'Pequeña', desc: '8 a 10 porciones • Ideal para compartir en casa', icon: 'fa-cake-candles', scale: 0.82 },
    { id: 'mediana', name: 'Mediana', desc: '12 a 15 porciones • Perfecta para celebraciones', icon: 'fa-cake-candles', scale: 0.96 },
    { id: 'grande', name: 'Grande', desc: '20 a 25 porciones • Para grandes eventos familiares', icon: 'fa-crown', scale: 1.08 }
];

const SPONGE_OPTIONS = [
    { id: 'vainilla', name: 'Vainilla', desc: 'Esponjoso con esencia natural de vainilla', price: 0, color: '#F3DFB9', secondary: '#E7C996', icon: 'fa-sun' },
    { id: 'chocolate', name: 'Chocolate', desc: 'Intenso cacao horneado y húmedo', price: 1500, color: '#5C3A28', secondary: '#452A1C', icon: 'fa-cookie' },
    { id: 'marmoleado', name: 'Marmoleado', desc: 'Vetas artesanales de vainilla y cacao', price: 1500, color: '#D9B68A', secondary: '#68432E', icon: 'fa-yin-yang' },
    { id: 'redvelvet', name: 'Red Velvet', desc: 'Terciopelo rojo suave con toque de cacao', price: 2500, color: '#A83244', secondary: '#872232', icon: 'fa-heart' }
];

const HOJARASCA_DEFAULT_FLAVOR = {
    id: 'hojarasca_clasica',
    name: 'Hojarasca tradicional',
    desc: 'Láminas de masa de hojarasca horneadas al punto',
    price: 0,
    color: '#E3BC82',
    secondary: '#C99B5B',
    icon: 'fa-layer-group'
};

const SOAK_OPTIONS = [
    { id: 'sin_remojo', name: 'Sin remojo', desc: 'Textura natural sin almíbar ni licor añadido', price: 0, icon: 'fa-ban' },
    { id: 'almibar_vainilla', name: 'Almíbar de vainilla', desc: 'Remojo dulce y suave sin alcohol', price: 1000, icon: 'fa-droplet' },
    { id: 'ron', name: 'Ron', desc: 'Remojo aromático clásico con ron', price: 1800, icon: 'fa-wine-glass' },
    { id: 'amaretto', name: 'Amaretto', desc: 'Notas suaves de almendras dulces', price: 1800, icon: 'fa-martini-glass-citrus' },
    { id: 'cafe', name: 'Café', desc: 'Infusión aromática de café suave', price: 1500, icon: 'fa-mug-hot' }
];

const FILLING_OPTIONS = [
    { id: 'manjar', name: 'Manjar', desc: 'Clásico manjar chileno cremoso', price: 1500, color: '#C57B42', icon: 'fa-spoon' },
    { id: 'merengue', name: 'Merengue', desc: 'Capas aireadas y dulces de merengue', price: 1800, color: '#FFFDF7', icon: 'fa-cloud' },
    { id: 'frambuesa', name: 'Frambuesa', desc: 'Mermelada artesanal de frambuesas frescas', price: 2000, color: '#C93B62', icon: 'fa-droplet' },
    { id: 'chocolate', name: 'Chocolate', desc: 'Ganache sedoso de chocolate semiamargo', price: 2000, color: '#3E2316', icon: 'fa-square' },
    { id: 'pastelera', name: 'Crema pastelera', desc: 'Suave crema casera aromatizada con vainilla', price: 1500, color: '#FBE59B', icon: 'fa-cloud-sun' },
    { id: 'dulcedeleche', name: 'Dulce de leche', desc: 'Dulce de leche caramelizado de textura suave', price: 2000, color: '#B46933', icon: 'fa-jar' }
];

const FROSTING_OPTIONS = [
    { id: 'crema', name: 'Crema', desc: 'Crema chantilly batida ligera y fresca', price: 1500, color: '#FFFDF9', drip: '#F3ECE1', icon: 'fa-cloud-meatball' },
    { id: 'chocolate', name: 'Chocolate', desc: 'Baño brillante de ganache de chocolate', price: 2500, color: '#4A2B1B', drip: '#361E12', icon: 'fa-water' },
    { id: 'buttercream', name: 'Buttercream', desc: 'Crema sedosa de mantequilla tono lavanda suave', price: 2500, color: '#E3D1F0', drip: '#D4BBE5', icon: 'fa-palette' }
];

const DECORATION_OPTIONS = [
    { id: 'frutas', name: 'Frutas', desc: 'Mix colorido de frutas frescas de estación', price: 2500, icon: 'fa-lemon' },
    { id: 'frutillas', name: 'Frutillas', desc: 'Frutillas frescas seleccionadas coronando la torta', price: 2500, icon: 'fa-heart' },
    { id: 'flores', name: 'Flores', desc: 'Flores naturales y detalles botánicos delicados', price: 3000, icon: 'fa-spa' },
    { id: 'chocolates', name: 'Chocolates', desc: 'Trozos, virutas y bombones artesanales', price: 3000, icon: 'fa-cubes-stacked' },
    { id: 'personalizada', name: 'Decoración personalizada', desc: 'Mensaje especial o temática a tu gusto', price: 3500, icon: 'fa-wand-sparkles' }
];

let currentCakeStep = 0;
let cakeSelection = {
    baseType: 'bizcocho', // 'bizcocho' | 'hojarasca'
    size: 'mediana',      // 'pequena' | 'mediana' | 'grande'
    sponge: 'vainilla',   // solo aplica cuando baseType === 'bizcocho'
    soak: 'sin_remojo',
    fillings: ['manjar', 'frambuesa'],
    frosting: 'crema',
    decoration: 'frutillas'
};

// Construye los pasos activos dinámicamente: si es hojarasca, no se muestra el paso de sabor de masa.
function getActiveCakeSteps() {
    const isHojarasca = cakeSelection.baseType === 'hojarasca';
    const sizePrices = SIZE_PRICES_BY_BASE[cakeSelection.baseType] || SIZE_PRICES_BY_BASE.bizcocho;

    const steps = [
        {
            key: 'baseType',
            shortTitle: 'Masa',
            title: 'Paso 1: ¿Hojarasca o Bizcocho?',
            multi: false,
            options: BASE_TYPE_OPTIONS.map(opt => ({
                ...opt,
                price: SIZE_PRICES_BY_BASE[opt.id].mediana,
                pricePrefix: 'Desde '
            }))
        },
        {
            key: 'size',
            shortTitle: 'Tamaño',
            title: `Paso 2: Elige el tamaño (${cakeSelection.baseType === 'hojarasca' ? 'Hojarasca' : 'Bizcocho'})`,
            multi: false,
            options: SIZE_BASE_OPTIONS.map(opt => ({
                ...opt,
                price: sizePrices[opt.id]
            }))
        }
    ];

    if (!isHojarasca) {
        steps.push({
            key: 'sponge',
            shortTitle: 'Sabor',
            title: 'Paso 3: Elige el sabor del bizcocho',
            multi: false,
            options: SPONGE_OPTIONS
        });
    }

    steps.push(
        {
            key: 'soak',
            shortTitle: 'Remojo',
            title: 'Elige el remojo (opcional)',
            multi: false,
            options: SOAK_OPTIONS
        },
        {
            key: 'fillings',
            shortTitle: 'Rellenos',
            title: 'Elige tus rellenos (puedes elegir más de uno)',
            multi: true,
            options: FILLING_OPTIONS
        },
        {
            key: 'frosting',
            shortTitle: 'Cobertura',
            title: 'Elige la cobertura',
            multi: false,
            options: FROSTING_OPTIONS
        },
        {
            key: 'decoration',
            shortTitle: 'Decoración',
            title: 'Elige la decoración',
            multi: false,
            options: DECORATION_OPTIONS
        }
    );

    return steps.map((step, index) => ({
        ...step,
        stepNumber: index + 1,
        displayTitle: step.key === 'baseType' || step.key === 'size' || (!isHojarasca && step.key === 'sponge')
            ? step.title
            : `Paso ${index + 1}: ${step.title}`
    }));
}

function getSizeObj() {
    const base = SIZE_BASE_OPTIONS.find(s => s.id === cakeSelection.size) || SIZE_BASE_OPTIONS[1];
    const prices = SIZE_PRICES_BY_BASE[cakeSelection.baseType] || SIZE_PRICES_BY_BASE.bizcocho;
    return {
        ...base,
        price: prices[base.id]
    };
}

function getBaseObj() {
    return BASE_TYPE_OPTIONS.find(b => b.id === cakeSelection.baseType) || BASE_TYPE_OPTIONS[0];
}

function getFlavorObj() {
    if (cakeSelection.baseType === 'hojarasca') {
        return HOJARASCA_DEFAULT_FLAVOR;
    }
    return SPONGE_OPTIONS.find(s => s.id === cakeSelection.sponge) || SPONGE_OPTIONS[0];
}

function getSoakObj() {
    return SOAK_OPTIONS.find(s => s.id === cakeSelection.soak) || SOAK_OPTIONS[0];
}

function getSelectedFillingsObjs() {
    return cakeSelection.fillings
        .map(id => FILLING_OPTIONS.find(f => f.id === id))
        .filter(Boolean);
}

function getFrostingObj() {
    return FROSTING_OPTIONS.find(f => f.id === cakeSelection.frosting) || FROSTING_OPTIONS[0];
}

function getDecorationObj() {
    return DECORATION_OPTIONS.find(d => d.id === cakeSelection.decoration) || DECORATION_OPTIONS[0];
}

function calculateCakePrice() {
    let total = getSizeObj().price;
    if (cakeSelection.baseType === 'bizcocho') {
        total += getFlavorObj().price;
    }
    total += getSoakObj().price;
    for (const f of getSelectedFillingsObjs()) {
        total += f.price;
    }
    total += getFrostingObj().price;
    total += getDecorationObj().price;
    return total;
}

function selectCakeOption(stepKey, optionId) {
    const steps = getActiveCakeSteps();
    const stepObj = steps.find(s => s.key === stepKey);

    if (stepObj && stepObj.multi) {
        const list = cakeSelection[stepKey];
        const idx = list.indexOf(optionId);
        if (idx > -1) {
            if (list.length > 1) {
                list.splice(idx, 1);
            }
        } else {
            list.push(optionId);
        }
    } else {
        cakeSelection[stepKey] = optionId;
        // Si se cambia a hojarasca y el paso actual era sabor, ajustar índice de forma segura
        const updatedSteps = getActiveCakeSteps();
        if (currentCakeStep >= updatedSteps.length) {
            currentCakeStep = updatedSteps.length - 1;
        }
    }
    renderCakeBuilder(true);
}

function changeCakeStep(delta) {
    const steps = getActiveCakeSteps();
    const next = currentCakeStep + delta;
    if (next >= 0 && next < steps.length) {
        currentCakeStep = next;
        renderCakeBuilder(false);
    } else if (next >= steps.length) {
        orderCustomCakeWhatsApp();
    }
}

function goToCakeStep(index) {
    const steps = getActiveCakeSteps();
    if (index >= 0 && index < steps.length) {
        currentCakeStep = index;
        renderCakeBuilder(false);
    }
}

function resetCakeBuilder() {
    currentCakeStep = 0;
    cakeSelection = {
        baseType: 'bizcocho',
        size: 'mediana',
        sponge: 'vainilla',
        soak: 'sin_remojo',
        fillings: ['manjar', 'frambuesa'],
        frosting: 'crema',
        decoration: 'frutillas'
    };
    renderCakeBuilder(true);
}

function renderCakeVisualSVG() {
    const sizeObj = getSizeObj();
    const flavorObj = getFlavorObj();
    const fillingsObjs = getSelectedFillingsObjs();
    const frostingObj = getFrostingObj();
    const decoObj = getDecorationObj();
    const isHojarasca = cakeSelection.baseType === 'hojarasca';
    const hasSoak = cakeSelection.soak !== 'sin_remojo';

    const scale = sizeObj ? sizeObj.scale : 0.96;

    const defs = (!isHojarasca && flavorObj.id === 'marmoleado')
        ? `<defs>
            <linearGradient id="marbleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${flavorObj.color}" />
                <stop offset="35%" stop-color="${flavorObj.secondary}" />
                <stop offset="65%" stop-color="${flavorObj.color}" />
                <stop offset="100%" stop-color="${flavorObj.secondary}" />
            </linearGradient>
           </defs>`
        : '';
    const doughFill = (!isHojarasca && flavorObj.id === 'marmoleado') ? 'url(#marbleGrad)' : flavorObj.color;

    const primaryFilling = fillingsObjs[0] || FILLING_OPTIONS[0];
    const secondaryFilling = fillingsObjs[1] || null;
    const extraFillings = fillingsObjs.slice(2);

    let fillingsSVG = '';
    if (!secondaryFilling) {
        fillingsSVG = `
            <rect x="67" y="140" width="166" height="13" rx="5" fill="${primaryFilling.color}" stroke="#8A7368" stroke-opacity="0.22" stroke-width="1" />
        `;
    } else {
        fillingsSVG = `
            <rect x="67" y="137" width="166" height="9" rx="4" fill="${primaryFilling.color}" stroke="#8A7368" stroke-opacity="0.25" stroke-width="0.8" />
            <rect x="67" y="147" width="166" height="9" rx="4" fill="${secondaryFilling.color}" stroke="#8A7368" stroke-opacity="0.25" stroke-width="0.8" />
        `;
        if (extraFillings.length > 0) {
            fillingsSVG += `
                <rect x="69" y="167" width="162" height="6" rx="3" fill="${extraFillings[0].color}" stroke="#8A7368" stroke-opacity="0.25" stroke-width="0.8" />
            `;
        }
    }

    let textureOverlaySVG = '';
    if (isHojarasca) {
        textureOverlaySVG += `
            <g stroke="#8A7368" stroke-opacity="0.42" stroke-width="1.4" stroke-dasharray="6 3">
                <line x1="68" y1="117" x2="232" y2="117" />
                <line x1="68" y1="127" x2="232" y2="127" />
                <line x1="68" y1="164" x2="232" y2="164" />
                <line x1="68" y1="175" x2="232" y2="175" />
            </g>
        `;
    }
    if (hasSoak) {
        textureOverlaySVG += `
            <g fill="#AF88CE" fill-opacity="0.6">
                <circle cx="85" cy="122" r="2.2" />
                <circle cx="120" cy="126" r="2" />
                <circle cx="155" cy="121" r="2.3" />
                <circle cx="192" cy="125" r="2" />
                <circle cx="215" cy="121" r="2.2" />
                <circle cx="95" cy="168" r="2" />
                <circle cx="145" cy="172" r="2.2" />
                <circle cx="185" cy="167" r="2" />
            </g>
        `;
    }

    let decorationSVG = '';
    if (decoObj.id === 'frutillas') {
        decorationSVG = `
            <g>
                <ellipse cx="115" cy="95" rx="11" ry="13" fill="#D93848" />
                <path d="M109 84 L115 89 L121 84 Z" fill="#4E8C4A" />
                <ellipse cx="150" cy="91" rx="12" ry="14" fill="#E34252" />
                <path d="M144 79 L150 85 L156 79 Z" fill="#4E8C4A" />
                <ellipse cx="185" cy="95" rx="11" ry="13" fill="#D93848" />
                <path d="M179 84 L185 89 L191 84 Z" fill="#4E8C4A" />
            </g>`;
    } else if (decoObj.id === 'frutas') {
        decorationSVG = `
            <g>
                <circle cx="112" cy="95" r="10" fill="#F4A236" />
                <circle cx="132" cy="92" r="7" fill="#4F6D9A" />
                <ellipse cx="152" cy="92" rx="11" ry="13" fill="#D93848" />
                <circle cx="172" cy="93" r="8" fill="#7AB547" />
                <circle cx="190" cy="96" r="9" fill="#E65A65" />
            </g>`;
    } else if (decoObj.id === 'flores') {
        decorationSVG = `
            <g>
                <g transform="translate(115, 92)">
                    <circle cx="0" cy="-6" r="5" fill="#D4BBE5" />
                    <circle cx="6" cy="0" r="5" fill="#D4BBE5" />
                    <circle cx="0" cy="6" r="5" fill="#D4BBE5" />
                    <circle cx="-6" cy="0" r="5" fill="#D4BBE5" />
                    <circle cx="0" cy="0" r="4" fill="#F5C96B" />
                </g>
                <g transform="translate(150, 88)">
                    <circle cx="0" cy="-7" r="6" fill="#AF88CE" />
                    <circle cx="7" cy="0" r="6" fill="#AF88CE" />
                    <circle cx="0" cy="7" r="6" fill="#AF88CE" />
                    <circle cx="-7" cy="0" r="6" fill="#AF88CE" />
                    <circle cx="0" cy="0" r="4.5" fill="#FAF8F6" />
                </g>
                <g transform="translate(185, 92)">
                    <circle cx="0" cy="-6" r="5" fill="#F2B8C6" />
                    <circle cx="6" cy="0" r="5" fill="#F2B8C6" />
                    <circle cx="0" cy="6" r="5" fill="#F2B8C6" />
                    <circle cx="-6" cy="0" r="5" fill="#F2B8C6" />
                    <circle cx="0" cy="0" r="4" fill="#F5C96B" />
                </g>
            </g>`;
    } else if (decoObj.id === 'chocolates') {
        decorationSVG = `
            <g>
                <rect x="108" y="84" width="16" height="14" rx="2" transform="rotate(-12 108 84)" fill="#4A2B1B" />
                <circle cx="136" cy="94" r="8" fill="#6E422B" />
                <rect x="148" y="80" width="18" height="16" rx="2" transform="rotate(8 148 80)" fill="#381E11" />
                <circle cx="176" cy="94" r="8" fill="#8C583A" />
                <rect x="184" y="85" width="14" height="12" rx="2" transform="rotate(15 184 85)" fill="#4A2B1B" />
            </g>`;
    } else if (decoObj.id === 'personalizada') {
        decorationSVG = `
            <g>
                <line x1="150" y1="62" x2="150" y2="96" stroke="#8A7368" stroke-width="2.5" />
                <rect x="106" y="46" width="88" height="24" rx="12" fill="#AF88CE" />
                <text x="150" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="bold" font-family="Plus Jakarta Sans, sans-serif">Dulce Amor</text>
                <circle cx="115" cy="94" r="4" fill="#D8B48F" />
                <circle cx="185" cy="94" r="4" fill="#D8B48F" />
            </g>`;
    }

    return `
        <svg viewBox="0 0 300 220" class="w-full h-auto drop-shadow-md" style="transform: scale(${scale}); transform-origin: center bottom; transition: transform 0.35s ease;">
            ${defs}
            <!-- Plato base de pastelería -->
            <ellipse cx="150" cy="196" rx="122" ry="14" fill="#CEC5BA" />
            <ellipse cx="150" cy="193" rx="116" ry="11" fill="#FAF8F6" stroke="#D8B48F" stroke-width="1.5" />

            <!-- Capa inferior de masa -->
            <rect x="65" y="155" width="170" height="33" rx="${isHojarasca ? '3' : '8'}" fill="${doughFill}" />

            <!-- Capas de relleno seleccionadas -->
            ${fillingsSVG}

            <!-- Capa superior de masa -->
            <rect x="65" y="106" width="170" height="32" rx="${isHojarasca ? '3' : '8'}" fill="${doughFill}" />

            <!-- Textura de hojarasca / gotas de remojo -->
            ${textureOverlaySVG}

            <!-- Cobertura superior y caída suave (drip) -->
            <path d="M62 110 C62 97, 238 97, 238 110 L238 122 C230 128, 223 116, 215 124 C207 132, 198 115, 190 125 C182 134, 172 116, 163 123 C154 130, 145 115, 136 125 C127 134, 118 116, 108 123 C98 130, 88 116, 79 124 C71 131, 65 122, 62 122 Z" fill="${frostingObj.color}" stroke="${frostingObj.drip}" stroke-width="1.5" />

            <!-- Decoración elegida -->
            ${decorationSVG}
        </svg>
    `;
}

function renderCakeBuilder(animateCake) {
    const stepperEl = document.getElementById('cake-stepper');
    const optionsGrid = document.getElementById('cake-options-grid');
    const stepLabel = document.getElementById('cake-step-label');
    const stepTitle = document.getElementById('cake-step-title');
    const prevBtn = document.getElementById('cake-prev-btn');
    const nextText = document.getElementById('cake-next-text');
    const nextIcon = document.getElementById('cake-next-icon');
    const visualContainer = document.getElementById('cake-visual-container');
    const sizeBadge = document.getElementById('cake-size-badge');
    const captionEl = document.getElementById('cake-live-caption');
    const summaryTags = document.getElementById('cake-summary-tags');
    const priceEl = document.getElementById('cake-estimated-price');

    if (!stepperEl || !optionsGrid) return;

    const steps = getActiveCakeSteps();
    if (currentCakeStep >= steps.length) {
        currentCakeStep = steps.length - 1;
    }

    // Ajustar columnas del stepper según cantidad de pasos (6 si es hojarasca, 7 si es bizcocho)
    stepperEl.className = steps.length === 6
        ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5'
        : 'grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5';

    // 1. Renderizar barra de pasos
    stepperEl.innerHTML = steps.map((step, idx) => {
        const isActive = idx === currentCakeStep;
        const isCompleted = idx < currentCakeStep;
        let btnClass = 'bg-cream text-taupe border-oat/70 hover:border-lavender-vivid';
        if (isActive) {
            btnClass = 'bg-lavender-vivid text-white border-lavender-vivid shadow-sm scale-105';
        } else if (isCompleted) {
            btnClass = 'bg-lavender-mist/45 text-taupe border-lavender-mist';
        }

        return `
            <button type="button" onclick="goToCakeStep(${idx})" class="p-2 sm:p-2.5 rounded-2xl border text-center transition-all cursor-pointer ${btnClass}">
                <span class="block text-[10px] font-bold uppercase tracking-wider opacity-80">Paso ${step.stepNumber}</span>
                <span class="block text-xs font-serif font-bold truncate">${step.shortTitle}</span>
            </button>
        `;
    }).join('');

    // 2. Renderizar opciones del paso actual
    const currentStepObj = steps[currentCakeStep];
    stepLabel.textContent = `Paso ${currentCakeStep + 1} de ${steps.length}${currentStepObj.multi ? ' • Selección múltiple' : ''}`;
    stepTitle.textContent = currentStepObj.displayTitle;

    optionsGrid.classList.remove('cake-step-fade');
    void optionsGrid.offsetWidth;
    optionsGrid.classList.add('cake-step-fade');

    optionsGrid.innerHTML = currentStepObj.options.map(opt => {
        const isSelected = currentStepObj.multi
            ? cakeSelection[currentStepObj.key].includes(opt.id)
            : cakeSelection[currentStepObj.key] === opt.id;

        const swatchHTML = opt.color
            ? `<span class="w-8 h-8 rounded-xl border border-taupe/25 shrink-0 shadow-xs flex items-center justify-center" style="background: ${opt.secondary ? `linear-gradient(135deg, ${opt.color} 50%, ${opt.secondary} 50%)` : opt.color};">${isSelected && currentStepObj.multi ? '<i class="fa-solid fa-check text-xs text-lavender-vivid bg-white/90 rounded-full p-1"></i>' : ''}</span>`
            : `<span class="w-9 h-9 rounded-xl ${isSelected ? 'bg-lavender-vivid text-white' : 'bg-lavender-mist/40 text-lavender-vivid'} flex items-center justify-center shrink-0 transition-colors"><i class="fa-solid ${opt.icon}"></i></span>`;

        let priceLabel = '';
        if (opt.pricePrefix) {
            priceLabel = `${opt.pricePrefix}${formatPrice(opt.price)}`;
        } else if (opt.price === 0) {
            priceLabel = 'Incluido';
        } else if (currentStepObj.key === 'size') {
            priceLabel = formatPrice(opt.price);
        } else {
            priceLabel = `+${formatPrice(opt.price)}`;
        }

        const multiHint = currentStepObj.multi
            ? `<span class="block text-[11px] font-semibold mt-1.5 ${isSelected ? 'text-lavender-vivid' : 'text-taupe/60'}">${isSelected ? '✓ Agregado a tu torta (clic para quitar)' : '+ Clic para combinar este relleno'}</span>`
            : '';

        return `
            <button 
                type="button" 
                onclick="selectCakeOption('${currentStepObj.key}', '${opt.id}')"
                class="text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${isSelected ? 'bg-lavender-mist/30 border-lavender-vivid shadow-sm' : 'bg-oat/15 border-oat/60 hover:border-caramel hover:bg-cream'}"
            >
                ${swatchHTML}
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-serif font-bold text-base text-taupe">${opt.name}</span>
                        <span class="text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${isSelected ? 'bg-lavender-vivid text-white' : 'bg-oat/50 text-taupe'}">${priceLabel}</span>
                    </div>
                    <p class="text-xs text-taupe/80 mt-1 leading-relaxed">${opt.desc}</p>
                    ${multiHint}
                </div>
            </button>
        `;
    }).join('');

    // 3. Actualizar botones de navegación
    prevBtn.disabled = currentCakeStep === 0;
    if (currentCakeStep === steps.length - 1) {
        nextText.textContent = 'Encargar mi torta';
        nextIcon.className = 'fa-brands fa-whatsapp text-base';
    } else {
        nextText.textContent = 'Siguiente paso';
        nextIcon.className = 'fa-solid fa-arrow-right text-xs';
    }

    // 4. Actualizar representación visual y resumen
    visualContainer.innerHTML = renderCakeVisualSVG();
    if (animateCake) {
        visualContainer.classList.remove('cake-pop');
        void visualContainer.offsetWidth;
        visualContainer.classList.add('cake-pop');
    }

    const sizeObj = getSizeObj();
    const baseObj = getBaseObj();
    const flavorObj = getFlavorObj();
    const soakObj = getSoakObj();
    const fillingsObjs = getSelectedFillingsObjs();
    const frostingObj = getFrostingObj();
    const decoObj = getDecorationObj();

    const fillingsNames = fillingsObjs.map(f => f.name).join(' + ');

    sizeBadge.textContent = `${sizeObj.name} (${sizeObj.desc.split('•')[0].trim()})`;
    if (cakeSelection.baseType === 'hojarasca') {
        captionEl.textContent = `Torta de ${baseObj.name}${soakObj.id !== 'sin_remojo' ? ` con remojo de ${soakObj.name.toLowerCase()}` : ''}, rellena de ${fillingsNames} y cobertura de ${frostingObj.name}.`;
    } else {
        captionEl.textContent = `${baseObj.name} de ${flavorObj.name}${soakObj.id !== 'sin_remojo' ? ` con remojo de ${soakObj.name.toLowerCase()}` : ''}, relleno de ${fillingsNames} y cobertura de ${frostingObj.name}.`;
    }

    const tags = [
        `Masa: ${baseObj.name}`,
        `Tamaño: ${sizeObj.name}`
    ];
    if (cakeSelection.baseType === 'bizcocho') {
        tags.push(`Sabor: ${flavorObj.name}`);
    }
    tags.push(
        `Remojo: ${soakObj.name}`,
        `Rellenos: ${fillingsNames}`,
        `Cobertura: ${frostingObj.name}`,
        `Decoración: ${decoObj.name}`
    );

    summaryTags.innerHTML = tags.map(tag => `
        <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-oat/40 text-taupe text-[10px] sm:text-xs font-semibold">${tag}</span>
    `).join('');

    priceEl.textContent = formatPrice(calculateCakePrice());
}

function orderCustomCakeWhatsApp() {
    const sizeObj = getSizeObj();
    const baseObj = getBaseObj();
    const flavorObj = getFlavorObj();
    const soakObj = getSoakObj();
    const fillingsObjs = getSelectedFillingsObjs();
    const frostingObj = getFrostingObj();
    const decoObj = getDecorationObj();
    const total = calculateCakePrice();

    const fillingsNames = fillingsObjs.map(f => f.name).join(', ');

    const lines = [
        "¡Hola Dulce Amor! Diseñé mi propia torta en su página web y me gustaría encargarla:",
        "",
        `• *Masa:* ${baseObj.name}`,
        `• *Tamaño:* ${sizeObj.name} (${sizeObj.desc.split('•')[0].trim()})`
    ];

    if (cakeSelection.baseType === 'bizcocho') {
        lines.push(`• *Sabor de bizcocho:* ${flavorObj.name}`);
    }

    lines.push(
        `• *Remojo:* ${soakObj.name}`,
        `• *Rellenos:* ${fillingsNames}`,
        `• *Cobertura:* ${frostingObj.name}`,
        `• *Decoración:* ${decoObj.name}`,
        "",
        `*Precio estimado:* ${formatPrice(total)}`,
        "",
        "¿Me confirman disponibilidad y fecha de entrega? ¡Muchas gracias!"
    );

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
}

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
    initCategoryFilters();
    renderProducts();
    renderOrderPanel();
    renderCakeBuilder(false);
});