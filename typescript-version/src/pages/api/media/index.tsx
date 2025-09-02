import type { NextApiRequest, NextApiResponse } from 'next';
// Import the necessary interfaces and functions
import { IMedia } from '../../../lib/dbTypes';
import { insertMedia, selectAllMedia } from '../../../lib/mediaDB'; // Adjust the import path as necessary

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const mediaData: IMedia = req.body; // Assuming the body directly contains the media data

        try {
            const result = await insertMedia(mediaData);
            res.status(200).json({ message: 'Media inserted successfully', result });
        } catch (error: any) {
            res.status(500).json({ error: 'Failed to insert media', details: error.message });
        }
    } else if (req.method === 'GET') {
        try {
            const userId = 1; // Placeholder for user ID; replace with actual user ID retrieval
            const media = await selectAllMedia(userId);
            res.status(200).json(media);
        } catch (error: any) {
            res.status(500).json({ error: 'Failed to fetch media', details: error.message });
        }
    } else {
        res.setHeader('Allow', ['POST', 'GET']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}