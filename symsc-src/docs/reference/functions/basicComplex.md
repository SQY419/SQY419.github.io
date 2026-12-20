# complex / re / im / conj / arg

```text
complex(a, b)
re(z)
im(z)
conj(z)
arg(z)
```

构造复数并读取复数的实部、虚部、共轭与辐角。

设 $z=a+b\mathrm{i}$，则
$\mathrm{re}\,z=a$、
$\mathrm{im}\,z=b$、
$\mathrm{conj}\,z=a-b\mathrm{i}$，
`arg(z)` 返回辐角主值。

## 示例

```text
complex(3, 4)
> 3 + 4*i

re(3+4*i)
> 3

im(3+4*i)
> 4

conj(3+4*i)
> 3 - 4*i

arg(-1)
> pi

arg(i)
> 1/2*pi

abs(3+4*i)
> 5
```

## 行为细节

- 虚数单位 `i` 是原子，复数内部规范形为 $a+b\mathrm{i}$。
- `complex(a, b)` 等价于 `a + b*i`。
- `re`、`im`、`conj`、`arg` 都只接受一个参数。
- `abs(z)` 给出复数模长，见 [`abs`](abs.md)。
- 复数的开方、指数与对数会按主值分支计算；特殊值如 `sqrt(-1)`、`ln(-1)` 直接返回复数。

## 相关

[`i`](i.md) · [`abs`](abs.md) · [`sgn`](sgn.md) · [`approx`](approx.md)
