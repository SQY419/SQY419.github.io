# floor / ceil

```text
floor(x)
ceil(x)
```

向下取整与向上取整。

## 示例

```text
floor(3/2)
> 1

ceil(3/2)
> 2

floor(-3/2)
> -2

ceil(-3/2)
> -1

floor(pi)
> 3

ceil(pi)
> 4

floor(x)
> floor(x)
```

## 行为细节

- 输入为整数时直接返回该整数。
- 常数输入用精确比较计算，例如 `floor(pi)`、`ceil(pi)`。
- 假设系统可判定变量为整数时，直接返回变量本身。
- 无法确定时保留 `floor(x)` / `ceil(x)` 符号形式。
- 一元特殊函数会逐元素映射到容器。

## 相关

[`abs`](abs.md) · [`sgn`](sgn.md) · [`assume`](assume.md)
