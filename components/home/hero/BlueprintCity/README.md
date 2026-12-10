# Blueprint city

A small isometric city drawn in blueprint lines: tokens are the ground plan, components are the buildings, flows are the roads with live traffic, and the tallest tower carries the shipped product screen. Structure first, surface last.

![Blueprint city, finished state](./screenshot.png)

![Build-in, hover and highlight](./build-in.gif)

## Use

```tsx
import BlueprintCity from "@/components/home/hero/BlueprintCity";

<BlueprintCity reducedMotion={prefersReducedMotion} />
```

The component has a transparent background. It expects the parent to draw the green blueprint panel (`#1F6F5C` with a 24px white grid at 9%). It fills the parent's width. Its height is at most 560px, or 440px under 768px wide, and on narrow screens the city scales down instead of being cropped.

## Controls

| Input | What it does |
|---|---|
| **Mouse move** | The city tilts a few degrees toward the cursor. Taller buildings shift a little more. |
| **Hover a building** | It lifts 8px, its outline goes fully opaque and a tag shows its component name. Highlights 02 Components. |
| **Hover a road** | Its traffic speeds up and brightens. Highlights 03 Flows. |
| **Hover a ground tile** | That tile and its neighbours light up in a ripple. Highlights 01 Tokens. |
| **Hover the tower** | The roof screen lifts and tilts toward you. Highlights 04 Shipped UI. |
| **Click** | Opens that layer's link: Tokens and Components go to `/#work`, Flows to `/work/factweavers`, Shipped UI to `/work/resigna`. |
| **Touch** | The first tap highlights the layer and shows its caption. A second tap on the same layer opens the link. Vertical scrolling is never blocked. |
| **Keyboard** | Tab to the legend row (`01 Tokens · 02 Components · 03 Flows · 04 Shipped UI`). Each item is a real link: focusing it highlights its layer, Enter opens it. Focus rings are visible. |
| **Blueprint / built toggle** | Switches between outlines only and filled faces with the screen lit. |

When nothing is being interacted with, an auto-tour highlights one layer every 3.5s, from 01 to 04. Any interaction pauses the tour for 5s.

**Reduced motion** (`reducedMotion={true}`): the finished city shows straight away, with layer 04 highlighted. There is no build-in, traffic, drift or tour. Hover and focus highlighting still work, without animation.

**Screen readers:** the drawing is `aria-hidden`. A visually hidden paragraph describes the four layers, and the legend links carry the full caption as their label.

**Performance:** the loop runs with `requestAnimationFrame` and sets SVG attributes directly, without React re-renders. It stops when the component is off-screen (IntersectionObserver) or the tab is hidden. It measured 60fps in headless Chromium.

## Editing the city

Everything is in the `CITY` array at the top of `index.tsx`:

- `layer`: tag text, link, caption line, tag position and what its leader line points to.
- `tower`: footprint, and height as a multiple of the tallest building (default 1.65×).
- `building`: component name, tile position `[x, y]`, footprint size and height class (`S`, `M`, `L`, `XL`).
- `road`: a path through tile centres, and the number of traffic dots.
- `token`: which ground tiles are filled, and how (`ink`, `white`, `type`, `spacing`, `radius`).

Tile `[0, 0]` is the back corner of the 9×9 plan. `x` runs down-right and `y` runs down-left. Keep buildings off road tiles.

## Files

- `index.tsx`: the component and the `CITY` config.
- `geometry.ts`: isometric projection (30°, with a small yaw, pitch and parallax camera) and path helpers.
- `styles.ts`: one scoped `<style>` block, with every class prefixed `bc-`. It includes the keyframes.

## Dependencies

None new. It's SVG plus a little JS, using only `react` and `next`. The whole component adds about **8.7 kB gzipped** to the route that uses it (measured with `next build`). three.js is not used.

## Testing it in context

Paste this temporary page as `app/bc-test/page.tsx`, open `/bc-test` (add `?reduced=1` for reduced motion, or `?w=360` for a phone-width panel), then delete it:

```tsx
import BlueprintCity from "@/components/home/hero/BlueprintCity";

export default async function Page({ searchParams }: { searchParams: Promise<{ reduced?: string; w?: string }> }) {
  const sp = await searchParams;
  const w = Number(sp.w ?? 1100);
  return (
    <div style={{ padding: 20 }}>
      <div
        style={{
          width: w,
          height: w < 768 ? 520 : 560,
          boxSizing: "border-box",
          padding: w < 768 ? 16 : 24,
          borderRadius: 20,
          backgroundColor: "#1F6F5C",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <BlueprintCity reducedMotion={sp.reduced === "1"} />
      </div>
    </div>
  );
}
```
