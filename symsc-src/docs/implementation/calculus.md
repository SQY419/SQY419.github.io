# 微积分

> 由于本人水平有限，下面内容可能存在错误，也比较混乱 欢迎大佬们提出意见。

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

## 求导

求导使用自动微分法。

## series

级数默认不展开。

> 这是为了防止非 Maclaurin 级数里面包含的幂造成表达式膨胀。参考 `simplify`。

级数在有限点会尝试泰勒级数，例如 $\sin x$ 。无穷远点进行倒数换元 $t \to \frac{1}{x}$，失败则使用指数换元 $t \to \exp(-x)$。

可去奇点、复合函数使用 Laurent 展开，例如 $\frac{1}{\sin^2 x} - \frac{1}{x^2}$ 的 Laurent 展开是 $\frac{2}{189}x^4 + \frac{1}{15}x^2 + \frac13$。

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

> 有理函数积分从最简单的因子入手，回顾一下常见的积分。

分母是单个一次因子的幂，或者分解成若干个互异一次因子。

先看单个线性因子幂 $\int \frac{Ax+B}{(ax+b)^n}\,\mathrm{d}x$。做代换 $u=ax+b$，则 $x=(u-b)/a$，$\mathrm{d}x=\mathrm{d}u/a$，分子变成 $\frac{A}{a}u+\left(B-\frac{Ab}{a}\right)$。于是被积式拆成两项

$$
\frac{Ax+B}{(ax+b)^n}
= \frac{A/a}{(ax+b)^{n-1}}+\frac{B-Ab/a}{(ax+b)^n}
$$

两项都是幂函数，逐项积分即可。$n=1$ 时第一项退化成常数，第二项是对数。

例如 $\int \frac{x}{(1-x)^3}\,\mathrm{d}x$，取 $a=-1$、$b=1$、$A=1$、$B=0$，得 $A/a=-1$、$B-Ab/a=1$，拆成 $-\frac{1}{(1-x)^2}+\frac{1}{(1-x)^3}$，积分得

$$
\int \frac{x}{(1-x)^3}\,\mathrm{d}x
= -\frac{1}{1-x}+\frac{1}{2(1-x)^2}
$$

再如 $\int \frac{x}{(2x+1)^3}\,\mathrm{d}x$，$a=2$、$b=1$，拆成 $\frac{1/2}{(2x+1)^2}-\frac{1/2}{(2x+1)^3}$，积分得 $-\frac{1}{4(2x+1)}+\frac{1}{8(2x+1)^2}$。

$n=1$ 的情形，如 $\int \frac{x}{1-x}\,\mathrm{d}x$，拆成 $-1+\frac{1}{1-x}$，积分得 $-x-\ln|1-x|$。

分母分解为互异一次因子时，部分分式的系数有闭式。设 $Q=\prod_i(x-r_i)$，则

$$
\frac{P}{Q}=\sum_i \frac{A_i}{x-r_i},\qquad A_i=\frac{P(r_i)}{Q'(r_i)}
$$

因为两边乘 $Q$ 后令 $x=r_i$，左边只剩 $P(r_i)$，右边只剩 $A_i Q'(r_i)$。

例如 $\frac{1}{x^2-1}$，根为 $\pm1$，$Q'=2x$，系数 $A_1=\frac12$、$A_{-1}=-\frac12$，积分得 $\frac12\ln|x-1|-\frac12\ln|x+1|=\frac12\ln\left|\frac{x-1}{x+1}\right|$。$\frac{x}{x^2-1}$ 的两个系数都是 $\frac12$，积分得 $\frac12\ln|x^2-1|$。这正好是 $\frac12\ln|Q|$，因为分子恰好是 $\frac{Q'}{2}$。

### 通用部分分式

实际上，被积函数往往是没有这样拆过的。前面的情形都假设分母已经拆好。真正遇到 $\frac{P}{Q}$ 时，需要先分解 $Q$、定出所有部分分式系数，由 `integ_rational_partial` 完成。它做部分分式。

首先，积分器沿乘积树把 $\frac{1}{x(x+1)}$、$\frac{1}{x^2}$、负整数幂拆成分子、分母，然后做一元多项式长除法，商逐项积分，余式进入部分分式。分母分解把因子归一化成首一多项式，合并重根，总次数必须等于分母次数。设

$$
Q=\prod_i f_i^{m_i},\qquad \frac{P}{Q}=S+\sum_i\sum_{k=1}^{m_i}\frac{g_{i,k}}{f_i^k}
$$

其中 $S$ 是长除法的商，$f_i$ 是首一的一次或二次不可约因子，$\deg g_{i,k}<\deg f_i$。每个 $g_{i,k}$ 的系数都是未知量。两边乘 $Q$ 得

$$
P=SQ+\sum_i\sum_k g_{i,k}\frac{Q}{f_i^k}
$$

比较各次幂系数得到线性方程组。未知量总数是 $\sum_i m_i\deg f_i=\deg Q$，方程个数也是 $\deg Q$，是方阵；带行交换的 Gauss-Jordan 消元保证主元非零，解出后逐项积分。

