import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getFeedback, getProjectBySlug, updateFeedbackStatus, listProjects } from '$lib/server/db';
import { triggerClaudeWorkflow, buildPrompt } from '$lib/server/github';

export const POST: RequestHandler = async ({ params }) => {
	const feedback = await getFeedback(params.id);
	if (!feedback) throw error(404, 'Feedback not found');

	// Only approved feedback can be processed
	if (feedback.approval_status !== 'approved') {
		return json({ error: 'Feedback must be approved before processing' }, { status: 400 });
	}

	if (feedback.status === 'processing') {
		return json({ error: 'Already processing' }, { status: 409 });
	}

	// Find the project
	const projects = await listProjects();
	const project = projects.find((p) => p.id === feedback.project_id);
	if (!project) throw error(404, 'Project not found');

	const prompt = buildPrompt(
		feedback.title,
		feedback.description,
		feedback.category,
		feedback.severity
	);

	const result = await triggerClaudeWorkflow(project.github_owner, project.github_repo, {
		feedback_id: feedback.id,
		title: feedback.title,
		description: feedback.description,
		category: feedback.category,
		severity: feedback.severity,
		prompt
	});

	if (!result.success) {
		await updateFeedbackStatus(feedback.id, 'failed', {
			error_message: result.error
		});
		return json({ error: result.error }, { status: 500 });
	}

	await updateFeedbackStatus(feedback.id, 'processing');

	return json({ message: 'Processing started', feedbackId: feedback.id });
};
