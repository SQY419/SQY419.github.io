# sgn
```
sgn(expr)
```
返回`expr`的符号。

$$
\operatorname{sgn}(x)=\begin{cases}
1, & x>0,\\
0, & x=0,\\
-1, & x<0.
\end{cases}
$$

可以用`unitV`实现类似函数，但在0处表现不同。

```
unitV([a])[1]
```

## 例子
```
sgn(1)
> 1

sgn(-2)
> -1

sgn(0)
> 0
```
