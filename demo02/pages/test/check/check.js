/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-17 20:26:51
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-18 23:03:48
 */
// pages/test/check/check.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
  checkNum: function (e) {
    console.log(e)
 },
 btn(){
    this.selectComponent("#check").test().then(res=>{console.log(res.result);}); 
 }
})