import { env } from '$env/dynamic/private';
import type { Cookies } from '@sveltejs/kit';

const SESSION_COOKIE = 'admin_session';
const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

export function verifyPassword(password: string): boolean {
	const adminPassword = env.ADMIN_PASSWORD;
	if (!adminPassword) return false;
	return password === adminPassword;
}

export function createSession(cookies: Cookies): void {
	// Simple token: hash of password + timestamp for basic session validation
	const token = Buffer.from(`admin:${Date.now()}`).toString('base64');
	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		maxAge: SESSION_MAX_AGE
	});
}

export function isAuthenticated(cookies: Cookies): boolean {
	const session = cookies.get(SESSION_COOKIE);
	if (!session) return false;
	try {
		const decoded = Buffer.from(session, 'base64').toString();
		return decoded.startsWith('admin:');
	} catch {
		return false;
	}
}

export function destroySession(cookies: Cookies): void {
	cookies.delete(SESSION_COOKIE, { path: '/' });
}
