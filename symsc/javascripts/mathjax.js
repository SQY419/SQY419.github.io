/* MathJax 配置。
   pymdownx.arithmatex 会把 $...$ / $$...$$ 先转换成 \(...\) / \[...\]，
   但有些写法（比如 $$ 没有单独成行、前后没留空行）不会被转换，
   所以这里把 $ 和 $$ 也一并交给 MathJax，兜住这类情况。
   pre / code 里的内容不处理，代码示例不会被误当成公式。 */
window.MathJax = {
  tex: {
    inlineMath: [
      ["\\(", "\\)"],
      ["$", "$"],
    ],
    displayMath: [
      ["\\[", "\\]"],
      ["$$", "$$"],
    ],
    processEscapes: true,
    processEnvironments: true,
  },
  options: {
    skipHtmlTags: ["script", "noscript", "style", "textarea", "pre", "code"],
    ignoreHtmlClass: "no-mathjax",
    processHtmlClass: "arithmatex",
  },
};

/* 页面切换（Material 的 instant navigation）后重新排版。
   首次执行时 tex-svg.js 可能还没加载完，直接跳过即可——
   MathJax 自己启动时会排版一次。 */
document$.subscribe(() => {
  if (!window.MathJax || !MathJax.startup) return;
  MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});
