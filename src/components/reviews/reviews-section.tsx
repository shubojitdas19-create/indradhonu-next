"use client";

import { useState } from "react";
import { CheckCircle2, PenLine, Star, X } from "lucide-react";
import { StoreReview } from "@/lib/api/client";
import { FALLBACK_REVIEWS } from "@/lib/api/fallback-data";
import { submitReviewAction } from "@/lib/actions";

type ReviewsSectionProps = {
  initialReviews?: StoreReview[];
};

export function ReviewsSection({ initialReviews = FALLBACK_REVIEWS }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<StoreReview[]>(
    initialReviews && initialReviews.length > 0 ? initialReviews : FALLBACK_REVIEWS
  );
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form State
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await submitReviewAction({
      name,
      email,
      location: location || "Kolkata, WB",
      rating,
      text,
    });

    if (res.success) {
      setSubmitSuccess(true);
      // Prepend to current list
      setReviews((prev) => [
        {
          id: `temp-${Date.now()}`,
          customerName: name,
          location: location || "Kolkata, WB",
          rating,
          text,
          isVerified: false,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);

      setTimeout(() => {
        setShowModal(false);
        setSubmitSuccess(false);
        setName("");
        setEmail("");
        setLocation("");
        setText("");
      }, 1500);
    } else {
      alert("Could not submit review: " + (res.error || "Please try again later."));
    }
    setIsSubmitting(false);
  };

  return (
    <section id="reviews" className="relative scroll-mt-24 bg-card/60 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              Community &amp; Collector Voices · গুণীজনদের কথা
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Words from Art Patrons &amp; Parents
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Verified feedback from collectors of our students&apos; art and families enrolled in our Haltu studio.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-gold hover:text-gold-foreground active:scale-95 sm:self-auto"
          >
            <PenLine className="size-4" />
            Share Your Experience
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-border/80 bg-background p-5 shadow-xs transition hover:border-gold/50 hover:shadow-md sm:p-6"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${i < rev.rating ? "fill-gold text-gold" : "text-border"}`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="mt-4 font-serif text-sm italic leading-relaxed text-foreground sm:text-base">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Author & Location */}
              <div className="mt-6 border-t border-border/60 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{rev.customerName}</h4>
                    {rev.location && (
                      <p className="text-xs text-muted-foreground">{rev.location}</p>
                    )}
                  </div>
                  {rev.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5 text-[0.68rem] font-medium text-green-700">
                      <CheckCircle2 className="size-3" />
                      Verified
                    </span>
                  )}
                </div>

                {rev.adminReply && (
                  <div className="mt-3 rounded-lg bg-muted/60 p-2.5 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Academy reply:</span> {rev.adminReply}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-background p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted"
            >
              <X className="size-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-foreground">Write a Review</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Share your experience with Indradhonu Art Academy or student art acquisitions.
            </p>

            {submitSuccess ? (
              <div className="mt-6 flex flex-col items-center justify-center py-8 text-center text-green-600">
                <CheckCircle2 className="size-12 animate-in zoom-in" />
                <h4 className="mt-3 font-serif text-xl font-bold">Thank You!</h4>
                <p className="mt-1 text-xs text-muted-foreground">Your review has been submitted successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground">Rating</label>
                  <div className="mt-1.5 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`size-6 ${
                            star <= rating ? "fill-gold text-gold" : "text-border"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Swati Roy"
                      className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Ballygunge, Kolkata"
                    className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">Your Feedback *</label>
                  <textarea
                    required
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Tell us about the classes, teacher guidance, or artwork quality..."
                    className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition hover:bg-gold hover:text-gold-foreground disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
