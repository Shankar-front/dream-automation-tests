const {test,expect}=require('@playwright/test');

test('Home Page Functional Test', async({page})=>{
    await page.goto('https://arjitnigam.github.io/myDreams/');
    const loader=page.locator('#loading');
    await expect(loader).toBeVisible();

    await expect(loader).toBeHidden({timeout:4000});
    await expect(page.locpator('.main')).toBeVisible();
    const[dairyPage,totalPage]=await Promise.all([
        page.waitForEvent('popup'),
        page.waitForEvent('popup'),
        page.click('#myDreamsBtn')
    ]);
    expect(await dairyPage.title()).toContain('Dairy');
    expect(await totalPage.title()).toContain('Total'); 
});