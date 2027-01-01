# integrate

```text
integrate(expr[, var])
```

不定积分。省略变量时，默认对 `x` 积分。

```
integrate(expr, var, min, max)
```

定积分。必须指明变量和上下限。

## 示例

```text
integrate(x^2, x)
> 1/3*x^3

integrate(1/x, x)
> ln(abs(x))

integrate(x^(1/3), x)
> 3/4*x^(4/3)

integrate(sqrt(1/x), x)
> 2*sqrt(x)

integrate(x^a, x)
> (x^(a + 1))/(a + 1)

integrate(2^x, x)
> 2^x/ln(2)

integrate(2^(2*x), x)
> 2^(2*x)/(2*ln(2))

integrate(e^x, x)
> e^x
```

定积分也可用`approx`获取近似值。
```
integrate(x,x,0,1)
> 1/2

integrate(1/(1+x^2), x, 0, 1)
> 1/4*pi

approx(integrate(1/(1+x^2), x, 0, 1))
> 0.78539816...
```

现已支持部分特殊函数，使用它们算出非初等积分。

```
integrate(exp(-x*x))
> sqrt(pi)/2*erf(x)
```

积不出来时返回被积函数，包括无原函数的被积表达式。

```
integrate(x^x)
> integrate(x^x)
```

## 覆盖范围

见实现文档。

## 相关

[`diff`](diff.md)
