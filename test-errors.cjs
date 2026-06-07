const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  
  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.error('PAGE ERROR:', error.message));
    
    await page.evaluateOnNewDocument(() => {
      localStorage.setItem('token', 'mock_token');
    });

    console.log("Visiting Dashboard...");
    await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle0' });
    
    console.log("Clicking Attendance...");
    await page.evaluate(() => {
      document.querySelector('a[href="/dashboard/attendance"]').click();
    });
    await new Promise(r => setTimeout(r, 1000));

    console.log("Clicking Marks...");
    await page.evaluate(() => {
      document.querySelector('a[href="/dashboard/marks"]').click();
    });
    await new Promise(r => setTimeout(r, 1000));

  } catch (err) {
    console.error('Puppeteer Script Error:', err);
  } finally {
    await browser.close();
  }
})();
