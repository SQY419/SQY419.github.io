---
hide:
  - navigation
  - toc
  - footer
---

<div class="hero" markdown>

<h2>symSC</h2>

<p>CAS written in Scratch.</p>

<p>用 <a href="https://github.com/aspizu/goboscript">GoboScript</a> 编写的、可编译到原版 Scratch 3.0 的符号计算引擎。没有使用第三方扩展。<br>
</p>
</div>

[▶ 在线版](symSC.html){ .md-button .md-button--primary target="_blank" rel="noopener" }

## 它能做什么？

任意精度整数，大浮点数
```
2^100000+1
approx(2^(10000/3))
```

多项式、根式
```
x^2+1
sqrt(1+x)
```

三角
```
sin(x)+cos(y)
```

微分，不定积分，定积分
```
diff(x^x)
integrate(x*e^x/(x+1)^2)
```

极限
```
limit((1+1/x)^x,x,oo)
```

向量，矩阵，嵌套列表
```
{[[1,5],[4,3]],6}
```

代数操作
```
simplify(2*x + 3*x - x)
> 4*x
```

变量定义，等。

## 特色

- 只使用画笔扩展。
- 数学输出由ReSTeX提供。
- 高性能。

!!! note "旧版"
    旧版 [symSc](https://github.com/SQY419/Beta-Math/tree/main/symSC) 现在的版本比旧版强得多。

仓库：[SQY419/symSC](https://github.com/SQY419/symSC)

欢迎反馈 bug。
