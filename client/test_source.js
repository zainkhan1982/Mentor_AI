import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  try {
    await page.goto('http://localhost:5174/flashcards', { waitUntil: 'networkidle0' });
    const text = await page.evaluate(() => document.body.innerText);
    const html = await page.evaluate(() => document.body.innerHTML.substring(0, 1000));
    console.log('TEXT:', text.substring(0, 500));
    console.log('HTML HEAD:', html);
  } catch (e) {
    console.log('NAVI ERROR:', e);
  }

  await browser.close();
})();
