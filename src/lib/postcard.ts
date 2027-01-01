/**
 * Draws the street as it looks right now onto a 1200 x 630 postcard.
 * It repaints the pixel art from the page's own pictures and colours, so it stays crisp,
 * and needs no screenshot library.
 * shortcut: it paints background images, colours, pixel borders and text only (no gradients
 * or rounded corners), which is all the street uses. Upgrade if the street gains those.
 */

export const CARD = { width: 1200, height: 630, pad: 24, scene: 510 } as const;

/** Where the postcard's window starts on the street, so Dev stays in the middle but it never runs past either end */
export function windowLeft(devCenter: number, width: number, worldWidth: number) {
    return Math.round(Math.min(Math.max(devCenter - width / 2, 0), Math.max(0, worldWidth - width)));
}

const images = new Map<string, Promise<HTMLImageElement>>();
function load(url: string) {
    if (!images.has(url)) {
        const img = new Image();
        img.src = url;
        images.set(url, img.decode().then(() => img));
    }
    return images.get(url)!;
}

const urlOf = (style: CSSStyleDeclaration) => /url\("?(.*?)"?\)$/.exec(style.backgroundImage)?.[1];
const shown = (color: string) => color !== "transparent" && !/rgba\(.*, 0\)$/.test(color);

function opacityUpTo(el: Element, top: Element) {
    let alpha = 1;
    for (let at: Element | null = el; at && at !== top.parentElement; at = at.parentElement) {
        alpha *= Number(getComputedStyle(at).opacity);
    }
    return alpha;
}

type Box = { x: number; y: number; w: number; h: number };

async function paintBox(ctx: CanvasRenderingContext2D, el: Element, box: Box, alpha: number) {
    const style = getComputedStyle(el);
    if (alpha <= 0 || style.visibility === "hidden" || style.display === "none") return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (style.filter !== "none") ctx.filter = style.filter;
    const flipped = new DOMMatrix(style.transform === "none" ? undefined : style.transform).a < 0;
    if (flipped) {
        ctx.translate(box.x * 2 + box.w, 0);
        ctx.scale(-1, 1);
    }
    if (style.boxShadow.includes("4px 0px 0px")) {
        ctx.fillStyle = "#3B2036"; // The site's pixel border
        ctx.fillRect(box.x - 4, box.y - 4, box.w + 8, box.h + 8);
    }
    if (shown(style.backgroundColor)) {
        ctx.fillStyle = style.backgroundColor;
        ctx.fillRect(box.x, box.y, box.w, box.h);
    }
    const url = urlOf(style);
    if (url) {
        const img = await load(url);
        const [px, py] = style.backgroundPosition.split(" ").map((v) => parseFloat(v) || 0);
        const bottom = style.backgroundPosition.includes("100%"); // The sky sits on the ground
        const pattern = ctx.createPattern(img, style.backgroundRepeat === "no-repeat" ? "no-repeat" : "repeat")!;
        pattern.setTransform(new DOMMatrix().translate(box.x + px, bottom ? box.y + box.h - img.height : box.y + py));
        ctx.fillStyle = pattern;
        ctx.fillRect(box.x, box.y, box.w, box.h);
    }
    ctx.restore();
}

function paintText(ctx: CanvasRenderingContext2D, node: Text, origin: DOMRect, alpha: number) {
    const parent = node.parentElement!;
    const text = node.textContent?.replace(/\s+/g, " ").trim();
    if (!text || parent.closest(".sr-only") || alpha <= 0) return;
    const style = getComputedStyle(parent);
    const range = document.createRange();
    range.selectNodeContents(node);
    const lines = [...range.getClientRects()];
    if (!lines.length) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = style.color;
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.textBaseline = "middle";
    // Wrap the words the way the page did: one canvas line per line on the page
    const words = text.split(" ");
    for (const line of lines) {
        let fit = "";
        while (words.length && ctx.measureText(fit ? `${fit} ${words[0]}` : words[0]).width <= line.width + 2) {
            fit = fit ? `${fit} ${words.shift()}` : words.shift()!;
        }
        if (!fit && words.length) fit = words.shift()!;
        // Canvas can measure a few pixels wider than the page, so the last line keeps any words left over
        if (line === lines.at(-1)) fit = [fit, ...words].join(" ");
        ctx.fillText(fit, line.left - origin.left, line.top - origin.top + line.height / 2);
    }
    ctx.restore();
}

