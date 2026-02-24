import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';
import type { Project, Feedback, FeedbackCategory, FeedbackSeverity, ApprovalStatus } from '$lib/types';

let _supabase: SupabaseClient | null = null;

function getSupabase() {
	if (!_supabase) {
		_supabase = createClient(env.SUPABASE_URL!, env.SUPABASE_SERVICE_KEY!);
	}
	return _supabase;
}

// --- Projects ---

export async function listProjects(): Promise<Project[]> {
	const { data, error } = await getSupabase()
		.from('projects')
		.select('*')
		.order('name');
	if (error) throw error;
	return data as Project[];
}

export async function listProjectsWithCounts(): Promise<{ project: Project; feedbackCount: number }[]> {
	const { data, error } = await getSupabase()
		.from('projects')
		.select('*, feedback(count)')
		.order('name');
	if (error) throw error;
	return (data ?? []).map((row: any) => ({
		project: { ...row, feedback: undefined } as Project,
		feedbackCount: row.feedback?.[0]?.count ?? 0
	}));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
	const { data, error } = await getSupabase()
		.from('projects')
		.select('*')
		.eq('slug', slug)
		.limit(1)
		.maybeSingle();
	if (error) throw error;
	return data as Project | null;
}

// --- Feedback ---

export async function listFeedback(projectId: number): Promise<Feedback[]> {
	const { data, error } = await getSupabase()
		.from('feedback')
		.select('*')
		.eq('project_id', projectId)
		.order('created_at', { ascending: false });
	if (error) throw error;
	return data as Feedback[];
}

export async function getFeedback(id: string): Promise<Feedback | null> {
	const { data, error } = await getSupabase()
		.from('feedback')
		.select('*')
		.eq('id', id)
		.maybeSingle();
	if (error) throw error;
	return data as Feedback | null;
}

export async function createFeedback(
	projectId: number,
	title: string,
	description: string,
	category: FeedbackCategory,
	severity: FeedbackSeverity
): Promise<Feedback> {
	const { data, error } = await getSupabase()
		.from('feedback')
		.insert({
			project_id: projectId,
			title,
			description,
			category,
			severity,
			approval_status: 'awaiting_review'
		})
		.select()
		.single();
	if (error) throw error;
	return data as Feedback;
}

export async function updateFeedbackStatus(
	id: string,
	status: string,
	extra: Record<string, unknown> = {}
): Promise<Feedback | null> {
	// Build update object, filtering out null/undefined extras
	const updateObj: Record<string, unknown> = {
		status,
		updated_at: new Date().toISOString()
	};
	if (extra.pr_url !== undefined) updateObj.pr_url = extra.pr_url;
	if (extra.pr_number !== undefined) updateObj.pr_number = extra.pr_number;
	if (extra.claude_output !== undefined) updateObj.claude_output = extra.claude_output;
	if (extra.error_message !== undefined) updateObj.error_message = extra.error_message;
	if (extra.github_run_id !== undefined) updateObj.github_run_id = extra.github_run_id;

	const { data, error } = await getSupabase()
		.from('feedback')
		.update(updateObj)
		.eq('id', id)
		.select()
		.maybeSingle();
	if (error) throw error;
	return data as Feedback | null;
}

export async function deleteFeedback(id: string): Promise<boolean> {
	const { error, count } = await getSupabase()
		.from('feedback')
		.delete({ count: 'exact' })
		.eq('id', id);
	if (error) throw error;
	return (count ?? 0) > 0;
}

export async function getFeedbackCountByProject(projectId: number): Promise<number> {
	const { count, error } = await getSupabase()
		.from('feedback')
		.select('*', { count: 'exact', head: true })
		.eq('project_id', projectId);
	if (error) throw error;
	return count ?? 0;
}

// --- Admin: Review feedback ---

export async function reviewFeedback(
	id: string,
	approvalStatus: ApprovalStatus,
	adminNotes: string | null = null
): Promise<Feedback | null> {
	const { data, error } = await getSupabase()
		.from('feedback')
		.update({
			approval_status: approvalStatus,
			admin_notes: adminNotes,
			reviewed_at: new Date().toISOString(),
			updated_at: new Date().toISOString()
		})
		.eq('id', id)
		.select()
		.maybeSingle();
	if (error) throw error;
	return data as Feedback | null;
}

export async function listAllFeedback(filters?: {
	approvalStatus?: ApprovalStatus;
	status?: string;
}): Promise<(Feedback & { project_name: string; project_slug: string })[]> {
	// Use a Supabase query with foreign table join
	let query = getSupabase()
		.from('feedback')
		.select('*, projects!inner(name, slug)')
		.order('created_at', { ascending: false });

	if (filters?.approvalStatus) {
		query = query.eq('approval_status', filters.approvalStatus);
	}
	if (filters?.status) {
		query = query.eq('status', filters.status);
	}

	const { data, error } = await query;
	if (error) throw error;

	// Flatten the joined project data
	return (data ?? []).map((row: any) => ({
		...row,
		project_name: row.projects?.name ?? '',
		project_slug: row.projects?.slug ?? '',
		projects: undefined
	}));
}

export async function getAdminStats(): Promise<{
	awaiting: number;
	approved: number;
	rejected: number;
	processing: number;
	completed: number;
}> {
	const supabase = getSupabase();

	// Run counts in parallel
	const [awaiting, approved, rejected, processing, completed] = await Promise.all([
		supabase.from('feedback').select('*', { count: 'exact', head: true }).eq('approval_status', 'awaiting_review'),
		supabase.from('feedback').select('*', { count: 'exact', head: true }).eq('approval_status', 'approved').eq('status', 'pending'),
		supabase.from('feedback').select('*', { count: 'exact', head: true }).eq('approval_status', 'rejected'),
		supabase.from('feedback').select('*', { count: 'exact', head: true }).eq('status', 'processing'),
		supabase.from('feedback').select('*', { count: 'exact', head: true }).eq('status', 'completed')
	]);

	return {
		awaiting: awaiting.count ?? 0,
		approved: approved.count ?? 0,
		rejected: rejected.count ?? 0,
		processing: processing.count ?? 0,
		completed: completed.count ?? 0
	};
}
