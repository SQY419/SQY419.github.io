# purge

```text
purge(var)
```

删除一个变量或函数并返回它原来的值，也就是变量符号化。

变量不存在时返回 `nil`。

## 示例

```text
a=114514
purge(a)
> 114514

purge(a)
> nil
```

## 行为细节

删除后同名变量重新定义不会继承旧值。

## 相关

[`forget`](forget.md)
