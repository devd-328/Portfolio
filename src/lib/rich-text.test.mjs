import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanRichText } from "./rich-text.ts";

test("removes code, event handlers, bad links and inline colours", () => {
    const html = cleanRichText(
        '<p style="color:white" onclick="x()">Hi</p><script>alert(1)</script><img src=x onerror="x()"><a href="javascript:x()">bad</a><a href="https://devdas.tech">good</a>'
    );
    assert.doesNotMatch(html, /script|onerror|onclick|javascript|style|<img/);
    assert.match(html, /<a href="https:\/\/devdas.tech">good<\/a>/);
});

test("keeps the editor's formatting and lets lines wrap", () => {
    const html = cleanRichText('<h2>Title</h2><p class="ql-align-center other">A&nbsp;B</p><ul><li><strong>x</strong></li></ul>');
    assert.equal(html, '<h2>Title</h2><p class="ql-align-center">A B</p><ul><li><strong>x</strong></li></ul>');
});

test("handles empty text", () => {
    assert.equal(cleanRichText(null), "");
});

test("turns an editor h1 into h2, so a page has one h1", () => {
    assert.equal(cleanRichText('<h1 class="ql-align-center">T</h1>'), '<h2 class="ql-align-center">T</h2>');
});
