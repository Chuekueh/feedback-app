import type { PageServerLoad } from './$types';
import { listAllFeedback, getAdminStats } from '$lib/server/db';

export const load: PageServerLoad = async ({ url }) => {
	const tab = url.searchParams.get('tab') ?? 'awaiting';

	let filters: { approvalStatus?: string; status?: string } = {};

	switch (tab) {
		case 'awaiting':
			filters = { approvalStatus: 'awaiting_review' };
			break;
		case 'approved':
			filters = { approvalStatus: 'approved' };
			break;
		case 'rejected':
			filters = { approvalStatus: 'rejected' };
			break;
		case 'processing':
			filters = { status: 'processing' };
			break;
		case 'completed':
			filters = { status: 'completed' };
			break;
		default:
			filters = {};
	}

	const [feedback, stats] = await Promise.all([
		listAllFeedback(filters as any),
		getAdminStats()
	]);

	return { feedback, stats, tab };
};
