import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="text-center space-y-8">
        <div className="flex justify-center">
          <div className="bg-primary text-white text-4xl font-bold px-8 py-4 rounded-2xl">
            MDD
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
          Monde de Dév
        </h1>

        <div className="space-x-4">
          <Link
            href="/login"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
          >
            Se connecter
          </Link>
          <Link
            href="/register"
            className="inline-block px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </div>
  );
}