例如 $\frac{1}{x(x+1)}$，设 $\frac{A}{x}+\frac{B}{x+1}$，乘 $Q$ 得 $1=A(x+1)+Bx$，比较系数得 $A=1$、$B=-1$，积分得 $\ln|x|-\ln|x+1|$。

解出系数后，每类因子按固定方式积分。对于 $\frac{A}{(x-r)^k}$，$k=1$ 得 $A\ln|x-r|$，$k>1$ 得 $\frac{A}{(1-k)(x-r)^{k-1}}$。

对于 $\frac{Bx+C}{(x^2+bx+c)^k}$，记 $f=x^2+bx+c$、$D=4c-b^2$。先把分子拆成 $\frac{B}{2}f'+\left(C-\frac{Bb}{2}\right)$，第一项 $\frac{B}{2}\int\frac{f'}{f^k}\,\mathrm{d}x$ 直接积出。
- $k=1$ 时是 $\frac{B}{2}\ln|f|$。
- $k>1$ 时是 $\frac{B}{2}\cdot\frac{f^{1-k}}{1-k}$。

剩下常数倍 $\int\frac{\mathrm{d}x}{f^k}$，记作 $I_k$，用递推

$$
I_k=\frac{2x+b}{(k-1)D\,f^{k-1}}+\frac{2(2k-3)}{(k-1)D}I_{k-1}
$$

归到 $I_1$。$I_1$ 是基本情形。

- $D>0$ 时 $f$ 无实根，用 $\frac{2}{\sqrt{D}}\arctan\frac{2x+b}{\sqrt{D}}$。
- $D<0$ 时 $f$ 有两个实根，用 $\frac{1}{\sqrt{-D}}\ln\left|\frac{2x+b-\sqrt{-D}}{2x+b+\sqrt{-D}}\right|$。

例如 $\int\frac{1}{x^2+1}\,\mathrm{d}x$，$b=0$、$c=1$、$D=4>0$，$I_1=\arctan x$。

再如 $\int\frac{1}{(x^2+1)^2}\,\mathrm{d}x$，$k=2$。递推得 $I_2=\frac{x}{2(x^2+1)}+\frac12 I_1=\frac{x}{2(x^2+1)}+\frac12\arctan x$。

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

积分表和换元法也不是万能的，总有它不能处理的东西，ansatz 也是有限的。上面都不能算出的东西，就由 Risch 式积分引擎处理。

Risch 引擎分三层。先用 Hermite-Ostrogradsky 把有理部分剥离出来，再用 Rothstein-Trager 求对数部分，最后用并行 Risch-Norman 处理超越部分。

#### Hermite-Ostrogradsky 约化

有理函数 $\int P/Q$ 里，重极点贡献的那部分原函数仍然是有理函数，只有单极点才会产生对数。约化的目的就是把这两部分分开。

$$
\int \frac{P}{Q}\,\mathrm{d}x = \frac{V}{U} + \int \frac{W}{T}\,\mathrm{d}x
$$

其中 $T$ 平方自由，$\deg V < \deg U$，$\deg W < \deg T$。

先对 $Q$ 做 Yun 平方自由分解，写成 $Q = \prod f_i^i$，各 $f_i$ 两两互素且平方自由。令 $U = \prod f_i^{i-1}$，$T = \prod f_i$，于是 $Q = UT$，且 $U = \gcd(Q, Q')$ 只含重因子降一次。Yun 的做法是反复取 $\gcd(Q, Q')$ 逐步剥离各层重因子，比逐次求导再分解省很多。

把 $(V/U)' + W/T$ 通分到分母 $UT$，与 $P/Q$ 比较分子，得到

$$
P = V' T - V\frac{U'}{U}T + W U
$$

