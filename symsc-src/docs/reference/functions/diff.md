# diff

```text
diff(expr)              对 x 求一阶导
diff(expr, var)         对 var 求导
diff(expr, var, n)      n 阶导
diff(expr, var=a)       先求导再代入 a
diff(expr, var=a, n)    先求 n 阶导再在 a 处求值
```

## 示例

```text
diff(sin(x^2))
> 2*cos(x^2)*x

diff(5^x)
> ln(5)*5^x

diff(x^x)
> ln(x)*x^x + x^x

diff(x^2.5)
> 5/2*x^(3/2)

diff(x^3, x, 2)
> 6*x

diff(x^2, x=2)
> 4

diff(1/x)
> -1/x^2

diff(x^20, x, 20)
> 2432902008176640000
```

## 求导规则

自动微分法。

## 行为细节

- 高阶导数最多 **1024 阶**。$n = 0$ 返回原式。

## 相关

[`limit`](limit.md) · [`series`](series.md) · [`integrate`](integrate.md)
