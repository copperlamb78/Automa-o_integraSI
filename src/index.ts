import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.youtube.com/");
  const searchInput = page.locator("input[class='ytSearchboxComponentInput yt-searchbox-input title']")
  await searchInput.fill("maça raul seixas");
  console.log("preenchi o input");
  const searchButton = page.locator("button[class='ytSearchboxComponentSearchButton']")
  await searchButton.click();
  console.log("Cliquei no botão");
  await page.waitForTimeout(5000);
  console.log("Esperei 5 segundos");
  const music = page.locator("div[class='style-scope ytd-video-renderer'] ytd-thumbnail[class='style-scope ytd-video-renderer'] a[class='yt-simple-endpoint inline-block style-scope ytd-thumbnail']").first()
  await music.click();
  console.log("Cliquei na música");
  await page.waitForTimeout(30000);

  await browser.close();
  

  
}

main();