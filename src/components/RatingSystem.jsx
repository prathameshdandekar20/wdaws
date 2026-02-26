import { useState } from 'react';
import { Star } from 'lucide-react';
import './RatingSystem.css';

export default function RatingSystem() {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [reviewText, setReviewText] = useState('');
    const [submitted, setSubmitted] = useState(false);

    // Mock existing reviews
    const [reviews, setReviews] = useState([
        { id: 1, name: "Arjun Mehta", rating: 5, text: "Absolutely loved the vendors available here!" },
        { id: 2, name: "Sneha Nair", rating: 4, text: "Great experience, very smooth sailing." }
    ]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (rating === 0) return;

        const newReview = {
            id: Date.now(),
            name: "Guest User",
            rating: rating,
            text: reviewText || "Thanks for your feedback!"
        };

        setReviews([newReview, ...reviews]);
        setSubmitted(true);
        setRating(0);
        setReviewText('');

        // Reset submisson state after 3 seconds
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className="rating-section" id="ratings">
            <div className="container">
                <div className="text-center">
                    <h2 className="section-title">Leave a Rating</h2>
                    <p className="section-subtitle">How was your experience with EventFlex? Let us know!</p>
                </div>

                <div className="rating-container">
                    {/* Add Review Form */}
                    <div className="rating-form-card glass-card">
                        <h3 className="rating-form-title">Rate Your Experience</h3>
                        <form onSubmit={handleSubmit} className="rating-form">
                            <div className="stars-input">
                                {[...Array(5)].map((_, index) => {
                                    const starValue = index + 1;
                                    return (
                                        <button
                                            type="button"
                                            key={starValue}
                                            className={`star-btn ${starValue <= (hover || rating) ? 'active' : ''}`}
                                            onClick={() => setRating(starValue)}
                                            onMouseEnter={() => setHover(starValue)}
                                            onMouseLeave={() => setHover(0)}
                                        >
                                            <Star
                                                size={32}
                                                fill={starValue <= (hover || rating) ? "#fbbf24" : "transparent"}
                                                color={starValue <= (hover || rating) ? "#fbbf24" : "#94a3b8"}
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                            <textarea
                                className="rating-textarea glass-input"
                                placeholder="Tell us more about your experience (optional)..."
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                                rows="4"
                            ></textarea>

                            <button
                                type="submit"
                                className={`solid-btn rating-submit-btn ${rating === 0 ? 'disabled' : ''}`}
                                disabled={rating === 0}
                            >
                                {submitted ? "Thank You!" : "Submit Rating"}
                            </button>
                        </form>
                    </div>

                    {/* Recent Reviews List */}
                    <div className="recent-reviews">
                        <h3 className="reviews-list-title">Recent Ratings</h3>
                        <div className="reviews-list">
                            {reviews.map(review => (
                                <div key={review.id} className="review-card glass-card">
                                    <div className="review-header flex items-center justify-between mb-2">
                                        <h4 className="reviewer-name">{review.name}</h4>
                                        <div className="review-stars flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={16}
                                                    fill={i < review.rating ? "#fbbf24" : "transparent"}
                                                    color={i < review.rating ? "#fbbf24" : "#cbd5e1"}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="review-text">{review.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
