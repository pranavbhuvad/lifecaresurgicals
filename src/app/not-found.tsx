import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="container" style={{ padding: "4rem 1.25rem" }}>
      <EmptyState
        title="Page Not Found"
        description="The requested page or product could not be found."
        action={
          <>
            <Button href={ROUTES.shop} variant="primary">
              Browse Shop
            </Button>
            <Button href={ROUTES.home} variant="outline">
              Return Home
            </Button>
          </>
        }
      />
    </section>
  );
}
