/*
 * @Descripttion: 
 * @version:  
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-17 17:13:59
 */
//app.js
App({
  onLaunch: function () {
    wx.cloud.init({
      env:"second-hand-5w4l0"
    })
  },
  globalData: {
    userInfo: null
  },
})
