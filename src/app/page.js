import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/ui/Button";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col justify-center items-center text-center p-6">
        <h1 className="text-4xl font-bold mb-4">Welcome to MyApp</h1>
        <p className="text-gray-600 mb-6 max-w-lg">
          This is your starting point. Use reusable UI components and layouts to
          build consistent pages.
        </p>
        <Button variant="primary">Get Started</Button>
      </main>
      <Footer />
    </div>
  );
}
