import bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';

const passwordHash = bcrypt.hashSync('coder123', 10);

export const generateMockUser = () => {
    return {
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: passwordHash,
        role: faker.helpers.arrayElement(['user', 'admin']),
        pets: []
    };
};

export const generateMockPet = () => {
    return {
        name: faker.animal.petName(),
        species: faker.helpers.arrayElement(['dog', 'cat', 'rabbit', 'parrot']),
        age: faker.number.int({ min: 1, max: 15 })
    };
};