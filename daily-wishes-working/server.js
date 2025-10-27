const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Главная страница - Frame
app.get('/', (req, res) => {
  const html = `
<!DOCTYPE html>
<html>
<head>
    <meta property="og:title" content="Daily Wishes" />
    <meta property="og:image" content="https://i.imgur.com/6Q3Vx1j.png" />
    <meta property="fc:frame" content="vNext" />
    <meta property="fc:frame:image" content="https://i.imgur.com/6Q3Vx1j.png" />
    <meta property="fc:frame:button:1" content="🌟 Get Daily Wish" />
    <meta property="fc:frame:post_url" content="${process.env.VERCEL_URL || 'https://daily-wishes-working.vercel.app'}/api/wish" />
</head>
<body>
    <h1>Daily Wishes Frame</h1>
    <p>View in Warpcast to interact!</p>
</body>
</html>
  `;
  res.send(html);
});

// API endpoint для кнопки
app.post('/api/wish', (req, res) => {
  const wishes = [
    "🌞 May your day be filled with positive energy!",
    "💫 Today is your day to shine!",
    "🚀 Take a leap of faith today!",
    "🌈 Something wonderful is about to happen!",
    "🎯 Your hard work is about to pay off!"
  ];
  
  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
  
  const response = `
<!DOCTYPE html>
<html>
<head>
    <meta property="og:title" content="Your Daily Wish" />
    <meta property="og:image" content="https://i.imgur.com/8B3Vx2k.png" />
    <meta property="fc:frame" content="vNext" />
    <meta property="fc:frame:image" content="https://i.imgur.com/8B3Vx2k.png" />
    <meta property="fc:frame:button:1" content="🔮 Another Wish" />
    <meta property="fc:frame:post_url" content="${process.env.VERCEL_URL || 'https://daily-wishes-working.vercel.app'}/api/wish" />
</head>
<body></body>
</html>
  `;
  
  res.setHeader('Content-Type', 'text/html');
  res.send(response);
});

// Для GET запросов к API
app.get('/api/wish', (req, res) => {
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});