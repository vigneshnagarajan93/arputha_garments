import { FabricSpec, ProductItem, ProductCategory, ManufacturingStep, ComplianceBadge } from '../types';

export const COMPANY_DETAILS = {
  name: 'Arputha Garments',
  tagline: 'Precision Knitwear Manufacturing & Global Export Excellence',
  location: 'Tirupur, Tamil Nadu, India',
  established: '1998',
  phone: '0421-4352331',
  mobile: '+91 98942 14186',
  email: 'exports@arputhagarments.com',
  address: 'No. 4, Deivanaiyammal Layout, Perichi Palayam (East), Dharapuram Road, Tirupur – 641608, Tamil Nadu, India',
  annualCapacity: '15,000,000+ Units / Year',
  exportMarkets: ['Europe (EU)', 'United States (USA)', 'United Kingdom (UK)', 'Middle East (UAE, KSA)', 'Australia'],
  certifications: ['OEKO-TEX Standard 100', 'GOTS Organic Certified', 'SEDEX SMETA Audited', 'WRAP Certified', 'ISO 9001:2015'],
};

export const FABRIC_SPECS: FabricSpec[] = [
  {
    id: 'single-jersey',
    name: '100% Combed Single Jersey',
    category: 'Basics & Premium Tees',
    composition: '100% Organic Combed Cotton',
    weightGsm: '140 - 220 GSM',
    gauge: '24 GG / 28 GG Circular Knit',
    knitType: 'Single Jersey Weave',
    applications: ['Premium T-Shirts', 'Crewnecks', 'Sleepwear', 'Kids Tops'],
    features: ['Pre-shrunk (max 3% shrinkage)', 'Bio-polished smooth handfeel', 'Low pilling count', 'AZO-free eco dyeable'],
    textureUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800',
    finishOptions: ['Enzyme Bio-Wash', 'Silicon Softener Finish', 'Vintage Garment Dye', 'Peach Finish'],
    certifications: ['GOTS', 'OEKO-TEX Class 1'],
    stretch: 'Medium',
    breathability: '98% High Air Flow',
  },
  {
    id: 'french-terry',
    name: 'Heavyweight Loopback French Terry',
    category: 'Fleece & Loungewear',
    composition: '100% Cotton OR 80/20 Cotton-Poly',
    weightGsm: '280 - 360 GSM',
    gauge: '20 GG 3-Thread Loop Fleece',
    knitType: 'Unbrushed Diagonal Terry Loop',
    applications: ['Luxury Streetwear Hoodies', 'Heavy Sweatpants', 'Over-sized Crewnecks'],
    features: ['Structured architectural drape', 'Cozy moisture-absorbing loop back', 'Dimensional stability after washing'],
    textureUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
    finishOptions: ['Carbon Brushed Finish', 'Acid Wash', 'Water Repellent Hydrophobic Coating'],
    certifications: ['OEKO-TEX Standard 100', 'SEDEX'],
    stretch: 'Low',
    breathability: 'High Thermal Retention',
  },
  {
    id: 'pique-cotton',
    name: 'Honeycomb Cotton Piqué',
    category: 'Corporate & Active Polos',
    composition: '100% Compact Spun Cotton',
    weightGsm: '180 - 240 GSM',
    gauge: '24 GG Double Piqué Knit',
    knitType: 'Textured Waffle Grid',
    applications: ['Collar Polo Shirts', 'Golf Apparel', 'Executive Uniforms'],
    features: ['Crisp collar retention', 'Enhanced breathability matrix', 'High colorfastness (Grade 4.5+)'],
    textureUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    finishOptions: ['Mercerized Luster Finish', 'Anti-Microbial Treatment', 'Quick-Dry Finish'],
    certifications: ['ISO 9001', 'OEKO-TEX'],
    stretch: 'Medium',
    breathability: 'Maximum Ventilation',
  },
  {
    id: 'rib-interlock',
    name: 'Double Knit Cotton Interlock & Rib',
    category: 'Structure & Innerwear',
    composition: '95% Cotton / 5% Elastane (Lycra®)',
    weightGsm: '200 - 280 GSM',
    gauge: '18 GG / 1x1 & 2x2 Rib',
    knitType: 'Reversible Interlock Structure',
    applications: ['Bodycon Tops', 'Baby Bodysuits', 'Ribbed Cuffs & Collars', 'Athleisure Layers'],
    features: ['Superb 4-way elastic memory', 'Smooth mirrored surface on both sides', 'Snag-resistant high tension'],
    textureUrl: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&q=80&w=800',
    finishOptions: ['Soft Touch Emulsion', 'Anti-Static Finish', 'Chlorine Resistant Elastane'],
    certifications: ['GOTS Organic', 'OEKO-TEX Class 1 Baby Safe'],
    stretch: '4-Way Elastic',
    breathability: 'Balanced Flex Breathability',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'mens-casualwear',
    title: "Men's Casualwear & Streetwear",
    subtitle: 'Heavyweight basics, boxy tees, and structured fleece hoodies for European & US streetwear labels.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1000',
    gsmRange: '160 - 360 GSM',
    moq: '500 Pcs per style/color',
    materials: ['100% Organic Combed Cotton', 'Heavy Terry Loop', 'Cotton/Elastane Blend'],
    itemsCount: 14,
    description: 'Specialized high-density knitting tailored for drop-shoulder fits, vintage wash finishes, custom puff screen prints, and reinforced double-needle cover stitching.',
  },
  {
    id: 'womens-basics',
    title: "Women's Essential Knits",
    subtitle: 'Ultra-soft slub jersey, ribbed bodysuits, cropped hoodies, and rib-knit loungewear sets.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
    gsmRange: '130 - 260 GSM',
    moq: '500 Pcs per style/color',
    materials: ['Supima Cotton', 'Modal/Cotton Blend', 'Spandex Interlock'],
    itemsCount: 18,
    description: 'Precision cut-and-sew contours with flawless flatlock seam finishes, delicate neckline trims, and vibrant eco-reactive dye fastness.',
  },
  {
    id: 'kids-innerwear',
    title: 'Kids & Organic Babywear',
    subtitle: 'Hypoallergenic, OEKO-TEX Class 1 certified organic cotton infant bodysuits, sleepsuits & children knits.',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1000',
    gsmRange: '120 - 200 GSM',
    moq: '1,000 Pcs per style/color',
    materials: ['100% GOTS Certified Organic Cotton', 'Nickel-Free Snaps'],
    itemsCount: 12,
    description: '100% metal-detector verified garments with zero chemical residues, tagless thermal printed neck labels, and ultra-gentle flat seam construction.',
  },
  {
    id: 'activewear',
    title: 'Performance Athleisure & Sportswear',
    subtitle: 'Moisture-wicking mesh, breathable athletic tees, compression shorts, and quick-dry polo shirts.',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=1000',
    gsmRange: '140 - 240 GSM',
    moq: '500 Pcs per style/color',
    materials: ['Polyester/Spandex Micro-Mesh', 'Bamboo Cotton', 'Recycled Poly (RPET)'],
    itemsCount: 10,
    description: 'Engineered with quick-dry capillary channel yarns, anti-odor silver ion finishing, reflective heat transfer logos, and high-stretch cover stitching.',
  }
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'heavyweight-oversized-tee',
    name: '240 GSM Oversized Heavyweight Tee',
    categoryId: 'mens-casualwear',
    gsm: 240,
    composition: '100% Combed Compact Cotton',
    moq: '500 Units',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    features: ['1x1 Rib Collar with Lycra', 'Drop-shoulder architectural cut', 'Bio-washed zero pilling', 'Double needle hem'],
    tags: ['Best Seller', 'Streetwear Standard', 'Custom Print Ready'],
    description: 'The definitive luxury streetwear basic. Engineered with thick 240 GSM single jersey that holds structure impeccably while offering cloud-like softness.',
    colors: ['#0D0F12', '#E6E2DD', '#3A3F47', '#C86D51', '#4A5D4E']
  },
  {
    id: 'luxury-loopback-hoodie',
    name: '340 GSM French Terry Boxy Hoodie',
    categoryId: 'mens-casualwear',
    gsm: 340,
    composition: '100% Cotton Unbrushed Loopback',
    moq: '500 Units',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800',
    features: ['Double-layer self fabric hood', 'Deep kangaroo pouch pocket', 'Heavy 2x2 rib cuffs', 'Pre-shrunk treatment'],
    tags: ['Heavyweight', 'Premium Fleece', 'Custom Embroidery'],
    description: 'Substantial 340 GSM loopback French terry hoodie built for luxury European retail brands. Zero drawstring clean hood design with dense cuff retention.',
    colors: ['#0D0F12', '#2B2D31', '#D4CEB8', '#7A221E']
  },
  {
    id: 'ribbed-seamless-bodysuit',
    name: '220 GSM Organic Ribbed Fitted Top',
    categoryId: 'womens-basics',
    gsm: 220,
    composition: '95% Organic Cotton / 5% Elastane',
    moq: '500 Units',
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=800',
    features: ['2x1 Fine Stretch Rib', 'Soft snap crotch enclosure', 'Non-chafing flatlock stitching', 'High recovery elasticity'],
    tags: ['Organic Cotton', 'High Flex', 'Eco Dye'],
    description: 'Sculpting rib-knit basic top featuring incredible shape retention, OEKO-TEX certified skin-friendly dyes, and seamless side contours.',
    colors: ['#F4F5F7', '#1E2127', '#8C7A6B', '#D1A390']
  },
  {
    id: 'mercerized-golf-polo',
    name: '200 GSM Mercerized Piqué Collar Polo',
    categoryId: 'mens-casualwear',
    gsm: 200,
    composition: '100% Mercerized Long-Staple Cotton',
    moq: '500 Units',
    image: 'https://images.unsplash.com/photo-1625910513413-73132d7f872d?auto=format&fit=crop&q=80&w=800',
    features: ['Silky lustrous mercerized finish', 'Flat-knit tipped collar & cuffs', 'Mother of Pearl buttons', 'Side vent slits'],
    tags: ['Corporate Apparel', 'High Luster', 'Resistant to Creasing'],
    description: 'Executive grade golf polo crafted from caustic-soda treated mercerized cotton yarn yielding superior luster, deep color retention, and silky drape.',
    colors: ['#141E30', '#243B55', '#E6E2DD', '#C86D51']
  },
  {
    id: 'gots-organic-baby-grow',
    name: '160 GSM GOTS Baby Bodysuit Pack',
    categoryId: 'kids-innerwear',
    gsm: 160,
    composition: '100% GOTS Certified Organic Cotton',
    moq: '1,000 Packs',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    features: ['Envelope neckline for easy changing', 'YKK® Nickel-free bottom snaps', 'Tagless screen printed neck specs', '100% Needle Detector Scanned'],
    tags: ['GOTS Certified', 'Hypoallergenic', 'Zero Metals'],
    description: 'Ultra-gentle 100% organic cotton interlock baby romper engineered for sensitive infant skin with zero harsh dyes or metal contaminants.',
    colors: ['#EFECE6', '#D8E2DC', '#FFE5D9', '#E8E8E8']
  },
  {
    id: 'moisture-wick-running-tee',
    name: '150 GSM Performance Aero-Mesh Tee',
    categoryId: 'activewear',
    gsm: 150,
    composition: '100% Recycled Poly Micro-Pinhead Mesh',
    moq: '500 Units',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    features: ['Quick-dry moisture transport', '3M® Reflective rear transfer', 'Anti-bacterial silver ion tech', 'Chafe-free ergonomic seams'],
    tags: ['Performance Mesh', 'Recycled RPET', 'Quick Dry'],
    description: 'Engineered for high-intensity athletics. Micro-porous pinhead mesh construction accelerates sweat evaporation while maintaining ultralight weight.',
    colors: ['#0F172A', '#0284C7', '#DC2626', '#10B981']
  }
];

