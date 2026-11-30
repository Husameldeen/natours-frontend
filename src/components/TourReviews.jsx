import Review from "./Review";
import { useQuery } from "@tanstack/react-query";
import { getTourReviews } from "../service/services";

function TourReviews({ id }) {
  const { isPending, data } = useQuery({
    queryKey: ["reviews"],
    queryFn: () => getTourReviews({ id }),
  });

  if (isPending) return <p>Loading...</p>;

  const { data: reviews } = data;

  return (
    <section className="section-reviews">
      <div className="reviews reviews__track">
        {reviews.map((review) => (
          <Review review={review} key={review.id} />
        ))}
      </div>
    </section>
  );
}

export default TourReviews;
