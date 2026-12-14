const API_URL = 'http://localhost:3000';

async function apiCall(method, url, body) {
    const targetUrl = API_URL + url;
    const options = { method };
    if (body) {
        options.body = JSON.stringify(body);
        options.headers = {
            'Content-Type': 'application/json'
        };
    }
    const response = await fetch(targetUrl, options);
    const resultObject = await response.json();
    if (response.ok && resultObject.success) {
        return resultObject.result;
    }
    throw new Error(resultObject.error || 'Something went wrong');
}

const loginUser = (username, password) =>
    apiCall('POST', '/auth/login', { username, password });

const signupUser = (username, password) =>
    apiCall('POST', '/auth/signup', { username, password });

const changePassword = (username, old_password, new_password) =>
    apiCall('PATCH', '/auth/password', { username, old_password, new_password });

const toggleFavorite = (user_id, url) =>
    apiCall('POST', '/favorites/toggle', { user_id, url });

const getFavorites = (user_id) =>
    apiCall('GET', `/favorites/${user_id}`);

const getDogs = () =>
    apiCall('GET', '/dogs');
const getBreeds = () =>
    apiCall('GET', '/dogs/breeds');

const getDogsByBreed = (breed) =>
    apiCall('GET', `/dogs/${breed}`);

const updateProfilePicture = (user_id, profilePicture) =>
    apiCall('PUT', '/users/profile-picture', {
        user_id,
        profilePicture
    });

const getUsers = () =>
    apiCall('GET', '/users');

export { loginUser, signupUser, changePassword, toggleFavorite, getFavorites, getDogs, getBreeds, getDogsByBreed, updateProfilePicture, getUsers };