export const MANUFACTURING_STEPS: ManufacturingStep[] = [
  {
    stepNumber: 1,
    title: 'Yarn Selection & Precision Knitting',
    subtitle: 'Automated Circular Knitting Technology',
    duration: '3 - 5 Days',
    description: 'We source premier combed compact cotton yarns (20s to 40s count) from verified mills. Our state-of-the-art Fukuhara & Terrot circular knitting machines operate in temperature-controlled facilities to manufacture uniform gauge fabric free from slubs or tension variations.',
    machineType: 'Fukuhara & Terrot 24-32 GG Circular Knitting Machines',
    qualityCheck: 'Online Yarn Tension Monitoring & Continuous Loop Inspection',
    image: 'https://images.unsplash.com/photo-1605289355680-75fb41239154?auto=format&fit=crop&q=80&w=800',
    keyStats: [
      { label: 'Knitting Machines', value: '45+ Units' },
      { label: 'Gauge Precision', value: '18 - 32 GG' },
      { label: 'Daily Knitted Output', value: '18,000 Kgs' }
    ]
  },
  {
    stepNumber: 2,
    title: 'Zero Liquid Discharge (ZLD) Dyeing & Bio-Finishing',
    subtitle: 'Eco-Friendly Dyeing & Processed Water Recycling',
    duration: '4 - 6 Days',
    description: 'Operating in alignment with Tirupur’s world-renowned Zero Liquid Discharge (ZLD) environmental standard. 100% of dyehouse water is purified and reused. We utilize OEKO-TEX Class 1 reactive dyes ensuring colorfastness (Grade 4.5+) and zero AZO toxins.',
    machineType: 'Fong’s Soft-Flow Dyeing Machines & Santex Continuous Relax Dryers',
    qualityCheck: 'Datacolor® Spectrophotometer Color Matching & Shrinkage Lab Tests',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
    keyStats: [
      { label: 'Water Recycled', value: '100% ZLD' },
      { label: 'Color Fastness', value: 'Grade 4.5+' },
      { label: 'Dye Standard', value: 'OEKO-TEX 100' }
    ]
  },
  {
    stepNumber: 3,
    title: 'Pattern Making & Automated CAD Cutting',
    subtitle: 'Computerized Gerber Spreading & Precision Cutting',
    duration: '2 - 3 Days',
    description: 'Digital pattern nesting software maximizes fabric yield and reduces textile waste to under 3%. Automatic Gerber fabric spreaders lay relaxed rolls with zero stretch before high-speed CNC cutting heads stamp out precise garment panels.',
    machineType: 'Gerber Technology Automated Cutter & Pattern Digitizers',
    qualityCheck: '100% Panel-to-Panel Color Shade Sorting & Dimension Auditing',
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800',
    keyStats: [
      { label: 'Cutting Tolerance', value: '± 0.5 mm' },
      { label: 'Fabric Yield Efficiency', value: '88%+' },
      { label: 'CAD Nesting Time', value: 'Instant' }
    ]
  },
  {
    stepNumber: 4,
    title: 'Garment Assembly & In-Line QC',
    subtitle: 'Juki Automated Assembly & Needle Detection Scanning',
    duration: '5 - 7 Days',
    description: 'Skilled artisans operate ergonomic Juki stitching stations with automatic thread trimmers. Every production line incorporates 4-point in-line inspection for seam strength, SPI (Stitches Per Inch) consistency, collar alignment, and print quality.',
    machineType: 'Juki & Pegasus Direct-Drive Overlock & Flatlock Machines',
    qualityCheck: 'In-line AQL 2.5 Inspection & 100% Conveyorized Needle Metal Detection',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800',
    keyStats: [
      { label: 'Production Lines', value: '12 Modular Lines' },
      { label: 'Metal Detector Pass', value: '100% Scanned' },
      { label: 'AQL Defect Rate', value: '< 0.5%' }
    ]
  },
  {
    stepNumber: 5,
    title: 'Custom Branding, Packaging & Global Freight',
    subtitle: 'Palletized Container Shipping to Worldwide Ports',
    duration: '2 - 4 Days',
    description: 'Garments receive custom woven labels, FSC certified hangtags, polybag steam pressing, and barcode labeling. Packed in heavy-duty corrugated export cartons, palletized, and dispatched to Chennai or Tuticorin ports for air or sea freight.',
    machineType: 'Tunnel Steam Finishers & Automated Polybag Sealing',
    qualityCheck: 'Pre-Shipment Container Loading Audits & Humidity Meter Inspections',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    keyStats: [
      { label: 'Monthly Export Vol.', value: '1.2M Garments' },
      { label: 'Lead Time Reliability', value: '99.4%' },
      { label: 'Port Proximity', value: 'Direct Highway Link' }
    ]
  }
];

