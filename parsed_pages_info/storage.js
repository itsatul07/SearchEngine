const fs = require("fs")

function storePage(page) {

  let pages = []

  try {
    pages = JSON.parse(fs.readFileSync("../data/pages.json"))
  } catch (err) {
    pages = []
  }

  pages.push(page)

  fs.writeFileSync("../data/pages.json", JSON.stringify(pages, null, 2))
}

module.exports = storePage