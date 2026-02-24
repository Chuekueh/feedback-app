export interface Project {
	id: number;
	name: string;
	slug: string;
	github_owner: string;
	github_repo: string;
	description: string | null;
	created_at: string;
}

export interface Feedback {
	id: string;
	project_id: number;
	title: string;
	description: string;
	category: FeedbackCategory;
	severity: FeedbackSeverity;
	status: FeedbackStatus;
	approval_status: ApprovalStatus;
	admin_notes: string | null;
	reviewed_at: string | null;
	pr_url: string | null;
	pr_number: number | null;
	claude_output: string | null;
	error_message: string | null;
	github_run_id: number | null;
	created_at: string;
	updated_at: string;
	// Joined fields (optional, from queries with JOIN)
	project_name?: string;
	project_slug?: string;
}

export type FeedbackCategory = 'bug' | 'feature' | 'improvement' | 'question';
export type FeedbackSeverity = 'low' | 'medium' | 'high' | 'critical';
export type FeedbackStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type ApprovalStatus = 'awaiting_review' | 'approved' | 'rejected';
