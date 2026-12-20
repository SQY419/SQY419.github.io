# forget

删除假设。

```
forget()
forget(var)
forget({v1, v2, ...})
```

## 示例

没有参数输入就会清除全部假设。

如果有变量，那么删除此变量的假设，恢复符号状态。
```
assume(x>0)

abs(x)
> x

forget(x)

abs(x)
> abs(x)
```

`purge` 用于删除变量，它的作用范围比 `forget` 更大。
