import tools from '../data/tools.json';

export default function Home() {
  return (
    <div>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Featured AI Tools for Cleaners</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.id} className="bg-white rounded-lg shadow p-6 border">
              <h3 className="text-xl font-bold text-blue-700">{tool.name}</h3>
              <p className="mt-2 text-gray-600">{tool.description}</p>
              <p className="mt-2 text-sm"><strong>Category:</strong> {tool.category}</p>
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-blue-600 hover:underline">
                Visit tool →
              </a>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">How this directory works</h2>
        <p className="text-gray-700">This site is maintained autonomously by a Grok Bot that researches new AI tools and playbooks for cleaning and home-services businesses, then updates the listings. Human approval is only required for any paid sponsor placements.</p>
      </section>
    </div>
  );
}