export type PostcardInfo = { date: string; weather: string };

/** scene is the street section; it must hold the world, with [data-part="world"] and [data-part="dev"] */
export async function drawPostcard(scene: HTMLElement, info: PostcardInfo): Promise<Blob> {
    const canvas = document.createElement("canvas");
    canvas.width = CARD.width;
    canvas.height = CARD.height;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    const cream = "#FFF3D6";
    const plum = "#3B2036";
    const pixelFont = getComputedStyle(document.querySelector(".font-pixel") ?? document.body).fontFamily;

    ctx.fillStyle = cream;
    ctx.fillRect(0, 0, CARD.width, CARD.height);

    const world = scene.querySelector<HTMLElement>('[data-part="world"]')!;
    const worldRect = world.getBoundingClientRect();
    const devRect = scene.querySelector('[data-part="dev"]')!.getBoundingClientRect();
    const sceneWidth = CARD.width - CARD.pad * 2;
    const left = windowLeft(devRect.left - worldRect.left + devRect.width / 2, sceneWidth, world.offsetWidth);
    // Page pixels to card pixels: the world's top-left lands left of the card's scene window
    const origin = new DOMRect(worldRect.left + left - CARD.pad, worldRect.top - CARD.pad);

    ctx.save();
    ctx.beginPath();
    ctx.rect(CARD.pad, CARD.pad, sceneWidth, CARD.scene);
    ctx.clip();

    const full: Box = { x: CARD.pad, y: CARD.pad, w: sceneWidth, h: CARD.scene };
    ctx.fillStyle = getComputedStyle(scene).backgroundColor;
    ctx.fillRect(full.x, full.y, full.w, full.h);

    // Sky first, then the world, then weather and seasons on top, in page order
    for (const el of scene.querySelectorAll("*")) {
        if (el === world || el.closest(".pointer-events-none.relative")) continue; // Skip the intro text
        const inWorld = world.contains(el);
        const rect = el.getBoundingClientRect();
        const alpha = opacityUpTo(el, scene);
        if (!inWorld && rect.width >= scene.clientWidth - 1) {
            await paintBox(ctx, el, full, alpha); // Sky, weather and season layers fill the scene
        } else if (inWorld) {
            const box = { x: rect.left - origin.left, y: rect.top - origin.top, w: rect.width, h: rect.height };
            if (box.x + box.w < 0 || box.x > CARD.width) continue;
            await paintBox(ctx, el, box, alpha);
            for (const node of el.childNodes) if (node instanceof Text) paintText(ctx, node, origin, alpha);
        }
    }
    ctx.restore();

    // The stamp, top right
    const stamp = { x: CARD.width - CARD.pad - 236, y: CARD.pad + 20, w: 216, h: 112 };
    ctx.fillStyle = plum;
    ctx.fillRect(stamp.x - 4, stamp.y - 4, stamp.w + 8, stamp.h + 8);
    ctx.fillStyle = cream;
    ctx.fillRect(stamp.x, stamp.y, stamp.w, stamp.h);
    ctx.fillStyle = plum;
    ctx.textBaseline = "top";
    ctx.font = `36px ${pixelFont}`;
    ctx.fillText(info.date, stamp.x + 14, stamp.y + 14, stamp.w - 28);
    ctx.font = `500 17px Rubik, sans-serif`;
    ctx.fillText(info.weather, stamp.x + 14, stamp.y + 62, stamp.w - 28);

    // The greeting under the picture
    ctx.textBaseline = "middle";
    ctx.font = `46px ${pixelFont}`;
    ctx.fillText("Greetings from Dev's street", CARD.pad + 4, CARD.pad + CARD.scene + 48);
    ctx.font = `500 24px Rubik, sans-serif`;
    ctx.textAlign = "right";
    ctx.fillStyle = "#C4402F";
    ctx.fillText("devdas-portfolio.vercel.app", CARD.width - CARD.pad - 4, CARD.pad + CARD.scene + 50);

    return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No postcard"))), "image/png"));
}
