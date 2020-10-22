# 作者：vancece

##js写上相对路径
```javascript
const Req = require("../../moudles/req/req.js")
```

##调用方法
```javascript
console.log(Req.isPositiveNumber(-1));
```


#### 可以调用的函数
- 是否是正数 **bool isPositiveNumber()**
- 是否是手机号 **bool isTelephone()**
- 是否至少含有一个汉字 **bool  atLeastHaveOneChineseLabel()**
