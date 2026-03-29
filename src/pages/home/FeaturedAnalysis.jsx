import { Link } from "react-router-dom";
import { featuredAnalysis } from "../content/home/home";

export default function FeaturedAnalysis() {

  const featuredArticles = featuredAnalysis.cards.slice(0, 3);

  return (
    <section className="bg-gray-200 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl font-semibold">
            Featured Analysis
          </h2>
          <p className="mt-3 italic text-black-50">
            In-depth perspectives on current EU–India developments.
          </p>
        </div>

        {/* 3 Dynamic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredArticles.map((article, i) => (
            <Link
              key={i}
              to={`/analysis/${article.id}`}
              className="block"
            >
              <div className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition p-6 h-[550px] flex flex-col">

                <div className="overflow-hidden mb-4">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <p className="text-sm text-gray-500 mb-2">
                  {article.date} · {article.readTime}
                </p>

                <h3 className="text-lg font-semibold mb-3">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-700 flex-1 line-clamp-3">
                  {article.text}
                </p>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