export const COMPLIANCE_BADGES: ComplianceBadge[] = [
  {
    id: 'oeko-tex',
    name: 'OEKO-TEX® Standard 100',
    organization: 'International Association for Research and Testing in Textile Ecology',
    description: 'Guarantees the finished garments are completely free from harmful chemicals, heavy metals, and toxic dyes. Safe for human contact.',
    iconName: 'ShieldCheck',
    validUntil: '2027'
  },
  {
    id: 'gots',
    name: 'Global Organic Textile Standard (GOTS)',
    organization: 'GOTS International Working Group',
    description: 'Certifies the entire supply chain from organic cotton fiber harvesting to environmental and social responsible manufacturing.',
    iconName: 'Leaf',
    validUntil: '2027'
  },
  {
    id: 'sedex',
    name: 'SEDEX SMETA Audited',
    organization: 'Supplier Ethical Data Exchange',
    description: 'Comprehensive 4-Pillar audit verifying fair labor standards, health & safety, environmental management, and business ethics.',
    iconName: 'Award',
    validUntil: '2027'
  },
  {
    id: 'wrap',
    name: 'WRAP Gold Certification',
    organization: 'Worldwide Responsible Accredited Production',
    description: 'Independent certification demonstrating commitment to lawful, humane, and ethical manufacturing practices.',
    iconName: 'CheckCircle2',
    validUntil: '2027'
  }
];

export const TIRUPUR_STATS = [
  { label: 'India Knitwear Export Capital', value: '90%' },
  { label: 'Annual Factory Capacity', value: '15M+ Units' },
  { label: 'Zero Liquid Discharge', value: '100% Water Reused' },
  { label: 'Average Export Lead Time', value: '30 - 45 Days' },
  { label: 'Countries Exported To', value: '45+ Nations' },
  { label: 'Custom GSM Range', value: '120 - 360 GSM' }
];
