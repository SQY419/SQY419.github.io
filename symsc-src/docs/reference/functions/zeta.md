# zeta

```text
zeta(s)
```

黎曼 zeta 函数。

## 示例

```text
zeta(2)
> 1/6*pi^2

zeta(4)
> 1/90*pi^4

zeta(3)
> zeta(3)

approx(zeta(3))
> 1.2020569031596

approx(zeta(2))
> 1.6449340668482
```

## 行为细节

- 正偶数 $s = 2k$（$2k \le 40$）用 Bernoulli 数精确化为 $\pi^{2k}$ 的有理倍数。
- 其他参数保持符号 `zeta(...)`，不会自动变成数值。
- `approx(zeta(s))` 目前只支持实数 $s > 1$，使用 Euler–Maclaurin 展开；$s \le 1$ 报 `zeta 目前只支持实数 s > 1`。
- 复数参数暂不支持。

## 相关

[`Psi`](psi.md) · [`euler_gamma`](euler-gamma.md) · [`gamma`](gamma.md) · [`approx`](approx.md)
