/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:43:55
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-15 22:06:05
 */
const app = getApp();
Page({
  data: {
    cfBg: false,
    InputBottom: 0,
    goodsData:{},
    goodsOwner:{},
    message:{
        sender:null,
        receiver:null,
        message:"",
        time:null,
        isRead:false,
        senderDel:false,
        receiverDel:false
    }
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
    console.log(JSON.parse(options.goodsData));
    let tmp=JSON.parse(options.goodsData)
    //获取对应商品的用户信息
    this.setData({
        goodsData:JSON.parse(options.goodsData),
        goodsOwner:tmp.ownerWxid
    })
},

   //父组件处理子组件按钮点击函数
   parentButtonTap: function (e) {
    console.log("父：组件收到按下按钮信息" + e.detail.message);

    //按下发送按钮首先要判断本地存储是否已经存在该对象，如果有就push，没有就创建一个再push
    //用一个flag标记是否存在 0不存在
    let flag=0;
    for(var i=0;i<app.globalData.chatting.length;i++)
    {
        if(app.globalData.chatting[i].openid==this.data.goodsData.ownerWxid)
        {
            flag=1;
            break;
        }
    }
    if(flag==0){
        //不存在就创建该对象
        let tmp={
            openid:this.data.goodsData.ownerWxid,
            chat:[]
        }
        app.globalData.chatting.push(tmp);
    }
    //把要发送的信息push到对应的chatting对象的聊天记录数组里面以及上传到数据库
    let that=this;
    this.setData({
        ["message.sender"]:app.globalData.userData.openid,
        ["message.receiver"]:that.data.goodsData.ownerWxid,
        ["message.message"]:e.detail.message,
        ["message.time"]:new Date().toLocaleString()
    })
    console.log(this.data.message);

    //把要发送的消息放进全局的聊天变量中
    for(var i=0;i<app.globalData.chatting.length;i++)
    {
        if(app.globalData.chatting[i].openid==this.data.goodsData.ownerWxid)
        {
            app.globalData.chatting[i].chat.push(this.data.message)
            break;
        }
    }
    console.log(app.globalData.chatting);

    //上传到数据库
    wx.cloud.callFunction({
        // 需调用的云函数名
        name: 'sendMessage',
        // 传给云函数的参数
        data: {
            message:this.data.message
        },
        // 成功回调
        complete: console.log
      })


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

show(){
    const app = getApp();
    console.log(app.globalData.chatting);
}

})
