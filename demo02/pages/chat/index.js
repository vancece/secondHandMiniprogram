/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 11:55:02
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-16 00:23:29
 */
// pages/chat/index.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    chat:{}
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
      chat:app.globalData.chatting
    })

    app.isLogWatch(this.watchBack);
  },

  //更新全局的chatting到本页面来渲染
  watchBack: function (value){
    this.setData({
      chat: value
    })
    console.log(this.data.chat);
  },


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
    console.log(app.globalData.chatting);
}
})