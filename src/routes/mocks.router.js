import { Router } from 'express';
import { generateMockUser, generateMockPet } from '../mocks/mocking.js';
import { UserModel } from '../models/user.model.js';
import { PetModel } from '../models/pet.model.js';

const router = Router();

// Endpoint original de mascotas mockeadas
router.get('/mockingpets', (req, res) => {
    const pets = [];
    for (let i = 0; i < 20; i++) {
        pets.push(generateMockPet());
    }
    res.json({ status: 'success', payload: pets });
});

// Endpoint de usuarios mockeados
router.get('/mockingusers', (req, res) => {
    const users = [];
    for (let i = 0; i < 50; i++) {
        users.push(generateMockUser());
    }
    res.json({ status: 'success', payload: users });
});

// Endpoint para insertar en DB usuarios y mascotas mock
router.post('/generateData', async (req, res) => {
    try {
        const { users, pets } = req.body;

        let insertedUsers = [];
        let insertedPets = [];

        if (users && Number(users) > 0) {
            const mockUsers = [];
            for (let i = 0; i < users; i++) {
                mockUsers.push(generateMockUser());
            }
            insertedUsers = await UserModel.insertMany(mockUsers);
        }

        if (pets && Number(pets) > 0) {
            const mockPets = [];
            for (let i = 0; i < pets; i++) {
                mockPets.push(generateMockPet());
            }
            insertedPets = await PetModel.insertMany(mockPets);
        }

        res.json({
            status: 'success',
            inserted_users: insertedUsers.length,
            inserted_pets: insertedPets.length
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

export default router;