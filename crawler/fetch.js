const axios = require("axios")

async function fetchPage(url) {
  try {
    const response = await axios.get(url,{
        headers:{
            "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
        }
    });
    return response.data
  } catch (err) {
    console.log("Failed:", url)
    return null
  }
}

module.exports = fetchPage