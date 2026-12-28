export const contact = {
    phone: '01713-286311',
    phoneHref: 'tel:+8801713286311',
    address: ['House 22, Road 113A, Gulshan-2', 'Dhaka 1212, Bangladesh'],
    mapHref:
        'https://www.google.com/maps/search/?api=1&query=House+22+Road+113A+Gulshan-2+Dhaka+1212',
};

export const navigation: { label: string; href: string }[] = [
    // { label: 'Residential', href: '#residential' },
    // { label: 'Drawings', href: '#drawings' },
    // { label: 'Commercial', href: '#commercial' },
    // { label: 'Services', href: '#services' },
    // { label: 'Team', href: '#team' },
];

export const rooms = [
    {
        name: 'Living room',
        image: 'living',
        alt: 'Living room with a back-lit walnut slat media wall and marble floor',
        facts: [
            ['90 cm', 'Main walkways stay clear and open.'],
            ['14–18 in', 'Between the sofa and the coffee table.'],
            [
                '40–44 in',
                'From the floor to the center of the TV, wiring concealed.',
            ],
        ],
    },
    {
        name: 'Kitchen',
        image: 'kitchen',
        alt: 'Walnut kitchen with a stone island, bar stools and wine storage',
        facts: [
            [
                '4–9 ft',
                'Each side of the triangle between sink, fridge and cooktop.',
            ],
            ['34–36 in', 'Counter height, set for comfortable prep.'],
            [
                '15–18 in',
                'Of clear counter on both sides of the cooktop and sink.',
            ],
        ],
    },
    {
        name: 'Dining room',
        image: 'dining',
        alt: 'Dining room with a marble table under a ring pendant light',
        facts: [
            ['36–48 in', 'Around the table, so chairs slide out easily.'],
            ['24 in', 'Of table width for every person seated.'],
            ['30–36 in', 'From the tabletop up to a warm pendant light.'],
        ],
    },
    {
        name: 'Master bedroom',
        image: 'bedroom',
        alt: 'Dark bedroom with charcoal slat walls and a leather bed',
        facts: [
            [
                '30–36 in',
                'Clear on three sides of the bed and at the wardrobes.',
            ],
            ['20–24 in', 'From the nightstand up to the reading sconce.'],
            ['3 layers', 'Of light: downlights, ceiling coves and sconces.'],
        ],
    },
    {
        name: 'Children’s bedroom',
        image: 'children',
        alt: 'Children’s bedroom with a canopy, low wooden bed and book storage',
        facts: [
            ['3 zones', 'For sleep, study and play, each with its own space.'],
            [
                'Low beds',
                'With rounded edges, non-toxic paint and wall anchors.',
            ],
            [
                'Open bins',
                'And low drawers, so children can tidy up themselves.',
            ],
        ],
    },
] as const;

/** Key positions are percentages of the elevation drawing: [label, x, y]. */
export const sheets = [
    {
        id: 'living',
        name: 'Living room',
        render: 'living',
        size: '288 sq ft',
        key: [
            ['Gloss white lacquer tall unit', 19.3, 35.6],
            ['Back-lit display niche, walnut frame', 25.3, 43.5],
            ['Walnut slat cladding', 72.1, 39.5],
            ['Lacquered wall panels, 3 × 3 grid', 33.8, 32.3],
            ['TV, center 3\'-6" from floor, concealed wiring', 54.5, 53.1],
            ['Floating walnut console, LED under-glow', 62, 78.5],
            ['Ceiling cove with walnut band', 78.1, 16.8],
        ],
    },
    {
        id: 'kitchen',
        name: 'Kitchen',
        render: 'cabinetry',
        size: '140 sq ft',
        key: [
            ['Shaker-profile wall cabinets, matte graphite', 29.7, 21.7],
            ['LED-lit open shelf column', 55, 28.6],
            ['Back-lit open niches', 29.7, 42],
            ['Hexagonal cube-pattern backsplash tile', 47.3, 50.4],
            ['Stone countertop, 36" high', 49.5, 60.5],
            ['Integrated gas hob', 42.9, 59.5],
            ['Under-mount double sink', 67.6, 59.8],
            ['Handle-less base units with open shelves', 74.9, 73.1],
        ],
    },
    {
        id: 'bedroom',
        name: 'Master bedroom',
        render: 'suite',
        size: '240 sq ft',
        key: [
            ['Walnut veneer chevron feature panel', 45.5, 28.4],
            ['Channel-tufted upholstered headboard', 41.5, 63.5],
            ['Floating side tables, walnut top', 27.1, 71.4],
            ['Glass pendant lights, 22" above tables', 30.3, 53.8],
            ['Smoked mirror side panels', 34.9, 35.6],
            ['Ceiling cove with walnut band', 65.6, 17],
            ['Framed artwork', 78.4, 42.7],
            ['King bed, layered linen', 55.6, 81.7],
        ],
    },
    {
        id: 'lobby',
        name: 'Reception lobby',
        render: 'lobby',
        size: '432 sq ft',
        key: [
            ['Timber slat ceiling and fascia', 56.6, 13.3],
            ['Book-matched stone feature wall', 35.5, 44.4],
            ['Dark marble reception counter', 54.9, 72.1],
            ['Cantilevered counter top', 33.8, 65.4],
            ['Bronze-finish door', 17.3, 51.4],
            ['Timber slat wall wrap', 85.3, 44.4],
            ['Linear cove light', 77.6, 17.3],
            ['Lounge seating', 16.3, 77.5],
        ],
    },
] as const;

