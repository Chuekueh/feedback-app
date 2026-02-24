import { error } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { getProjectBySlug, listFeedback, createFeedback } from '$lib/server/db';
import type { FeedbackCategory, FeedbackSeverity } from '$lib/types';
import { fail } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const project = await getProjectBySlug(params.slug);
	if (!project) throw error(404, 'Project not found');

	const feedback = await listFeedback(project.id);

	return { project, feedback };
};

export const actions: Actions = {
	submit: async ({ request, params }) => {
		const project = await getProjectBySlug(params.slug);
		if (!project) return fail(404, { error: 'Project not found' });

		const data = await request.formData();
		const title = data.get('title')?.toString().trim();
		const description = data.get('description')?.toString().trim();
		const category = data.get('category')?.toString() as FeedbackCategory;
		const severity = data.get('severity')?.toString() as FeedbackSeverity;

		if (!title || !description) {
			return fail(400, { error: 'Title and description are required' });
		}

		const validCategories = ['bug', 'feature', 'improvement', 'question'];
		const validSeverities = ['low', 'medium', 'high', 'critical'];
		if (!validCategories.includes(category) || !validSeverities.includes(severity)) {
			return fail(400, { error: 'Invalid category or severity' });
		}

		await createFeedback(project.id, title, description, category, severity);

		return { success: true };
	}
};
