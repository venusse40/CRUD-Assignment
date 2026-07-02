import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-50">
      <main className="flex flex-col items-center justify-center text-center px-4 pt-24 pb-16">
        <span className="bg-indigo-100 text-indigo-600 text-sm font-medium px-3 py-1 rounded-full mb-6">
          Share your stories with the world
        </span>
        <h1 className="text-5xl font-extrabold text-gray-900 max-w-2xl leading-tight mb-4">
          Every story deserves to be <span className="text-indigo-600">heard</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mb-10">
          Discover, write, and share stories from voices around the world. Your next favorite story is waiting.
        </p>
        <div className="flex gap-4">
          <Link to="/stories" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-md">
            Browse Stories
          </Link>
          <Link to="/add" className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition">
            Write a Story
          </Link>
        </div>
      </main>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-6 pb-20">
        {[
          { icon: ":book:", title: "Read Stories", desc: "Explore a growing library of stories from diverse authors." },
          { icon: ":writing_hand:", title: "Write & Share", desc: "Publish your own stories and reach readers worldwide." },
          { icon: ":pencil2:", title: "Edit Anytime", desc: "Update and refine your stories whenever inspiration strikes." },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-left">
            <span className="text-3xl">{icon}</span>
            <h3 className="mt-3 font-bold text-gray-800 text-lg">{title}</h3>
            <p className="mt-1 text-gray-500 text-sm">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default HomePage;