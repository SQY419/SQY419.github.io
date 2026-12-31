# isprime

```text
isprime(n)
```

判断素性。

使用小素数试除 + Miller-Rabin，并用 Pollard-Rho 做复合性见证。

## 示例

```text
isprime(97)
> True

isprime(100)
> False
```

## 行为细节

- 负数或者非整数报错。

## 相关

[`ifactor`](ifactor.md) · [`powmod`](powmod.md)
