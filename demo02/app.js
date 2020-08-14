//app.js
App({
  onLaunch: function () {
    wx.cloud.init({
      env:"second-hand-5w4l0"
    })
  },
  globalData: {
    userInfo: null
  }
})