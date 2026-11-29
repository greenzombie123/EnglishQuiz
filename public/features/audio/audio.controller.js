import { Recording } from "./audio.model.js";
import { addPostPresignedUrl, attachGetPresignedUrls, deleteFromStorage } from "./audio.service.js";
export const getRecordings = async (req, res, next) => {
    const recordingIds = req.query.id;
    const recordings = await Recording.get(recordingIds);
    const recordingsWithUrl = await attachGetPresignedUrls(recordings);
    res.send(recordingsWithUrl);
};
export const getRecordingByKey = async (req, res, next) => {
    const { key } = req.params;
    const recording = await Recording.getByKey(key);
    const recordingsWithUrl = await attachGetPresignedUrls([recording]);
    if (!recordingsWithUrl[0])
        throw new Error("Yo!");
    res.send(recordingsWithUrl[0]);
};
export const postRecordings = async (req, res, next) => {
    const { recordings } = req.body;
    await Recording.post(recordings);
    res.end();
};
export const deleteRecordings = async (req, res, next) => {
    const ids = req.query.id;
    await Recording.delete(ids);
    res.end();
};
export const getPostPresignedUrl = async (req, res, next) => {
    const { key } = req.query;
    const presignedUrl = await addPostPresignedUrl(key);
    res.json(presignedUrl);
};
export const deleteRecordingsFromStorage = async (req, res, next) => {
    const { id } = req.query;
    const keys = await Recording.getKeys(id);
    await deleteFromStorage(keys);
    res.end();
};
//# sourceMappingURL=audio.controller.js.map