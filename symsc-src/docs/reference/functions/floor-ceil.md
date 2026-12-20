# floor / ceil

```text
floor(x)
ceil(x)
```

向下取整与向上取整。

## 示例

```text
floor(3/2)
> 1

ceil(3/2)
> 2

floor(-3/2)
> -2

ceil(-3/2)
> -1

floor(pi)
> 3

ceil(pi)
> 4

floor(x)
> floor(x)
```

假设系统可判定变量为整数时，直接返回变量本身，不能确定时保留符号形式。
```
assume(x, Integer)

floor(x)
> x
```
