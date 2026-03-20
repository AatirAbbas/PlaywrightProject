import {test, expect} from '@playwright/test';

export const customTest = test.extend({
    testdataRegistration: {
        fistname: 'Testers',
        lastname: 'Talk',
        address: '123 Main St',
        city: 'Anytown',
        state: 'Anystate',
        zipCode: '12345',
        phone: '555-1234',
        ssn: '123-45-6789',
        username: 'johndoe',
        password: 'password123',
        confirmPassword: 'password123'
    }
});

export {expect}