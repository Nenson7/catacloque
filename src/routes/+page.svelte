<script lang="ts">
    import { fly, fade } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';
    import { albums } from '#lib/albums.ts';

    const nums = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const STEP = 360 / nums.length;
    const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
    const toRoman = (n: number) => ROMAN[n - 1];

    const byId = new Map(albums.map((a) => [a.id, a]));

    let selected = $state<number>(1);
    let handAngle = $state((1 % 12) * STEP);

    const album = $derived(byId.get(selected) ?? null);

    function pickHour(n: number) {
        selected = n;
        const target = (n % 12) * STEP;
        const currentMod = ((handAngle % 360) + 360) % 360;
        let diff = target - currentMod;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        handAngle += diff;
    }
</script>

<div class="clock">
    <!-- tick marks -->
    {#each nums, i}
        <div class="tick" style="--a: {i * STEP}deg"></div>
    {/each}

    <!-- roman numerals -->
    {#each nums as n, i}
        <button
            class="numeral"
            class:selected={n === selected}
            style="--a: {i * STEP}deg"
            onclick={() => pickHour(n)}
            aria-label={`Album ${n}`}
        >
            {toRoman(n)}
        </button>
    {/each}

    <!-- hour hand -->
    <div class="hand" style="transform: rotate({handAngle - 90}deg)"></div>

    <!-- center pivot -->
    <div class="pivot"></div>
</div>

{#if album}
    {#key album.id}
        <div
            class="album-panel"
            in:fly={{ x: 30, opacity: 0, duration: 300, easing: cubicOut }}
            out:fade={{ duration: 180 }}
        >
            <header class="album-head">
                <img class="album-cover" src={album.cover_url} alt={album.name} />
                <div class="album-info">
                    <h2 style="font-family: Diploma; font-size: 2.75rem;">{album.name}</h2>
                    <p class="artist">{album.artist}</p>
                    <p class="meta">
                        {album.released_year}
                        {#if album.top_tracks?.length}
                            · {album.top_tracks.length} tracks
                        {/if}
                    </p>
                    {#if album.spotify_url}
                        <a class="listen" href={album.spotify_url} target="_blank" rel="noopener">
                            Listen on Spotify →
                        </a>
                    {/if}
                </div>
            </header>

            {#if album.top_tracks?.length}
                <section class="tracks-section">
                    <h3>Top tracks</h3>
                    <ol class="tracks">
                        {#each album.top_tracks as t, i}
                            <li>
                                <span class="idx">{String(i + 1).padStart(2, '0')}</span>
                                <span class="title">{t}</span>
                                <span class="dur">—:—</span>
                            </li>
                        {/each}
                    </ol>
                </section>
            {/if}

            <footer class="player-slot">
                <span class="player-hint">Player coming soon</span>
            </footer>
        </div>
    {/key}
{/if}

<style>
    .clock {
        position: fixed;
        left: 350px;
        top: 50%;
        translate: -50% -50%;

        width: 420px;
        height: 420px;
        --r: 210px;

        border-radius: 50%;
        border: 3px solid var(--border);
        pointer-events: none; 
    }

    .clock::before {
        content: '';
        position: absolute;
        inset: 16px;
        border-radius: 50%;
        border: 1px dashed var(--border);
    }

    .tick {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 2px;
        height: 14px;
        background: var(--gold-deep);
        opacity: 0.55;
        transform: rotate(var(--a)) translateY(calc(var(--r) * -1));
    }


    .numeral {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 2.25rem;
        height: 2.25rem;

        display: flex;
        align-items: center;
        justify-content: center;

        background: transparent;
        border: none;
        padding: 0;
        cursor: pointer;
        pointer-events: auto;

        color: var(--text);
        font-family: 'Beckett', serif;
        font-size: 1.35rem;
        line-height: 1;
        letter-spacing: 0.04em;

        transform:
            rotate(var(--a))
            translateY(calc(var(--r) * -0.82))
            rotate(calc(var(--a) * -1));

        transition: color 160ms ease, font-size 160ms ease;
    }

    .numeral:hover { color: var(--gold); }

    .numeral.selected {
        color: var(--gold-soft);
        font-size: 1.6rem;
    }


    .hand {
        position: absolute;
        top: 50%;
        left: 50%;
        width: calc(var(--r) - 70px);
        height: 3px;
        margin-top: -1.5px;

        background: var(--gold-deep);
        border-radius: 999px;
        transform-origin: 0 50%;

        transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
        box-shadow: 0 0 8px color-mix(in srgb, var(--gold) 40%, transparent);
    }


    .pivot {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 14px;
        height: 14px;
        margin: -7px 0 0 -7px;
        border-radius: 50%;
        background: var(--gold);
        box-shadow: 0 0 0 4px #181818, 0 0 10px color-mix(in srgb, var(--gold) 40%, transparent);
    }


    .album-panel {
        position: fixed;
        right: 2.5rem;
        top: 50%;
        translate: 0 -50%;
        width: min(780px, calc(100vw - 620px));
        max-height: calc(100vh - 4rem);
        display: flex;
        flex-direction: column;
        background: var(--bg);
        border: 1px solid var(--gold-deep);
        border-radius: 0.5rem;
        color: var(--text);
        z-index: 1000;
        overflow: hidden;
        box-shadow: 0 12px 40px color-mix(in srgb, var(--gold-deep) 4%, transparent);
    }

    .album-head {
        display: grid;
        grid-template-columns: 260px 1fr;
        gap: 1.75rem;
        padding: 2rem;
        border-bottom: 1px solid var(--gold-deep);
        flex-shrink: 0;
    }

    .album-cover {
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
        /* border-radius: 0.5rem; */
        display: block;
        background: var(--bg);
    }

    .album-info {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        min-width: 0;
    }

    .album-info h2 {
        color: var(--gold-soft);
        line-height: 1.1;
        overflow-wrap: anywhere;
    }

    .album-info .artist {
        color: var(--text);
        font-size: 1.15rem;
        font-weight: 500;
        overflow-wrap: anywhere;
    }

    .album-info .meta {
        color: var(--text);
        font-size: 0.9rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    .listen {
        align-self: flex-start;
        margin-top: auto;
        color: #181818;
        background: #ffdd33;
        padding: 0.55rem 1rem;
        border-radius: 999px;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
        transition: transform 120ms ease, filter 120ms ease;
    }

    .listen:hover {
        transform: translateY(-1px);
        filter: brightness(1.1);
    }

    .tracks-section {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        padding: 1.25rem 2rem;
        overflow-y: auto;
    }

    .tracks-section h3 {
        font-size: 0.8rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #888;
        margin-bottom: 0.6rem;
    }

    .tracks {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
    }

    .tracks li {
        display: grid;
        grid-template-columns: 2.25rem 1fr auto;
        align-items: center;
        gap: 0.5rem;
        padding: 0.55rem 0.7rem;
        border-radius: 0.4rem;
        font-size: 1rem;
        color: #ddd;
        transition: background 120ms ease, color 120ms ease;
        cursor: pointer;
    }

    .tracks li:hover {
        background: #232323;
        color: #fff;
    }

    .tracks .idx {
        color: #666;
        font-variant-numeric: tabular-nums;
        font-size: 0.85rem;
    }

    .tracks .title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .tracks .dur {
        color: #666;
        font-variant-numeric: tabular-nums;
        font-size: 0.85rem;
    }

    .player-slot {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem 2rem;
        border-top: 1px solid #2a2a2a;
        background: #141414;
    }

    .player-hint {
        color: #666;
        font-size: 0.85rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    @media (max-width: 1200px) {
        .album-panel {
            width: calc(100vw - 480px);
            right: 1.25rem;
        }
        .album-head {
            grid-template-columns: 200px 1fr;
            padding: 1.5rem;
        }
    }

    @media (max-width: 900px) {
        .clock { display: none; }
        .album-panel {
            width: calc(100vw - 2rem);
            right: 1rem;
            max-height: calc(100vh - 2rem);
        }
    }
</style>
