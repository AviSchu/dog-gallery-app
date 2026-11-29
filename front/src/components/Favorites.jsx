
import { useState, useEffect } from "react";
import { getFavorites } from "../utils/api";
import DogCard from "./DogCard";

function Favorites({ currentUser }) {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            if (!currentUser) {
                setFavorites([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const data = await getFavorites(currentUser._id);
                setFavorites(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [currentUser]);

    if (!currentUser) {
        return <p className="page-message">Please login to see your favorites.</p>;
    }

    if (loading) {
        return <p className="page-message">Loading favorites...</p>;
    }

    if (favorites.length === 0) {
        return <p className="page-message">You don't have any favorites yet.</p>;
    }

    return (
        <div className="gallery">
            {favorites.map(favorite => (
                <DogCard
                    key={favorite._id}
                    url={favorite.url}
                    currentUser={currentUser}
                    isFavorite={true}
                />
            ))}
        </div>
    );
}

export default Favorites;
