# unlimit

解除节点限制。`unlimit()`函数总是返回`True`。

## 示例

```
(1+sqrt(5))^10000
Error: Exponent too large @ ...

unlimit()
> True

(1+sqrt(5))^10000
> 335617147 ... sqrt(5) + 750462756 ...
```
