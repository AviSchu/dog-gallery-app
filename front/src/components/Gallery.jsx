
import { useState, useEffect } from "react";
import DogCard from "./DogCard";
import { getDogs, getFavorites } from "../utils/api";

function Gallery({ currentUser }) {
    const [dogs, setDogs] = useState([]);
    const [favoriteUrls, setFavoriteUrls] = useState(new Set());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDogs = async () => {
            try {
                const data = await getDogs();
                console.log("Dogs data:", data);
                setDogs(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDogs();
    }, []);

    useEffect(() => {
        const fetchFavorites = async () => {
            setFavoriteUrls(new Set());

            if (!currentUser) return;

            try {
                const favorites = await getFavorites(currentUser._id);

                const urls = favorites.map(favorite => favorite.url);

                setFavoriteUrls(new Set(urls));

            } catch (error) {
                console.log(error);
            }
        };

        fetchFavorites();
    }, [currentUser]);

    if (loading) {
        return <p className="page-message">Loading dogs...</p>;
    }

    return <>
        <div className="gallery">
            {dogs.map(dog => (
                <DogCard
                    key={dog}
                    url={dog}
                    currentUser={currentUser}
                    isFavorite={favoriteUrls.has(dog)}
                />
            ))}
        </div>
    </>
}

export default Gallery;
