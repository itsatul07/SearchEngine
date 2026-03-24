const fs = require("fs");
const { json } = require("stream/consumers");

const learningFunction = ()=>{
    const pages = JSON.parse(fs.readFileSync("../data/pages.json","utf-8"));

    const learning  = pages.map(page=>{
        const sentences = page.text.split(".");
        const summary = sentences.slice(0,2).join(".");

        return {
            topic:page.title,
            summary:summary,
            source:page.url
        };
    });
    fs.writeFileSync("../data/learning.json",JSON.stringify(learning,null,2));

    console.log("learning.json created");
}

module.exports = learningFunction;