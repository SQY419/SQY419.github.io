# 基础数学

## 复数

复数的内部节点是 `K.Complex`。这里，我们不考虑复数的多值性，那会很复杂。

## 绝对值与 sgn

通过简易的符号判定，绝对值能去除一定的绝对值符号，`sgn`也是一样。例如可判定$\sqrt{5}+1>0$，于是：
```
abs(1+sqrt(5))
> 1+sqrt(5)

sgn(1+sqrt(5))
> 1
```

## 平方根

分子、分母分别提取最大平方因子，得到 $\sqrt{\frac{n}{d}} = \frac{k}{m} \sqrt{\frac{n/k^2}{d/m^2}}$，剩余根式为 1 时直接返回有理数。

数字超过 `MAX_SQRT = 1000000` 跳过化简。

复数平方根仅在确定时返回精确值，有变量不会轻易返回未知的值。

## 三角函数

`sin`、`cos`、`tan` 特殊角直接给出值。非特殊角用诱导公式等匹配化简。

> `csc`/`sec`/`cot` 在解析时重写为 `1/sin`、`1/cos`、`cos/sin`。

## 指数与对数

- `exp`、`ln`、`log` 的特殊参数直接给出值。模式匹配也有相关规则。例如：
```
exp(ln(x))
> x
```

复参数使用欧拉公式 $\mathrm{e}^{\mathrm{i}x}=\cos x + \mathrm{i} \sin x$。

对数则使用$\ln (a+b\mathrm{i})=\ln \left| a+b\mathrm{i} \right| + \mathrm{i} \arg( a+b\mathrm{i})$。