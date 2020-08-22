/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:57:59
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-22 15:47:04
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
    console.log("触发onload");
    this.setData({
      myInfo:app.globalData.userData
  })
  console.log(this.data.myInfo);
  },

  // onUnload(){
  // //   this.setData({
  // //     myInfo: app.globalData.userData
  // // })
  // console.log("触发unload");
  // console.log(this.data.myInfo);
  // console.log(app.globalData.userData);
  // },

  nickName(e){
    let nickNmae ="myInfo.nickName";
    this.setData({
      [nickNmae]: e.detail.value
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
  save(){
    console.log(this.data.myInfo);
    //app.updateUserData(this.data.myInfo);
    console.log(app.globalData.userData);
  }
})