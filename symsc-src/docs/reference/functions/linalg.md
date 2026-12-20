# 矩阵线性代数

```text
trace(matrix)
rref(matrix)
rank(matrix)
inv(matrix)
nullspace(matrix)
charpoly(matrix[, var])
eigenvals(matrix)
eigenvects(matrix)
```

矩阵的迹、行最简形、秩、逆、零空间、特征多项式、特征值与特征向量。

## 示例

```text
trace([[1,2],[3,4]])
> 5

rref([[1,2],[3,4]])
> [[1, 0], [0, 1]]

rank([[1,2],[2,4]])
> 1

inv([[1,2],[3,4]])
> [[-2, 1], [3/2, -1/2]]

nullspace([[1,2],[2,4]])
> {[-2, 1]}

charpoly([[1,2],[3,4]])
> x^2 - 5*x - 2

eigenvals([[1,2],[2,1]])
> {-1, 3}

eigenvects([[1,2],[2,1]])
> {{-1, 1, {[-1, 1]}}, {3, 1, {[1, 1]}}}
```

## 行为细节

- 消元使用精确高斯-约当消元，支持符号元素；`rank` 返回一般秩。
- `inv` 只对方阵且可逆矩阵有效，奇异时报 `矩阵不可逆`。
- `nullspace` 返回右零空间的基向量列表，每个基向量是一个向量。
- `charpoly` 返回首一特征多项式 $\det(\lambda I-A)$，默认变量为 `x`，可用第二个参数指定。
- `eigenvals` 按从小到大返回互异特征值；`eigenvects` 返回 `{特征值, 代数重数, {特征向量...}}` 列表。
- 特征值先对特征多项式做精确分解与求根；重根或数值特征值的特征向量用容差消元处理。
- 矩阵相关规范见[容器与线性代数](../../guide/containers.md)。

## 相关

[`det`](det.md) · [`lsolve`](lsolve.md) · [`transpose`](transpose.md) · [`dot`](dot.md)
