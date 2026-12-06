# csolve

```text
csolve(equation, var)
```

在复数域解方程。

## 示例

```text
csolve(x^2 + 1 = 0, x)
csolve(x^5 + x + 1 = 0, x)
```

`csolve`会尝试因式分解输入。不能用二次根式根表示的解会变成数值。例如第二个示例中会有三个数值根，两个精确根。

## 相关

[`factor`](factor.md) · [`solve`](solve.md)
