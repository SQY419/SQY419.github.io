# assume

```text
assume(cond1, cond2, ...)
assumptions()
```

为变量设置、查看和清除假设。

## 示例

关键字 `real`、`Integer`、`even`、`odd`、`positive`、`negative`、`nonnegative`、`nonpositive`、`nonzero`，其他关键字会报错。

可使用不等式假定变量。

```text
assume(x, Integer)
> {integer(x)}
```

`assumptions()` 函数返回所有的假设。
```
assumptions()
> {integer(x)}
```

假定以后会应用到计算中
```
assume(x < 0)

abs(x)
> -x
```

区间与性质也可以一起使用。

```text
assume(0 < a < 1)
> {0 < a < 1}

assume(n, even)
> {even(n)}
```
