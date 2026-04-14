const fs = require('fs');
const path = require('path');

const landsFile = path.join(__dirname, '../data/lands.json');

const getAllLands = () => {
  try {
    const data = fs.readFileSync(landsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveLands = (lands) => {
  // 🎬 VIDEO BREAKPOINT 8: JSON File Write
  console.log('🎬 VIDEO BREAKPOINT 8 - Writing to lands.json');
  console.log('   File Path:', landsFile);
  console.log('   Number of Lands:', lands.length);
  
  // Check last land for video
  if (lands.length > 0) {
    const lastLand = lands[lands.length - 1];
    console.log('   Last Land ID:', lastLand.id);
    console.log('   Last Land Video:', lastLand.video || 'NONE');
  }
  
  fs.writeFileSync(landsFile, JSON.stringify(lands, null, 2));
  console.log('   ✅ JSON file written successfully');
  console.log('==================\n');
};

const createLand = (landData) => {
  const lands = getAllLands();
  const newLand = {
    id: Date.now().toString(),
    ...landData,
    createdAt: new Date().toISOString()
  };
  
  // 🎬 VIDEO BREAKPOINT 6: Before Save
  console.log('🎬 VIDEO BREAKPOINT 6 - Before Database Save');
  console.log('   New Land ID:', newLand.id);
  console.log('   Title:', newLand.title);
  console.log('   Image:', newLand.image);
  if (newLand.video) {
    console.log('   ✅ Video:', newLand.video);
  } else {
    console.log('   ❌ Video: NONE');
  }
  
  lands.push(newLand);
  saveLands(lands);
  
  // 🎬 VIDEO BREAKPOINT 7: After Save
  console.log('🎬 VIDEO BREAKPOINT 7 - After Database Save');
  console.log('   Saved Land Object:', JSON.stringify(newLand, null, 2));
  console.log('   Total Lands in DB:', lands.length);
  console.log('==================\n');
  
  return newLand;
};

const getLandById = (id) => {
  const lands = getAllLands();
  return lands.find(land => land.id === id);
};

const updateLand = (id, updateData) => {
  const lands = getAllLands();
  const index = lands.findIndex(land => land.id === id);
  if (index !== -1) {
    lands[index] = { ...lands[index], ...updateData };
    saveLands(lands);
    return lands[index];
  }
  return null;
};

const deleteLand = (id) => {
  const lands = getAllLands();
  const landIndex = lands.findIndex(land => land.id === id);
  if (landIndex !== -1) {
    const land = lands[landIndex];
    // Delete associated image and video files
    if (land.image) {
      const imagePath = path.join(__dirname, '../uploads/images/', land.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    if (land.video) {
      const videoPath = path.join(__dirname, '../uploads/videos/', land.video);
      if (fs.existsSync(videoPath)) {
        fs.unlinkSync(videoPath);
      }
    }
    lands.splice(landIndex, 1);
    saveLands(lands);
    return true;
  }
  return false;
};

module.exports = {
  getAllLands,
  createLand,
  getLandById,
  updateLand,
  deleteLand
};
