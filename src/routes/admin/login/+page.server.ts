import { redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { verifyPassword, createSession, isAuthenticated } from '$lib/server/auth';

export const load: PageServerLoad = async ({ cookies }) => {
	if (isAuthenticated(cookies)) {
		throw redirect(303, '/admin');
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const password = data.get('password')?.toString();

		if (!password) {
			return fail(400, { error: 'Password is required' });
		}

		if (!verifyPassword(password)) {
			return fail(401, { error: 'Invalid password' });
		}

		createSession(cookies);
		throw redirect(303, '/admin');
	}
};
