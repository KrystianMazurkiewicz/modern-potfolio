<script lang="ts">
	import { page } from '$app/state';
	import { nav } from '$lib/data/site';
	import SysStatus from './SysStatus.svelte';

	function isActive(href: string, pathname: string) {
		return href === '/' ? pathname === '/' : pathname.startsWith(href);
	}
</script>

<header class="hd">
	<div class="hd__inner page">
		<a class="hd__name" href="/">
			<span class="hd__mark" aria-hidden="true">
				<svg viewBox="0 0 18 18">
					<path d="M2 16 V2 h6 M8 2 v6 h6 M14 8 v8" fill="none" stroke="currentColor" stroke-width="2.4" />
				</svg>
			</span>
			Krystian Mazurkiewicz
		</a>

		<nav aria-label="Primary">
			<ul>
				{#each nav as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={isActive(item.href, page.url.pathname) ? 'page' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<SysStatus />
	</div>
</header>

<style>
	.hd {
		position: sticky;
		top: 0;
		z-index: 40;
		background: color-mix(in srgb, var(--paper) 86%, transparent);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--line);
	}

	.hd__inner {
		display: flex;
		align-items: center;
		gap: var(--s4) var(--s5);
		padding-block: var(--s3);
		flex-wrap: wrap;
	}

	.hd__name {
		display: inline-flex;
		align-items: center;
		gap: var(--s3);
		font-weight: 680;
		font-size: var(--text-s);
		letter-spacing: 0.01em;
		text-decoration: none;
		margin-right: auto;
	}

	.hd__mark {
		display: grid;
		place-items: center;
		width: 1.65rem;
		height: 1.65rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-s);
		color: var(--signal);
		background: var(--paper-raised);
	}

	.hd__mark svg {
		width: 0.95rem;
		height: 0.95rem;
	}

	nav ul {
		display: flex;
		gap: var(--s4);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	nav a {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--ink-soft);
		padding-block: var(--s1);
		border-bottom: 1px solid transparent;
		transition: color var(--dur-1) var(--ease-swift);
	}

	nav a:hover {
		color: var(--ink);
	}

	nav a[aria-current='page'] {
		color: var(--signal-text);
		border-bottom-color: var(--signal);
	}

	@media (max-width: 40rem) {
		.hd__inner {
			row-gap: var(--s2);
		}

		nav {
			order: 3;
			width: 100%;
		}

		nav ul {
			justify-content: space-between;
			gap: var(--s3);
		}
	}
</style>
