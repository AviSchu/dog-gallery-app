import { useState, useEffect } from "react";
import DogCard from "./DogCard";
import { getFavorites } from "../utils/api";

function UserProfile({ currentUser, selectedUser }) {
    const [favorites, setFavorites] = useState([]);
    const [myFavoriteUrls, setMyFavoriteUrls] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!selectedUser) return;

        const fetchUserFavorites = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getFavorites(selectedUser._id);
                setFavorites(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUserFavorites();
    }, [selectedUser]);

    useEffect(() => {
        const fetchMyFavorites = async () => {
            setMyFavoriteUrls(new Set());

            if (!currentUser) return;

            try {
                const myFavorites = await getFavorites(currentUser._id);
                const urls = myFavorites.map((favorite) => favorite.url);
                setMyFavoriteUrls(new Set(urls));
            } catch (err) {
                console.log(err);
            }
        };

        fetchMyFavorites();
    }, [currentUser]);

    if (!selectedUser) {
        return <p className="page-message">Please select a user from the Users page.</p>;
    }

    if (loading) {
        return <p className="page-message">Loading profile...</p>;
    }

    if (error) {
        return <p className="page-message">Error: {error}</p>;
    }

    return (
        <div className="user-profile-page">
            <div className="profile-header">
                {selectedUser.profilePicture ? (
                    <img
                        src={selectedUser.profilePicture}
                        alt={selectedUser.username}
                        className="user-avatar"
                    />
                ) : (
                    <div className="user-avatar-placeholder">
                        {selectedUser.username[0]?.toUpperCase()}
                    </div>
                )}
                <h1 className="text">{selectedUser.username}'s Favorites</h1>
            </div>

            {favorites.length === 0 && (
                <p className="page-message">
                    {selectedUser.username} hasn't liked any dogs yet.
                </p>
            )}

            <div className="gallery">
                {favorites.map((favorite) => (
                    <DogCard
                        key={favorite._id}
                        url={favorite.url}
                        currentUser={currentUser}
                        isFavorite={myFavoriteUrls.has(favorite.url)}
                    />
                ))}
            </div>
        </div>
    );
}
export default UserProfile;
