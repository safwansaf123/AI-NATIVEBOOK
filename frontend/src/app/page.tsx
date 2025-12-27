import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-rose-200 text-gray-800 p-4">
      <h1 className="text-6xl font-extrabold text-pink-700 mb-6 drop-shadow-lg">
        AI Powered Interactive Book
      </h1>
      <p className="text-xl text-center max-w-2xl mb-10 leading-relaxed">
        Explore a new way of learning with our modular, AI-enhanced interactive books.
        Dive into engaging content, dynamic navigation, and AI-generated summaries.
      </p>
      <Link href="/chapters" className="px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white text-lg font-semibold rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
          Start Reading
      </Link>
      <footer className="mt-20 text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} AI Powered Interactive Book. All rights reserved.
      </footer>
    </div>
  );
}