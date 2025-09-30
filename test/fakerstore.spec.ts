import { SimpleReporter } from '../simple-reporter'
import { faker } from '@faker-js/faker'

import FakerStore from "./fakerstore"

describe('Fakershop API', () => {
  const fakerStore = new FakerStore()

  beforeAll(() => fakerStore.pactum.reporter.add(SimpleReporter))
  afterAll(() => fakerStore.pactum.reporter.end())

  describe('Products', () => {
    it('Buscar todos os produtos', async () => {
      await fakerStore.retrieve("products", "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops")      
    });
    it('Adicionar um novo produto', async () => {
      const title = faker.commerce.product()
      const price = faker.commerce.price()
      const description = faker.commerce.productDescription()
      const category = faker.commerce.productMaterial()

      await fakerStore
        .post("products", {
          "title": title,
          "price": price,
          "description": description,
          "category": category,
          "image": "http://example.com"
        }, title)      
    });
    it('Buscar um único produto', async () => {
      await fakerStore.get("products", "1", "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops")
    });
  });

  describe('Carts', () => {
    it('Buscar todos os carrinhos', async () => {
      await fakerStore.retrieve("carts", "2020-03-02T00:00:00.000Z")    
    });
    it('Adicionar um novo carrinho', async () => {
      const title = faker.commerce.product()
      const price = faker.commerce.price()
      const description = faker.commerce.productDescription()
      const category = faker.commerce.productMaterial()

      await fakerStore
        .post("carts", {
          "userId": 1,
          "products": [
            {
              "title": title,
              "price": price,
              "description": description,
              "category": category,
              "image": "http://example.com"
            }
          ]
        }, title)   
    });
    it('Buscar um único carrinho', async () => {
      await fakerStore.get("carts", "1", "2020-03-02T00:00:00.000Z")
    });
  });

  describe('Users', () => {
    const username = faker.person.firstName().toLowerCase()

    it('Buscar todos os usuarios', async () => {
      await fakerStore.retrieve("users", "1")    
    });
    it('Adicionar um novo usuario', async () => {
      await fakerStore
        .post("users", {
          "username": username,
          "email": `${username}@gmail.com`,
          "password": username
        }, "1")   
    });
    it('Buscar um único usuario', async () => {
      await fakerStore.get("users", "1", "1")
    });
    it('Buscar um único usuario denovo', async () => {
      await fakerStore.get("users", "2", "2")
    });
  });
});
