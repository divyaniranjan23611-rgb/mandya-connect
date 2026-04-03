const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Ragi_Mudde_-_Bassaru.jpg/1024px-Ragi_Mudde_-_Bassaru.jpg", name: "food_ragi_mudde.jpg" },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Maddur_Vada.jpg/1024px-Maddur_Vada.jpg", name: "food_maddur_vada.jpg" },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Mysore_pak.jpg/1024px-Mysore_pak.jpg", name: "food_mysore_pak.jpg" },
  { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Bisi_Bele_Bath.jpg/1024px-Bisi_Bele_Bath.jpg", name: "food_bisi_bele_bath.jpg" }
];

const assetsDir = path.resolve('frontend/public/assets');
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

images.forEach(img => {
  const filePath = path.join(assetsDir, img.name);
  const fileStream = fs.createWriteStream(filePath);
  
  https.get(img.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        // Handle redirect
        https.get(res.headers.location, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res2) => {
            res2.pipe(fileStream);
        });
    } else {
        res.pipe(fileStream);
    }
    
    fileStream.on('finish', () => {
      console.log(`Successfully downloaded ${img.name}`);
      fileStream.close();
    });
  }).on('error', (err) => {
    console.error(`Error downloading ${img.name}:`, err);
  });
});
