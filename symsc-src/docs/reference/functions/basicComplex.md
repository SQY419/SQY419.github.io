# 基础复数

```text
complex(a, b)
re(z)
im(z)
conj(z)
arg(z)
```

构造复数、实部、虚部、共轭与辐角。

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

- 复数的开方、指数与对数会按主值分支计算。

## 相关

[`i`](i.md)
