import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-10 bg-black text-white">
      <h1 className="text-5xl font-bold text-center">
        Stop Overpaying For AI Tools
      </h1>

      <p className="mt-6 text-lg text-center max-w-2xl text-gray-300">
        Audit your AI stack instantly and discover how much your
        startup can save every month.
      </p>

      <Button className="mt-8">
        Start Free Audit
      </Button>
    </main>
  );
}