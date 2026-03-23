import { Restaurant } from '@/types/restaurant';

export const restaurants: Restaurant[] = [
    {
        id: '1',
        slug: 'naryn-grill-house',
        name: 'Naryn Grill House',
        cuisine: 'Европейская',
        rating: 4.8,
        reviewCount: 238,
        priceLevel: '$$$',
        popularity: 98,
        address: 'ул. Ленина 45, Нарын',
        phone: '+996 700 111 222',
        workingHours: '09:00 — 23:00',
        description:
            'Премиальный ресторан с авторской интерпретацией европейской кухни. Пространство сочетает камерный интерьер, открытый гриль и сезонное меню.',
        shortDescription: 'Премиальный гриль-ресторан с авторским меню и уютной атмосферой.',
        heroImage:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4287, lng: 75.9922 },
        reviews: [
            {
                id: 'r1',
                author: 'Айгерим',
                rating: 5,
                date: '12.02.2026',
                text: 'Очень качественный сервис, подача и вкус блюд на высшем уровне.'
            },
            {
                id: 'r2',
                author: 'Нурлан',
                rating: 4.7,
                date: '04.02.2026',
                text: 'Отличный стейк и приятная атмосфера. Подходит для деловых ужинов.'
            }
        ]
    },
    {
        id: '2',
        slug: 'khan-plov-center',
        name: 'Khan Plov Center',
        cuisine: 'Кыргызская',
        rating: 4.6,
        reviewCount: 312,
        priceLevel: '$$',
        popularity: 96,
        address: 'пр. Теңир-Тоо 18, Нарын',
        phone: '+996 700 333 444',
        workingHours: '08:00 — 22:30',
        description:
            'Традиционная кухня с акцентом на национальные блюда и семейный формат. Свежие ингредиенты, большие порции и быстрая подача.',
        shortDescription: 'Традиционные кыргызские блюда и домашняя атмосфера.',
        heroImage:
            'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4265, lng: 75.9891 },
        reviews: [
            {
                id: 'r3',
                author: 'Азамат',
                rating: 4.8,
                date: '20.01.2026',
                text: 'Самый вкусный плов в городе, рекомендую всем гостям Нарына.'
            },
            {
                id: 'r4',
                author: 'Чынара',
                rating: 4.5,
                date: '15.01.2026',
                text: 'Уютно и вкусно, персонал очень вежливый.'
            }
        ]
    },
    {
        id: '3',
        slug: 'sakura-naryn',
        name: 'Sakura Naryn',
        cuisine: 'Японская',
        rating: 4.7,
        reviewCount: 184,
        priceLevel: '$$$',
        popularity: 92,
        address: 'ул. Жеңиш 21, Нарын',
        phone: '+996 700 555 666',
        workingHours: '11:00 — 23:30',
        description:
            'Современный азиатский ресторан с акцентом на суши, роллы и паназиатские позиции. Минималистичный интерьер и открытая кухня.',
        shortDescription: 'Суши-бар и паназиатская кухня в современном стиле.',
        heroImage:
            'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4312, lng: 75.9949 },
        reviews: [
            {
                id: 'r5',
                author: 'Элиза',
                rating: 4.9,
                date: '08.02.2026',
                text: 'Свежайшие роллы и красивый интерьер. Идеально для вечера с друзьями.'
            }
        ]
    },
    {
        id: '4',
        slug: 'bistro-ala-too',
        name: 'Bistro Ala-Too',
        cuisine: 'Фьюжн',
        rating: 4.4,
        reviewCount: 126,
        priceLevel: '$$',
        popularity: 84,
        address: 'ул. Манас 9, Нарын',
        phone: '+996 700 777 888',
        workingHours: '10:00 — 22:00',
        description:
            'Городское бистро с авторскими завтраками, фирменным кофе и сезонными десертами. Идеально для быстрых встреч и удаленной работы.',
        shortDescription: 'Стильное городское бистро с завтраками и specialty кофе.',
        heroImage:
            'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4251, lng: 75.9961 },
        reviews: [
            {
                id: 'r6',
                author: 'Руслан',
                rating: 4.3,
                date: '19.02.2026',
                text: 'Хорошее место для завтрака и работы, стабильный вайфай и комфорт.'
            }
        ]
    },
    {
        id: '5',
        slug: 'italia-cucina',
        name: 'Italia Cucina',
        cuisine: 'Итальянская',
        rating: 4.5,
        reviewCount: 173,
        priceLevel: '$$$',
        popularity: 89,
        address: 'ул. Токтогула 34, Нарын',
        phone: '+996 700 999 000',
        workingHours: '12:00 — 23:00',
        description:
            'Семейный ресторан итальянской кухни с пастой ручной работы, дровяной печью и тщательно подобранной винной картой.',
        shortDescription: 'Аутентичная итальянская кухня и печь на дровах.',
        heroImage:
            'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1521389508051-d7ffb5dc8df1?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4293, lng: 75.9852 },
        reviews: [
            {
                id: 'r7',
                author: 'Мария',
                rating: 4.6,
                date: '09.02.2026',
                text: 'Паста и пицца отличные, место очень атмосферное.'
            }
        ]
    },
    {
        id: '6',
        slug: 'chaihana-nomad',
        name: 'Chaihana Nomad',
        cuisine: 'Восточная',
        rating: 4.3,
        reviewCount: 201,
        priceLevel: '$',
        popularity: 80,
        address: 'ул. Байтик Баатыра 12, Нарын',
        phone: '+996 700 121 212',
        workingHours: '09:00 — 00:00',
        description:
            'Традиционная чайхана с восточными блюдами, домашней выпечкой и уютным интерьером в национальном стиле.',
        shortDescription: 'Теплая атмосфера чайханы и доступные цены.',
        heroImage:
            'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80'
        ],
        coordinates: { lat: 41.4238, lng: 75.9913 },
        reviews: [
            {
                id: 'r8',
                author: 'Жанар',
                rating: 4.2,
                date: '27.01.2026',
                text: 'Приятная атмосфера и хорошие цены, особенно понравилась выпечка.'
            }
        ]
    }
];
