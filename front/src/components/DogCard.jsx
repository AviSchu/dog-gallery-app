
import { useState } from "react";
import { toggleFavorite } from "../utils/api";

function DogCard({ url, currentUser, isFavorite, onUnlike }) {
    const [like, setLike] = useState(isFavorite);
    const [prevIsFavorite, setPrevIsFavorite] = useState(isFavorite);
    const [loading, setLoading] = useState(false);

    if (isFavorite !== prevIsFavorite) {
        setPrevIsFavorite(isFavorite);
        setLike(isFavorite);
    }

    const likeClick = async () => {
        if (loading) return;

        if (!currentUser) {
            alert("כדי להוסיף תמונות למועדפים, יש להתחבר לאתר");
            return;
        }

        try {
            setLoading(true);

            const result = await toggleFavorite(currentUser._id, url);

            setLike(result.action === "added");

            if (result.action === "removed" && onUnlike) {
                onUnlike(url);
            }

        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dog-card">
            <img src={url} alt="Dog" className="dog-image" />

            <button
                className={`like-button ${like ? "liked" : ""}`}
                onClick={likeClick}
                disabled={loading}
            >
                {loading
                    ? "Loading..."
                    : like
                        ? "Unlike 💔"
                        : "Like ❤️"
                }
            </button>
        </div>
    );
}

export default DogCard;
