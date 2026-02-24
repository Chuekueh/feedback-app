import type { PageServerLoad } from './$types';
import type { Config } from '@sveltejs/adapter-vercel';
import { listProjectsWithCounts } from '$lib/server/db';

export const config: Config = {
	isr: {
		expiration: 60
	}
};

export const load: PageServerLoad = async () => {
	const projects = await listProjectsWithCounts();
	return { projects };
};
