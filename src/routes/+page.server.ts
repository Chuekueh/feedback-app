import type { PageServerLoad } from './$types';
import { listProjects, getFeedbackCountByProject } from '$lib/server/db';

export const load: PageServerLoad = async () => {
	const projects = await listProjects();

	const projectsWithCounts = await Promise.all(
		projects.map(async (project) => ({
			project,
			feedbackCount: await getFeedbackCountByProject(project.id)
		}))
	);

	return { projects: projectsWithCounts };
};
