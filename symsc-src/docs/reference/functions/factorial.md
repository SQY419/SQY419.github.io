# factorial

```text
factorial(n)
n!
```

阶乘。`factorial(n)` 与 `n!` 等价。

由定义

$$
n! = \Gamma(n + 1)
$$

## 示例

```text
factorial(5)
> 120

5!
> 120

factorial(0)
> 1

factorial(10)
> 3628800

x!
> x!

diff(x!, x)
> gamma(x + 1)*Psi(x + 1, 0)
```

## 行为细节

- 超出限制时报错。
- 求导时阶乘按解析延拓处理 $\frac{\mathrm{d}}{\mathrm{d} x}x! = \Gamma(x+1)\Psi(x+1,0)$。

## 相关

[`gamma`](gamma.md) · [`Psi`](psi.md) · [`zeta`](zeta.md)
