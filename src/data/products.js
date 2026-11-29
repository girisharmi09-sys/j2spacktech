export const flexibleProducts = [
  {
    id: 'stand-up-pouches',
    name: 'Stand-Up Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Versatile stand-up packaging solutions designed for attractive product presentation and convenient storage.',
    details:
      'Engineered with a stable bottom gusset that allows the pouch to stand upright on retail shelves. Ideal for snacks, dry fruits, coffee, spices, pet food, and personal care products.',
    features: [
      'Self-standing bottom gusset',
      'High-barrier lamination options',
      'Optional tear notch & euro slot',
      'Supports glossy, matte & metallic finishes',
    ],
    accent: '#246BFE',
    image: '/images/stand-up-pouch.jpg',
    visualType: 'stand-up',
  },
  {
    id: 'side-gusset-pouches',
    name: 'Side Gusset Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Space-efficient packaging with expandable sides for increased product capacity.',
    details:
      'Designed with pleated side gussets that expand when filled, maximizing internal volume while maintaining a sleek, compact footprint for efficient shipping and shelf stacking.',
    features: [
      'Expandable side gussets for higher volume',
      'Compact rectangular profile when filled',
      'Strong heat-sealed seams',
      'Ideal for coffee, tea, grains & powders',
    ],
    accent: '#1E40AF',
    image: '/images/side-gusset-pouch.jpg',
    visualType: 'side-gusset',
  },
  {
    id: 'flat-bottom-pouches',
    name: 'Flat Bottom Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Premium flat-bottom packaging offering stability and an elegant shelf appearance.',
    details:
      'Combines the stability of a box with the material efficiency of a flexible pouch. Five printable panels provide maximum brand visibility from every angle.',
    features: [
      'Box-style flat base for superior stability',
      'Five-panel branding surface',
      'Corner-sealed structural integrity',
      'Optional front-pocket or top zipper',
    ],
    accent: '#0F172A',
    image: '/images/flat-bottom-pouch.jpg',
    visualType: 'flat-bottom',
  },
  {
    id: 'three-side-seal-pouches',
    name: '3-Side Seal Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Practical sealed packaging solutions suitable for various product applications.',
    details:
      'A classic, cost-effective flat pouch sealed on three sides with one open end for filling. Widely used for single-serve sachets, pharmaceuticals, condiments, and flat items.',
    features: [
      'Clean, flat, space-saving profile',
      'Hermetic 3-side heat sealing',
      'Easy-tear notch compatibility',
      'Suitable for vacuum & nitrogen flushing',
    ],
    accent: '#2563EB',
    image: '/images/three-side-seal-pouch.jpg',
    visualType: 'three-side-seal',
  },
  {
    id: 'zipper-pouches',
    name: 'Zipper Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Convenient resealable packaging designed for easy opening and closing.',
    details:
      'Equipped with a precision press-to-close or slider zipper that preserves product freshness after opening, enhancing consumer convenience and reducing food waste.',
    features: [
      'Durable resealable press-to-close zipper',
      'Tamper-evident tear-off top strip',
      'Keeps contents fresh after opening',
      'Available in clear window & full-print styles',
    ],
    accent: '#1D4ED8',
    image: '/images/zipper-pouch.jpg',
    visualType: 'zipper',
  },
  {
    id: 'spout-pouches',
    name: 'Spout Pouches',
    category: 'Flexible Packaging',
    shortDescription:
      'Flexible packaging featuring a convenient spout for suitable liquid and semi-liquid products.',
    details:
      'A lightweight, shatterproof alternative to rigid bottles and jars. Fitted with a secure screw-cap spout for controlled, mess-free pouring of liquids, sauces, oils, and beverages.',
    features: [
      'Leak-proof welded spout & screw cap',
      'Lightweight & shatter-resistant',
      'Controlled pouring & resealability',
      'Ideal for beverages, oils, sauces & detergents',
    ],
    accent: '#0284C7',
    image: '/images/spout-pouch.jpg',
    visualType: 'spout',
  },
];

export const wovenSizes = [
  { weight: '5 KG', label: 'Compact Retail', heightClass: 'h-36 sm:h-40', widthClass: 'w-24 sm:w-28' },
  { weight: '10 KG', label: 'Standard Pack', heightClass: 'h-44 sm:h-48', widthClass: 'w-28 sm:w-32' },
  { weight: '20 KG', label: 'Bulk Pack', heightClass: 'h-52 sm:h-56', widthClass: 'w-32 sm:w-36' },
  { weight: '25 KG', label: 'Commercial', heightClass: 'h-56 sm:h-64', widthClass: 'w-36 sm:w-40' },
  { weight: '50 KG', label: 'Industrial', heightClass: 'h-64 sm:h-72', widthClass: 'w-40 sm:w-48' },
];

export const wovenProducts = [
  {
    id: 'custom-pp-woven-bags',
    name: 'Custom PP Woven Bags',
    category: 'PP Woven Bags',
    shortDescription:
      'Customizable woven bags designed for different business and packaging needs.',
    details:
      'High-tensile polypropylene woven sacks tailored to your exact dimensions, GSM, lamination, and load requirements for agriculture, grains, fertilizers, and industrial goods.',
    features: [
      'Available in 5 KG to 50 KG capacities',
      'Laminated & unlaminated options',
      'High tear & puncture resistance',
      'Custom dimensions & gusset options',
    ],
    image: '/images/pp-woven-custom.jpg',
    visualType: 'woven-custom',
  },
  {
    id: 'd-cut-bags',
    name: 'D-Cut Bags',
    category: 'PP Woven Bags',
    shortDescription:
      'Convenient woven bags featuring a D-cut handle design.',
    details:
      'Designed with a clean die-cut D-shaped handle at the top for effortless carrying. Popular for retail, rice, flour, and consumer-facing bulk packaging.',
    features: [
      'Ergonomic die-cut D-handle',
      'Reinforced top fold for durability',
      'Crisp multi-color printing surface',
      'Reusable & moisture-resistant',
    ],
    visualType: 'woven-dcut',
  },
  {
    id: 'handle-bags',
    name: 'Handle Bags',
    category: 'PP Woven Bags',
    shortDescription:
      'Functional woven bags with integrated handles for easy carrying.',
    details:
      'Fitted with sturdy stitched or welded loop handles for comfortable heavy-load transport, combining industrial strength with retail-ready convenience.',
    features: [
      'Heavy-duty stitched loop handles',
      'Comfortable grip for 5 KG – 25 KG loads',
      'BOPP laminated finish options',
      'Ideal for retail & wholesale distribution',
    ],
    image: '/images/pp-woven-handle.jpg',
    visualType: 'woven-handle',
  },
  {
    id: 'printed-woven-bags',
    name: 'Printed Woven Bags',
    category: 'PP Woven Bags',
    shortDescription:
      'Custom printed woven bags that help businesses showcase their brand identity.',
    details:
      'High-definition flexographic or BOPP rotogravure printed woven bags that turn bulk industrial and agricultural packaging into a powerful brand statement.',
    features: [
      'Vibrant multi-color custom branding',
      'BOPP glossy or matte lamination',
      'UV-stabilized & weather-resistant',
      'Sharp barcode & product info clarity',
    ],
    visualType: 'woven-printed',
  },
];

export const allProductNames = [
  ...flexibleProducts.map((p) => p.name),
  ...wovenProducts.map((p) => p.name),
];
