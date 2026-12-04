# pow2exp

```
pow2exp(expr)
```

把 $a^b$ 重写为 $\exp(b \ln a)$。`simplify` 默认的行为是相反的。

## 示例
```
pow2exp(a^2)
> e^(2 ln(a))
```
