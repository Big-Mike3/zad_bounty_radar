const axios = require("axios");

const BASE_URL = "https://zeroauthoritydao.com/api";

async function fetchBounties() {
  try {
    const response = await axios.get(`${BASE_URL}/bounties`);
    return response.data;
  } catch (error) {
    console.log(error.message);
  }
}

module.exports = {
  fetchBounties
};

