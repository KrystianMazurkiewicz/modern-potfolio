<script lang="ts">
  import { site, nav } from "$lib/data/site";
  import { l, t } from "$lib/i18n.svelte";

  const year = new Date().getFullYear();
</script>

<footer class="ft">
  <div class="page">
    <div class="ft__grid">
      <div>
        <p class="note">{t(l("Contact", "Kontakt"))}</p>
        <a class="ft__mail" href="mailto:{site.email}">{site.email}</a>
        <p class="ft__loc">{t(site.location)} · CET</p>
      </div>

      <nav aria-label="Footer">
        <p class="note">{t(l("Pages", "Sider"))}</p>
        <ul>
          {#each nav as item (item.href)}
            <li><a href={item.href}>{t(item.label)}</a></li>
          {/each}
        </ul>
      </nav>

      <div>
        <p class="note">{t(l("Elsewhere", "Andre steder"))}</p>
        <ul>
          <li>
            {#if site.links.github}
              <a href={site.links.github}>GitHub</a>
            {:else}
              <span class="ft__pending">GitHub — URL pending</span>
            {/if}
          </li>
          <li>
            {#if site.links.linkedin}
              <a href={site.links.linkedin}>LinkedIn</a>
            {:else}
              <span class="ft__pending">LinkedIn — URL pending</span>
            {/if}
          </li>
        </ul>
      </div>
    </div>

    <div class="ft__base">
      <p class="note">© {year} Krystian Mazurkiewicz</p>
      <p class="note">
        {t(l("Built with SvelteKit · Set in Archivo & IBM Plex Mono", "Bygget med SvelteKit · Satt i Archivo og IBM Plex Mono"))}
      </p>
      <p class="note" aria-hidden="true">
        {t(l("⌨ type “lab” anywhere", "⌨ skriv «lab» hvor som helst"))}
      </p>
    </div>
  </div>
</footer>

<style>
  .ft {
    border-top: 1px solid var(--line);
    margin-top: var(--s8);
    padding-block: var(--s6) var(--s5);
    background: var(--paper-recessed);
  }

  .ft__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: var(--s5);
    padding-bottom: var(--s6);
  }

  .note {
    margin-bottom: var(--s3);
  }

  .ft__mail {
    font-size: var(--text-l);
    font-weight: 620;
    text-decoration: none;
    display: inline-block;
    border-bottom: 2px solid var(--signal);
    padding-bottom: 2px;
  }

  .ft__mail:hover {
    color: var(--signal-text);
  }

  .ft__loc {
    margin-top: var(--s3);
    color: var(--ink-soft);
    font-size: var(--text-s);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: var(--s2);
  }

  ul a {
    text-decoration: none;
    color: var(--ink-soft);
    font-size: var(--text-s);
  }

  ul a:hover {
    color: var(--ink);
    text-decoration: underline;
  }

  .ft__pending {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--ink-faint);
    border-bottom: 1px dashed var(--ink-faint);
  }

  .ft__base {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s3) var(--s5);
    justify-content: space-between;
    border-top: 1px solid var(--line);
    padding-top: var(--s4);
  }

  .ft__base .note {
    margin: 0;
    color: var(--ink-faint);
  }
</style>
