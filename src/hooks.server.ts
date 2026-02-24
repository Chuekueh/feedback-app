import { redirect, type Handle } from '@sveltejs/kit';
import { isAuthenticated } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	// Protect all /admin routes except /admin/login
	if (event.url.pathname.startsWith('/admin') && event.url.pathname !== '/admin/login') {
		if (!isAuthenticated(event.cookies)) {
			throw redirect(303, '/admin/login');
		}
	}

	// Protect admin API routes
	if (event.url.pathname.startsWith('/api/admin')) {
		if (!isAuthenticated(event.cookies)) {
			return new Response(JSON.stringify({ error: 'Unauthorized' }), {
				status: 401,
				headers: { 'Content-Type': 'application/json' }
			});
		}
	}

	return resolve(event);
};
