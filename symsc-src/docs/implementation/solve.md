# 方程与方程组

## solve 与 csolve

`csolve`是复数域内求解。

显然，$f=g$ 和 $f-g=0$ 是完全等价的，而后面那个形式更容易处理。

### 一元方程

#### 多项式

跟人解方程一样，最优的方法肯定是因式分解。

> 目前，我们不把$ax^3+a$算作**可约**的多项式方程。

一般地，一次方程和二次方程直接带入求根公式。
一次
$$
ax+b=0 (a\ne 0)
$$

$$
x = -\frac{b}{a}
$$

与二次
$$
ax^2+bx+c=0 \quad (a\ne 0)
$$
判别式：
$$
\Delta=b^2-4ac
$$
求根公式：
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}
$$
即：

$$
x_1=\frac{-b+\sqrt{b^2-4ac}}{2a},\qquad
x_2=\frac{-b-\sqrt{b^2-4ac}}{2a}
$$

判别式情况：

- $\Delta>0$：有两个不相等的实数根；
- $\Delta=0$：有两个相等的实数根；
- $\Delta<0$：无实数根，有共轭复数根，由`csolve`给出。

> 显然，公式法解多项式方程是有局限性的。例如 Cardano 公式解下面方程 $8x^3-6x+1=0$，得到的三次根号下居然有复数。而这个方程的根分别是$\sin10^\circ,\sin50^\circ,-\sin70^\circ$。目前，化简器没有实现对此类式子的处理，这是不好的。这个方程还需要更好的求解方法。

下面举一个因式分解解决 `csolve` 的例子。
$$
x^5+x+1=0
$$

下面解：

$$
\begin{aligned}
x^5+x+1&=x^5-x^2+x^2+x+1\\
&=x^2(x^3-1)+(x^2+x+1)
\end{aligned}
$$

而 $x^3-1=(x-1)(x^2+x+1)$ ，所以 

$$
x^5+x+1=(x^2+x+1)(x^3-x^2+1)
$$ 

此方程有四个复根，一个实根。

symSC 解此方程也是先调用 `factor`，解出三次单位方程后约去，最后数值解不可约三次方程。

#### 非多项式
非多项式方程总是有奇怪结构，symSC目前只能解几种类型的。方程求解完毕后，会自动验根，舍掉可能的增根。

- 绝对值型，形如$\left| f \right| - g = 0$。把$g$提到右边平方后处理。
- 根式型，形如$\sqrt{f}-g=0$。把$g$提到右边平方后处理。
- 比较简单的三角型，形如$\sin L-g=0$，其中 $L$ 是关于求解变量的线性表达式。换元后解出特解，再解出通解。

如果没有匹配的，那么就用牛顿迭代法和`tan`换元数值求解。

### 多元方程
#### 一次方程组
使用带主元交换的 Gauss 消元，检查矛盾行与秩，再回代。

高斯消元法的核心，是用初等行变换把增广矩阵化为行阶梯形，再回代求未知数。

初等行变换包括：交换两行，某行乘非零常数，某行加上另一行的倍数。这些变换不改变方程组的解集。

步骤是：首先写出增广矩阵 $[A\mid b]$，然后从左到右选主元，用主元消去其下方的元素。得到行阶梯形后，从最后一个非零行开始回代。若出现 $[0\ \cdots\ 0\mid c]$ 且 $c \ne 0$，则**无解**。若出现全零行，则可能有**自由变量**。

例如解方程组

$$
\begin{cases}
x+2y+z=2,\\
2x+5y+3z=7,\\
x+y+2z=3.
\end{cases}
$$

它的增广矩阵是

$$
\left[
\begin{array}{ccc|c}
1&2&1&2\\
2&5&3&7\\
1&1&2&3
\end{array}
\right]
$$

首先消去第一列下方元素

$$
R_2\leftarrow R_2-2R_1,\qquad
R_3\leftarrow R_3-R_1
$$

得

$$
\left[
\begin{array}{ccc|c}
1&2&1&2\\
0&1&1&3\\
0&-1&1&1
\end{array}
\right]
$$

然后消去第二列下方元素

$$
R_3\leftarrow R_3+R_2
$$

得

$$
\left[
\begin{array}{ccc|c}
1&2&1&2\\
0&1&1&3\\
0&0&2&4
\end{array}
\right]
$$

已经是上三角形。

最后回代，由第三行 $2z=4 \Rightarrow z=2$，

由第二行 $y+z=3\Rightarrow y+2=3\Rightarrow y=1$，

由第一行 $x+2y+z=2 \Rightarrow x+2+2=2 \Rightarrow x=-2$，

因此解为

$$
x=-2,\quad y=1,\quad z=2.
$$

## lsolve

同上 多元方程 - 一次方程组。

## 其他内容

### Cardano 公式是如何推导的？

一般三次方程经过换元可以消去二次项。

设

$$
ax^3+bx^2+cx+d=0,\qquad a\ne 0.
$$

两边除以 $a$，得

$$
x^3+\frac{b}{a}x^2+\frac{c}{a}x+\frac{d}{a}=0.
$$

作代换

$$
x=y-\frac{b}{3a},
$$

消去二次项，得到

$$
y^3+py+q=0,
$$

其中

$$
p=\frac{3ac-b^2}{3a^2},\qquad
q=\frac{2b^3-9abc+27a^2d}{27a^3}.
$$

因此只需求解简化三次方程

$$
y^3+py+q=0.
$$

令

$$
y=u+v
$$

则

$$
(u+v)^3=u^3+v^3+3uv(u+v)
$$

于是

$$
y^3-3uvy-(u^3+v^3)=0.
$$

与

$$
y^3+py+q=0
$$

比较系数，令

$$
-3uv=p,\qquad -(u^3+v^3)=q
$$

即

$$
uv=-\frac{p}{3},\qquad u^3+v^3=-q
$$

设

$$
U=u^3,\qquad V=v^3
$$

则

$$
U+V=-q,\qquad UV=(uv)^3=\left(-\frac{p}{3}\right)^3=-\frac{p^3}{27}
$$

所以 $U,V$ 是二次方程

$$
t^2+qt-\frac{p^3}{27}=0
$$

的两个根。因此

$$
U,V=\frac{-q\pm\sqrt{q^2+\frac{4p^3}{27}}}{2}
=-\frac{q}{2}\pm\sqrt{\Delta},
$$

其中

$$
\Delta=\frac{q^2}{4}+\frac{p^3}{27}
$$

于是可以取

$$
u^3=-\frac{q}{2}+\sqrt{\Delta},\qquad
v^3=-\frac{q}{2}-\sqrt{\Delta}
$$

为了保证 $uv=-\dfrac{p}{3}$，可先取 $u$ 为 $u^3$ 的任一立方根，再令

$$
v=-\frac{p}{3u}
$$

令

$$
\omega=e^{2\pi \mathrm{i}/3}=-\frac12+\frac{\sqrt{3}}2 \mathrm{i},
$$

则

$$
1,\omega,\omega^2
$$

为三次单位根，且

$$
\omega^3=1,\qquad 1+\omega+\omega^2=0
$$

简化三次方程的三个根为

$$
y_k=\omega^k u+\omega^{-k}v,
\qquad k=0,1,2
$$

即

$$
\begin{aligned}
y_0&=u+v,\\
y_1&=\omega u+\omega^2v,\\
y_2&=\omega^2u+\omega v
\end{aligned}
$$

原方程的三个根为

$$
x_k=y_k-\frac{b}{3a},\qquad k=0,1,2
$$