这里 $(U'/U)T$ 是多项式，因为 $U'/U = \sum (i-1)f_i'/f_i$，乘上 $T = \prod f_i$ 后分母消掉。$V$、$W$ 是未知多项式，比较各次幂系数得到一个线性方程组，未知数总数 $\deg U + \deg T = \deg Q$，用有理数消元解出。

例如 $\int \frac{1}{(x-1)^2}\mathrm{d}x$。$Q=(x-1)^2$，分解得 $f_1 = x-1$，于是 $U = x-1$，$T = x-1$。设 $V=c\,(\deg V<1)$、$W=d\,(\deg W<1)$，代入得 $-c + d(x-1) = 1$，比较系数得 $c=-1$，$d=0$。有理部分是 $-\frac{1}{x-1}$，对数部分 $\int 0$，即得结果。

#### Rothstein-Trager 算法

剩下 $\int W/T$，$T$ 平方自由。此时原函数若初等，必为对数项之和 $\sum c_i \ln g_i$。Rothstein-Trager 思路是从被积式直接读出这些 $c_i$ 和 $g_i$。

假设 $\int W/T = \sum c_i \ln g_i$，两边求导得 $W/T = \sum c_i g_i'/g_i$。乘上 $T$ 并用 $T = \prod g_i$（各 $g_i$ 两两互素）展开

$$
W - t T' = \sum (c_i - t)\, g_i' \frac{T}{g_i}
$$

当 $t = c_i$ 时，右边每一项都含因子 $g_i$，所以 $W - c_i T'$ 与 $T$ 有公因子 $g_i$。也就是说，$c_i$ 是结式

$$
R(t) = \mathrm{res}_x\!\left(T,\; W - t T'\right)
$$

的根，而 $g_i = \gcd(T, W - c_i T')$。所以算法是算 $R(t)$，求它的根，对每个根 $c_i$ 做一次 $\gcd$，获得对数项。

例如 $\int \frac{1}{x^2-1}\mathrm{d}x$。$T = x^2-1$，$W=1$，$T'=2x$。$W - tT' = 1 - 2tx$。$T$ 的根是 $\pm 1$，代入得 $1 \mp 2t$，乘积为 $1 - 4t^2$。$R(t) = 1-4t^2$，根 $t = \pm\frac12$。对 $t=\frac12$：$\gcd(x^2-1, 1-x) = x-1$；对 $t=-\frac12$：$\gcd(x^2-1, 1+x) = x+1$。结果是 $\frac12\ln(x-1) - \frac12\ln(x+1)$。

$R(t)$ 的根不一定在 $\mathbb{Q}$ 里。若 $R$ 有二次因子 $t^2+pt+q$，则在二次扩域 $\mathbb{Q}[t]/(t^2+pt+q)$ 上做欧几里得 GCD，把 $T$ 和 $W - tT'$ 的系数看成 $a + bt$ 的形式，按欧几里得算法约化，余式的 $t$ 部分用 $t^2 = -pt-q$ 归约。这样得到的 $g_i$ 系数仍在扩域里，是一对 $(a,b)$。

真正的问题是复根。Lazard-Rioboo-Trager 把共轭根对应的两项合并成实表达式。对二次因子，判别式 $D = 4q - p^2$。当 $D<0$ 时，根是共轭复数，两项 $\bar c\ln\bar g + c\ln g$ 合起来写成 $\arctan$ 加一个 $\ln$ 模长项；$D>0$ 时，两根都是实数，直接用 $\ln$。

> 三次因子用 Cardano 公式求根后同样处理，但化简器目前还不能处理它，前文遇到过。

这一步做完，$\arctan$ 和 $\ln$ 的系数就都是实数了。

#### 并行 Risch-Norman

超越部分处理 $\exp$、$\ln$、$\tan$ 组成的微分塔，最多 3 层。塔的元素记为 $t_1,\dots,t_L$，每个 $t_k$ 满足一条微分关系

$$
\begin{aligned}
t &= e^{u}:\; t' &= u' t,\\
t &= \ln u:\; t' &= \frac{u'}{u},\\
t &= \tan u:\; t' &= u'(1+t^2)\\
\end{aligned}
$$

其中 $u$ 是更低层的元素或 $x$。每层记录类型与核，微分关系由链式法则递推给出。这样就把被积函数放进一个有限生成的微分域里。

原函数设为有界多元 ansatz

$$
F = \sum_i c_i\, m_i
$$

$m_i$ 是塔变量与 $x$ 的单项式，$c_i$ 是待定有理数。ansatz 的单项式集合由被积式的结构决定，被积函数里出现的塔变量幂次、分母的因子、$x$ 的多项式次数，各自给出单项式的范围。未知数个数限制在 36 以内。

然后代入 $F' = f$。$F'$ 用链式法则配合上述微分关系展开成单项式，与 $f$ 的展开式逐项比较系数，得到关于 $c_i$ 的线性方程组，用有理数 RREF 精确求解。方程组不相容，就说明原函数不在这个 ansatz 里，若 ansatz 已覆盖应有的形式，则判定无初等原函数；相容则读出 $c_i$，得到 $F$。

例如 $\int x e^{x^2}\mathrm{d}x$，取 $t_1 = e^{x^2}$，$t_1' = 2x t_1$，被积式 $f = x t_1$。ansatz 设 $F = c\, t_1$，求导得 $F' = 2cx\, t_1$，比较得 $2c = 1$，$c = \frac12$，原函数 $\frac12 e^{x^2}$。

再如 $\int e^x(x+1)\mathrm{d}x$。$t_1 = e^x$，$t_1' = t_1$，$f = (x+1)t_1$。ansatz 取 $F = (c_1 x + c_0)t_1$，求导得 $(c_1 x + c_0 + c_1)t_1$，比较 $x$ 的系数与常数项得 $c_1 = 1$，$c_0 = 0$，原函数 $x e^x$。

## 定积分

如果原函数可积并且 symSC 能够求出原函数，那么直接使用牛顿-莱布尼茨公式，有间断点检查， $\int^1_{-1}\frac{1}{t}\mathrm{d}t$ 不会算错得 $0$。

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

