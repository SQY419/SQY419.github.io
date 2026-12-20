# Gamma

```text
Gamma(expr)
```

伽马函数在除负整数和 $0$ 外的复平面上有定义：

$$
\Gamma(s)=\int_0^{\infty}\mathrm{e}^{-x} x^{s-1} \mathrm{d}x
$$

## 示例

```text
Gamma(1/2)
> sqrt(pi)

Gamma(10)
> 362880

Gamma(-1)
> undef

diff(gamma(x), x)
> gamma(x)*Psi(x, 0)

approx(gamma(i))
> -0.15494982831 - 0.4980156681387*i
```

## 行为细节

- 正整数处退化为阶乘 $\Gamma(n)=(n-1)!$，半整数处返回精确的组合，否则保留符号形式；非正整数返回 `undef`。
- `approx` 用 Lanczos/Stirling 近似，支持复数参数。

## 相关

[`factorial`](factorial.md) · [`Psi`](psi.md) · [`zeta`](zeta.md)
