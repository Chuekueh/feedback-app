import { env } from '$env/dynamic/private';

const GITHUB_API = 'https://api.github.com';

interface TriggerPayload {
	feedback_id: string;
	title: string;
	description: string;
	category: string;
	severity: string;
	prompt: string;
}

export async function triggerClaudeWorkflow(
	owner: string,
	repo: string,
	payload: TriggerPayload
): Promise<{ success: boolean; error?: string }> {
	const url = `${GITHUB_API}/repos/${owner}/${repo}/dispatches`;

	const res = await fetch(url, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${env.GITHUB_TOKEN}`,
			Accept: 'application/vnd.github+json',
			'X-GitHub-Api-Version': '2022-11-28'
		},
		body: JSON.stringify({
			event_type: 'claude-feedback',
			client_payload: payload
		})
	});

	if (!res.ok) {
		const body = await res.text();
		return { success: false, error: `GitHub API error ${res.status}: ${body}` };
	}

	return { success: true };
}

export function buildPrompt(
	title: string,
	description: string,
	category: string,
	severity: string
): string {
	const categoryLabel: Record<string, string> = {
		bug: 'Bug Report',
		feature: 'Feature Request',
		improvement: 'Improvement Suggestion',
		question: 'Question'
	};

	const instructions: Record<string, string> = {
		bug: 'Investigate this bug. Find the root cause, fix it, and explain what you changed.',
		feature: 'Implement this feature request. Keep the implementation minimal and clean.',
		improvement: 'Implement this improvement. Focus on clean, incremental changes.',
		question:
			'Investigate this question. If code changes would help, implement them and explain.'
	};

	return `## ${categoryLabel[category] ?? category}: ${title}

**Severity**: ${severity}

### Description
${description}

### Instructions
${instructions[category] ?? instructions.bug}

After making changes, provide a summary of:
1. What files you changed and why
2. How to verify the changes work
3. Any follow-up items or concerns`;
}
