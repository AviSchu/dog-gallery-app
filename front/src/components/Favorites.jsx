
import { useState, useEffect } from "react";
import { getFavorites, updateProfilePicture } from "../utils/api";
import DogCard from "./DogCard";

function Favorites({ currentUser, setCurrentUser }) {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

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

    const removeFavorite = (url) => {
        setFavorites(prevFavorites =>
            prevFavorites.filter(favorite => favorite.url !== url)
        );
    };

    const chooseProfilePicture = async (url) => {
        if (updating) return;

        try {
            setUpdating(true);

            const updatedUser = await updateProfilePicture(
                currentUser._id,
                url
            );

            setCurrentUser(updatedUser);

            alert("Profile picture updated successfully!");
        } catch (error) {
            alert(error.message);
        } finally {
            setUpdating(false);
        }
    };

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
                <div className="dog-card" key={favorite._id}>
                    <DogCard
                        url={favorite.url}
                        currentUser={currentUser}
                        isFavorite={true}
                        onUnlike={removeFavorite}
                    />

                    <button className="button"
                        onClick={() => chooseProfilePicture(favorite.url)}
                        disabled={updating}
                    >
                        {updating
                            ? "Updating..."
                            : "Choose as profile picture"}
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Favorites;
