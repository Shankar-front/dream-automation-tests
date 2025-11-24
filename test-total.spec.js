const {test,expect}=require('@playwright/test');
test('Dream Summary Validation',async({page})=>{
    await page.goto('https://arjitnigam.github.io/myDreams/dreams-total.html');
    await expect(page.locator('#goodCount')).toHaveText('6');
    await expect(page.locator('#badCount')).toHaveText('4');
    await expect(page.locator('totalCount')).toHaveText('10');
    await expect(page.locator('#recurringCount')).toHaveText('2');

    const recurringDreams= await page.locator('#recurringList li').allTextContents();
    expect(recurringDreams).toContain('Flying over mountains');
    expect(recurringDreams).toContain('Lost in maze');
});