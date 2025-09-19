import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex justify-center items-center bg-gray-50">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
          <h2 className=" text-gray-600 text-2xl font-bold mb-6 text-center">Login</h2>
          <form className="space-y-4">
            <Input type="email" placeholder="Email" />
            <Input type="password" placeholder="Password" />
            <Button variant="primary">Login</Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
