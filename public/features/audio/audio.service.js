import { createPostPresignedUrl, createGetPresignedUrl, deleteRecordings } from "../../config/s3client.config.js";
export const addPostPresignedUrl = async (key) => {
    return await createPostPresignedUrl(key);
};
export const addGetPresignedUrl = async (key) => {
    return await createGetPresignedUrl(key);
};
export const deleteFromStorage = async (keys) => {
    await deleteRecordings(keys);
};
export const attachGetPresignedUrls = async (recordings) => {
    return Promise.all(recordings.map(async (recording) => {
        const url = await createGetPresignedUrl(recording.key);
        return { ...recording, url };
    }));
};
//# sourceMappingURL=audio.service.js.map