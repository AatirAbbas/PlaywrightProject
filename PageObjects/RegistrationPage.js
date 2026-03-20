exports.RegistrationPage = class RegistrationPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('//input[@id="customer.firstName"]');
        this.lastNameInput = page.locator('//input[@id="customer.lastName"]');
        this.addressInput = page.locator('//input[@id="customer.address.street"]');
        this.cityInput = page.locator('//input[@id="customer.address.city"]');
        this.stateInput = page.locator('//input[@id="customer.address.state"]');
        this.zipCodeInput = page.locator('//input[@id="customer.address.zipCode"]');
        this.phoneInput = page.locator('//input[@id="customer.phoneNumber"]');
        this.ssnInput = page.locator('//input[@id="customer.ssn"]');
        this.usernameInput = page.locator('//input[@id="customer.username"]');
        this.passwordInput = page.locator('//input[@id="customer.password"]');
        this.confirmPasswordInput = page.locator('//input[@id="repeatedPassword"]');
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }

    async registerNewUser(fname, lname, address, city, state, zip, phone, ssn, username, password) {
        await this.firstNameInput.fill(fname);
        await this.lastNameInput.fill(lname);
        await this.addressInput.fill(address);
        await this.cityInput.fill(city);
        await this.stateInput.fill(state);
        await this.zipCodeInput.fill(zip);
        await this.phoneInput.fill(phone);
        await this.ssnInput.fill(ssn);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.registerButton.click();
    }
}