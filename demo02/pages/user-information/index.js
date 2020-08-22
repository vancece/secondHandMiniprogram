/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:57:59
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-22 21:39:03
 */
// pages/user-information/index.js
const app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    myInfo: {},
    picker: ['未知','男', '女'],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    //console.log("触发onload");
    //var obj2 = JSON.parse(JSON.stringify(obj1))
    this.setData({
      myInfo:JSON.parse(JSON.stringify(app.globalData.userData))
  })
  console.log(this.data.myInfo);
  },


  //性别
  PickerChange(e) {
     //console.log(e);
      let gender="myInfo.gender";
      this.setData({
        [gender]:Number(e.detail.value)
      })
    },

  nickName(e){
    let username ="myInfo.username";
    this.setData({
      [username]: e.detail.value
  })
  },
  country(e){
    let country ="myInfo.country";
    this.setData({
      [country]: e.detail.value
  })
  },
  city(e){
    let city ="myInfo.provcityince";
    this.setData({
      [city]: e.detail.value
  })
  },
  province(e){
    let province ="myInfo.province";
    this.setData({
      [province]: e.detail.value
  })
  },
  schoolName(e){
    let schoolName ="myInfo.schoolName";
    this.setData({
      [schoolName]: e.detail.value
  })
  },
  campus(e){
    let campus ="myInfo.campus";
    this.setData({
      [campus]: e.detail.value
  })
  },
  major(e){
    let major ="myInfo.major";
    this.setData({
      [major]: e.detail.value
  })
  },
  class(e){
    let class1 ="myInfo.class";
    this.setData({
      [class1]: e.detail.value
  })
  },
  telephone(e){
    let telephone ="myInfo.telephone";
    this.setData({
      [telephone]: e.detail.value
  })
  },
  async save(){
    // console.log(this.data.myInfo);
    app.updateUserData(this.data.myInfo);
    await wx.cloud.callFunction({
      // 云函数名称
      name: 'resetUserData',
      // 传给云函数的参数
      data: {
        userData:this.data.myInfo
      },
      success: function(res) {
        console.log(res) // 3
      },
      fail: console.error
    })
    // console.log(app.globalData.userData);
    //console.log(getApp().globalData.userData);
    wx.showToast({
      title: '保存信息成功',
      icon: 'success',
      duration: 2000
    }) 
  }
})