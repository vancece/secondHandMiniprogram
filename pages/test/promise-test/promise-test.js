Page({
    data: {},
    onLoad: function (options) {
        // console.log( Date.now())
        // console.log("开始调用")
        wx.cloud.callFunction({
            name: 'promiseTest',
            data:{a:1,b:2}
        }).then((res)=>{
            // console.log("得到结果", res);
            console.log(Date.now())
        })
    }
});
