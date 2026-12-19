# Gamma

```
Gamma(expr)
```

伽马函数在除负整数和 $0$ 外的复平面上有定义

$$
\Gamma(s)=\int_0^{\infty}\mathrm{e}^{-x} x^{s-1} \mathrm{d}x
$$

## 示例

半整数处返回精确值
```
Gamma(1/2)
> sqrt(pi)
```

整数则退化成阶乘
```
Gamma(10)
> 362880
```
