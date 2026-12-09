export const baladConfig={
    apikey:import.meta.env.VITE_BALAD_API_KEY  || "",baseUrl:""
};
export const isBaladConfigured=Boolean(baladConfig.apikey);  