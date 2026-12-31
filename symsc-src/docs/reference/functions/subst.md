# subst

```text
subst(expr, var=expr)
```

符号代入，把 `var` 替换成给定表达式。

## 示例

```text
subst(x^2, x=(a+1))
> (a + 1)^2

subst(x^2 + 2*x + 1, x=3)
> 16

simplify(subst(x^2, x=(a+1)))
> (a + 1)^2

diff(subst(x^2, x=(a+1)), a)
> 2*(a + 1)
```

可以同时传入多个值，它们会同时被带入。

```
subst(a+b, a=1, b=2)
> 3
```

## 相关

[`simplify`](simplify.md) · [`eval`](eval.md)
