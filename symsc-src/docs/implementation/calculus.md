# 微积分

## 极限

要求极限的表达式首先经过化简、合并。极限会尝试带入。如果遇到分母为0，那么尝试 L'Hôpital。例如：

$$
\lim_{x \to 0} \frac{1}{\ln(1+x)}-\frac{1}{x}
$$

L'Hôpital 得 $\frac12$。

如果 L'Hôpital 失败了，那么尝试逐阶导数比较最低非零阶。

$1^\infty$ 型先求 $\lim f = 1$，再用 $u = f-1$ 化到 $\exp(\lim g\cdot u)$。

例如

$$
\lim_{x \to 0} \left(\frac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}} = \sqrt[3]{abc}
$$

复合函数尝试展开，例如 

$$
\lim_{x \to 0}\frac{\sin(\tan(x)) - \tan(\sin(x))}{x^7}=-\frac{1}{30}
$$

直接求导会非常麻烦，产生大量节点，导致爆内存。

## 符号积分

待积分的式子首先会经过化简、展开。然后做线性拆分

$$
\int f+g=\int f+\int g
$$

然后线性换元$u=ax+b$，再查积分表，例如幂函数 
$$
\int x^n \mathrm{d}x \to \frac{x^{n+1}}{n+1}
$$

如果积分表不起作用了，那么就尝试下面的方法。

### 积化和差

调用 `tlinear` 把乘积变成和差，然后使用线性换元。例如 $\int \sin x \cos x \mathrm{d} x$ 中 $\sin x \cos x \to \frac12\sin(2x)$。

### 对数换元与启发式对数导数

