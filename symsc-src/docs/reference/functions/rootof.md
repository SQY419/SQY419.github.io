# rootOf

```
rootOf([xn, ..., x2, x1], index)
```

数组中都是多项式系数。$x_1$ 是最高次项的系数。

`rootOf` 是根的占位符，但它能参与化简。

## 示例

不可约的高次方程会产生 `rootOf`。

```
solve(x^3=x+1)
> rootOf([-1, -1, 0, 1], 1)
```
