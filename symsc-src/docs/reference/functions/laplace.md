# laplace / ilaplace

```text
laplace(expr, t, s)
ilaplace(expr, s, t)
```

单边拉普拉斯变换及其逆变换。

## 示例

```text
laplace(t^2, t, s)
> 2/s^3

laplace(exp(-a*t), t, s)
> 1/(a + s)

laplace(sin(2*t), t, s)
> 2/(s^2 + 4)

ilaplace(1/(s^2+1), s, t)
> sin(t)

ilaplace(1/(s-2)^2, s, t)
> e^(2*t)*t

ilaplace(1/(s^2+1)^2, s, t)
> 1/2*(-cos(t)*t + sin(t))
```

## 行为细节

- `laplace` 对 `t` 做变换，结果以 `s` 为变量；`ilaplace` 反向进行。
- 前向支持多项式、半整数幂、指数、三角/双曲函数、频移、频域微分、部分分式与符号参数。
- 逆变换只接受真分式，支持重复线性/二次极点、部分分式与符号参数系统求解。
- 结果保持精确形式；不支持的表达式报 `laplace 暂不支持该表达式` 或 `ilaplace 暂不支持该表达式`。
- `ilaplace` 收到非真分式时报 `ilaplace 需要真分式`。

## 相关

[`diff`](diff.md) · [`integrate`](integrate.md) · [`simplify`](simplify.md)
