# assume

```
assume(var, domain)
assume(var, expr)
```

为变量设置一些条件，可以假设变量处在某些定义域、某些条件下。

变量假定是全局的。要删除变量假设，使用 `purge`。
```
purge(a)
```

## 示例
设置变量 $x\in \mathbb{Z}$
```
assume(x, Integer)
```

假设变量 $a>4$
```
assume(a > 4)
```

$b$ 是大于 $-1$ 的整数
```
assume(b > -1, Integer)
```

变量假定裁剪解集
```
assume(x<0)

solve(x^2-1=0,x)
> {-1}
```

简化分段函数如`abs`
```
assume(x<0)

abs(x)
> -x
```
