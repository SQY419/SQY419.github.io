# apart

```
apart(expr)
apart(expr, var)
```

部分分式，即裂项。

## 示例

```
apart((x^5 + 2)/(x^2*(x^2 + 1)^2), x)
> 2/x^2 + (x - 2)/(x^2 + 1) - (x + 2)/(x^2 + 1)^2
```
