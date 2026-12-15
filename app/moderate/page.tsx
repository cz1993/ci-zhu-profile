import { Review } from "./review";

export const metadata = { title: "Feedback review", robots: { index: false, follow: false } };

export default function ReviewPage() {
  return (
    <main id="main" className="container reading review">
      <h1>Feedback review</h1>
      <p>
        Review reports and hide or restore individual comments and endorsements. A count report flags the
        endorsements on that topic.
      </p>
      <Review />
    </main>
  );
}
