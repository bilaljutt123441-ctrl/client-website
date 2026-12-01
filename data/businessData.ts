export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'ceilings' | 'walls' | 'finishing';
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
}

export interface ProjectConcept {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
  relatedService: string;
}

export interface InspirationItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
  relatedService: string;
}

export const BUSINESS_INFO = {
  name: 'Sharjah Ceiling Centre and 3D Wallpaper',
  shortName: 'Sharjah Ceiling Centre',
  tagline: 'Standard and Modern Designs',
  owner: 'Mehran Maqbool',
  ownerRole: 'CEO',
  location: 'Gojra Road, Samundri, Pakistan',
  phone1Display: '0302-9791735',
  phone1Tel: '+923029791735',
  phone1WhatsApp: '923029791735',
  phone2Display: '0347-6462998',
  phone2Tel: '+923476462998',
  timings: [
    {days: 'Saturday, Sunday, Monday', hours: '7:30 AM - 11:30 PM'},
    {days: 'Tuesday, Wednesday, Thursday, Friday', hours: '7:30 AM - 11:00 PM'},
  ],
  heroImage: '/src/assets/images/hero_luxury_interior_1795848455356.jpg',
  aboutImage: '/src/assets/images/hero_luxury_interior_1795848455356.jpg',
  ctaImage: '/src/assets/images/led_feature_wall_1795848458155.jpg',
} as const;

