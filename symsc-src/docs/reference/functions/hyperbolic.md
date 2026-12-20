# sinh / cosh / tanh / asinh / acosh / atanh

```text
sinh(x)   cosh(x)   tanh(x)
asinh(x)  acosh(x)  atanh(x)
```

双曲函数与反双曲函数。

## 示例

```text
sinh(0)
> 0

cosh(0)
> 1

tanh(0)
> 0

sinh(-x)
> -sinh(x)

cosh(-x)
> cosh(x)

diff(sinh(x), x)
> cosh(x)

diff(cosh(x), x)
> sinh(x)

diff(tanh(x), x)
> 1/cosh(x)^2

asinh(0)
> 0

acosh(1)
> 0

atanh(0)
> 0

approx(sinh(1))
> 1.1752011936438
```

## 行为细节

- `sinh`、`tanh` 为奇函数，`cosh` 为偶函数；负参数会先归约再判断。
- 反双曲函数检查定义域：`acosh` 要求参数不小于 1，`atanh` 要求参数在 $(-1,1)$ 内；越界返回 `undef`。
- 特殊值直接化简，其余保持 `sinh(x)` 等符号形式。
- 一元特殊函数会逐元素映射到容器。
- `approx` 走实数近似；`diff` 使用与三角函数一致的链式法则。

## 相关

[`sin / cos / tan`](trig.md) · [`exp / ln / log`](exp-log.md) · [`gamma`](gamma.md)
