// src/api/github.js

export const fetchGitHubUser = async (username) => {
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error(`User not found: ${response.status}`);
        }

        const userData = await response.json();
        return { data: userData, error: null };

    } catch (error) {
        return { data: null, error: error.message };
    }
};

export const fetchGitHubUserRepos = async (username) => {
    try { 
        const response = await fetch(`https://api.github.com/users/${username}/repos`);

        if (!response.ok) {
            throw new Error(`Failed to fetch repositories: ${response.status}`);
        }

        const reposData = await response.json();
        return { data: reposData, error: null };
    }
    catch (error) {
        return { data: null, error: error.message };
    }
};
