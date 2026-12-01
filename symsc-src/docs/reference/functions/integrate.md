# integrate

```text
integrate(expr[, var])
```

不定积分，省略变量时对 `x` 积分。

```
integrate(expr, var, min, max)
```

定积分。必须指明变量。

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

## 覆盖范围

见实现文档。

## 暂不支持

- 广义分部积分
- 无初等原函数的表达式
- 更一般的三角恒等变形与根式换元

积不出来时返回被积函数。

## 相关

[`diff`](diff.md)
