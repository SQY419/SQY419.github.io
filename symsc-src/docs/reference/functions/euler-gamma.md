# euler_gamma

```text
euler_gamma
```

欧拉–马歇罗尼常数 $\gamma \approx 0.5772156649015329$。别名 `eulergamma`。

## 示例

```text
euler_gamma
> euler_gamma

eulergamma
> euler_gamma

approx(euler_gamma)
> 0.5772156649015

diff(euler_gamma, x)
> 0
```

## 行为细节

- 作为正实常数参与化简、符号判断与极限计算。
- 导数为 0；`approx` 直接数值化。
- 精确形式出现在 `Psi` 的整数/半整数精确值中，例如 `Psi(1, 0) = -euler_gamma`。

## 相关

[`Psi`](psi.md) · [`zeta`](zeta.md) · [`gamma`](gamma.md) · [`approx`](approx.md)
