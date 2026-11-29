
import { useState, useEffect } from "react";
import DogCard from "./DogCard";

import {
    getDogs,
    getFavorites,
    getBreeds,
    getDogsByBreed
} from "../utils/api";

function Gallery({ currentUser }) {
    const [dogs, setDogs] = useState([]);
    const [breeds, setBreeds] = useState([]);
    const [favoriteUrls, setFavoriteUrls] = useState(new Set());
    const [selectedBreed, setSelectedBreed] = useState("");
    const [loading, setLoading] = useState(true);
    const [breedsLoading, setBreedsLoading] = useState(true);

    useEffect(() => {
        const fetchBreeds = async () => {
            try {
                const data = await getBreeds();
                setBreeds(data);
            } catch (error) {
                console.log(error);
            } finally {
                setBreedsLoading(false);
            }
        };
        fetchBreeds();
    }, []);

    useEffect(() => {
        const fetchDogs = async () => {
            try {
                setLoading(true);

                const data = selectedBreed
                    ? await getDogsByBreed(selectedBreed)
                    : await getDogs();

                setDogs(data);
            } catch (error) {
                console.log(error);
                setDogs([]);
            } finally {
                setLoading(false);
            }
        };

        fetchDogs();
    }, [selectedBreed]);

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

    const selectBreed = (breed) => {
        setSelectedBreed(breed);
    };

    return <>
        <div className="gallery-layout">
            <aside className="breed-sidebar">
                <h3>Dog Breeds</h3>
                <button
                    className={!selectedBreed ? "breed-button selected" : "breed-button"}
                    onClick={() => selectBreed("")}
                >
                    All Breeds
                </button>

                {breedsLoading ? (
                    <p>Loading breeds...</p>
                ) : (
                    breeds.map(breed => (
                        <button
                            key={breed}
                            className={
                                selectedBreed === breed
                                    ? "breed-button selected"
                                    : "breed-button"
                            }
                            onClick={() => selectBreed(breed)}
                        >
                            {breed}
                        </button>
                    ))
                )}
            </aside>

            <section className="gallery-content">

                <h2 className="text">
                    {selectedBreed
                        ? `${selectedBreed.charAt(0).toUpperCase()}${selectedBreed.slice(1)} Dogs`
                        : "All Dogs"}
                </h2>

                {loading ? (
                    <p className="page-message">Loading dogs...</p>
                ) : dogs.length === 0 ? (
                    <p className="page-message">No dogs found.</p>
                ) : (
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
                )}

            </section>

        </div>
    </>
}

export default Gallery;
