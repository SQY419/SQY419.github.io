# 微积分

## 极限

要求极限的表达式首先经过化简、合并。极限会尝试带入。如果遇到分母为0，那么尝试 L'Hôpital。例如：

$$
\lim_{x \to 0} \frac{1}{\ln(1+x)}-\frac{1}{x}
$$

L'Hôpital 得 $\frac12$。

如果 L'Hôpital 失败了，那么尝试逐阶导数比较最低非零阶。

$1^\infty$ 型先求 $\lim f = 1$，再用 $u = f-1$ 化到 $\exp(\lim g\cdot u)$。

例如：$\left(1+\frac{2}{x}\right)^x$、$\left(\frac{2x+3}{2x+1}\right)^{x+1}$、$\left(\frac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}$。

复合函数尝试展开，例如 

$$
\lim_{x \to 0}\frac{\sin(\tan(x)) - \tan(\sin(x))}{x^7}=-\frac{1}{30}
$$


## 符号积分

这里只实现了简易符号积分。待积分的式子首先会经过化简、展开。然后做线性拆分

$$
\int f+g=\int f+\int g
$$

然后线性换元$u=ax+b$，再查积分表，例如幂函数 
$$
\int x^n \mathrm{d}x \to \frac{x^{n+1}}{n+1}
$$

如果积分表不起作用了，那么就尝试下面的方法。

### 对数换元

识别 $\int g'(x) \cdot \ln(g(x)) \mathrm{d}x = g \ln g - g$。例如 $\int \frac{\ln(\ln x)}{x} \mathrm{d}x = \ln x \cdot \ln \ln x - \ln x$。

### 有理函数积分

单个线性因子幂会进行拆分， $\int \frac{Ax+B}{ax+b}^n \mathrm{d}x$ 拆成 $\frac{A/a}{(ax+b)^{n-1}} + \frac{B - Ab/a}{(ax+b)^n}$ 再用幂函数积分。

例如 $\frac{x}{(1-x)^3}$、$\frac{x}{(2x+1)^3}$、$\frac{x}{1-x}$。

分母分解为互异一次因子时，按 $A_i = \frac{P(r_i)}{Q'(r_i)}$ 求系数再逐项积分，例如 $\frac{1}{x^2-1}$、$\frac{x}{x^2-1}$ 等。

### 通用部分分式

`integ_rational_partial` 把有理函数积分补全到分母可分解为一次/二次有理因子：

1. **展平分式**：沿乘积树把 $(x(x+1))^{-1}$、$\frac{1}{x^2}$、负整数幂拆成分子/分母；
2. **假分式**：一元多项式长除法，商逐项积分，余式进入部分分式；
3. **分母分解**把因子归一化成首一多项式，并按 `nd_sig` 合并重根，总次数必须等于分母次数；
4. **系数**：每个 $f_i^k$ 列未知量（一次一个、二次两个），以 $Q/f_i^k$ 为基构造线性方程组，带行交换的高斯-约当消元；
5. **逐项积分**：$\frac{A}{(x-r)^k}$：$k=1$ 对数，$k>1$ 幂函数；$\frac{Bx+C}{(x^2+bx+c)^k}$ 则先拆出 $\frac{B}{2}f'$，剩余用递推 $I_k = \frac{2x+b}{(k-1)D f^{k-1}} + 2 \frac{2k-3}{(k-1)D} I_{k-1}, D = 4c-b^2$；$D>0$ 用反正切，$D<0$ 用对数比值。

## 定积分
### 数值近似

数值近似是使用 Gauss-Kronrod 算法实现的。symSC 使用 15 阶。

```goboscript
list ig_x = [0.9914553711208126, 0.9491079123427585, 0.8648644233597691, 0.7415311855993945, 0.5860872354676911, 0.4058451513773972, 0.2077849550078985];
list ig_wk = [0.02293532201052922, 0.06309209262997855, 0.1047900103222502, 0.1406532597155259, 0.1690047266392679, 0.1903505780647854, 0.2044329400752989];
list ig_wg = [0, 0.1294849661688697, 0, 0.2797053914892766, 0, 0.3818300505051189, 0, 0.4179591836734694];
var ig_wk0 = 0.2094821410847278;
```

无穷端点中，$[a,\infty)$ 用 $x=a+\frac{t}{1-t}$，$(-\infty,b]$ 用 $x=b-\frac{t}{1-t}$，$(-\infty,\infty)$ 用 $x=\frac{t}{1-t^2}$。Jacobian 在采样时乘上。

单端点奇异用 $x=a+(b-a)t^4$，把 $\frac{1}{\sqrt{t}}$、$\ln t$ 变成较光滑的被积函数。
双端点奇异用余弦变换$x=a+(b-a)\frac{(1-cos(pi*t))}{2}$。

## 求导

`lib/diff.gs` 用后序显式栈，`df_done`/`df_val` 按节点 ID 缓存导数，避免共享子树重复计算。

## series

`series` 的高层算法在 `lang/series.sl`，通过 `vm_series` 运行：

- `taylor`：有限点 Taylor 循环，调用 native `series_diff`/`series_at`；
- `series_at_inf`：无穷远展开，分别处理 $e^{-x}$ 型重写与 $x \to \frac{1}{t}$ 代换；
- 结构重写 `series_exp_rewrite`/`series_has_exp`/`series_eval_value` 仍在 `lib/series.gs`，因为它们需要 AST 节点映射表。
