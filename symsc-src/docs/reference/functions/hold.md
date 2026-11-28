# hold

```text
hold(expr)
```

原样返回括号里的文本，不解析、不化简。

## 示例

```text
hold(1+1)
> 1+1

hold(simplify(2*x + 3*x))
> simplify(2*x + 3*x)
```

## 行为细节

- 内部任何写法都不会被求值。
- 可嵌套在`eval`里使用。

## 相关

[`eval`](eval.md)
