const { Client } = require("@elastic/elasticsearch");
const learningFunction = require("../parsed_pages_info/learning.js");
const fs = require("fs");

const client = new Client({
  node: "http://localhost:9200",
});

async function indexPages() {
  const pages = JSON.parse(fs.readFileSync("../data/pages.json","utf-8"));


  const operations = pages.flatMap((page)=>[
    {index:{_index:"pages",_id:page.url}},
    {
      url:page.url,
      title:page.title,
      text:page.text,
    },
  ]);

  await client.bulk({
    refresh:true,
    operations,
  });
  console.log("Pages Bulk Indexed");
}

async function indexlearning() {
  const learning = JSON.parse(fs.readFileSync("../data/learning.json","utf-8"));

  const operations = learning.flatMap((item)=>[
    {index:{_index:"learning", _id:item.topic}},
    {
      topic:item.topic,
      summary:item.summary,
      source:item.source,
    },
  ]);
  await client.bulk({
    refresh:true,
    operations,
  });
  
  console.log("Learning bulk indexed");
}

async function run(){
  await indexPages();
  await learningFunction();
  await indexlearning();
}

run();