import React, { useEffect, useState } from "react";

function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>BeyondChats Articles</h1>

      {articles.map((article) => (
        <div
          key={article._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <h2>{article.title}</h2>

          <p>
            <strong>Status:</strong>{" "}
            {article.isUpdated ? "Updated Article" : "Original Article"}
          </p>

          <p>{article.content?.substring(0, 300)}...</p>
        </div>
      ))}
    </div>
  );
}

export default App;
