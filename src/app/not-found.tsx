import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow mb-0">404</p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-foreground">
        Page not found
      </h1>
      <p className="prose-muted mt-4 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
    </Container>
  );
}
