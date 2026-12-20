# assume / assumptions / forget

```text
assume(cond1, cond2, ...)
assumptions()
forget([var1, var2, ...])
```

为变量设置、查看和清除假设。

## 示例

```text
assume(x, Integer)
> {integer(x)}

assumptions()
> {integer(x)}

forget(x)
> {}

assume(x < 0)
abs(x)
> -x

forget()
> {}
```

区间与性质也可以直接混用：

```text
assume(0 < a < 1)
> {0 < a < 1}

assume(n, even)
> {even(n)}
```

## 行为细节

- 支持比较/区间条件，例如 `x > 0`、`0 < a < 1`；也支持性质关键字 `real`、`Integer`、`even`、`odd`、`positive`、`negative`、`nonnegative`、`nonpositive`、`nonzero`。
- 假设在后续命令中保留；`assumptions()` 返回当前全部假设。
- `forget(x)` 清除指定变量的假设；`forget()` 清除全部假设。
- 给同一变量设置矛盾条件时报 `假设条件矛盾`；参数无效时报 `assume 参数无效`。
- `abs`、`sqrt`、`floor`、`ceil`、比较与符号分析会读取假设。
- `purge(x)` 在删除变量定义时也会一并清除该变量的假设。

## 相关

[`abs`](abs.md) · [`sqrt`](sqrt.md) · [`floor / ceil`](floor-ceil.md) · [`purge`](purge.md)
