# ifactor

```text
ifactor(n)
```

整数分解，返回升序的素数幂乘积。

## 示例

```text
ifactor(360)
> 2^3*3^2*5

ifactor(0)
> 0

ifactor(2^64+1)
274177*67280421310721
```

## 行为细节

- 无法继续分解或者分解失败的因子会用括号包起来。

## 相关

[`isprime`](isprime.md) · [`powmod`](powmod.md)