export const HIGHLIGHT_PILLARS = [
  {
    id: 'ceiling',
    title: 'Custom Ceiling Designs',
    description: 'Beautiful ceiling solutions designed around your space.',
  },
  {
    id: 'wall',
    title: 'Modern Wall Finishes',
    description: 'Stylish wall treatments that enhance your interiors.',
  },
  {
    id: 'craft',
    title: 'Quality Craftsmanship',
    description: 'Careful finishing with attention to every detail.',
  },
  {
    id: 'complete',
    title: 'Complete Interior Work',
    description: 'Ceiling, wall, paint, and electrical services in one place.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'pop-ceiling',
    number: '01',
    title: 'POP Ceiling',
    category: 'ceilings',
    categoryLabel: 'Ceiling Architecture',
    description:
      'Enhance your interiors with stylish POP ceiling designs, elegant ceiling details, and modern architectural finishes.',
    image: '/src/assets/images/pop_china_ceiling_1795848456053.jpg',
    imageAlt: 'Sophisticated living room with multi-layered POP false ceiling and warm recessed lighting',
    imagePositionClass: 'object-center',
  },
  {
    id: 'china-ceiling',
    number: '02',
    title: 'China Ceiling',
    category: 'ceilings',
    categoryLabel: 'Modern False Ceiling',
    description:
      'Create a refined interior with modern China ceiling designs that bring a clean, attractive, and contemporary look to your space.',
    image: '/assets/aistudio/44_45b20f59.jpg',
    imageAlt: 'Decorative China ceiling featuring tufted recessed center panel, gold trim framing, and stepped perimeter accents',
    imagePositionClass: 'object-center',
  },
  {
    id: 'chinioti-ceiling',
    number: '03',
    title: 'Chinioti Ceiling',
    category: 'ceilings',
    categoryLabel: 'Traditional Craftsmanship',
    description:
      'Add traditional character and decorative elegance with beautiful Chinioti ceiling designs inspired by classic craftsmanship.',
    image: '/src/assets/images/chinioti_decorative_ceiling_1795848457044.jpg',
    imageAlt: 'Refined drawing room showcasing ornate traditional-inspired Chinioti decorative ceiling relief work',
    imagePositionClass: 'object-[50%_20%]',
  },
  {
    id: '3d-wallpaper',
    number: '04',
    title: '3D Wallpaper',
    category: 'walls',
    categoryLabel: 'Dimensional Wall Decor',
    description:
      'Give your walls a fresh new look with stylish 3D wallpaper designs, decorative patterns, and modern textures.',
    image: '/assets/aistudio/33_5608014c.jpg',
    imageAlt: 'Modern living space with geometric 3D architectural wall design in neutral taupe tones',
    imagePositionClass: 'object-center',
  },
  {
    id: 'led-wall',
    number: '05',
    title: 'LED Wall',
    category: 'walls',
    categoryLabel: 'Illuminated Feature Wall',
    description:
      'Enhance your interior with modern LED wall designs that create an attractive focal point and a beautiful lighting effect.',
    image: '/assets/aistudio/111_138a8f0b.jpg',
    imageAlt: 'Contemporary white LED media feature wall with illuminated display niches and floating shelves',
    imagePositionClass: 'object-[50%_38%]',
  },
  {
    id: 'wall-moulding',
    number: '06',
    title: 'Wall Moulding',
    category: 'walls',
    categoryLabel: 'Architectural Paneling',
    description:
      'Add timeless elegance to your walls with decorative moulding designs, clean geometric panels, and refined wall details.',
    image: '/assets/aistudio/22_f357f8cf.jpg',
    imageAlt: 'Elegant residential living room wall adorned with symmetrical ivory wall moulding panels',
    imagePositionClass: 'object-center',
  },
  {
    id: 'border-gola',
    number: '07',
    title: 'Border Gola',
    category: 'finishing',
    categoryLabel: 'Perimeter Trim Detail',
    description:
      'Complete your ceiling design with neat border and gola finishing that adds a clean, polished appearance.',
    image: '/src/assets/images/moulding_paint_finish_1795848457736.jpg',
    imageAlt: 'Architectural detail of stepped decorative ceiling border and gola perimeter trim finishing',
    imagePositionClass: 'object-[22%_6%] scale-[1.55]',
  },
  {
    id: 'paint-work',
    number: '08',
    title: 'Paint Work',
    category: 'finishing',
    categoryLabel: 'Interior Surface Finish',
    description:
      'Refresh your interiors with attractive paint finishes and carefully selected colors that complement your space.',
    image: '/assets/aistudio/444_a9d4b6e5.jpg',
    imageAlt: 'Deep charcoal matte painted architectural wall panels with clean trim and ceiling spotlights',
    imagePositionClass: 'object-[50%_42%]',
  },
  {
    id: 'electrician-work',
    number: '09',
    title: 'Electrician Work',
    category: 'finishing',
    categoryLabel: 'Ceiling & Feature Lighting',
    description:
      'Complete your interior project with professional electrical work for ceiling lights, LED features, and interior lighting arrangements.',
    image: '/assets/aistudio/5_4163c59e.jpg',
    imageAlt: 'Backlit dark wood LED TV feature wall and recessed ceiling spotlight installation',
    imagePositionClass: 'object-[50%_28%]',
  },
];

