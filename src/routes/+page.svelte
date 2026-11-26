<script lang="ts">
    let hovered = $state(false);
    let pinned = $state(false);
    const nums = [12, ...Array.from({ length: 11 }, (_, i) => i + 1)];
</script>


<div class="bigbang">
    <div class="gravity-spot">
        <div class="orbit-10 edge">
            {#each nums as n, i}
            <div class="satellite" style="--i: {i}; --n: {nums.length}">
                    <button class="capsule"
                    onmouseenter={() => hovered = true}
                    onmouseleave={() => hovered = false}
                    onclick={() => pinned = !pinned}
                >{n}</button>
            </div>
            <!-- <div class="satellite angle-90"> -->
            <!--     <div class="capsule number"> -->
            <!--         <strong>3</strong> -->
            <!--     </div> -->
            <!-- </div> -->
            {/each}
        </div>
        
    </div>
</div>

{#if hovered || pinned}
    <div class="popover">
        <strong>Album {hovered}</strong>
        <p>Details for album {hovered} go here.</p>
    </div>
{/if}


<style>    
    .bigbang {
        background: #181818;
    }

    [class*="orbit-"] {
        border: 1px dashed #453d41;
    }

    .edge {
        border: 1px solid #ffdd33;
        z-index: 1;
    }
    .satellite {
        --offset: -330;
    }
    .capsule {
        border: 1px solid #ffdd33;
        height: 2.5rem;
        width: 2.5rem;
        background: #181818;
        z-index: 999;
        border-radius: 50%;
        color: #fff;
        opacity: 1;
    }
    .popover {
      position: fixed;
      top: 1.5rem;
      right: 1.5rem;
      width: 280px;
      padding: 1rem 1.25rem;
      background: #181818;
      border: 1px solid #ffdd33;
      border-radius: 0.5rem;
      color: #fff;
      z-index: 1000;

      /* subtle entrance */
      animation: pop-in 140ms ease-out;
    }

@keyframes pop-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to   { opacity: 1; transform: none; }
}
.popover {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  width: 280px;
  padding: 1rem 1.25rem;
  background: #181818;
  border: 1px solid #ffdd33;
  border-radius: 0.5rem;
  color: #fff;
  z-index: 1000;

  /* subtle entrance */
  animation: pop-in 140ms ease-out;
}

@keyframes pop-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to   { opacity: 1; transform: none; }
}
</style>
