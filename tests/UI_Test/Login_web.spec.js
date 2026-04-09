import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/DemoWebShop.json");
const users = JSON.parse(objects);

for (const [index, record] of users.entries())  {
  test(`DemoWebShop: ${index}: ${record.mail} - ${record.Password}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);



    await page.goto("https://demowebshop.tricentis.com/login");
    await page.getByRole('textbox', { name: 'Email:' }).fill(record.name);
    await page.getByRole('textbox', { name: 'Password:' }).fill(record.password);
    await page.getByRole('button', { name: 'Log in' }).click();

    let msg;
    if ("Log out" == record.exp_result) {

      msg = page.locator("//a[normalize-space(text()) = 'Log out']");
      await expect(msg).toHaveText(record.exp_result);
      //logout
      //await page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']").click();
      await page.locator("//a[normalize-space(text()) = 'Log out']").click();
      await page.waitForLoadState();

    }
    else if('No customer account found' == record.exp_result)
      {
        msg = page.locator("//li[normalize-space(text()) = 'No customer account found']");
       // msg = page.getByText('Required')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {

      msg = await page.locator("//li[normalize-space(text()) = 'The credentials provided are incorrect']");
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}