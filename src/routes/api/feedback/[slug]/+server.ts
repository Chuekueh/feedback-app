import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getProjectBySlug, listFeedback, createFeedback } from '$lib/server/db';
import type { FeedbackCategory, FeedbackSeverity } from '$lib/types';

export const GET: RequestHandler = async ({ params }) => {
	const project = await getProjectBySlug(params.slug);
	if (!project) throw error(404, 'Project not found');

	const feedback = await listFeedback(project.id);
	return json(feedback);
};

export const POST: RequestHandler = async ({ params, request }) => {
	const project = await getProjectBySlug(params.slug);
	if (!project) throw error(404, 'Project not found');

	const body = await request.json();
	const { title, description, category, severity } = body;

	if (!title?.trim() || !description?.trim()) {
		throw error(400, 'Title and description are required');
	}

	const validCategories = ['bug', 'feature', 'improvement', 'question'];
	const validSeverities = ['low', 'medium', 'high', 'critical'];
	if (!validCategories.includes(category) || !validSeverities.includes(severity)) {
		throw error(400, 'Invalid category or severity');
	}

	const feedback = await createFeedback(
		project.id,
		title.trim(),
		description.trim(),
		category as FeedbackCategory,
		severity as FeedbackSeverity
	);

	return json(feedback, { status: 201 });
};
