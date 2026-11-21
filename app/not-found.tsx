import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { Badge, Button } from '@/components/ui';

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="w-full min-h-[70vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8"
    >
      <CrosshairFrame
        showGrid
        className="max-w-xl w-full p-8 sm:p-12 rounded-3xl text-center bg-[var(--card)]/90 border border-[var(--border)]"
      >
        <div className="flex justify-center mb-6">
          <Badge
            variant="outline"
            className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)] px-3 py-1"
          >
            404 // ROUTE NOT FOUND
          </Badge>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-[var(--primary)]/10 text-[var(--accent-primary)] flex items-center justify-center mx-auto mb-6">
          <Compass className="w-6 h-6" aria-hidden="true" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)] mb-3">
          Coordinate Mismatch
        </h1>

        <p className="text-base text-[var(--text-secondary)] mb-8 leading-relaxed">
          The requested system route does not exist or has been relocated to another coordinate.
          Use the paths below to return to known architectures.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="default">
            <Link href="/" className="inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">View Projects</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/articles">Read Articles</Link>
          </Button>
        </div>
      </CrosshairFrame>
    </main>
  );
}
