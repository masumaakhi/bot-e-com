import { Star } from "lucide-react";
import { Review } from "@/lib/mockApi";

interface ReviewSectionProps {
  rating: number;
  reviews: Review[];
}

export default function ReviewSection({ rating, reviews }: ReviewSectionProps) {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold text-foreground mb-8">Customer Reviews</h2>
      
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Summary Side */}
        <div className="w-full lg:w-1/3">
          <div className="bg-surface rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl font-bold text-brand-900">{rating.toFixed(1)}</span>
              <div className="flex flex-col">
                <div className="flex text-accent mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-5 h-5 ${star <= Math.round(rating) ? "fill-current" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">Based on {reviews.length} reviews</span>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-3 mb-8">
              {[5, 4, 3, 2, 1].map((star) => {
                // Fake distribution logic
                const percent = star === Math.round(rating) ? 60 : (star === Math.round(rating) - 1 ? 20 : Math.floor(Math.random() * 10));
                return (
                  <div key={star} className="flex items-center gap-3 text-sm">
                    <span className="w-12 text-gray-600 font-medium">{star} Stars</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-900 rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="w-8 text-right text-gray-400">{percent}%</span>
                  </div>
                );
              })}
            </div>

            <button className="w-full py-4 rounded-xl border-2 border-brand-900 text-brand-900 font-bold hover:bg-brand-900 hover:text-white transition-colors">
              Write a Review
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="w-full lg:w-2/3 space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-border pb-6 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-900 flex items-center justify-center font-bold text-lg">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{review.author}</h4>
                    <div className="flex text-accent">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`w-3 h-3 ${star <= review.rating ? "fill-current" : "text-gray-300"}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-400">{review.date}</span>
              </div>
              <p className="text-gray-600 mt-3">{review.comment}</p>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
