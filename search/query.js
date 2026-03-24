const { Client } = require("@elastic/elasticsearch");

const client = new Client({
  node: "http://localhost:9200",
});

async function search(query) {
  // -------- LEARNING RESULT --------
  const learnResult = await client.search({
    index: "learning",
    size: 1,

    query: {
      bool: {
        must: [
          {
            multi_match: {
              query: query,
              fields: ["topic^4", "summary"],
              fuzziness: "AUTO",
            },
          },
        ],
        should: [
          {
            match_phrase: {
              summary: query,
            },
          },
        ],
      },
    },

    highlight: {
      fields: {
        summary: {},
      },
    },
  });

  // -------- PAGE RESULTS --------
  const pageResult = await client.search({
    index: "pages",
    size: 10,

    query: {
      bool: {
        must: [
          {
            multi_match: {
              query: query,
              fields: ["title^4", "text"],
              fuzziness: "AUTO",
            },
          },
        ],
        should: [
          {
            match_phrase: {
              text: query,
            },
          },
        ],
      },
    },

    highlight: {
      pre_tags: ["<mark>"],
      post_tags: ["</mark>"],
      fields: {
        text: {
          fragment_size: 200,
          number_of_fragments: 1,
          no_match_size: 150,
        },
      },
    },
  });

  return {
    learning: learnResult.hits.hits.map((hit) => ({
      topic: hit._source.topic,
      summary: hit.highlight?.summary?.[0] || hit._source.summary,
      source: hit._source.source,
    })),

    pages: pageResult.hits.hits.map((hit) => ({
      title: hit._source.title,
      url: hit._source.url,
      description:
        hit.highlight?.text?.[0] || hit._source.text.slice(0,200).replace(/\n/g," ") + ".....",
      score: hit._score,
    })),
  };
}

module.exports = search;
