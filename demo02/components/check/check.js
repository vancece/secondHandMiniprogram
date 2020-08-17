/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-17 20:21:56
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-17 23:00:12
 */
// components/check/check.js
Component({
  options:{
    styleIsolation:"apply-shared"
  },
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    modalName:"Modal",
    user:""
  },

  /**
   * 组件的方法列表
   */
  methods: {

    
  showModal(e) {
    this.setData({
      modalName: e.currentTarget.dataset.target
    })
  },
  hideModal(e) {
    this.setData({
      modalName: null
    })
  },

  getInfo(e){
    console.log(e);

    this.setData({
      modalName: null
    })
  }


  }
})
