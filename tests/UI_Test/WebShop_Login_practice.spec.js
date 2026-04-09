import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/DemoWebShop.json");
const users = JSON.parse(objects);

for (const [index, record] of users.entries())  {
  test(`DemoWebShop: ${index}: ${record.mail} - ${record.password}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

    await page.goto("https://demowebshop.tricentis.com/login/");
    //await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill(record.mail);
    await page.getByRole('textbox', { name: 'Password:' }).fill(record.Password);
    await page.getByRole("button", { name: "Log in" }).click();
    let msg;
    if ("Log out" == record.exp_result) {
      
      msg = page.locator("//a[text()='Log out']");
      await expect(msg).toHaveText(record.exp_result);
      //logout
      await page.getByRole('link', { name: 'Log out' }).click();
      await page.waitForLoadState();

    }
    else if('The credentials provided are incorrect' == record.exp_result)
      {
        //msg = page.locator("//span[text()='Required']");
        msg = page.getByText('The credentials provided are incorrect')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {
      
      msg = await page.getByText('No customer account found')
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}

