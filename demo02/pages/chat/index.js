/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 11:55:02
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-16 23:19:17
 */
// pages/chat/index.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    chat:[],
    temp: 1,
  },

  // observers: {
  //   'app.globalData.chatting': function(params) {
  //     // 在 numberA 或者 numberB 被设置时，执行这个函数
  //     console.log(params);
  //     this.setData({
  //       chat: params
  //     })
  //   }
  // },

  /**
   * 生命周期函数--监听页面加载
   */
   onLoad: function (options) {
    this.setData({
      chat:JSON.parse(JSON.stringify(app.globalData.chatting))
    })

    //app.setWatching('chatting', this.watchBack())


    // let that = this;
    //     app.setWatching('chatting', (v)=>{
    //       console.log("1123132123321321");
    //         that.setData({
    //             chat: app.globalData.chatting,
    //             temp: that.data.temp+1
    //         });
    //     });

    let that = this;
    getApp().watch(that.watchBack)
  },

  watchBack: function (value){
    console.log(22222);
    console.log('this.chatting==' + value)
       this.setData({
      chat:value
    });
  },

  //  watchBack: function (value) {  //这里的value 就是 app.js 中 watch 方法中的 set, 返回整个 globalData
  //   console.log("lll");
  //   this.setData({
  //     chat:value,
  //     chat1:[1,2,3]
  //   });
  //   console.log("kkk");
  // },
 


  // ListTouch触摸开始
  ListTouchStart(e) {
    this.setData({
      ListTouchStart: e.touches[0].pageX
    })
  },

  // ListTouch计算方向
  ListTouchMove(e) {
    this.setData({
      ListTouchDirection: e.touches[0].pageX - this.data.ListTouchStart > 0 ? 'right' : 'left'
    })
  },

  // ListTouch计算滚动
  ListTouchEnd(e) {
    if (this.data.ListTouchDirection =='left'){
      this.setData({
        modalName: e.currentTarget.dataset.target
      })
    } else {
      this.setData({
        modalName: null
      })
    }
    this.setData({
      ListTouchDirection: null
    })
  },
  show(){
    const app = getApp();
    app.globalData.test="second"
    console.log(app.globalData.chatting);
    console.log(this.data.chat);
},

test(){
  let that =this
  this.setData({
    chat:that.data.chats
  })
}
})