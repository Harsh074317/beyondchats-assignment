require("dotenv").config();
const axios = require("axios");
const rewriteArticle = require("./services/openai");
const fetchReferenceArticles = require("./services/googleSearch");

const API_URL = "http://localhost:5000/articles";

const runAIScript = async () => {
  const { data: articles } = await axios.get(API_URL);

  for (let article of articles) {
    if (article.isUpdated) continue;

    console.log("Updating:", article.title);

    const [ref1, ref2] = await fetchReferenceArticles();

    const updatedContent = await rewriteArticle(
      article.content,
      ref1,
      ref2
    );

    await axios.put(`${API_URL}/${article._id}`, {
      content: updatedContent + `
      
References:
1. https://en.wikipedia.org/wiki/Web_development
2. https://developer.mozilla.org/en-US/docs/Learn
      `,
      isUpdated: true,
      references: [
        "https://en.wikipedia.org/wiki/Web_development",
        "https://developer.mozilla.org/en-US/docs/Learn"
      ]
    });

    console.log("Updated:", article.title);
  }
};

runAIScript();
