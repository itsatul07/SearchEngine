const cheerio = require("cheerio")

function parseHTML(html, baseUrl) {

  const $ = cheerio.load(html)

  $("script").remove()
  $("style").remove()
  $("noscript").remove()

  const hostname = new URL(baseUrl).hostname

  let title = $("title").text().trim()
  let text = ""

  // ---------------------------
  // Wikipedia specific parsing
  // ---------------------------
  if (hostname.includes("wikipedia.org")) {

    title = $("#firstHeading").text().trim()

    text = $("#mw-content-text .mw-parser-output")
      .find("p")
      .text()
      .replace(/\[\d+\]/g, "")
      .replace(/\s+/g, " ")
      .trim()

  } 
  // ---------------------------
  // Generic parsing
  // ---------------------------
  else {

    text = $("article").text()

    if (!text) text = $("main").text()

    if (!text) text = $("body").text()

    text = text
      .replace(/\s+/g, " ")
      .trim()
  }

  // ---------------------------
  // Link extraction
  // ---------------------------
  let links = new Set()

  $("a").each((i, el) => {

    const href = $(el).attr("href")

    if (!href) return

    try {

      const url = new URL(href, baseUrl)

      if (
        url.protocol.startsWith("http") &&
        !url.href.includes("#")
      ) {
        links.add(url.href)
      }

    } catch {}

  })

  return {
    title,
    text,
    links: [...links]
  }
}

module.exports = parseHTML