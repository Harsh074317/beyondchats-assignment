const axios = require("axios");
const cheerio = require("cheerio");
const Article = require("./models/Article");

const scrapeBlogs = async () => {
  const url = "https://beyondchats.com/blogs/";
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);

  const articles = [];

  $("article").slice(-5).each((i, el) => {
    const title = $(el).find("h2").text().trim();
    const link = $(el).find("a").attr("href");

    articles.push({
      title,
      originalUrl: link,
      content: "Scraped later from article page"
    });
  });

  await Article.insertMany(articles);
  console.log("Articles saved to DB");
};

module.exports = scrapeBlogs;
