import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync("POSTS.json", "utf8")) as { posts: string[] };
for (const url of data.posts) console.log(url);
console.log("total: " + data.posts.length);




