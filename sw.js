import { Card } from "@/components/ui/Card";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex min-h-56 items-center justify-center">
      <div className="flex items-center gap-3 text-sm text-text-muted">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        {label}
      </div>
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <Card className="flex flex-col items-center justify-center py-14 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl border border-border bg-bg-elevated text-2xl">◌</div>
      <h3 className="text-base font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </Card>
  );
}

export function ErrorState({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <Card className="border-danger/30 bg-danger/5">
      <h3 className="font-bold text-danger">Something needs attention</h3>
      <p className="mt-2 text-sm leading-6 text-text-muted">{message}</p>
      {retry ? <button className="btn-ghost mt-4" onClick={retry} type="button">Try again</button> : null}
    </Card>
  );
}
