# limit

```text
limit(expr, x, a [, -1/1])
```

求 $x \to a$ 时的极限。$a$ 可以是有限点，也可以是无穷点。第四个参数指定左极限或右极限。左极限是`-1`。

## 示例

```text
limit(sqrt(1+x^2)/x, x, oo)
> 1

limit(1/x, x, oo)
> 0

limit((1+2/x)^x, x, oo)
> e^2

limit((x^2-x+1)/(x-1)^2, x, 1)
> oo

limit(1/ln(1+x)-1/x, x, 0)
> 1/2
```

指定左右极限:
```
limit(x^x, x, 0, 1)
> 1
```

## 相关

[`series`](series.md) · [`diff`](diff.md)
