**罪恶文字检测**
!!!实际上，这个还不能用，直接复制粘贴吧！
如果文字包含：1、政治；2、色情；3、辱骂/低俗；4、暴恐/毒品；5、广告/灌水；6、迷信/邪教；7、其他违法（如跨站追杀/恶意竞争等）；8、综合；的话

返回一个对象

```json
{
                        result: true,
                        evilWord: 罪恶关键词
}
```

如果不包含的话，返回
```json
{
                        result: false,
                        evilWord: ''
}
```

详情看/page/test/securityContent

##js函数方法中写上相对路径
```javascript
var evilTextCheck = require("../../../moudles/evilTextCheck/evilTextCheck.js")
```

##调用方法
```javascript
console.log(evilTextCheck.evilTextCheck("test content"));
```

