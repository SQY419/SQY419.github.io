# Psi

```text
Psi(x)
Psi(x, n)
```

多伽马函数。

`Psi(x, 0) = psi(x)` 是 digamma 函数，`Psi(x, n)` 是 digamma 的 $n$ 阶导数。

`Psi(x)` 等价于 `Psi(x, 0)`。

## 示例

```text
Psi(1, 0)
> -euler_gamma

Psi(1, 1)
> 1/6*pi^2

Psi(1, 2)
> -2*zeta(3)

Psi(1/2, 0)
> -2*ln(2) - euler_gamma

Psi(2, 0)
> -euler_gamma + 1

diff(gamma(x), x)
> gamma(x)*Psi(x, 0)

diff(Psi(x, 0), x)
> Psi(x, 1)

approx(Psi(1, 0))
> -0.5772156649015
```

负数或非整数阶是未定义行为，非正整数 $x$ 是极点，返回 `undef`。

```
Psi(0, 1/3)
> undef

Psi(0, 0)
> undef
```

## 相关

[`gamma`](gamma.md) · [`zeta`](zeta.md) · [`euler_gamma`](euler-gamma.md)
