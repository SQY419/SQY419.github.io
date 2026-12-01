/* KaTeX 渲染入口。
   - pymdownx.arithmatex 会把 $...$ / $$...$$ 转成 \(...\) / \[...\]，这里一并支持；
   - 再认一遍裸 $$...$$，兜住「没被 arithmatex 转换」的独立公式；
   - pre / code 里的内容跳过，代码示例不会被当成公式；
   - 已渲染过的 .katex 子树跳过，Material 换页重新触发时不会重复渲染。 */
(function () {
  function render() {
    if (typeof renderMathInElement !== "function") return;
    renderMathInElement(document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      ignoredTags: [
        "script",
        "noscript",
        "style",
        "textarea",
        "pre",
        "code",
        "option",
      ],
      ignoredClasses: ["katex"],
      throwOnError: false,
    });
  }

  // Material 的 instant navigation：每次换页后重新渲染
  if (window.document$) {
    window.document$.subscribe(render);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
