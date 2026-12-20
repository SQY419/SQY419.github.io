# factorial

```text
factorial(n)
n!
```

阶乘。`factorial(n)` 与 `n!` 等价。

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

- 非负整数用十进制大整数精确计算。
- 默认最多计算到 `factorial(1000)`，`unlimit()` 后上限为 5000；超出时报 `阶乘参数过大`。
- 非整数或负数参数报 `阶乘参数必须是非负整数`；含变量的参数保持符号形式。
- `diff` 把阶乘按解析延拓处理：$\frac{d}{dx}x! = \Gamma(x+1)\Psi(x+1,0)$。
- 与 `gamma` 的关系为 `n! = gamma(n + 1)`。

## 相关

[`gamma`](gamma.md) · [`Psi`](psi.md) · [`zeta`](zeta.md)
