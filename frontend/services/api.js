const BASE_URL = 'http://localhost:8000/api';

/**
 * Generic request handler with error handling
 */
async function request(endpoint, options = {}) {
    const defaultHeaders = {
        'Content-Type': 'application/json',
    };

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, config);

        // Handle 204 No Content
        if (response.status === 204) {
            return null;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || data.message || 'API Request Failed');
        }

        return data;
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        // We re-throw the error so the calling component can show the specific toast notification
        throw error;
    }
}

export const api = {
    // --- Sponsors ---
    sponsors: {
        getAll: (params = {}) => {
            const queryString = new URLSearchParams(params).toString();
            return request(`/sponsors?${queryString}`);
        },
        getById: (id) => request(`/sponsors/${id}`),
        create: (data) => request('/sponsors', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => request(`/sponsors/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => request(`/sponsors/${id}`, {
            method: 'DELETE',
        }),
    },

    // --- Matches ---
    matches: {
        getAll: (params = {}) => {
            const queryString = new URLSearchParams(params).toString();
            return request(`/matches?${queryString}`);
        },
        getById: (id) => request(`/matches/${id}`),
        create: (data) => request('/matches', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        update: (id, data) => request(`/matches/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),
        delete: (id) => request(`/matches/${id}`, {
            method: 'DELETE',
        }),
    },

    // --- Contracts ---
    contracts: {
        getAll: (params = {}) => {
            const queryString = new URLSearchParams(params).toString();
            return request(`/contracts?${queryString}`);
        },
        getById: (id) => request(`/contracts/${id}`),
        create: (data) => request('/contracts', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
        delete: (id) => request(`/contracts/${id}`, {
            method: 'DELETE',
        }),
    },

    // --- Payments ---
    payments: {
        getAll: (params = {}) => {
            const queryString = new URLSearchParams(params).toString();
            return request(`/payments?${queryString}`);
        },
        record: (data) => request('/payments', {
            method: 'POST',
            body: JSON.stringify(data),
        }),
    },

    // --- Reports/Analytics ---
    reports: {
        getDashboard: () => request('/reports/dashboard'),
    }
};
