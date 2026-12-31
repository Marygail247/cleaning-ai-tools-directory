export const metadata = {
  title: 'Cleaning AI Tools Directory',
  description: 'AI tools, prompts, and playbooks for cleaning and home-services businesses. Updated autonomously.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <header className="bg-blue-600 text-white p-6">
          <h1 className="text-3xl font-bold">Cleaning AI Tools Directory</h1>
          <p className="mt-2">Practical AI tools and playbooks for cleaners and home-service businesses.</p>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="text-center p-4 text-sm text-gray-500">
          Autonomous directory maintained by Grok Bot • Southern Colorado focus
        </footer>
      </body>
    </html>
  );
}