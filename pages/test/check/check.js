/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-17 20:26:51
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-20 14:23:17
 */
// pages/test/check/check.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
     get:null
  },

  checkNum: function (e) {
    console.log(e.detail.data);
    if(e.detail.data==true){
       //点击了同意  导航到下一页面
    }else{
       //点击了拒绝  不导航到下一页面
       // console.log("您拒绝了授权");
    }
 },
 async btn(){
    var tmp=await this.selectComponent("#check").test();
    if(tmp==true){
       //验证通过  导航到下一页面
       // console.log("验证通过");
    }else{
      // console.log("验证不通过");
   }
 }

})
