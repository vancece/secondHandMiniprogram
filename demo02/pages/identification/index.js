/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 15:43:13
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-21 21:51:01
 */
// pages/identification/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    choosePicker: null,
    chooseYear: null,
    chooseschoolYear:null,
    region: ['广东省', '广州市', '海珠区'],
    picker: ['高中', '职高', '专科','本科','硕士','博士'],
    year: ['2020', '2019', '2018','2017','2016','2015','2014','2013','2012','2011','2010'],
    schoolYear: ['两年', '三年', '四年','五年'],

    // index: null,
    imgList: [],
  },
  RegionChange: function(e) {
    this.setData({
      region: e.detail.value
    })
  },
  PickerChange(e) {
    this.setData({
      choosePicker: e.detail.value
    })
  },
  YearChange(e) {
    this.setData({
      chooseYear: e.detail.value
    })
  },
  schoolYearChange(e) {
    this.setData({
      chooseschoolYear: e.detail.value
    })
  },

  
  ChooseImage() {
    wx.chooseImage({
      count: 1, //默认9
      sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
      sourceType: ['album'], //从相册选择
      success: (res) => {
        if (this.data.imgList.length != 0) {
          this.setData({
            imgList: this.data.imgList.concat(res.tempFilePaths)
          })
        } else {
          this.setData({
            imgList: res.tempFilePaths
          })
        }
      }
    });
  },
  ViewImage(e) {
    wx.previewImage({
      urls: this.data.imgList,
      current: e.currentTarget.dataset.url
    });
  },
  DelImg(e) {
    wx.showModal({
      title: '亲爱的同学',
      content: '确定要删除这段回忆吗？',
      cancelText: '再看看',
      confirmText: '再见',
      success: res => {
        if (res.confirm) {
          this.data.imgList.splice(e.currentTarget.dataset.index, 1);
          this.setData({
            imgList: this.data.imgList
          })
        }
      }
    })
  }
  
})