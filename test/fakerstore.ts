import pactum from 'pactum'
import { StatusCodes } from 'http-status-codes'

export default class FakerStore {
    public pactum: typeof pactum
    private baseUrl: string

    constructor() {
        this.pactum = pactum
        this.baseUrl = "https://fakestoreapi.com"

        this.pactum.request.setDefaultTimeout(100000)
    }

    async post(route: string, data: any, returnString: string) {
        await this.pactum
            .spec()
            .post(`${this.baseUrl}/${route}`)
            .withJson(data)
            .expectStatus(StatusCodes.CREATED)
            .expectBodyContains(returnString)
    }

    async retrieve(route: string, returnString: string) {
        await this.pactum
            .spec()
            .get(`${this.baseUrl}/${route}`)
            .expectStatus(StatusCodes.OK)
            .expectBodyContains(returnString) 
    }

    async get(route: string, id: string, returnString: string) {
        await this.pactum
            .spec()
            .get(`${this.baseUrl}/${route}/${id}`)
            .expectStatus(StatusCodes.OK)
            .expectBodyContains(returnString) 
    }
}