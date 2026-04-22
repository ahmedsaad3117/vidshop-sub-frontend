import { Badge } from '@/components/ui/Badge';
import type { VideoGeneration } from '@/lib/types';

export function VideoStatusBadge({ status }: { status: VideoGeneration['status'] }) {
  if (status === 'completed') return <Badge variant="success">Completed</Badge>;
  if (status === 'processing') return <Badge variant="warning">Processing</Badge>;
  if (status === 'failed') return <Badge variant="danger">Failed</Badge>;
  return <Badge variant="info">Pending</Badge>;
}
