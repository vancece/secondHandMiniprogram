**罪恶文字检测**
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
const evilTextCheck = require("../../moudles/evilTextCheck/evilTextCheck.js");
```

##调用的方法必须是异步方法，包含关键字async
```javascript
console.log(await evilTextCheck.evilTextCheck("test content"));
```

by: vancece
2020年10月22日 16点31分
