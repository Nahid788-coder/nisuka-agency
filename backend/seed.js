import 'dotenv/config';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js';
import Project from './models/Project.js';

const MATERIALS = [
    { name: 'Mild Steel', multiplier: 1 },
    { name: 'Stainless Steel 304', multiplier: 1.6 },
    { name: 'Stainless Steel 316', multiplier: 1.9 },
    { name: 'Aluminium 6061', multiplier: 1.4 },
    { name: 'Brass C360', multiplier: 2.2 },
];

const FINISHES = [
    { name: 'Mill Finish', multiplier: 1 },
    { name: 'Powder Coated', multiplier: 1.12 },
    { name: 'Hot-Dip Galvanized', multiplier: 1.18 },
    { name: 'Anodized', multiplier: 1.25 },
    { name: 'Mirror Polished', multiplier: 1.35 },
];

const PRODUCTS = [
    {
        name: 'I-Beam Structural Steel',
        category: 'structural-steel',
        tagline: 'Hot-rolled load-bearing beams for high-rise & infrastructure.',
        description: 'IS 2062 Grade E250 / E350 hot-rolled I-beams for load-bearing applications. Available in standard ISMB, ISWB, and ISJB profiles. Tested for tensile strength, yield, and elongation per BIS standards.\n\nRolled at our Bhilai plant — 6m, 9m, 12m standard lengths, custom up to 24m on request.',
        coverImage: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80',
        images: [
            'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80',
            'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&q=80',
        ],
        basePrice: 78,
        priceUnit: 'per-kg',
        materials: MATERIALS.slice(0, 2),
        finishes: FINISHES.slice(0, 3),
        leadTimeDays: 14,
        minQuantity: 100,
        certifications: ['IS 2062', 'ISO 9001:2015', 'BIS Certified'],
        applications: ['High-rise construction', 'Bridges', 'Industrial sheds', 'Power plants'],
        specs: [
            { key: 'Yield Strength', value: '250–350 MPa' },
            { key: 'Tensile Strength', value: '410–490 MPa' },
            { key: 'Elongation', value: '23%' },
            { key: 'Standard Lengths', value: '6m / 9m / 12m' },
        ],
        featured: true,
    },
    {
        name: 'CNC Precision Machined Components',
        category: 'precision-machined',
        tagline: 'Tolerances down to ±0.005mm — aerospace & medical grade.',
        description: 'Five-axis CNC machined parts with surface roughness Ra 0.4 and dimensional tolerance to ±0.005mm. First-article inspection on every batch. CMM-verified.\n\nUsed by Tier-1 aerospace suppliers and medical device manufacturers. Full material traceability.',
        coverImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
        images: [
            'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
            'https://images.unsplash.com/photo-1565462900146-5e6db6e4a932?w=1200&q=80',
        ],
        basePrice: 240,
        priceUnit: 'per-piece',
        materials: MATERIALS,
        finishes: FINISHES,
        leadTimeDays: 21,
        minQuantity: 50,
        certifications: ['AS9100D', 'ISO 13485', 'NADCAP'],
        applications: ['Aerospace components', 'Medical instruments', 'Robotics', 'Defense'],
        specs: [
            { key: 'Tolerance', value: '±0.005mm' },
            { key: 'Surface Finish', value: 'Ra 0.4' },
            { key: 'Max Part Size', value: '800 × 600 × 500mm' },
            { key: 'Inspection', value: 'CMM + first-article' },
        ],
        featured: true,
    },
    {
        name: 'High-Tensile Industrial Fasteners',
        category: 'fasteners',
        tagline: 'Grade 8.8, 10.9, 12.9 bolts — DIN, ISO, ASTM compliant.',
        description: 'Heat-treated and zinc-plated bolts, nuts, washers, and threaded rods. Property class 8.8, 10.9, and 12.9. Salt-spray tested to 240+ hours. Lot traceability via laser-etched batch codes.\n\nIn-stock standard sizes from M6 to M64; custom thread pitches and hex sizes on request.',
        coverImage: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=1200&q=80',
        images: ['https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=1200&q=80'],
        basePrice: 12,
        priceUnit: 'per-piece',
        materials: MATERIALS.slice(0, 4),
        finishes: FINISHES.slice(0, 4),
        leadTimeDays: 7,
        minQuantity: 500,
        certifications: ['ISO 898-1', 'ASTM A325', 'DIN 6914'],
        applications: ['Structural bolting', 'Wind turbines', 'Bridge fastening', 'Heavy machinery'],
        specs: [
            { key: 'Property Classes', value: '8.8 / 10.9 / 12.9' },
            { key: 'Size Range', value: 'M6 – M64' },
            { key: 'Salt-Spray', value: '240+ hours' },
            { key: 'Thread Standards', value: 'ISO, UNF, UNC' },
        ],
        featured: true,
    },
    {
        name: 'Seamless Industrial Pipes',
        category: 'industrial-pipes',
        tagline: 'High-pressure seamless pipes for oil, gas, and chemical lines.',
        description: 'Seamless and ERW pipes from 1/2" to 24" diameter. Schedule 40, 80, 160, XXS. Hydrostatically tested. Suitable for high-temperature and high-pressure applications.\n\nMaterials per ASTM A106, A53, A335. Custom lengths up to 12m.',
        coverImage: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=1200&q=80',
        images: ['https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=1200&q=80'],
        basePrice: 145,
        priceUnit: 'per-meter',
        materials: MATERIALS.slice(0, 3),
        finishes: FINISHES.slice(0, 3),
        leadTimeDays: 18,
        minQuantity: 50,
        certifications: ['ASTM A106', 'API 5L', 'IBR'],
        applications: ['Oil & gas pipelines', 'Refineries', 'Power plants', 'Chemical plants'],
        specs: [
            { key: 'Diameter Range', value: '1/2" – 24"' },
            { key: 'Schedules', value: '40 / 80 / 160 / XXS' },
            { key: 'Test Pressure', value: 'Hydrostatic, IBR' },
            { key: 'Max Length', value: '12m' },
        ],
    },
    {
        name: 'Custom Sheet Metal Fabrication',
        category: 'sheet-metal',
        tagline: 'Laser-cut, formed, welded — from prototype to production.',
        description: '6kW fiber laser cutting (up to 25mm steel), CNC press brake (300T capacity), MIG/TIG welding, and powder coating — all under one roof. Submit DXF or STEP, get parts in 7–14 days.\n\nRapid prototyping available with 48-hour turnaround on small batches.',
        coverImage: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80',
        images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80'],
        basePrice: 380,
        priceUnit: 'per-sq-ft',
        materials: MATERIALS,
        finishes: FINISHES,
        leadTimeDays: 10,
        minQuantity: 1,
        certifications: ['ISO 9001:2015', 'IATF 16949'],
        applications: ['Enclosures & cabinets', 'Automotive panels', 'HVAC ducting', 'Equipment housings'],
        specs: [
            { key: 'Max Sheet Size', value: '3000 × 1500mm' },
            { key: 'Max Thickness', value: '25mm steel' },
            { key: 'Bending', value: '300T press brake' },
            { key: 'Welding', value: 'MIG / TIG / Spot' },
        ],
        featured: true,
    },
    {
        name: 'Heavy Custom Fabrication',
        category: 'custom-fabrication',
        tagline: 'Pressure vessels, structural assemblies, turnkey fabrication.',
        description: 'Full in-house heavy fabrication — from engineering design to certified delivery. Pressure vessels, storage tanks, structural steel assemblies, and custom one-off projects.\n\nIBR, ASME U-stamp, and PED 2014/68/EU certified. On-site installation and commissioning available.',
        coverImage: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=1200&q=80',
        images: ['https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=1200&q=80'],
        basePrice: 95,
        priceUnit: 'per-kg',
        materials: MATERIALS.slice(0, 3),
        finishes: FINISHES,
        leadTimeDays: 45,
        minQuantity: 1,
        certifications: ['ASME U-Stamp', 'IBR', 'PED 2014/68/EU'],
        applications: ['Pressure vessels', 'Storage tanks', 'Heat exchangers', 'Structural towers'],
        specs: [
            { key: 'Max Lift Capacity', value: '50 tons (overhead crane)' },
            { key: 'Max Vessel Diameter', value: '6m' },
            { key: 'Max Height', value: '24m' },
            { key: 'Welding Procedures', value: 'ASME Sec IX qualified' },
        ],
    },
];

