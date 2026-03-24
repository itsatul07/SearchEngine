
const URLFrontier = require("./URLfrontier.js")
const fetchPage = require("./fetch")
const parseHTML = require("./parser")
const storePage = require("../parsed_pages_info/storage.js")

const frontier = new URLFrontier()

const urls = [
  "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  "https://nodejs.org/en/docs",
  "https://expressjs.com/",
  "https://react.dev/learn",
  "https://en.wikipedia.org/wiki/Programming_language",
  "https://en.wikipedia.org/wiki/Machine_learning",
]
urls.forEach((link) => {
    frontier.add(link);
});

async function crawl() {

  let MAX_PAGES = 500
  let crawled = 0

  while (!frontier.isEmpty() && crawled < MAX_PAGES) {
    if(frontier.isFull()){
      console.log("Frontier is full, stopping crawl.")
      break
    };
    const url = frontier.getNext()

    const html = await fetchPage(url)

    if (!html) {
      console.log("Failed:", url)
      continue
    }

    const { title, text, links } = parseHTML(html,url)

    storePage({
      url,
      title,
      text,
      links
    })

    links.forEach(link => frontier.add(link))

    crawled++

  }

}

crawl()