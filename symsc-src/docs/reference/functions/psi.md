# Psi / psi

```text
Psi(x)
Psi(x, n)
```

多伽马函数。`Psi(x, 0) = psi(x)` 是 digamma 函数，`Psi(x, n)` 是 digamma 的 $n$ 阶导数。

`Psi(x)` 等价于 `Psi(x, 0)`；函数名大小写不敏感，`psi` 也可用。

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

Psi(0, 0)
> undef

diff(gamma(x), x)
> gamma(x)*Psi(x, 0)

diff(Psi(x, 0), x)
> Psi(x, 1)

approx(Psi(1, 0))
> -0.5772156649015
```

## 行为细节

- 阶数 `n` 可以是非负整数常量，也可以是符号表达式（如 `n + 1`）；负数或非整数阶数报错。
- 非正整数 $x$ 是极点，返回 `undef`。
- 整数或半整数 $x$、且 `n <= 40` 时，在规模限制内返回精确值：结果由 `euler_gamma`、`ln(2)`、`pi` 的幂与 `zeta` 组成。
- 精确化规模限制：`(项数) * (n + 1) <= 4000`；超出范围时保留符号 `Psi`，仍可用 `approx`。
- `approx(Psi(x, n))` 只支持实数参数；极点返回 `undef`，复数 `Psi` 暂不支持。
- 求导规则：`diff(gamma(x), x) = gamma(x)*Psi(x, 0)`，`diff(Psi(x, n), x) = Psi(x, n + 1)`。

## 相关

[`gamma`](gamma.md) · [`zeta`](zeta.md) · [`euler_gamma`](euler-gamma.md) · [`diff`](diff.md)
