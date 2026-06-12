<script lang="ts">
	import { page } from '$app/state';
	import { nav } from '$lib/data/site';
	import { i18n, t, type Locale } from '$lib/i18n.svelte';

	function isActive(href: string, pathname: string) {
		return href === '/' ? pathname === '/' : pathname.startsWith(href);
	}

	const locales: Locale[] = ['en', 'no'];
</script>

<header class="hd">
	<div class="hd__inner page">
		<a class="hd__name" href="/">Krystian Mazurkiewicz</a>

		<nav aria-label="Primary">
			<ul>
				{#each nav as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={isActive(item.href, page.url.pathname) ? 'page' : undefined}
						>
							{t(item.label)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="hd__lang" role="group" aria-label="Language">
			{#each locales as loc (loc)}
				<button
					class="hd__lang-btn"
					aria-pressed={i18n.locale === loc}
					lang={loc === 'no' ? 'nb' : 'en'}
					onclick={() => i18n.set(loc, true)}
				>
					{loc === 'en' ? 'EN' : 'NO'}
				</button>
			{/each}
		</div>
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
		font-weight: 680;
		font-size: var(--text-s);
		letter-spacing: 0.01em;
		text-decoration: none;
		margin-right: auto;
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

	.hd__lang {
		display: inline-flex;
		border: 1px solid var(--line);
		border-radius: 999px;
		padding: 2px;
		background: var(--paper-raised);
	}

	.hd__lang-btn {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--ink-soft);
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		transition: color var(--dur-1) var(--ease-swift), background var(--dur-1) var(--ease-swift);
	}

	.hd__lang-btn:hover {
		color: var(--ink);
	}

	.hd__lang-btn[aria-pressed='true'] {
		background: var(--ink);
		color: var(--paper);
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
