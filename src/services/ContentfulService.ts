import { CONTENTFUL_SPACE_ID, CONTENTFUL_ACCESS_TOKEN } from '@env';

const ASSET_ID = '57Ut8K9mixJxBGCzZ9VHcp';

export const ContentfulService = {
    fetchSplashAnimation: async () => {
        try {
            const assetUrl = `https://cdn.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/assets/${ASSET_ID}?access_token=${CONTENTFUL_ACCESS_TOKEN}`;

            const assetResponse = await fetch(assetUrl);
            if (!assetResponse.ok) {
                throw new Error('Failed to fetch asset metadata');
            }

            const assetData = await assetResponse.json();
            const fileUrl = assetData.fields?.file?.url;

            if (!fileUrl) {
                throw new Error('Animation file URL not found in asset');
            }

            // Contentful URLs omit protocol
            const fullFileUrl = fileUrl.startsWith('//') ? `https:${fileUrl}` : fileUrl;

            // Fetch as ArrayBuffer as requested
            const animationResponse = await fetch(fullFileUrl);
            if (!animationResponse.ok) {
                throw new Error('Failed to fetch animation JSON');
            }

            const arrayBuffer = await animationResponse.arrayBuffer();

            // Convert ArrayBuffer to String
            // Using a simple strategy compatible with most RN environments
            const uint8Array = new Uint8Array(arrayBuffer);
            let jsonString = '';
            for (let i = 0; i < uint8Array.length; i++) {
                jsonString += String.fromCharCode(uint8Array[i]);
            }

            return JSON.parse(jsonString);
        } catch (error) {
            console.error('Contentful Fetch Error:', error);
            return null;
        }
    }
};
