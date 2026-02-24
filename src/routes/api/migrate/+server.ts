import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Migrations are handled via the Supabase SQL editor.
// Run the SQL from the plan document in your Supabase dashboard.
export const POST: RequestHandler = async () => {
	return json({
		success: false,
		message: 'Migrations should be run via the Supabase SQL editor. See the plan document for the SQL schema.'
	}, { status: 400 });
};
