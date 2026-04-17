const axios = require('axios');

const BASE_URL = 'https://animkuapi.vercel.app';

/**
 * AnimkuApi Fetching Module
 */
const AnimkuApi = {
    /**
     * Fetch Home data
     */
    async getHome() {
        try {
            const response = await axios.get(`${BASE_URL}/`);
            return response.data;
        } catch (error) {
            this._handleError('getHome', error);
        }
    },

    /**
     * Fetch Anime Detail
     * @param {string} slug - The anime slug
     */
    async getDetail(slug) {
        try {
            const response = await axios.get(`${BASE_URL}/anime/${slug}`);
            return response.data;
        } catch (error) {
            this._handleError('getDetail', error);
        }
    },

    /**
     * Fetch Watch/Episode stream data
     * @param {string} slug - The episode/watch slug
     */
    async getWatch(slug) {
        try {
            const response = await axios.get(`${BASE_URL}/ntn/${slug}`);
            return response.data;
        } catch (error) {
            this._handleError('getWatch', error);
        }
    },

    /**
     * Fetch Anime by Genre with pagination
     * @param {string} slug - Genre slug
     * @param {number|string} pageNumber - Page number
     */
    async getGenre(slug, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/genres/${slug}/page/${pageNumber}`);
            return response.data;
        } catch (error) {
            this._handleError('getGenre', error);
        }
    },

    /**
     * Search Anime
     * @param {string} query - Search keyword
     * @param {number|string} pageNumber - Page number (typically 1 or 2 as requested)
     */
    async search(query, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/search/${pageNumber}/${encodeURIComponent(query)}`);
            return response.data;
        } catch (error) {
            this._handleError('search', error);
        }
    },

    /**
     * Fetch Anime by Director
     * @param {string} slug - Director slug
     * @param {number|string} pageNumber - Page number
     */
    async getDirector(slug, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/director/${slug}/page/${pageNumber}`);
            return response.data;
        } catch (error) {
            this._handleError('getDirector', error);
        }
    },

    /**
     * Fetch Anime by Producer
     * @param {string} slug - Producer slug
     * @param {number|string} pageNumber - Page number
     */
    async getProducer(slug, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/producer/${slug}/page/${pageNumber}`);
            return response.data;
        } catch (error) {
            this._handleError('getProducer', error);
        }
    },

    /**
     * Fetch Anime by Studio
     * @param {string} slug - Studio slug
     * @param {number|string} pageNumber - Page number
     */
    async getStudio(slug, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/studio/${slug}/page/${pageNumber}`);
            return response.data;
        } catch (error) {
            this._handleError('getStudio', error);
        }
    },

    /**
     * Fetch Anime by Season
     * @param {string} slug - Season slug (e.g., "winter-2024")
     */
    async getSeason(slug) {
        try {
            const response = await axios.get(`${BASE_URL}/season/${slug}`);
            return response.data;
        } catch (error) {
            this._handleError('getSeason', error);
        }
    },

    /**
     * Fetch Anime by Cast
     * @param {string} slug - Cast slug
     * @param {number|string} pageNumber - Page number
     */
    async getCast(slug, pageNumber = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/cast/${slug}/page/${pageNumber}`);
            return response.data;
        } catch (error) {
            this._handleError('getCast', error);
        }
    },

    /**
     * Internal error handler
     */
    _handleError(method, error) {
        console.error(`Error in AnimkuApi.${method}:`, error.message);
        throw {
            success: false,
            method: method,
            message: error.message,
            status: error.response ? error.response.status : null
        };
    }
};

module.exports = AnimkuApi;
