exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.signInButton = page.getByRole('link', { name: 'Register' });
    }

    async goto(){
        // await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
        await this.page.goto('/');
    }

    async clickSignIn() {
        await this.signInButton.click();
    }   
}