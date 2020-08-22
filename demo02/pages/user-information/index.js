/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:57:59
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-21 21:36:21
 */
// pages/user-information/index.js
const app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    myInfo: {}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      myInfo: app.globalData.userData
  })
  console.log(this.data.myInfo);
  },
  
})