export const moods = [
    {
        name: 'Modern Neutral',
        room: 'Living room',
        image: 'mood-neutral',
        palette: [
            '#1F1F21',
            '#49423C',
            '#8C8076',
            '#B2A79B',
            '#D4CFC6',
            '#EAE9E2',
        ],
        materials:
            'Walnut slats, white lacquer, raw concrete, veined marble, brass, smoked glass and bouclé.',
    },
    {
        name: 'Soft Retreat',
        room: 'Master bedroom',
        image: 'mood-retreat',
        palette: [
            '#201A19',
            '#4C4039',
            '#746A5F',
            '#A2978B',
            '#CAC2B7',
            '#E9E9EA',
        ],
        materials:
            'Walnut chevron veneer, channel-tufted upholstery, charcoal slats, book-matched stone, sheer linen.',
    },
    {
        name: 'Tailored Dark',
        room: 'Commercial and workplace',
        image: 'mood-dark',
        palette: [
            '#211B17',
            '#403630',
            '#695646',
            '#847767',
            '#AA9E8A',
            '#CCC9C1',
        ],
        materials:
            'Dark marble, timber slat ceilings, ebonised furniture, bouclé and wool, dark-stained floors.',
    },
];

export const services = [
    'Architectural design',
    'Interior design',
    'Interior architecture',
    'Landscape design',
    'Renovation and remodeling',
    'Space planning',
    '3D visualization and walkthroughs',
    'Retail and showroom design',
    'Smart home integration',
    'Commercial space design',
    'Furniture design',
    'Kitchen and bath design',
];

export const steps = [
    ['Meet', 'We sit down together and understand your brief.'],
    ['Research', 'Brainstorming and preparation.'],
    ['Concept', 'Overall ideas and a style direction.'],
    ['Design', 'Layout and style selection.'],
    ['Finalize', 'Final design details and presentation.'],
    ['Install', 'Project execution within budget.'],
];

export const fees = [
    ['Day rate', 'A competitive rate for each day worked on your project.'],
    [
        'Per square foot',
        'Most common for commercial spaces and new construction.',
    ],
    [
        'Percentage of budget',
        'An agreed share, when the budget is set at the outset.',
    ],
];

export const leaders = [
    {
        name: 'Shadab Hossain',
        role: 'Managing Director and CEO',
        image: 'shadab',
        quote: 'Where every space becomes a story worth living.',
    },
    {
        name: 'Mohammad Jahidul Abedin',
        role: 'Director',
        image: 'jahidul',
        quote: 'Trust is the foundation of every beautiful design.',
    },
    {
        name: 'Jaherul Islam Rabby',
        role: 'CFO',
        image: 'rabby',
        quote: 'We listen first, so your dream can take shape.',
    },
];

export const team = [
    ['IAR. Mastuba Islam', 'Architecture and design', 'mastuba'],
    ['Konika Asma Sultana', 'Architecture and design', 'konika'],
    ['Istiak Ahmed', 'Finance and accounts', 'istiak'],
    ['Md. Rayeed Uddin Siddiqui', 'Finance and accounts', 'rayeed'],
    ['Md. Rezaul Karim', 'HR and admin', 'rezaul'],
    ['Kamrul Hasan', 'HR and admin', 'kamrul'],
    ['Md. Nayon Islam', 'Sales and marketing', 'nayon'],
    ['Nobel Ahmed', 'Sales and marketing', 'nobel'],
    ['Md. Sajjad Kabir Sagor', 'Procurement', 'sagor'],
];
