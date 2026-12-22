import API_CONFIG from "../config/api.config";

interface ApiRequestOptions extends RequestInit {
    timeout?: number;
}

async function request<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
): Promise<T> {

    if (!API_CONFIG.BASE_URL) {
        throw new Error("API Base URL is not configured.");
    }

    const {
        timeout = API_CONFIG.TIMEOUT,
        headers: customHeaders,
        ...fetchOptions
    } = options;

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, timeout);

    const headers = new Headers(customHeaders);

    if (fetchOptions.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    try {
        const response = await fetch(
            `${API_CONFIG.BASE_URL}${endpoint}`,
            {
                ...fetchOptions,
                headers,
                signal: controller.signal,
            }
        );

        if (!response.ok) {
            throw new Error(
                `API Error: ${response.status} ${response.statusText}`
            );
        }

        if (response.status === 204) {
            return undefined as T;
        }

        return await response.json() as T;

    } catch (error) {

        if (error instanceof Error && error.name === "AbortError") {
            throw new Error("ارتباط با سرور بیش از حد طول کشید.");
        }

        throw error;

    } finally {
        clearTimeout(timeoutId);
    }
}

const apiClient = {
    get: <T>(endpoint: string) =>
        request<T>(endpoint, { method: "GET" }),

    post: <T>(endpoint: string, data?: unknown) =>
        request<T>(endpoint, {
            method: "POST",
            body: data !== undefined ? JSON.stringify(data) : undefined,
        }),

    put: <T>(endpoint: string, data: unknown) =>
        request<T>(endpoint, {
            method: "PUT",
            body: JSON.stringify(data),
        }),

    delete: <T>(endpoint: string) =>
        request<T>(endpoint, { method: "DELETE" }),
};

export default apiClient;