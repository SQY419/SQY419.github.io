# simplify

```text
simplify(expr)
```

对表达式做代数化简：合并同类项、约分、应用化简规则，直到结构不再变化。

## 示例

```text
simplify(2*x + 3*x - x)
> 4*x

simplify(x+2*x)
> 3*x

simplify(sin(x+y)^2 + cos(y+x)^2)
> 1

simplify((x^3+y^3)/(x^5+y^5))
> (x^2 - x*y + y^2)/(x^4 - ... + y^4)
```

`simplify` 不是万能的。善用改写函数有时能获得更简单的表达式。

```
tcollect(sin(x)*cos(y)+sin(y)*cos(x))
> sin(x+y)
```

`simplify` 通常包含了 `expand` 等函数。

```
simplify((x+1)(x-1))
> x^2 - 1
```

## 相关

[`expand`](expand.md) · [`subst`](subst.md) · [`approx`](approx.md)
