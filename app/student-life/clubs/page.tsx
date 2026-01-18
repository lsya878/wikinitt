import { articles } from "@/app/data/articles";

export default function ClubsArticle() {
  const article = articles.find((a) => a.slug === "clubs");
  if (!article) return <p>Article not found</p>;

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <p className="text-sm text-gray-500 mb-2">Category: {article.category}</p>
      <h1 className="text-3xl font-bold mb-6">{article.title}</h1>
      <section className="space-y-4 text-gray-700">
        {article.content.map((block, index) =>
          block.type === "heading" ? (
            <h2 key={index} className="text-xl font-semibold mt-6">{block.text}</h2>
          ) : (
            <p key={index}>{block.text}</p>
          )
        )}
      </section>
    </main>
  );
}

