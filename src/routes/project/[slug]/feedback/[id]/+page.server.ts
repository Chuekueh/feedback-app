import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getFeedback, getProjectBySlug } from '$lib/server/db';

export const load: PageServerLoad = async ({ params }) => {
	const project = await getProjectBySlug(params.slug);
	if (!project) throw error(404, 'Project not found');

	const feedback = await getFeedback(params.id);
	if (!feedback) throw error(404, 'Feedback not found');

	return { project, feedback };
};
