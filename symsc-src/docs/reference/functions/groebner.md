# groebner

```text
groebner({f1, f2, ...})
groebner({f1, f2, ...}, {x, y, ...})
groebner({f1, f2, ...}, {x, y, ...}, order)
```

在 $\mathbb{Q}$ 上计算多项式集合的约化 Gröbner 基。

`order` 可为 `lex`（默认）、`grevlex`、`grlex`。

## 示例

```text
groebner({x^2+y^2-1, x-y}, {x,y})
> {x - y, y^2 - 1/2}

groebner({x*y-1, y-x}, {x,y}, lex)
> {x - y, y^2 - 1}
```

## 行为细节

- 支持 1 到 4 个变量，输入必须是多项式列表。
- 中间系数使用安全整数或十进制大整数，结果为首一、约化的基。
- 采用 Buchberger 第一准则与 Gebauer–Möller 配对裁剪；超过规模限制时报 `groebner 规模超限`。
- 省略变量列表时按出现的变量推断；项序无效会报错。

## 相关

[`factor`](factor.md) · [`solve`](solve.md) · [`simplify`](simplify.md)
