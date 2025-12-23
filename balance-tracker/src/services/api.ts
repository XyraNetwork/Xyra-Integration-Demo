

// Constants from the user snippet
export const INTEGRATION_ID = "6942b71941c03e332127c421";
export const API_KEY = "z9l64zjldlnjnyb97b2fy";

export const getNonce = async () => {
    const res = await fetch(
        `https://api.xyra.network/v1/api/integrations/nonce?integrationId=${INTEGRATION_ID}`
    );
    if (!res.ok) {
        throw new Error("Failed to fetch nonce");
    }
    return res.json(); // { nonce }
};

// Deprecated or unused for this flow, but keeping signature compatible if needed,
// though the new flow signs locally with HMAC.
// We can remove verifySignature if it's not used in the new snippet.

