<script lang="ts">
	import type { ApprovalStatus } from '$lib/types';

	let { status }: { status: ApprovalStatus } = $props();

	const labels: Record<ApprovalStatus, string> = {
		awaiting_review: 'Awaiting Review',
		approved: 'Approved',
		rejected: 'Rejected'
	};
</script>

<span class="badge {status}">{labels[status]}</span>

<style>
	.badge {
		display: inline-block;
		font-size: 0.7rem;
		font-weight: 500;
		padding: 0.15rem 0.45rem;
		border-radius: 9999px;
		letter-spacing: 0.02em;
	}
	.awaiting_review {
		background: #422006;
		color: #fbbf24;
	}
	.approved {
		background: #052e16;
		color: #4ade80;
	}
	.rejected {
		background: #450a0a;
		color: #f87171;
	}
</style>
