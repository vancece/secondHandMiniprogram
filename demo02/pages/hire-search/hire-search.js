/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-10-24 14:08:05
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-24 15:41:49
 */
// pages/hire-search/hire-search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    goods:[],
    good:[],
    good1:[]
  },
  

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.selectComponent("#input").inputFocus();
  },

  async receive(e){
    //console.log(e);
    this.setData({
      good:e.detail.data.result.data
    })

    console.log(this.data.good);
    if(this.data.good==undefined)
    {
      this.setData({
        good:null
      })
    }
    console.log(this.data.good);
  },

    //跳转到detail页面
  //   navigatorToDetail(e) {
  //     console.log("进行跳转");
  //     console.log(e.currentTarget.dataset.targetGoodsId);
  //     wx.navigateTo({
  //         url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.targetGoodsId
  //     });
  // }
})