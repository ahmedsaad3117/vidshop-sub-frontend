import { GenerateVideoForm } from '@/components/video/GenerateVideoForm';

export default function GeneratePage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Generate a New Video</h1>
      <GenerateVideoForm />
    </main>
  );
}