对数型 $\int \frac{U'}{U}$，从被积式中收集 `ln`、`exp`、`sqrt`、多项式等子表达式作为候选 $U$，数量上限 96，并计算 $U'$ 是 $U$ 的导数，检验 $e\cdot U - U' = 0$。若成立，则

$$
\int e\, \mathrm{d}x = \int \frac{U'}{U} \mathrm{d}x = \ln|U|
$$

对数换元识别 $\int g'(x) \cdot \ln(g(x)) \mathrm{d}x = g \ln g - g$。例如 $\int \frac{\ln(\ln x)}{x} \mathrm{d}x = \ln x \cdot \ln \ln x - \ln x$。

### 有理函数积分

单个线性因子幂会进行拆分， $\int \frac{Ax+B}{ax+b}^n \mathrm{d}x$ 拆成 $\frac{A/a}{(ax+b)^{n-1}} + \frac{B - Ab/a}{(ax+b)^n}$ 再用幂函数积分。

例如 $\frac{x}{(1-x)^3}$、$\frac{x}{(2x+1)^3}$、$\frac{x}{1-x}$。

分母分解为互异一次因子时，按 $A_i = \frac{P(r_i)}{Q'(r_i)}$ 求系数再逐项积分。例如 $\frac{1}{x^2-1}$，$\frac{x}{x^2-1}$ 等。

### 通用部分分式

`integ_rational_partial` 把有理函数积分补全到分母可分解为一次/二次有理因子。

积分器沿乘积树把 $\frac{1}{x(x+1)}$、$\frac{1}{x^2}$、负整数幂拆成分子、分母，然后一元多项式长除法，商逐项积分，余式进入部分分式 `apart`。分母分解把因子归一化成首一多项式，合并重根，总次数必须等于分母次数。再给每个系数 $f_i^k$ 列未知量，以 $Q/f_i^k$ 为基构造线性方程组，带行交换的 Gauss-Jordan 消元，最后逐项积分。

对于$\frac{A}{(x-r)^k}$
- $k=1$ 对数
- $k>1$ 幂函数

$\frac{Bx+C}{(x^2+bx+c)^k}$ 先拆出 $\frac{B}{2}f'$，剩余用递推 $I_k = \frac{2x+b}{(k-1)D f^{k-1}} + 2 \frac{2k-3}{(k-1)D} I_{k-1}, D = 4c-b^2$。$D>0$ 用反正切，$D<0$ 用对数比值。

### 指数-有理 ansatz

处理

$$
 \int e^{ax}\frac{px+q}{(x+c)^2}\, \mathrm{d}x
$$

类型，设原函数形式为$F(x)=e^{ax}\frac{B}{x+c}$，求导得

$$
\begin{aligned}
 F'&=e^{ax}\left(\frac{aB}{x+c}-\frac{B}{(x+c)^2}\right)
   &=e^{ax}\frac{aB(x+c)-B}{(x+c)^2}
\end{aligned}
$$

与被积式比较分子 $px+q = aB(x+c)-B$ ，比较系数得
$$
B=\frac{p}{a},\, q=B(ac-1)
$$

当条件 $q = B(ac−1)$成立时，
$$
\begin{aligned}
 \int e^{ax}\frac{px+q}{(x+c)^2} \mathrm{d}x
 = e^{ax}\frac{B}{x+c}
 \end{aligned}
$$

### Risch

积分表、部分分式和 ansatz 处理不了的情形，由 Risch-Norman 处理。引擎包含三层，Hermite-Ostrogradsky 约化、Rothstein-Trager 和并行 Risch-Norman。

#### Hermite-Ostrogradsky 约化

有理函数 $\int P/Q$ 先做平方自由分解，拆成有理部分和对数部分。Yun 平方自由分解把分母写成 $\prod f_i^i$，对重因子降幂，再以 Bezout 恒等式定系数。

例如 $\int \frac{1}{(x-1)^2}$ 的有理部分是 $-\frac{1}{x-1}$，剩余部分归入对数部分。

#### Rothstein-Trager 算法

对数部分的原函数形式是 $\sum c_i \ln g_i$。Rothstein-Trager 计算 $\gcd(A - t B', B)$ 关于 $x$ 的结式，得到 $t$ 的多项式，每个根 $c_i$ 对应一个对数项。

二次扩域 $\mathbb{Q}[t]/(t^2+pt+q)$ 上的 GCD 用欧几里得算法单独实现。求根后用 Lazard-Rioboo-Trager 把复根转成实的 $\arctan$ 与 $\ln$：$D = 4q-p^2>0$ 用 $\arctan$，$D<0$ 用对数比值。三次情形用 Cardano 公式兜底。

例如 $\int \frac{1}{x^2+1}$ 的 $t$ 多项式是 $t^2+1$，根 $\pm i$，转成 $\arctan x$。

#### 并行 Risch-Norman

超越部分处理 $\exp$、$\ln$、$\tan$ 塔，最多 3 层。每层记录类型与核，微分关系由链式法则给出。

原函数设为有界多元 ansatz，未知数不超过 36 个。代入微分方程后比较各单项式系数，得到有理数线性方程组，用 RREF 精确求解。不相容则原函数不是初等函数。

例如 $\int x e^{x^2}\mathrm{d}x$ 设 $t_1 = e^{x^2}$，$t_1' = 2x t_1$，ansatz $c \cdot t_1$，求导得 $2cx t_1$，比较得 $c = \frac12$，故原函数 $\frac12 e^{x^2}$。

## 定积分

如果原函数可积并且 symSC 能够求出原函数，那么直接使用牛顿-莱布尼茨公式，有间断点检查， $\int^1_{-1}\frac{1}{t}\mathrm{d}t$ 不会算错成 $0$。

### 数值近似

数值近似是使用 Gauss-Kronrod 算法实现的。symSC 使用 7+15 阶。

```goboscript
list ig_x = [0.9914553711208126, 0.9491079123427585, 0.8648644233597691, 0.7415311855993945, 0.5860872354676911, 0.4058451513773972, 0.2077849550078985];
list ig_wk = [0.02293532201052922, 0.06309209262997855, 0.1047900103222502, 0.1406532597155259, 0.1690047266392679, 0.1903505780647854, 0.2044329400752989];
list ig_wg = [0, 0.1294849661688697, 0, 0.2797053914892766, 0, 0.3818300505051189, 0, 0.4179591836734694];
var ig_wk0 = 0.2094821410847278;
```

无穷端点中，$[a,\infty)$ 用 $x=a+\frac{t}{1-t}$，$(-\infty,b]$ 用 $x=b-\frac{t}{1-t}$，$(-\infty,\infty)$ 用 $x=\frac{t}{1-t^2}$。Jacobian 在采样时乘上。

单端点奇异用 $x=a+(b-a)t^4$，把 $\frac{1}{\sqrt{t}}$、$\ln t$ 变成较光滑的被积函数。
双端点奇异用余弦变换$x=a+(b-a)\frac{1-\cos(\pi t)}{2}$。

## 求导

求导使用自动微分法。

## series

级数默认不展开。级数在有限点会尝试泰勒级数，例如 $\sin x$ 。无穷远点进行倒数换元 $t \to \frac{1}{x}$，失败则使用指数换元 $t \to \exp(-x)$。

可去奇点、复合函数使用 Laurent 展开，例如 $\frac{1}{\sin^2 x} - \frac{1}{x^2}$ 的 Laurent 展开是 $\frac{2}{189}x^4 + \frac{1}{15}x^2 + \frac13$。