const PROJECTS = [
    {
        name: 'Mumbai Trans-Harbour Link — Steelwork Package',
        client: 'MMRDA',
        sector: 'infrastructure',
        location: 'Mumbai, India',
        year: 2025,
        coverImage: 'https://images.unsplash.com/photo-1583445095369-9c651e7e5d34?w=1200&q=80',
        summary: '14,000 tonnes of structural steel delivered for India\'s longest sea bridge — on schedule, zero rework, ISO-traceable from mill to site.',
        challenge: 'Tide-bound delivery windows, stringent corrosion requirements (C5-M marine), and zero tolerance for site rework on a 22-km open-sea span.',
        solution: 'Mill-direct rolling with hot-dip galvanizing in our captive line. Just-in-time barging schedule synchronized with tidal windows. RFID-tagged sections for pier-by-pier traceability.',
        outcome: 'Delivered 6 weeks ahead of schedule. Zero rework. Recognized in MMRDA\'s 2025 supplier excellence report.',
        stats: [{ label: 'Steel delivered', value: '14,000 t' }, { label: 'Sections shipped', value: '2,400+' }, { label: 'Rework rate', value: '0%' }, { label: 'Schedule', value: '−6 weeks' }],
        featured: true,
    },
    {
        name: 'BPCL Kochi Refinery — Pressure Vessels',
        client: 'Bharat Petroleum',
        sector: 'oil-gas',
        location: 'Kochi, India',
        year: 2024,
        coverImage: 'https://images.unsplash.com/photo-1560732488-7b5e485f6504?w=1200&q=80',
        summary: 'Eight ASME U-stamped pressure vessels for a hydrocracker expansion — 60mm-thick SA-516 Gr 70 plates, full radiographic testing.',
        challenge: 'IBR + ASME dual certification under tight expansion schedule, with high-pressure (160 bar) hydrogen service requirements.',
        solution: 'Dedicated welding cell with ASME Sec IX qualified procedures. 100% radiographic testing. Third-party inspection by Lloyd\'s Register.',
        outcome: 'All vessels passed first-article inspection. Commissioned without leak or pressure-test failure.',
        stats: [{ label: 'Vessels', value: '8' }, { label: 'Plate thickness', value: '60mm' }, { label: 'Test pressure', value: '240 bar' }, { label: 'Failures', value: '0' }],
        featured: true,
    },
    {
        name: 'Tata Power 250MW Wind Farm — Tower Bolts',
        client: 'Tata Power Renewables',
        sector: 'energy',
        location: 'Gujarat, India',
        year: 2024,
        coverImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&q=80',
        summary: '180,000 high-tensile foundation and tower-flange bolts (M48 to M64, grade 10.9) for 50 wind turbine towers.',
        challenge: 'Salt-spray endurance for coastal site (C5-M), batch-level traceability, and zero-defect tolerance on safety-critical bolts.',
        solution: 'Hot-dip galvanized + topcoat dual-protection system. Laser-etched batch codes on every bolt for traceability. Salt-spray tested to 480 hours.',
        outcome: 'Two-year operational record: zero bolt failures, zero corrosion claims.',
        stats: [{ label: 'Bolts shipped', value: '180,000' }, { label: 'Salt-spray', value: '480h' }, { label: 'Failures', value: '0' }, { label: 'Towers', value: '50' }],
        featured: true,
    },
    {
        name: 'HAL Tejas Mk-2 — Airframe Brackets',
        client: 'Hindustan Aeronautics Limited',
        sector: 'aerospace',
        location: 'Bengaluru, India',
        year: 2025,
        coverImage: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=1200&q=80',
        summary: 'Five-axis CNC machined titanium and 7075-T6 aluminium airframe brackets for the Tejas Mk-2 prototype.',
        challenge: 'AS9100D / NADCAP requirements, ±0.005mm tolerance, full material traceability per AMS specs.',
        solution: 'Dedicated NADCAP cell, CMM verification on 100% of parts, lot-traceable raw material from approved AMS suppliers only.',
        outcome: 'Approved supplier status for HAL aerospace programs. Currently scaling for production-rate delivery.',
        stats: [{ label: 'Tolerance', value: '±0.005mm' }, { label: 'Inspection', value: '100% CMM' }, { label: 'Defects', value: '0 ppm' }],
    },
    {
        name: 'Adani Mundra Port — Cargo Handling Structures',
        client: 'Adani Ports & SEZ',
        sector: 'marine',
        location: 'Mundra, Gujarat',
        year: 2024,
        coverImage: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1200&q=80',
        summary: 'Heavy-lift gantry cranes, cargo handling structures, and quay-side mooring fixtures — 3,200 tonnes total.',
        challenge: 'C5-M marine corrosion class, 2m wave-load design, and seamless integration with on-site existing structures.',
        solution: 'Two-coat epoxy-polyurethane paint system, modular shop assembly, and on-site weld-out by certified field crew.',
        outcome: 'Commissioned on time. Inspection confirmed zero coating failures after 18 months in service.',
        stats: [{ label: 'Steel delivered', value: '3,200 t' }, { label: 'Cranes', value: '6' }, { label: 'On-time', value: '100%' }],
    },
    {
        name: 'L&T Hyderabad Metro — Viaduct Brackets',
        client: 'L&T Construction',
        sector: 'construction',
        location: 'Hyderabad, India',
        year: 2024,
        coverImage: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80',
        summary: '4,500 precision-fabricated brackets for elevated metro viaducts — laser cut, formed, and powder coated.',
        challenge: 'Geometric repeatability across 4,500 parts within ±0.5mm; site delivery synchronized with viaduct casting schedule.',
        solution: 'Dedicated laser-cutting line, single-pass forming jigs, and just-in-sequence shipping per viaduct pier.',
        outcome: 'Zero on-site rework. 100% on-schedule delivery across 18 months of installation.',
        stats: [{ label: 'Brackets', value: '4,500' }, { label: 'Tolerance', value: '±0.5mm' }, { label: 'Rework', value: '0%' }],
    },
];

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ Connected');

    await User.deleteMany({});
    await Product.deleteMany({});
    await Project.deleteMany({});

    await User.create({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        company: 'Helix Industrial',
        role: 'admin',
    });
    console.log('✓ Admin created');

    const products = await Product.insertMany(PRODUCTS);
    console.log(`✓ ${products.length} products`);

    const projects = await Project.insertMany(PROJECTS);
    console.log(`✓ ${projects.length} projects`);

    console.log('\n✓ Helix seeded.\nLogin: ' + process.env.ADMIN_EMAIL + ' / ' + process.env.ADMIN_PASSWORD);
    process.exit(0);
}

run().catch((err) => {
    console.error('✗ Seed failed:', err.message);
    process.exit(1);
});
