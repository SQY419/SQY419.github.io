# det

```text
det(m)
```

矩阵行列式。

## 示例

```text
det([[1,2],[3,4]])
> -2
```

## 行为细节

- 2×2 用 `ad - bc`，3×3 按余子式展开。
- 元素可以是符号或根式，结果保持精确。

## 相关

[`transpose`](transpose.md) · [`cross`](cross.md)
