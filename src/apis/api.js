import axios, { AxiosInstance } from "axios";

const BASE_URL = "http://192.168.219.104:8000/";

class BaseApi {

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      headers: {
        "Content-type": "application/json",
        "Referer": BASE_URL,
      }
    })
  }

  async getNewsList() {
    const response = await this.client.get("/v1/news/");
    return response.data;
  }
}

export const Api = new BaseApi();
