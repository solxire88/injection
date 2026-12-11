"use server"
import { createClient } from '@/utils/supabase/client';


export default async function handler(req, res) {
    if (req.method === 'GET') {
        const { data, error } = await createClient.from('users').select('*');
        if (error) return res.status(500).json({ error: error.message });
        return res.status(200).json(data);
    }
}
