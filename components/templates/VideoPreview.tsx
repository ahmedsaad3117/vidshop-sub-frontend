export function VideoPreview({
  videoUrl,
  thumbnailUrl,
  alt,
}: {
  videoUrl?: string | null;
  thumbnailUrl?: string | null;
  alt: string;
}) {
  if (videoUrl) {
    return (
      <video controls preload="metadata" poster={thumbnailUrl || undefined} className="h-full w-full object-cover">
        <source src={videoUrl} />
      </video>
    );
  }

  if (thumbnailUrl) {
    return <img src={thumbnailUrl} alt={alt} loading="lazy" className="h-full w-full object-cover" />;
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-sm text-slate-500">
      No preview available
    </div>
  );
}
