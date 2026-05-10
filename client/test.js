import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('response', response => {
    if (!response.ok()) {
      console.log('NETWORK ERROR:', response.url(), response.status());
    }
  });

  try {
    await page.goto('http://localhost:5174/flashcards', { waitUntil: 'networkidle0' });
    const content = await page.content();
    console.log('CONTENT LENGTH:', content.length);
  } catch (e) {
    console.log('NAVI ERROR:', e);
  }

  await browser.close();
})();
