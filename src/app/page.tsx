import MainUI from "@/components/ares-gateway/main-ui";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black flex flex-col items-center p-4 overflow-auto">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
        <Button asChild variant="outline" className="bg-black/50 border-cyan-400 text-cyan-300 hover:bg-black/70 hover:text-cyan-200">
          <Link href="/gateway.html" target="_blank">
            Open Standalone Transit Visualization
          </Link>
        </Button>
      </div>
      <MainUI />
    </main>
  );
}