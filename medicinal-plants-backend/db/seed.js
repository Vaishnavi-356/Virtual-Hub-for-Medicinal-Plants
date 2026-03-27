require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose   = require('mongoose');
const Plant      = require('../models/plant');
const PlantUse   = require('../models/plantuse');
const SideEffect = require('../models/sideeffect');
const Recipe     = require('../models/recipe');

const data = [
  {
    plant: {
      commonName:     'Tulsi',
      scientificName: 'Ocimum tenuiflorum',
      family:         'Lamiaceae',
      category:       'herb',
      region:         'South Asia',
      description:    'Holy Basil — sacred Ayurvedic herb known for immunity and respiratory health. Used for over 3000 years in traditional medicine.',
      imageUrl:       'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Ocimum_tenuiflorum3.jpg/400px-Ocimum_tenuiflorum3.jpg',
      tags:           ['immunity','cold','fever','antibacterial','adaptogen']
    },
    uses: [
      { useType:'Respiratory', description:'Relieves cold, cough and bronchitis', howToUse:'Brew 10 leaves in hot water as tea' },
      { useType:'Immunity',    description:'Boosts immune system naturally',       howToUse:'Chew 5 fresh leaves daily on empty stomach' }
    ],
    sideEffects: [
      { severity:'mild',     description:'May lower blood sugar levels',  precaution:'Monitor closely if diabetic' },
      { severity:'moderate', description:'May slow blood clotting',       precaution:'Avoid 2 weeks before any surgery' }
    ],
    recipes: [{
      title:       'Tulsi Kadha',
      ingredients: ['10 fresh Tulsi leaves','1 cup water','1 tsp honey','Pinch of black pepper','Half inch ginger'],
      steps:       ['Boil 1 cup water in saucepan','Add tulsi leaves and ginger','Simmer for 5 minutes','Strain into cup','Add honey and black pepper'],
      dosage:      'Twice daily morning and evening',
      prepTime:    '10 mins',
      warnings:    'Avoid during pregnancy. Not for children under 5.'
    }]
  },
  {
    plant: {
      commonName:     'Turmeric',
      scientificName: 'Curcuma longa',
      family:         'Zingiberaceae',
      category:       'root',
      region:         'South Asia',
      description:    'Golden spice of India. Curcumin is one of the most studied natural anti-inflammatories with over 12000 research papers.',
      imageUrl:       'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Curcuma_longa_roots.jpg/400px-Curcuma_longa_roots.jpg',
      tags:           ['anti-inflammatory','antioxidant','joints','brain','skin']
    },
    uses: [
      { useType:'Anti-inflammatory', description:'Reduces chronic inflammation linked to arthritis', howToUse:'Add half tsp to warm milk daily' },
      { useType:'Skin Care',         description:'Brightens skin and reduces pigmentation',          howToUse:'Mix with yogurt as face mask' }
    ],
    sideEffects: [
      { severity:'mild',     description:'Nausea at high doses',      precaution:'Always take with food' },
      { severity:'moderate', description:'Thins blood naturally',     precaution:'Avoid with blood thinner medication' }
    ],
    recipes: [{
      title:       'Golden Milk',
      ingredients: ['1 cup warm milk','Half tsp turmeric powder','Quarter tsp black pepper','1 tsp honey','Pinch of cinnamon'],
      steps:       ['Warm milk in saucepan','Add turmeric and black pepper','Whisk well','Pour into cup','Stir in honey and cinnamon'],
      dosage:      'Once daily preferably at night',
      prepTime:    '5 mins',
      warnings:    'Limit during pregnancy. Turmeric stains permanently.'
    }]
  },
  {
    plant: {
      commonName:     'Aloe Vera',
      scientificName: 'Aloe barbadensis miller',
      family:         'Asphodelaceae',
      category:       'herb',
      region:         'Africa, Worldwide',
      description:    'Plant of immortality used by ancient Egyptians. Soothing gel inside thick leaves used for skin, digestion and wound healing.',
      imageUrl:       'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/400px-Aloe_vera_flower_inset.png',
      tags:           ['skin','burns','digestion','healing','hair']
    },
    uses: [
      { useType:'Wound Healing', description:'Accelerates healing of cuts and burns', howToUse:'Apply fresh gel directly on affected area' },
      { useType:'Digestion',     description:'Soothes acid reflux and IBS',           howToUse:'Drink 2 tbsp juice before meals' }
    ],
    sideEffects: [
      { severity:'mild', description:'Cramping if too much taken orally', precaution:'Start with small doses only' }
    ],
    recipes: [{
      title:       'Aloe Vera Juice',
      ingredients: ['2 tbsp fresh aloe gel','1 cup coconut water','1 tbsp lemon juice','1 tsp honey'],
      steps:       ['Extract clear gel from aloe leaf','Blend with coconut water 30 seconds','Add lemon juice and honey','Strain and serve chilled'],
      dosage:      'Half cup once daily on empty stomach',
      prepTime:    '5 mins',
      warnings:    'Only use inner clear gel. Yellow latex is laxative — avoid ingesting.'
    }]
  },
  {
    plant: {
      commonName:     'Neem',
      scientificName: 'Azadirachta indica',
      family:         'Meliaceae',
      category:       'bark',
      region:         'South Asia',
      description:    'Village pharmacy of India. Antibacterial bark and leaves used for skin, dental and blood health for over 4000 years.',
      imageUrl:       'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Neem_leaves.jpg/400px-Neem_leaves.jpg',
      tags:           ['antibacterial','skin','dental','antifungal','detox']
    },
    uses: [
      { useType:'Skin Care',     description:'Treats acne eczema and skin infections', howToUse:'Apply neem leaf paste topically' },
      { useType:'Dental Health', description:'Fights plaque and gum disease naturally', howToUse:'Chew small neem twig daily' }
    ],
    sideEffects: [
      { severity:'severe',   description:'Toxic to infants and young children', precaution:'Never give to children under 5' },
      { severity:'moderate', description:'May reduce fertility over time',      precaution:'Avoid if trying to conceive' }
    ],
    recipes: [{
      title:       'Neem Face Pack',
      ingredients: ['Handful of fresh neem leaves','1 tsp turmeric powder','2 tsp rose water'],
      steps:       ['Grind neem leaves into fine paste','Mix in turmeric and rose water','Apply evenly on clean face','Leave for 15 to 20 minutes','Rinse with cool water'],
      dosage:      '2 to 3 times per week',
      prepTime:    '15 mins',
      warnings:    'Do patch test first. Avoid contact with eyes.'
    }]
  },
  {
    plant: {
      commonName:     'Ashwagandha',
      scientificName: 'Withania somnifera',
      family:         'Solanaceae',
      category:       'root',
      region:         'India, North Africa',
      description:    'Indian ginseng — powerful adaptogen for stress relief, sleep quality and physical performance. Used in Ayurveda for 3000 years.',
      imageUrl:       'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Withania_somnifera.jpg/400px-Withania_somnifera.jpg',
      tags:           ['stress','sleep','energy','adaptogen','anxiety']
    },
    uses: [
      { useType:'Stress Relief', description:'Reduces cortisol and calms nervous system', howToUse:'Take 300mg extract daily with warm milk' },
      { useType:'Sleep Quality', description:'Promotes deep and restful sleep',           howToUse:'Mix half tsp powder in warm milk at bedtime' }
    ],
    sideEffects: [
      { severity:'mild',     description:'Drowsiness at high doses',   precaution:'Start with low dose and build up slowly' },
      { severity:'moderate', description:'Unsafe during pregnancy',    precaution:'Strictly avoid — may cause miscarriage' }
    ],
    recipes: [{
      title:       'Ashwagandha Sleep Tonic',
      ingredients: ['Half tsp ashwagandha root powder','1 cup warm whole milk','1 tsp ghee','1 tsp honey','Pinch of nutmeg'],
      steps:       ['Warm milk in saucepan','Add ashwagandha powder and ghee','Whisk well for 2 minutes','Remove from heat','Stir in honey and nutmeg','Drink 30 minutes before sleep'],
      dosage:      'Once nightly for minimum 4 weeks',
      prepTime:    '8 mins',
      warnings:    'Not for pregnant women. Consult doctor if on thyroid medication.'
    }]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    await Promise.all([
      Plant.deleteMany(),
      PlantUse.deleteMany(),
      SideEffect.deleteMany(),
      Recipe.deleteMany()
    ]);
    console.log('🗑  Cleared existing data');

    for (const item of data) {
      const plant = await Plant.create(item.plant);
      await PlantUse.insertMany(
        item.uses.map(u => ({ ...u, plantId: plant._id }))
      );
      await SideEffect.insertMany(
        item.sideEffects.map(s => ({ ...s, plantId: plant._id }))
      );
      await Recipe.insertMany(
        item.recipes.map(r => ({ ...r, plantId: plant._id }))
      );
      console.log('🌿 Seeded:', plant.commonName);
    }

    console.log('\n✅ All 5 plants seeded successfully!');
    await mongoose.disconnect();
    console.log('🔌 Disconnected');

  } catch (err) {
    console.error('❌ Error:', err);
    process.exit(1);
  }
}

seed();