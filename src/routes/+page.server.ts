import type { PageServerLoad } from './$types';
import { listProjectsWithCounts } from '$lib/server/db';

export const load: PageServerLoad = async () => {
	const projects = await listProjectsWithCounts();
	return { projects };
};
