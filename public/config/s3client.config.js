import { DeleteObjectsCommand, GetObjectCommand, ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import "dotenv/config";
export const s3client = new S3Client({
    region: process.env.REGION,
    credentials: {
        accessKeyId: process.env.KEY,
        secretAccessKey: process.env.SECRETKEY
    },
    endpoint: process.env.ENDPOINT
});
export const createPostPresignedUrl = async (key) => {
    const command = new PutObjectCommand({ Bucket: process.env.BUCKET, Key: key });
    return await getSignedUrl(s3client, command);
};
export const createGetPresignedUrl = async (key) => {
    const input = { Bucket: process.env.BUCKET, Key: key };
    const command = new GetObjectCommand(input);
    return await getSignedUrl(s3client, command);
};
export const deleteRecordings = async (keys) => {
    const Keys = keys.map(key => ({ Key: key }));
    const input = { Bucket: process.env.BUCKET, Delete: { Objects: [...Keys] } };
    const command = new DeleteObjectsCommand(input);
    await s3client.send(command);
};
export const getAudioFileNamesFromStorage = async (lessonId) => {
    const req = {
        Bucket: process.env.BUCKET,
        Prefix: `${lessonId}/`
    };
    const listcommand = new ListObjectsV2Command(req);
    const response = await s3client.send(listcommand);
    if (!response.Contents)
        return new Set();
    const listofKeys = response.Contents?.map(item => item.Key);
    const set = new Set(listofKeys);
    return set;
};
export const getAudioFileFromStorage = async (lessonId, soundUrl) => {
    const input = { Bucket: process.env.BUCKET, Key: `${lessonId}/${soundUrl}` };
    const command = new GetObjectCommand(input);
    return await getSignedUrl(s3client, command);
};
export const deleteAudioFilesFromStorage = async (lessonId, soundUrls) => {
    const toBeDeleted = {
        Bucket: process.env.BUCKET,
        Delete: {
            Objects: soundUrls.map(soundUrl => ({ Key: `${lessonId}/${soundUrl}` }))
        }
    };
    const command = new DeleteObjectsCommand(toBeDeleted);
    return await s3client.send(command);
};
//# sourceMappingURL=s3client.config.js.map