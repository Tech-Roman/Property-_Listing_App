import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import User from './models/User.js';
import Property from './models/Property.js';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'PropSpace API is running...' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

// Database Seeder
const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      // Create seed user
      const seedUser = await User.create({
        username: 'alexvance',
        email: 'alexander.vance@propspace.com',
        password: 'password123', // Will be hashed automatically by pre-save middleware
        name: 'Alexander Vance',
        phone: '+1 (555) 012-3456',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxWHOIw_frw4qL5CX0gSZenxd8NQOxpw-wCTEp2S0iJexedzvpN4MOUQXRPVosKBYOtRHDuKPP7tdzhkd8HKpELa4clQNsRrwwfPcw-74WfvQgPzHcOP9QwNn4CXM_G4_3CiRg5MsNOMFFl5PaWsnOGBH12zXkASXEMbG-yoScbsLZOgAKTQ9OGcYgJ2wa1y63sOXPLcBVvOOTZtjZHTh2gaSB1psw9nUzdbqYviLSTEEqy-VVOd1BQzkfMVFDS7sLYuza6381gDeq'
      });

      console.log('Seed user created successfully.');

      // Create properties
      const properties = [
        {
          user: seedUser._id,
          title: 'Azure Horizon Penthouse',
          description: 'Experience the pinnacle of urban luxury in this breathtaking four-bedroom penthouse located in the prestigious Coastal Heights district. Featuring expansive floor-to-ceiling windows, this residence offers 270-degree views of the city skyline and the marina. The interior boasts a custom-designed kitchen with Italian marble surfaces, smart home integration throughout, and a private elevator landing. The master suite includes a spa-like bathroom with a soaking tub overlooking the city lights.',
          price: 4250000,
          location: 'New York, NY',
          propertyType: 'Apartment',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDL_JjeOjLiTI-v7eeNcNeRdDnNoTK7LtSLRO-2NAlG6nsY5Eb0dES5WidB_Bo29A8i5t__pIqaA4ynSfWNuPbc4eAPOlOjDLrCf89k2yBCFOclJSDgmT-ZLFdFHESfte6D4qlIB0NczxWxr-U19RQGJECp7CgsFvn2P1eNBEpX9waQEQvHdrPoJZSY_qZrU5vgjUS0F3mSzzC-jZEepnEuJ_FITg2gnn6MFxzUiLj7TX04q1EWIKNAz98Mo-A1bdEX_Uck5f1Omiwq',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDF_oBWe1_qU0F6JRBC6Pce8t0wZ5dhBk2vlNTtQ4kTRtZeB3Rb5zx5BcfA1KyH4syYlLVuFrKiXOi55LnyZf5WfBqL6ffDEI8ZKi95tkk5GlN0RunGbl43xfbARYfeMeNIKy_Md-lBQcA68cA21yq-tSDzwA86An5HUxCG6feZwii_tSxWUvtCf0_poRby3Ivv-XGUWpSuWzpRQ4zy2Dxhs1y3MbYkvwIWECjrnEPihpOGbz9bKx_RLK1E4LvqeS6Vv077ZpjLrEAx',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCFjIr4N80PzbgQWVloLXfpM0os10pqVRKz6g-ax-vLTPUR4DdNDEWZrZqzROvZze5MQKTlG1BOEVTBVpplMBQ68rqPKfXTGEW7MMupESDc30Fl1MFndrUohSmxTzH7jyPcGqwFUnGT2TqNq2FuwSjJw9cB8sALBLQsl38KipoBh6jOx5RYSWb1pzl7U4fvwcfVAvzWquMQm5D1-YNJDXO4arqls0Eqi2e_qukm-XGRFp6tZ4qriVPgTskLbm5lIq5oI9EGGwPuEog5',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Eorf33OToqJ1CZAo3moGkgl6UxAPlGYZM3Uc-onyiEIp7F95pQuy6dEJO97TfttabPNk40tl1YmP2Dy0gjiw8ZCO5LkTnNvJUA_fOAPdgh9Iocjn5IFHDWX2o4FrrW2yMAEMr-dUo9fCaVHjEvgg_6TsYpscdrJzMrECLKWtvaQ5J71yhN6Yd1-EmVZD_Ngn18TX8lXOFZI99fjwf3PltRvuhmclOUHo28GSAt8c--TLMqhI8qzUFOMcee5ASWuFcnxJBJUIICKC'
          ],
          beds: 4,
          baths: 3.5,
          area: 3450,
          status: 'Active'
        },
        {
          user: seedUser._id,
          title: 'Modern Luxury Apartment',
          description: 'A sun-drenched, high-end modern luxury apartment in San Francisco with floor-to-ceiling windows overlooking the city skyline. The interior is minimalist with white oak flooring and designer furniture. The lighting is warm and golden-hour natural light, creating a sophisticated and aspirational corporate modern feel. Sharp focus and cinematic depth of field.',
          price: 2500000,
          location: 'San Francisco, CA',
          propertyType: 'Apartment',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDuj4Ac7vXOqu-VmQ9we2d8Y5Wyr14HT7Owpb_6LqRISMeX65l4P8m694xkYTMOGz9k3yh8TUJDfnG9h7mQdmq5jQOTWwkQWarAiGF3R8jjAs4yKKrKEwHAvAn4H_tgx8Ib6L9hipYSETkz-R5P_fayaMZplGdORw0N3hVf9MzbQyberWi9lLcM8khCrUpgOAW-YM3-nVmKo9f9K2sVRHZL7OA9izhPo3C1NNHFgtaLONF3xoNFvfg1994Q3VAYZAjBjU56ldkEtjF7'
          ],
          beds: 2,
          baths: 2,
          area: 1240,
          status: 'Active'
        },
        {
          user: seedUser._id,
          title: 'Serene Suburb Mansion',
          description: 'An architectural masterpiece of a house located in a quiet, lush green suburb. The design features clean lines, glass walls, and a beautiful pool in the foreground reflecting the evening twilight sky. Corporate modern style, emphasizing luxury, safety, and prestige. High-quality professional architectural photography with soft ambient lighting.',
          price: 4800000,
          location: 'Palo Alto, CA',
          propertyType: 'House',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA5S2tdjTa4cl7YN3hoEgO-hemlTO45btwx5u5q_nO_k84O2jCOm7jDkiDMLw9efdk9JDTtPggzXEUOoEW-f1R0QMQs9o0Y7Qmv6OfKb74wJcIwensxt-BuG3JsBWoZn5f4jCEZ2LqJ4-lXo_1CoY2wZLU9Ku1glVW-UxUcOWI1nKrG4STF2ezWTq8usmS0CpkSr_CmXhphP7bpzjun9YWcMO-FZh0N44yDKzbsAhPpFe12jdIPxZlcX_QE6a9Pi4Hb3c4ggXkoJExh'
          ],
          beds: 4,
          baths: 3,
          area: 2800,
          status: 'Active'
        },
        {
          user: seedUser._id,
          title: 'Skyline Penthouse',
          description: 'A luxurious modern architectural home with expansive floor-to-ceiling glass walls reflecting a vibrant sunset over a lush green landscape. The building features clean lines, white concrete slabs, and warm wood accents. The lighting is golden and dramatic, highlighting the premium finishes and sophisticated design of the property in a high-end Corporate Modern style.',
          price: 2450000,
          location: 'New York, NY',
          propertyType: 'Apartment',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDbbumMIDvVZZLsORmG3Ltb53Gx7MDB1ue8GmbE-YTnq3DVqptJ76yLYbEKy2klR-x_-Ur3t8TlCyf-fdUcjwLzSZ1f0iQZewD7mfQsQ0PheqW1Yr2y1ye_30t2iDWBAP172QxxfKhvsQUJKgibPkZsig017nkNVksFTmzBoT2megi4KltLmk1WGqyteelE_ZCVRY37yagoEg3pWuy-ZQEy-0Uidi6vPtb4hRD6BYIccxlY9GoGiV3KgqYFoOgvyHgBb4iNUVQSk2Qv'
          ],
          beds: 3,
          baths: 2,
          area: 2400,
          status: 'Active'
        },
        {
          user: seedUser._id,
          title: 'The Glass Pavilion',
          description: 'An elegant, minimalist Scandinavian-inspired interior of a high-end apartment. Large windows frame a city skyline at dusk. The furniture is high-end, featuring neutral tones, natural wood textures, and soft grey upholstery. Pristine white walls and light oak flooring create a sense of spaciousness and tranquility. The mood is sophisticated and clean, perfectly capturing an aspirational urban living space.',
          price: 1890000,
          location: 'Beverly Hills, CA',
          propertyType: 'Apartment',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIaFpHpvw_o9eCI_1LZCyyw44C-gq8zEQG4jGAppT1XSKzm-R4r2wyOp45Xr4TVLruj2TOfG7deX4cgIEnjpneu4rQZananrwTh5yd1JuT_B0SO6EH7YQhQKtvsJYSIzyi9hZurEM39Aeuw3Y9gsUYzA5LnngaYvk1Oa0nS4xskiWfrb8NN05G-NRfna74AvF9Wul6YFSBOPf2r6TNFR6Cn5KE2X33vQcpXHlfxTKSndqCrGHYufNsl4D8qqBGasw4w52yFlC3rrv1'
          ],
          beds: 4,
          baths: 3,
          area: 3100,
          status: 'Active'
        },
        {
          user: seedUser._id,
          title: 'Azure Coast Estate',
          description: 'A sprawling coastal villa overlooking the Mediterranean sea. The architecture blends traditional white-washed walls with modern infinity pool designs. Bright turquoise water contrasts with the pure white stone deck. The atmosphere is breezy, sunny, and intensely luxurious. Lush bougainvillea adds a pop of vibrant pink against the deep blue sky. Corporate modern minimalist photography with sharp focus and clean composition.',
          price: 5120000,
          location: 'Malibu, CA',
          propertyType: 'House',
          images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBAkmzL3q4j15pk7UXqXNCOX8L4vJYcWWAZkwEcQPwTxqyEqe_IQr6-Tnbxw9t-sK1XufeRKh2eEDyadJDmMBsEG7deosY4x0x21lgy69_Li3-5Jf2leTl6wmn-9xn4oPKXqLSPGFyBT0CtP6eo-8Ck9o8pO7kiaok36K6Z3NqOJIshq3jauLxAiFR4igVII8WAGpvFIDe5mP1Z1YrlX8FVqCLC0Uu1MYzDyFIH7dh9yriemGZQ0esC1at-_Zt0wn4Yp4weja2zOzZj'
          ],
          beds: 6,
          baths: 5,
          area: 5800,
          status: 'Draft' // Keep it as a draft so it doesn't show in the public feed, but will show in the dashboard!
        }
      ];

      await Property.insertMany(properties);
      console.log('Seed properties created successfully.');
    }
  } catch (error) {
    console.error('Error seeding data:', error.message);
  }
};

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  // Run seeder
  await seedData();
});
