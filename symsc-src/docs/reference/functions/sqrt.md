# sqrt

```text
sqrt(x)
```

平方根。

能开出有理数就开出，否则提取平方因子写成 $A \sqrt{B}$。
遇到 $\sqrt{A + B \sqrt{D}}$ 会尝试去嵌套。

## 示例

```text
sqrt(8)
> 2*sqrt(2)

sqrt(9)
> 3

sqrt(0)
> 0

sqrt(8/9)
> 2/3*sqrt(2)

sqrt(x)^3
> sqrt(x)*x

sqrt(x)^4
> x^2
```

去嵌套：

```text
sqrt(4-2*sqrt(3)) 
> sqrt(3) - 1

sqrt(2-sqrt(3))
> -1/2*sqrt(2) + 1/2*sqrt(6)

sqrt(7+4*sqrt(3))
> sqrt(3) + 2

sqrt(3+2*sqrt(2))
> sqrt(2) + 1
```

## 行为细节

- 数字超过 `MAX_SQRT = 1000000` 时不化简。
- 当遇到嵌套，要求 $A^2 - B^2 D$ 是非负完全平方，再构造 $\sqrt{u} \pm \sqrt{v}$；$B<0$ 时交换两项保证取正根。目前只支持拆这一种嵌套。
- 对容器会逐元素映射。例如：
```
sqrt([1,4,9]) 
> [1, 2, 3]
```

## 相关

[`abs`](abs.md) · [`approx`](approx.md)
