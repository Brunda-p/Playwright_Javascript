//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgotPasswordPage extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  emailInput = Locator
  sendPasswordButton = Locator
  forgettenPasswordtitle = Locator
  forgottenPasswordSubtext = Locator
  LogInToZeroBanktext = Locator
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.forgottenPasswordtitle = page.getByRole('heading', { name: 'Forgotten Password' }) 
    this.forgottenPasswordSubtext = page.getByText('So you forgot your password? Give us your email address and we will email it to you.', { exact: true })
    this.emailInput = page.getByRole('textbox', { name: 'Email' }) //page.locator('#user_login')
    this.sendPasswordButton = page.getByRole('button')
    this.LogInToZeroBanktext = page.getByRole('link', { name: 'Zero Bank' })
  }

  // Define login page methods
  async assertemailInput(email) {
    await this.emailInput.type(email) 
    await this.passwordInput.type(password)
    await this.submitButton.click()    
  }

   async assertsendPasswordButton() {
    await this.sendPasswordButton.click()
    
  }

  async assertforgottenPasswordtitle() {
    await expect(this.forgottenPasswordtitle).toBeVisible()
  }
  async assertforgottenPasswordSubtext() {
    await expect(this.forgottenPasswordSubtext).toBeVisible()
  }


  async assertLoginTitleText() {
    await expect(this.LogInToZeroBanktext).toHaveText('Log in to ZeroBank')
  }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }