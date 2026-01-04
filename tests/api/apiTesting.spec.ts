import {test, expect, request} from '@playwright/test';
import GETpetFixture from '../../fixtures/APIScenarioData/GET-API-data.json';
import POSTpetFixture from '../../fixtures/APIScenarioData/POST-API-data.json';
import PUTpetFixture from '../../fixtures/APIScenarioData/PUT-API-data.json';
import DELETEpetFixture from '../../fixtures/APIScenarioData/DELETE-API-data.json';

test('Should get a pet by ID', async({request}) => {
    //define the pet ID
    const petId = GETpetFixture.singlePet.id;
    //Send a get to retrive all posts
    const getResonseBody = await request.get(`http://localhost:3000/pets/${petId}`);

    //validate status coded
    expect(getResonseBody.status()).toBe(200);

    //validate response body
    const getResonseBodyJson = await getResonseBody.json();
    expect(getResonseBodyJson.data.id).toBe(GETpetFixture.singlePet.id);
    expect(getResonseBodyJson.data.name).toBe(GETpetFixture.singlePet.name);
    expect(getResonseBodyJson.data.type).toBe(GETpetFixture.singlePet.type);
});

test('Should create a new pet', async({request}) => {
    //define the pet data
    const petData = {
        name: POSTpetFixture.petName,
        type: POSTpetFixture.petType,
        age: POSTpetFixture.age
    };

    //Send a post request to create a new pet
    const postResponse =  await request.post('http://localhost:3000/pets', {
        data: petData,
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'PlaywrightTestAgent'
        }
    });

    //define json response body
    const postResponseBody = await postResponse.json();

    //validate status code
    expect(postResponse.status()).toBe(201);

    //validate response body
    expect(postResponseBody.data.name).toBe(POSTpetFixture.petName);
    expect(postResponseBody.data.type).toBe(POSTpetFixture.petType);
    expect(postResponseBody.data.age).toBe(POSTpetFixture.age);
});

test('Should update a pet using PUT', async({request}) => {
    //define the pet ID to be updated
    const originalPetData = {
        name: PUTpetFixture.originalPetData.name,
        type: PUTpetFixture.originalPetData.type,
        age: PUTpetFixture.originalPetData.age
    };
    const UpdatepetData = {
        name: PUTpetFixture.UpdatepetData.name,
        type: PUTpetFixture.UpdatepetData.type,
        age: PUTpetFixture.UpdatepetData.age
    };
    const petId = PUTpetFixture.petID; 

    //Send a put request to update the pet
    const putResponse = await request.put(`http://localhost:3000/pets/${petId}`, {
        data: UpdatepetData,
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'PlaywrightTestAgent'
        }
    });

    //validate status code
    expect(putResponse.status()).toBe(200);

    //validate response body
    const putResponseBody = await putResponse.json();
    expect(putResponseBody.data.name).toBe(PUTpetFixture.UpdatepetData.name);
    expect(putResponseBody.data.type).toBe(PUTpetFixture.UpdatepetData.type);
    expect(putResponseBody.data.age).toBe(PUTpetFixture.UpdatepetData.age);

    //return the pet data to its original state
    const originalPetResonseBody = await request.put(`http://localhost:3000/pets/${petId}`, {
        data: originalPetData,
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'PlaywrightTestAgent'
        }
    });

    //validate status code
    expect(originalPetResonseBody.status()).toBe(200);

    //validate response body
    const originalPetResonseBodyJson = await originalPetResonseBody.json();
    expect(originalPetResonseBodyJson.data.name).toBe(PUTpetFixture.originalPetData.name);
    expect(originalPetResonseBodyJson.data.type).toBe(PUTpetFixture.originalPetData.type);
    expect(originalPetResonseBodyJson.data.age).toBe(PUTpetFixture.originalPetData.age);
})

test('Should delete a pet by ID', async({request}) => {
    //define petData
    const petData = {
        name: DELETEpetFixture.petName,
        type: DELETEpetFixture.petType,
        age: DELETEpetFixture.age
    };
    //first create a pet to delete
    const createPetResponse = await request.post('http://localhost:3000/pets', {
        data: petData,
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'PlaywrightTestAgent'
        }
    });

    //validate status code
    expect(createPetResponse.status()).toBe(201);

    //get the created pet ID
    const createPetResponseBody = await createPetResponse.json();
    const petId = createPetResponseBody.data.id;

    //delete the pet
    const deletePetResponse = await request.delete(`http://localhost:3000/pets/${petId}`);

    //validate status code
    expect(deletePetResponse.status()).toBe(204);
});