# factor

```text
factor(expr)
```

多项式因式分解。现已支持多元多项式。

## 示例

```text
factor(x^2 - 1)
> (x-1) (x+1)

factor(x^3 - 1)
factor(x^10 - 1)
factor(x^98 +98 x^4 + 1)
factor(x^3+y^3+z^3-3*x*y*z)
```

## 范围与限制

- 只支持有理系数；其他变量或非多项式报错。
- 系数用整数运算。
- 大规模不可约多项式会受 Kronecker 组合上限约束。

## 相关

[`solve`](solve.md) · [`expand`](expand.md) · [`gcd`](gcd.md)
