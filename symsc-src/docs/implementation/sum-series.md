# 求和与连乘

基本方法就是变量依次递增然后暴力计算，但这样太慢了。所以，如果有通项就会使用通项计算。例如：

$$
\sum^{100000}_{k=0} k^2
$$

用暴力算需要循环 100000 次，但使用通项只需要计算两次。

## 符号求和

约定上限比下限大 $b \leq e$。边界数值上下界按大小交换。非多项式通项或者不支持的内容保留原始形式不变。

把通项看成关于求和变量的多项式
   $$
   f(x)=\sum_{p=0}^{d} c_p x^p,
   $$
用 Faulhaber 公式组合 $\sum_{k=1}^{n} k^p$，得到
   $$
   \sum_{x=b}^{e} f(x)=S(e)-S(b-1),
   S(n)=\sum_{k=1}^{n} f(k).
   $$
利用线性性：
   $$
   \sum_{k=1}^{n} f(k)=\sum_{p=0}^{d} c_p \sum_{k=1}^{n} k^p.
   $$
gs 层 `sym_bern_init` 用有理数递推生成 Bernoulli 数
   $$
   B_0=1,\sum_{j=0}^{m}\binom{m+1}{j}B_j=0\quad(m\ge1),
   $$
   
> 约定 $B_1=-\frac12$。

Faulhaber 公式为
   $$
   \sum_{k=1}^{n} k^p
   =\frac{1}{p+1}\sum_{j=0}^{p}(-1)^j\binom{p+1}{j}B_j\,n^{p+1-j},
   $$
故 `sym_faul_coef(p,j)` 给出 $n^{p+1-j}$ 的系数
   $$
   \frac{(-1)^j}{p+1}\binom{p+1}{j}B_j.
   $$


## 指数 / 几何求和

`sum` 的 DSL 先按加法拆项，多项式项走 Faulhaber / Bernoulli；$c r^x$ 项走几何级数 $c \frac{r^{e+1}-r^b}{r-1}$；

$r=1$ 退化为 $c (e-b+1)$；数值底数、整数上下界用大整数幂。

支持下面这些：
```
sum(2^x,x,a,b)
sum(3*2^x,x,0,5)
sum(2^x+x^2,x,1,n)
sum(a^x,x,0,n)
```

还支持 $P(x) r^x (\deg P \leq 2)$。$\sum_{k=0}^{n} r^k$、$k r^k$、$k^2 r^k$ 用显式公式，例如：
```
sum(x*2^x,x,0,n)
> -(n+1)*2^(n+1)+n*2^(n+2)+2
```

数值大区间退回精确数值循环。
 
