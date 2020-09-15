/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:43:55
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-14 15:11:11
 */
Page({
  data: {
    cfBg: false,
    InputBottom: 0
  },
  // InputFocus(e) {
  //   this.setData({
  //     InputBottom: e.detail.height
  //   })
  // },
  // InputBlur(e) {
  //   this.setData({
  //     InputBottom: 0
  //   })
  // }

  onLoad: function (options) {
    const db = wx.cloud.database()
    const watcher = db.collection('goods')
  
    // 筛选语句
    // .where({
    //     // 填入当前用户 openid，或如果使用了安全规则，则 {openid} 即代表当前用户 openid
    //     _openid: '{openid}'
    // })
    // 发起监听
    .watch({
        onChange: function(snapshot) {
        console.log('snapshot', snapshot)
        },
        onError: function(err) {
        console.error('the watch closed because of error', err)
        }
    })
},

   //父组件处理子组件按钮点击函数
   parentButtonTap: function (e) {
    console.log("父：组件收到按下按钮信息" + e.detail.message);
    //如果消息为空，设置聚焦
    if(!e.detail.message) {
        this.parentFocusInput();
    }
},
//父组件处理子组件要求改变遮罩状态
parentChangeBg:function(e) {
    console.log("父：收到改变遮罩信息", e.detail.value);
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
},
//子组件最左边的按钮按下时触发的事件
parentLeftIconPassed: function (e) {
    // console.log("父：输入框最左边的按钮被按下");
    if(e.detail.isDefault) {
        // console.log("    是默认按钮");
    } else {
        // console.log("    不是默认按钮");
    }

    // console.log("父：切换最左边按钮样式")
    this.parentChangeLeftIcon();
},
//修改按钮状态
parentChangeLeftIcon :function () {
    this.selectComponent("#send-message-bar").childChangeLeftIcon();
},
//聚焦于子组件上
parentFocusInput: function () {
    console.log("父：调用子组件函数设置聚焦");
    this.selectComponent("#send-message-bar").setFocus();
},



})
