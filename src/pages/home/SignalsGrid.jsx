import { Link } from "react-router-dom";
import { signals } from "../content/home/home";

export default function SignalsGrid() {
  return (
    <section className="pt-8 pb-24">
        <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <div className="mb-16 max-w-3xl">
          <h2 className="text-4xl font-semibold">
            Signals & Short Reads
          </h2>
        </div>

        {/* WIDE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          {signals.map((item, i) => (
            <Link key={i} to={item.link} className="block h-full">
              <div className="bg-white border border-gray-200 p-4 min-h-[160px] flex flex-col">
                <h3 className="text-base font-semibold text-blue-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-700">
                  {item.desc}
                </p>

                <p className="mt-auto text-sm text-gray-500">
                  {item.meta}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}