import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getFeedback, updateFeedbackStatus, deleteFeedback } from '$lib/server/db';

export const GET: RequestHandler = async ({ params }) => {
	const feedback = await getFeedback(params.id);
	if (!feedback) throw error(404, 'Feedback not found');
	return json(feedback);
};

export const PATCH: RequestHandler = async ({ params, request }) => {
	const body = await request.json();
	const updated = await updateFeedbackStatus(params.id, body.status, body);
	if (!updated) throw error(404, 'Feedback not found');
	return json(updated);
};

export const DELETE: RequestHandler = async ({ params }) => {
	const deleted = await deleteFeedback(params.id);
	if (!deleted) throw error(404, 'Feedback not found');
	return json({ success: true });
};
