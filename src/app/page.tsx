import TimeDisplay from "@/src/components/TimeDisplay";

export default function Home() {
  return (
    <main className="min-h-screen bg-black p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">SSE Demo</h1>
        <TimeDisplay />
      </div>
    </main>
  );
}
