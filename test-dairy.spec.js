const{test,expect}=require('@playwright/test');
test('Dream Dairy Table Validation', async({page})=>{
    await page.goto('https://arjinigam.github.io/myDreams/dreams-dairy.html');
    const rows=page.locator('table tbody tr');
    await expect(rows).toHaveCount(10);
    const rowCount=await rows.count()
    for (let i=0; i<rowCount; i++){
        const type = await rows.nth(i).locator ('td:nth-child(3)').textContent();
        expect(['Good','Bad']).toContain(type.trim());
        for (let j=1; j<=3;j++){
            const cell= await rows.nth(i).locator('td:nth-child(${j})').textContent();
            expect(cell.trim().length).toBeGreaterThan(0);
        }
    }
});