import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getFeedback, reviewFeedback } from '$lib/server/db';

export const POST: RequestHandler = async ({ params, request }) => {
	const body = await request.json();
	const { approval_status, admin_notes } = body;

	if (!['approved', 'rejected'].includes(approval_status)) {
		throw error(400, 'Invalid approval status');
	}

	const feedback = await getFeedback(params.id);
	if (!feedback) throw error(404, 'Feedback not found');

	const updated = await reviewFeedback(params.id, approval_status, admin_notes ?? null);
	if (!updated) throw error(500, 'Failed to update feedback');

	return json(updated);
};
