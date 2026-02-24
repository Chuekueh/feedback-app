import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env } from '$env/dynamic/private';
import { updateFeedbackStatus } from '$lib/server/db';

export const POST: RequestHandler = async ({ request }) => {
	const secret = request.headers.get('x-webhook-secret');
	if (secret !== env.WEBHOOK_SECRET) {
		throw error(401, 'Invalid webhook secret');
	}

	const body = await request.json();
	const { feedback_id, status, pr_url, claude_output, run_id } = body;

	if (!feedback_id || !status) {
		throw error(400, 'Missing feedback_id or status');
	}

	const validStatuses = ['completed', 'failed'];
	if (!validStatuses.includes(status)) {
		throw error(400, 'Invalid status');
	}

	await updateFeedbackStatus(feedback_id, status, {
		pr_url: pr_url || null,
		claude_output: claude_output || null,
		github_run_id: run_id || null,
		error_message: status === 'failed' ? (claude_output || 'Workflow failed') : null
	});

	return json({ success: true });
};
