Page({
    data: {
        cfBg: false,
    },
    onLoad: function (options) {

    },

    //父组件处理子组件按钮点击函数
    parentButtonTap: function (e) {
        console.log("父组件收到信息", e.detail.message);
    },
    //父组件处理子组件要求改变遮罩状态
    parentChangeBg:function(e) {
        console.log("父组件收到信息", e.detail.value);
        this.setData({
            cfBg: e.detail.value
        })
        if(this.data.cfBg) {
            console.log("父：遮罩开启")
        } else {
            console.log("父: 遮罩关闭");
        }
    },
    //父组件调用id为send-message-bar的清除input方法
    clearInput: function () {
       // console.log(this.selectComponent("#send-message-bar").data);
        this.selectComponent("#send-message-bar").childClearInput();
    },
    //当遮罩被触碰到时
    tapBg: function () {
        console.log("父，遮罩被触碰");
        this.setData({
            cfBg: false
        });
        this.selectComponent("#send-message-bar").hideEmoji();
    }
});
