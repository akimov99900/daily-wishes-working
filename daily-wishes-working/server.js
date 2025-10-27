module.exports = (req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.setHeader('Content-Type', 'text/html');
    res.send(`
<!DOCTYPE html><html>
<head>
  <meta property="fc:frame" content="vNext">
  <meta property="fc:frame:image" content="https://i.imgur.com/6Q3Vx1j.png">
  <meta property="fc:frame:button:1" content="🌟 Get Wish">
  <meta property="fc:frame:post_url" content="https://YOUR-APP.vercel.app/api">
</head><body></body></html>
    `);
  } else if (req.url === '/api' && req.method === 'POST') {
    res.setHeader('Content-Type', 'text/html');
    res.send(`
<!DOCTYPE html><html>
<head>
  <meta property="fc:frame" content="vNext">
  <meta property="fc:frame:image" content="https://i.imgur.com/8B3Vx2k.png">
  <meta property="fc:frame:button:1" content="🔄 Again">
  <meta property="fc:frame:post_url" content="https://YOUR-APP.vercel.app/api">
</head><body></body></html>
    `);
  }
};
