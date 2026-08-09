// Seeds the database with the actual content and images from the original
// histeel.in site, so the admin panel opens already populated instead of empty.
//
// Usage:
//   1. cd backend
//   2. Fill in backend/.env (Mongo URI, Cloudinary keys, admin email/password)
//   3. npm run seed
//
// Safe to re-run — it clears existing content-type documents first (but never
// touches Enquiries, since those are real customer submissions).

require('dotenv').config();
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { cloudinary } = require('../config/cloudinary');

const Admin = require('../models/Admin');
const Product = require('../models/Product');
const Service = require('../models/Service');
const Certification = require('../models/Certification');
const WorkExample = require('../models/WorkExample');
const Industry = require('../models/Industry');
const HomeContent = require('../models/HomeContent');
const Settings = require('../models/Settings');

// Path to the frontend's original image assets (adjust if you moved folders)
const FRONTEND_SRC = path.join(__dirname, '../../frontend/src/assets');
const FRONTEND_PUBLIC = path.join(__dirname, '../../frontend/public/lovable-uploads');

async function uploadImage(localPath) {
  const result = await cloudinary.uploader.upload(localPath, { folder: 'histeel' });
  return result.secure_url;
}

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // --- Admin user ---
  const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({
      loginId: process.env.ADMIN_LOGIN_ID,
      email: process.env.ADMIN_EMAIL,
      password: hashed,
    });
    console.log(`Admin created — Login ID: ${process.env.ADMIN_LOGIN_ID}, Email: ${process.env.ADMIN_EMAIL}`);
  } else {
    console.log('Admin already exists, skipping');
  }

  // --- Upload images ---
  console.log('Uploading images to Cloudinary (this can take a minute)...');
  const img = {
    heroMiningMilitary: await uploadImage(path.join(FRONTEND_SRC, 'hero-military-mining-bg.jpg')),
    militaryArmor: await uploadImage(path.join(FRONTEND_SRC, 'military-armor.jpg')),
    hiSteelArmor: await uploadImage(path.join(FRONTEND_SRC, 'hi-steel-armor.jpg')),
    wearSteel: await uploadImage(path.join(FRONTEND_SRC, 'wear-steel-plates.jpg')),
    scrapRecycling: await uploadImage(path.join(FRONTEND_SRC, 'scrap-recycling.jpg')),
    chromiumCarbide: await uploadImage(path.join(FRONTEND_SRC, 'chromium-carbide.jpg')),
    personalProtection: await uploadImage(path.join(FRONTEND_SRC, 'personal-protection.jpg')),
    armorPlates: await uploadImage(path.join(FRONTEND_SRC, 'services/real-armor-plates.jpg')),
    transparentArmor: await uploadImage(path.join(FRONTEND_SRC, 'services/real-transparent-armor.jpg')),
    fiberComposite: await uploadImage(path.join(FRONTEND_SRC, 'services/real-fiber-composite.jpg')),
    ceramicPlates: await uploadImage(path.join(FRONTEND_SRC, 'services/real-ceramic-plates.jpg')),
    aluminumArmor: await uploadImage(path.join(FRONTEND_SRC, 'services/real-aluminum-armor.jpg')),
    engineeringSteel: await uploadImage(path.join(FRONTEND_SRC, 'services/real-engineering-steel.jpg')),
    wearPlates: await uploadImage(path.join(FRONTEND_SRC, 'services/real-wear-plates.jpg')),
    excavatorBucket: await uploadImage(path.join(FRONTEND_SRC, 'services/real-excavator-bucket.jpg')),
    miningTransport: await uploadImage(path.join(FRONTEND_SRC, 'services/real-mining-transport.jpg')),
    crushingEquipment: await uploadImage(path.join(FRONTEND_SRC, 'services/real-crushing-equipment.jpg')),
    mineralProcessing: await uploadImage(path.join(FRONTEND_SRC, 'services/real-mineral-processing.jpg')),
    steelGears: await uploadImage(path.join(FRONTEND_SRC, 'services/real-steel-gears.jpg')),
    excavation: await uploadImage(path.join(FRONTEND_PUBLIC, '936e4936-8430-4829-9f84-0f1356c6b4eb.png')),
    transportation: await uploadImage(path.join(FRONTEND_PUBLIC, '478d24ae-9904-46d1-b7df-cb8ea47320d0.png')),
    crushing: await uploadImage(path.join(FRONTEND_PUBLIC, '53011ce5-fb44-4aa9-a571-b43d8db0c86a.png')),
    mineralProcessing2: await uploadImage(path.join(FRONTEND_PUBLIC, 'e7ce8189-dc58-43fa-9e99-016eb80ab425.png')),
    transmission: await uploadImage(path.join(FRONTEND_PUBLIC, '371d27eb-2618-4bda-a1e4-b1c8fb0bf44f.png')),
    shredderBlade: await uploadImage(path.join(FRONTEND_PUBLIC, '944f5c7a-a27c-43fc-bb7a-74d027401260.png')),
    workHopper: await uploadImage(path.join(FRONTEND_PUBLIC, '3a3a1133-59e6-4178-a334-dbc00142cfc4.png')),
    workCutting: await uploadImage(path.join(FRONTEND_PUBLIC, '4469ee35-57d4-4c27-bfc7-cb0d38216604.png')),
    workPipe: await uploadImage(path.join(FRONTEND_PUBLIC, '25d5195c-4bd1-4628-814e-05c62738d5fe.png')),
    workMilitaryVehicle: await uploadImage(path.join(FRONTEND_PUBLIC, 'fd31344a-7c5e-4dd9-957d-5ef0bb01d177.png')),
  };
  console.log('Image upload complete');

  // --- Clear existing content (not enquiries) ---
  await Promise.all([
    Product.deleteMany({}),
    Service.deleteMany({}),
    Certification.deleteMany({}),
    WorkExample.deleteMany({}),
    Industry.deleteMany({}),
  ]);

  // --- Products ---
  await Product.insertMany([
    { title: 'Military Armor', slug: 'military-armor', category: 'featured', shortDescription: 'High-grade ballistic protection solutions', image: img.militaryArmor, order: 1, featured: true },
    { title: 'HI Steel Armor™', slug: 'hi-steel-armor', category: 'featured', shortDescription: 'Premium wear-resistant steel solutions', image: img.hiSteelArmor, order: 2, featured: true },
    { title: 'AR & Wear Steel', slug: 'ar-wear-steel', category: 'featured', shortDescription: 'Abrasion resistant steel plates and products', image: img.wearSteel, order: 3, featured: true },
    { title: 'Scrap & Recycling', slug: 'scrap-recycling', category: 'featured', shortDescription: 'Specialized steel for recycling industry', image: img.scrapRecycling, order: 4, featured: true },
    { title: 'Chromium Carbide Overlay Steel', slug: 'chromium-carbide-overlay', category: 'featured', shortDescription: 'Ultra-hard overlay protection', image: img.chromiumCarbide, order: 5, featured: true },
    { title: 'Personal Bulletproof Protection', slug: 'personal-protection', category: 'featured', shortDescription: 'Individual protection solutions', image: img.personalProtection, order: 6, featured: true },
    { title: 'ROCKSTAR Series', slug: 'rockstar-series', category: 'wear-resistant', shortDescription: 'Wear-resistant steel grades', image: img.wearSteel, grades: ['ROCKSTAR 400', 'ROCKSTAR 450'], order: 7 },
    { title: 'GUARD Series', slug: 'guard-series', category: 'wear-resistant', shortDescription: 'Wear-resistant steel grades', image: img.wearSteel, grades: ['GUARD 400', 'GUARD 450', 'GUARD 500/550'], order: 8 },
    { title: 'POSAR / JFE EH Series', slug: 'posar-jfe-eh-series', category: 'wear-resistant', shortDescription: 'Wear-resistant steel grades', image: img.wearSteel, grades: ['POSAR 400', 'POSAR 450', 'POSAR 500', 'JFE EH 400', 'JFE EH 450', 'JFE EH 500'], order: 9 },
    { title: 'S690QL Series', slug: 's690ql-series', category: 'structural', shortDescription: 'High-strength structural steel', image: img.hiSteelArmor, grades: ['S690QL', 'S890QL', 'S960QL'], order: 10 },
    { title: 'QUEND Series', slug: 'quend-series', category: 'structural', shortDescription: 'High-strength structural steel', image: img.hiSteelArmor, grades: ['QUEND 700', 'QUEND 890', 'QUEND 960', 'QUEND 1100'], order: 11 },
    { title: 'POSTEN Series', slug: 'posten-series', category: 'structural', shortDescription: 'High-strength structural steel', image: img.hiSteelArmor, grades: ['POSTEN 780', 'POSTEN 580'], order: 12 },
  ]);

  // --- Services ---
  await Service.insertMany([
    { title: 'Armor Steel', slug: 'armor-steel', category: 'defence', shortDescription: 'Military grade ballistic protection steel plates and special steel', image: img.armorPlates, order: 1 },
    { title: 'Transparent Armor', slug: 'transparent-armor', category: 'defence', shortDescription: 'Bulletproof glass and transparent ballistic protection systems', image: img.transparentArmor, order: 2 },
    { title: 'Fiber Composite', slug: 'fiber-composite', category: 'defence', shortDescription: 'Advanced composite armor materials for enhanced protection', image: img.fiberComposite, order: 3 },
    { title: 'Ceramic Component', slug: 'ceramic-component', category: 'defence', shortDescription: 'High-performance ceramic armor plates and ballistic components', image: img.ceramicPlates, order: 4 },
    { title: 'Advance Engineering', slug: 'advance-engineering', category: 'defence', shortDescription: 'Precision engineered steel components for defense applications', image: img.engineeringSteel, order: 5 },
    { title: 'Aluminium Armor', slug: 'aluminium-armor', category: 'defence', shortDescription: 'Lightweight aluminum ballistic protection and exotic alloys', image: img.aluminumArmor, order: 6 },
    { title: 'Excavation', slug: 'excavation', category: 'mining', shortDescription: 'Heavy excavation equipment with protective steel solutions', image: img.excavation, order: 7 },
    { title: 'Transportation', slug: 'transportation', category: 'mining', shortDescription: 'Mining haul trucks and conveyor system protection components', image: img.transportation, order: 8 },
    { title: 'Crushing', slug: 'crushing', category: 'mining', shortDescription: 'Stone and ore crushing machinery with wear protection', image: img.crushing, order: 9 },
    { title: 'Mineral Processing', slug: 'mineral-processing', category: 'mining', shortDescription: 'Advanced mineral processing facility steel components', image: img.mineralProcessing2, order: 10 },
    { title: 'Wear & Structural Steel', slug: 'wear-structural-steel', category: 'mining', shortDescription: 'High-strength steel wear plates for mining equipment', image: img.wearPlates, order: 11 },
    { title: 'Fabricated & Machine Parts', slug: 'fabricated-machine-parts', category: 'mining', shortDescription: 'Buckets, tippers, trucks and heavy machinery protection with liner, studs & countersunk', image: img.transportation, order: 12 },
    { title: 'Transmission Component', slug: 'transmission-component', category: 'engineering', shortDescription: 'Precision transmission gears and mechanical components', image: img.transmission, order: 13 },
    { title: 'Shredder Blade & Gear', slug: 'shredder-blade-gear', category: 'engineering', shortDescription: 'High-performance blades, gears, bush, and pins for industrial use', image: img.shredderBlade, order: 14 },
    { title: 'Precision Machined Parts', slug: 'precision-machined-parts', category: 'engineering', shortDescription: 'Custom machined steel components for critical applications', image: img.engineeringSteel, order: 15 },
  ]);

  // --- Certifications ---
  await Certification.insertMany([
    { title: 'Defence Logistics', slug: 'defence-logistics', description: 'Qualified supplier & trusted partner', detail: 'HI Steel has been approved for the Qualified Supplier List of Distributors in 2021', order: 1 },
    { title: 'Department of the Army', slug: 'department-of-the-army', description: 'Military approved supplier', order: 2 },
    { title: 'CMMC Certified', slug: 'cmmc-certified', description: 'Badge 2024 - 2027', order: 3 },
    { title: 'ITAR Compliant', slug: 'itar-compliant', description: 'International Traffic in Arms Regulations compliant', order: 4 },
    { title: 'ISO Certification', slug: 'iso-certification', description: 'ISO 9001:2015 Certified', order: 5 },
    { title: 'ISRI Member', slug: 'isri-member', description: 'Institute of Scrap Recycling Industries', order: 6 },
    { title: 'Department of Defense', slug: 'department-of-defense', description: 'Approved defense contractor', order: 7 },
    { title: 'Department of the Navy', slug: 'department-of-the-navy', description: 'Marine Corps approved', order: 8 },
  ]);

  // --- Work Examples ---
  await WorkExample.insertMany([
    { title: 'Custom Steel Hopper Fabrication', slug: 'custom-steel-hopper-fabrication', description: 'Heavy-duty steel hopper with reinforced construction for industrial applications', image: img.workHopper, order: 1 },
    { title: 'Precision Steel Cutting & Fabrication', slug: 'precision-steel-cutting-fabrication', description: 'Advanced plasma cutting and steel fabrication with sparks flying - industrial manufacturing', image: img.workCutting, order: 2 },
    { title: 'Large Diameter Steel Pipe Elbow', slug: 'large-diameter-steel-pipe-elbow', description: 'Custom fabricated curved steel piping for heavy industrial applications', image: img.workPipe, order: 3 },
    { title: 'Military Armored Vehicle Protection', slug: 'military-armored-vehicle-protection', description: 'Ballistic protection systems and armor plating for military vehicles', image: img.workMilitaryVehicle, order: 4 },
    { title: 'Industrial Container Systems', slug: 'industrial-container-systems', description: 'Custom steel fabrication for material handling and storage systems', image: img.workHopper, order: 5 },
  ]);

  // --- Industries (existing detail pages made dynamic) ---
  await Industry.insertMany([
    { title: 'Military & Defense', slug: 'military-defense', shortDescription: 'Ballistic protection and armor solutions for defense applications', image: img.militaryArmor, order: 1 },
    { title: 'Mining', slug: 'mining', shortDescription: 'Wear-resistant steel for excavation and mineral processing', image: img.miningTransport, order: 2 },
    { title: 'Aggregate', slug: 'aggregate', shortDescription: 'Steel solutions for aggregate crushing and handling', image: img.crushingEquipment, order: 3 },
    { title: 'Scrap & Recycling', slug: 'scrap-and-recycling', shortDescription: 'Specialized steel for the recycling industry', image: img.scrapRecycling, order: 4 },
    { title: 'Military', slug: 'military', shortDescription: 'Approved supplier for military applications', image: img.militaryArmor, order: 5 },
    { title: 'Foundry', slug: 'foundry', shortDescription: 'Steel components for foundry operations', image: img.steelGears, order: 6 },
  ]);

  // --- Home content (hero, about, industries banner, commitment) ---
  await HomeContent.findOneAndUpdate(
    { key: 'home' },
    {
      key: 'home',
      heroTitle: 'HI STEEL',
      heroSubtitle: 'HI Steel, the home of HI Steel Armor, is your trusted source for AR400, AR500, AR550, AR600, A514, Manganese, Armor Plate, and other specialty metals, ready to solve your wear and impact challenges.',
      heroImage: img.heroMiningMilitary,
      heroCtaText: 'GET A FREE QUOTE',
      aboutParagraph1: 'We are Team of confident enthusiastic and knowledgeable experts. As an aggregator we control complete supply chain of Product Manufacturing i.e. raw material to finish products.',
      aboutParagraph2: 'We believe in inclusive growth of our partners and stakeholders and have vision to develop an echo system close to the customer place in India and Other countries.',
      whyWeAreBullets: [
        'Hi Steel offer wide variety of sourcing options with optimized trading opportunities.',
        'Hi Steel is strong in Global steel networking and contract manufacturing.',
        'Steel is complex/volatile business and Hi Steel endeavor is to make a seamless and smooth supply to Customer Partner.',
      ],
      expertiseTitle: 'Our Expertise',
      expertiseText: 'With over 20 years of experience in the steel industry, we have built a comprehensive network that spans from raw material sourcing to finished product delivery. Our commitment to quality and innovation has made us a trusted partner in defense, mining, and engineering sectors.',
      industriesBannerHeading: 'INDUSTRIES SERVED',
      industriesBannerSubheading: 'FOR ABRASION, IMPACT, & WEAR RESISTANT STEEL MARKETS',
      industriesBannerText: 'Since 1971, HI Steel has provided personal service and steel fabrication expertise to a variety of industries including military, aggregates, mining, glass, pulp & paper, foundry, cement, scrap recycling, railroad, and more.',
      industriesBannerImage: img.miningTransport,
      commitmentText: 'Delivering superior steel solutions with unwavering quality, reliability, and innovation to meet the most demanding industrial and defense requirements.',
    },
    { upsert: true }
  );

  // --- Settings (contact info) ---
  await Settings.findOneAndUpdate(
    { key: 'settings' },
    {
      key: 'settings',
      phone: '+91-XXXXXXXXXX',
      email: 'buddha.ramu@histeel.in',
      address: 'Hi-Steel & Env Con, 3505, Amalfi, #5/63, House of Hiranandani, OMR, Chennai-600130, India',
    },
    { upsert: true }
  );

  console.log('Seed complete!');
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
