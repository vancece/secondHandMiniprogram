# 获取服务器时间

函数必须是 **async** 类型

- 在使用的函数中引入
```javascript
const getTimeStamp = require("../../moudles/time/getTimeStamp/getTimeStamp.js")
```

- 在函数中使用
获取时间戳
```javascript
console.log(await getTimeStamp.getTimeStamp());
```

获取正规时间
```javascript
console.log(await getTimeStamp.getFormatTime());
```

将时间戳转为正规时间
```javascript
console.log(getTimeStamp.getFormatTimeByUnixTimestamp(xxxxxxxxxx));
```

獲取時間對象
getFormatTimeObject
