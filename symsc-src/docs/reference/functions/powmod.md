# powmod

```text
powmod(a, b, m)
```

模幂 $a^b \mod m$，用平方-乘实现。

## 示例

```text
powmod(2, 10, 1000)
> 24

powmod(3, 100000, 7)
```

## 行为细节

- `m = 0` 报错。

## 相关

[`mod`](mod.md) · [`isprime`](isprime.md)