export const PROJECT_CONCEPTS: ProjectConcept[] = [
  {
    id: 'modern-living-room-ceiling',
    title: 'Modern Living Room Ceiling',
    category: 'POP Ceiling · Cove Lighting',
    summary:
      'Multi-tiered Plaster of Paris ceiling framing soft warm cove illumination paired with tailored neutral wall paneling.',
    image: '/src/assets/images/hero_luxury_interior_1795848455356.jpg',
    imageAlt: 'Modern living room ceiling design concept with layered POP recesses and warm lighting',
    imagePositionClass: 'object-center',
    relatedService: 'POP Ceiling',
  },
  {
    id: 'elegant-bedroom-interior',
    title: 'Elegant Lounge Feature Wall',
    category: '3D Design · Geometric Wall',
    summary:
      'Clean architectural diagonal relief paneling in warm neutral taupe paired with modern recessed ceiling lighting.',
    image: '/assets/aistudio/33_5608014c.jpg',
    imageAlt: 'Elegant living space with dimensional geometric feature wall',
    imagePositionClass: 'object-center',
    relatedService: '3D Wallpaper',
  },
  {
    id: 'contemporary-led-wall',
    title: 'Contemporary LED Wall',
    category: 'LED Feature Wall · Lighting',
    summary:
      'Custom architectural wall frames with concealed warm backlighting, lower display niches, and ceiling downlights.',
    image: '/assets/aistudio/5_4163c59e.jpg',
    imageAlt: 'Contemporary backlit LED TV feature wall with recessed shelves',
    imagePositionClass: 'object-[50%_28%]',
    relatedService: 'LED Wall',
  },
  {
    id: 'decorative-pop-ceiling',
    title: 'Decorative Chinioti Ceiling',
    category: 'Chinioti Craft · Drawing Room',
    summary:
      'Intricate carved relief ceiling patterns combining timeless heritage geometry with warm ambient perimeter light.',
    image: '/src/assets/images/chinioti_decorative_ceiling_1795848457044.jpg',
    imageAlt: 'Decorative Chinioti ceiling concept with classic geometric plaster relief',
    imagePositionClass: 'object-center',
    relatedService: 'Chinioti Ceiling',
  },
  {
    id: 'luxury-wall-moulding',
    title: 'Luxury Wall Moulding',
    category: 'Wall Moulding · Paint Work',
    summary:
      'Balanced architectural wall panels finished in warm ivory matte paint beneath layered ceiling cornice details.',
    image: '/assets/aistudio/22_f357f8cf.jpg',
    imageAlt: 'Luxury ivory wall moulding and smooth painted finish in a bright living room',
    imagePositionClass: 'object-center',
    relatedService: 'Wall Moulding',
  },
  {
    id: 'modern-ceiling-and-wallpaper',
    title: 'Modern China Ceiling Design',
    category: 'China Ceiling · Border Gola',
    summary:
      'Tufted centerpiece ceiling framed with warm golden border trim and stepped architectural slats.',
    image: '/assets/aistudio/44_45b20f59.jpg',
    imageAlt: 'Modern decorative China ceiling with tufted panel and gold border trim',
    imagePositionClass: 'object-center',
    relatedService: 'China Ceiling',
  },
];

export const INSPIRATION_ITEMS: InspirationItem[] = [
  {
    id: 'pop-ideas',
    kicker: 'Ceiling Architecture',
    title: 'Modern POP Ceiling Ideas',
    description:
      'Layer clean recessed coves with perimeter border gola to create soft indirect light without overwhelming room height.',
    image: '/src/assets/images/pop_china_ceiling_1795848456053.jpg',
    imageAlt: 'Modern POP ceiling idea featuring warm linear cove light',
    relatedService: 'POP Ceiling',
  },
  {
    id: 'wallpaper-ideas',
    kicker: 'Wall Textures',
    title: 'Elegant 3D Wallpaper Designs',
    description:
      'Warm ivory and sandstone geometric textures catch natural daylight to add quiet depth behind seating and beds.',
    image: '/src/assets/images/wallpaper_3d_interior_1795848456894.jpg',
    imageAlt: 'Neutral 3D geometric wallpaper design idea in daylight',
    relatedService: '3D Wallpaper',
  },
  {
    id: 'led-wall-ideas',
    kicker: 'Ambient Lighting',
    title: 'Beautiful LED Wall Concepts',
    description:
      'Pair illuminated display shelves and warm LED spotlights to turn a living room wall into a balanced focal point.',
    image: '/assets/aistudio/111_138a8f0b.jpg',
    imageAlt: 'White LED TV media wall concept with warm recessed shelving lights',
    imagePositionClass: 'object-[50%_38%]',
    relatedService: 'LED Wall',
  },
  {
    id: 'moulding-ideas',
    kicker: 'Classic Framing',
    title: 'Stylish Wall Moulding Ideas',
    description:
      'Proportionally spaced panel mouldings painted in rich matte charcoal or warm neutrals bring tailored structure to plain walls.',
    image: '/assets/aistudio/444_a9d4b6e5.jpg',
    imageAlt: 'Stylish charcoal matte wall moulding frames under ceiling spotlights',
    imagePositionClass: 'object-[50%_42%]',
    relatedService: 'Wall Moulding',
  },
];
