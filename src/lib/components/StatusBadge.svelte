<script lang="ts">
	import type { FeedbackStatus } from '$lib/types';

	let { status }: { status: FeedbackStatus } = $props();

	const labels: Record<FeedbackStatus, string> = {
		pending: 'Pending',
		processing: 'Processing',
		completed: 'Completed',
		failed: 'Failed'
	};
</script>

<span class="badge {status}">{labels[status]}</span>

<style>
	.badge {
		display: inline-block;
		font-size: 0.75rem;
		font-weight: 500;
		padding: 0.2rem 0.55rem;
		border-radius: 9999px;
		text-transform: uppercase;
		letter-spacing: 0.02em;
	}
	.pending {
		background: #27272a;
		color: #a1a1aa;
	}
	.processing {
		background: #172554;
		color: #60a5fa;
		animation: pulse 2s ease-in-out infinite;
	}
	.completed {
		background: #052e16;
		color: #4ade80;
	}
	.failed {
		background: #450a0a;
		color: #f87171;
	}
	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.6;
		}
	}
</style>
