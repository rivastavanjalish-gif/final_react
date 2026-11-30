import { useState } from "react";
import { requestData } from "@/shared/api/request-data";
import {
  ActionForm,
  Field,
  readable,
  inputClass,
  panelClass,
} from "@/shared/components/common/operation-elements";
export function BookingReviewForm({
  bookingId,
  existing,
}: {
  bookingId: string;
  existing: {
    id: string;
    rating: number;
    comment: string | null;
    status: string;
  } | null;
}) {
  const [review, setReview] = useState(existing);
  return (
    <section className={panelClass}>
      <h2 className="mb-3 font-bold">
        {review ? "Your verified review" : "Review your booking"}
      </h2>
      {review && review.status !== "PUBLISHED" ? (
        <p>{readable(review.status)}</p>
      ) : (
        <ActionForm
          label={review ? "Update review" : "Publish review"}
          submit={async (form) => {
            const payload = {
              rating: Number(form.get("rating")),
              comment: String(form.get("comment")),
            };
            if (review) {
              await requestData(`/api/reviews/${review.id}`, "PATCH", payload);
              setReview({ ...review, ...payload });
            } else {
              const { review: saved } = await requestData<{
                review: NonNullable<typeof existing>;
              }>(`/api/bookings/${bookingId}/review`, "POST", payload);
              setReview(saved);
            }
          }}
        >
          <Field label="Rating">
            <select
              name="rating"
              className={inputClass}
              defaultValue={review?.rating ?? 5}
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} out of 5
                </option>
              ))}
            </select>
          </Field>
          <Field label="Optional comments">
            <textarea
              name="comment"
              maxLength={1200}
              className={inputClass}
              defaultValue={review?.comment ?? ""}
            />
          </Field>
        </ActionForm>
      )}
    </section>
  );
}
