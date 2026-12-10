import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
const url=process.argv[2]||'http://127.0.0.1:4617/';
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.goto(url);await page.getByRole('button',{name:'Total',exact:true}).waitFor();
 assert.equal(await page.locator('.pair .sky').count(),2);
 assert.equal(await page.getByTestId('reveal').isDisabled(),true);
 await fs.mkdir('qa',{recursive:true});await page.screenshot({path:'qa/tabletop.png',fullPage:true});
 await page.getByRole('button',{name:'Total',exact:true}).click();await page.getByTestId('reveal').click();
 assert.equal(await page.getByTestId('answer').innerText(),'Total eclipse');
 await page.screenshot({path:'qa/street.png',fullPage:true});
 await page.getByTestId('town-bell').click();assert.equal(await page.getByTestId('answer').innerText(),'Partial eclipse');
 await page.getByTestId('moon-slider').focus();await page.keyboard.press('Home');assert.equal(await page.getByTestId('answer').innerText(),'No eclipse');
 await page.getByTestId('tabletop').click();
 await page.getByTestId('town-alder').click();const handle=await page.getByTestId('moon-handle').boundingBox();
 const diagram=await page.locator('.diagram').boundingBox();
 await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2);await page.mouse.down();await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2+17,{steps:5});await page.mouse.up();
 assert.notEqual(await page.getByTestId('moon-slider').inputValue(),'-90');
 await page.reload();await page.getByText('Model settings',{exact:true}).click();await page.getByLabel('Moon apparent size').selectOption('21');
 await page.getByRole('button',{name:'Annular',exact:true}).click();await page.getByTestId('reveal').click();assert.equal(await page.getByTestId('answer').innerText(),'Annular eclipse');
 await page.setViewportSize({width:390,height:844});await page.reload();await page.getByRole('button',{name:'Total',exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 await page.screenshot({path:'qa/mobile.png',fullPage:true});await page.getByRole('button',{name:'Partial',exact:true}).click();await page.getByTestId('reveal').click();assert.equal(await page.getByTestId('answer').innerText(),'Total eclipse');
 assert.deepEqual(errors,[]);console.log('PASS desktop, mobile, model replay, predictions, results, city change, draggable Moon, slider, annular mode. No page errors.');
}finally{await browser.close()}