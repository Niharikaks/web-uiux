const { test, expect } = require('@playwright/test');

test.setTimeout(60000);

test('Student Registration Form Automation', async ({ page }) => {



    // 1. Open website
    await page.goto('https://demoqa.com/automation-practice-form');
    console.log('Registration page opened successfully');


    // 2. First Name
    await page.locator('#firstName').fill('Niharika');
    console.log('First Name entered successfully');


    // 3. Last Name
    await page.locator('#lastName').fill('K S');
    console.log('Last Name entered successfully');


    // 4. Email
    await page.locator('#userEmail').fill('Niharika696@gmail.com');
    console.log('Email entered successfully');


    // 5. Gender
    await page.locator('#gender-radio-2').check({ force: true });
    console.log('Gender selected successfully');


    // 6. Mobile Number
    await page.locator('#userNumber').fill('8783277659');
    console.log('Mobile Number entered successfully');


    // 7. Date of Birth
    await page.locator('#dateOfBirthInput').fill('13 Nov 2006');
    await page.keyboard.press('Enter');
    console.log('Date of Birth entered successfully');


    // 8. Subjects
    await page.locator('#subjectsInput').fill('Mathematics');
    await page.keyboard.press('Enter');
    console.log('Subject selected successfully');

    // 9. Hobbies
await page.locator('#hobbies-checkbox-1').evaluate(element => element.click());

await page.locator('#hobbies-checkbox-2').evaluate(element => element.click());

console.log('Hobbies selected successfully');

await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();
await expect(page.locator('#hobbies-checkbox-2')).toBeChecked();


    // 10. Picture (Optional)
await page.locator('#uploadPicture').setInputFiles(
    'C:\\Users\\user\\Downloads\\images.jpg'
);
console.log('Picture uploaded successfully');


    // 11. Current Address
    await page.locator('#currentAddress').fill('Mangalore, Karnataka, India');
    console.log('Current Address entered successfully');

    // Check for blocking modal
const modal = page.locator('.modal.show');

console.log('Is modal visible:', await modal.isVisible());

if (await modal.isVisible()) {
    console.log('Modal is blocking the form');
}
if (await modal.isVisible()) {
    console.log('Modal title:', await modal.locator('.modal-title').textContent());
}

    // 12. State
   await page.locator('#state').scrollIntoViewIfNeeded();
   await page.locator('#state').click();

   await page.getByText('NCR', { exact: true }).click();

    console.log('State selected successfully');


// 13. City
await page.locator('#city').click();

await page.getByText('Delhi', { exact: true }).click();

console.log('City selected successfully');


    // 14. Submit Form
    await page.locator('#submit').click();
    console.log('Submit button clicked successfully');


    // 15. Verify successful submission
    await expect(page.locator('#example-modal-sizes-title-lg')
    ).toHaveText('Thanks for submitting the form');

    console.log('Student Registration Form submitted successfully');

    

});