# trigsin / trigcos / trigtan / sin2cos / cos2sin

```text
trigsin(expr)
trigcos(expr)
trigtan(expr)
sin2cos(expr)
cos2sin(expr)
```

三角函数的结构改写。

## 示例

```text
trigsin(cos(x)^2)
> -sin(x)^2 + 1

trigcos(sin(x)^2)
> -cos(x)^2 + 1

trigtan(cos(x)^2)
> 1/(tan(x)^2 + 1)

sin2cos(sin(x))
> cos(-x + 1/2*pi)

cos2sin(cos(x))
> sin(x + 1/2*pi)
```

## 行为细节

- `trigsin` / `trigcos` 使用 $\sin^2 x+\cos^2 x=1$ 在同角函数间改写。
- `trigtan` 把同角表达式改写为 `tan(x)` 的形式。
- `sin2cos` 使用 $\sin u=\cos(\pi/2-u)$；`cos2sin` 使用 $\cos u=\sin(\pi/2+u)$。
- 只做结构重写，不引入浮点计算。
- 结果仍会经过化简，保持精确形式。

## 相关

[`sin / cos / tan`](trig.md) · [`texpand`](texpand.md) · [`tlinear`](tlinear.md) · [`simplify`](simplify.md)
