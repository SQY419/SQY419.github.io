# assume

```
assume(var, domain)
assume(var, expr)
```

为变量设置一些条件，可以假设变量处在某些定义域、某些条件下。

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

删除变量假设使用 `purge`。
```
purge(a)
```

