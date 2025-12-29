import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../Context/AuthContextProvider';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductReviews({ productId, productName }) {
    const { token } = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [hoverRating, setHoverRating] = useState(0);

    useEffect(() => {
        const storedReviews = localStorage.getItem(`reviews_${productId}`);
        if (storedReviews) {
            setReviews(JSON.parse(storedReviews));
        } else {

            setReviews([
                { id: 1, user: 'Ahmed Ali', rating: 5, comment: 'Amazing product! Really loved the quality.', date: '2023-12-01' },
                { id: 2, user: 'Sarah Smith', rating: 4, comment: 'Good value for money, fast delivery.', date: '2023-12-05' }
            ]);
        }
    }, [productId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!token) {
            toast.error('Please login to add a review');
            return;
        }
        if (rating === 0) {
            toast.error('Please select a rating');
            return;
        }
        if (!comment.trim()) {
            toast.error('Please write a comment');
            return;
        }

        const newReview = {
            id: Date.now(),

            user: 'You',
            rating,
            comment,
            date: new Date().toISOString().split('T')[0]
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`reviews_${productId}`, JSON.stringify(updatedReviews));

        setRating(0);
        setComment('');
        toast.success('Review added successfully');
    };

    return (
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-main pl-3">
                Ratings & Reviews
            </h3>

            <div className="flex flex-col md:flex-row gap-10">

                {}
                <div className="w-full md:w-1/3">
                    <div className="bg-gray-50 dark:bg-gray-700/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
                        <h4 className="font-bold text-lg text-gray-800 dark:text-white mb-4">Write a Review</h4>

                        <form onSubmit={handleSubmit}>
                            {}
                            <div className="mb-4">
                                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-2">My Rating</label>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            type="button"
                                            key={star}
                                            onClick={() => setRating(star)}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="focus:outline-none transition-transform hover:scale-110"
                                        >
                                            <i className={`fa-star text-2xl ${star <= (hoverRating || rating)
                                                    ? 'fa-solid text-yellow-400'
                                                    : 'fa-regular text-gray-300 dark:text-gray-500'
                                                }`}></i>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {}
                            <div className="mb-4">
                                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-2">My Comment</label>
                                <textarea
                                    rows="4"
                                    className="w-full p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-main focus:border-transparent outline-none transition-all resize-none text-gray-800 dark:text-white"
                                    placeholder="What did you like or dislike?"
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-main hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-main/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!token}
                            >
                                {token ? 'Submit Review' : 'Login to Review'}
                            </button>
                        </form>
                    </div>
                </div>

                {}
                <div className="w-full md:w-2/3">
                    <div className="space-y-6">
                        {reviews.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                                <p>No reviews yet. Be the first to review this product!</p>
                            </div>
                        ) : (
                            <AnimatePresence>
                                {reviews.map((review) => (
                                    <motion.div
                                        key={review.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="border-b border-gray-100 dark:border-gray-700 pb-6 last:border-0"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-300 font-bold">
                                                    {review.user.charAt(0)}
                                                </div>
                                                <div>
                                                    <h5 className="font-bold text-gray-800 dark:text-white text-sm">{review.user}</h5>
                                                    <span className="text-xs text-gray-400">{review.date}</span>
                                                </div>
                                            </div>
                                            <div className="flex text-yellow-400 text-xs">
                                                {[...Array(5)].map((_, i) => (
                                                    <i key={i} className={`fa-star ${i < review.rating ? 'fa-solid' : 'fa-regular text-gray-300 dark:text-gray-600'}`}></i>
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm pl-[52px]">
                                            {review.comment}
                                        </p>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
