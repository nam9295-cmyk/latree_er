const https = require('https');

const urls = [
  "https://images.unsplash.com/photo-1547891301-15a50b988460?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1560421683-6856ea585c75?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
];

urls.forEach((url, i) => {
  https.get(url, (res) => {
    console.log(`Image ${i + 1}: ${res.statusCode}`);
  }).on('error', (e) => {
    console.error(`Image ${i + 1}: ${e.message}`);
  });
});
