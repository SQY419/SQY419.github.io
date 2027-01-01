# Si

```
Si(x)
```

正弦积分。定义为

$$
\int_0^x \frac{\sin t}{t} \mathrm{d} t =\mathrm{Si}(x)
$$

## 示例

```
diff(Si(x))
> sin(x)/x

Si(0)
> 0
```

使用 `approx` 获取近似值

```
approx(Si(1))
```
