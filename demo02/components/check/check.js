/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-17 20:21:56
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-18 23:06:26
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
    user:{},
  },

  //   lifetimes: {
  //     attached: function() {
  //       // 在组件实例进入页面节点树时执行
  //       wx.cloud.callFunction({
  //         // 云函数名称
  //         name: 'checkAuthority',
  //         success: function(res) {
  //           //console.log(res.result);//true or false
  //           if(res.result!=true){
  //             //没有权限
  //             //this.data.modalName="Modal"
  //             //this.triggerEvent("traCheckedNum", {data:"no"} );
  //           }
  //         }
  //       })
  //     },
  // },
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

  //检查是否存在数据库
  test(){
    // wx.cloud.callFunction({
    //           // 云函数名称
    //           name: 'checkAuthority',
    //           success: function(res) {
    //             console.log(res.result);
    //           }
    //         })

    // return wx.cloud.callFunction({
    //             // 云函数名称
    //             name: 'checkAuthority',
    //           })

   var tmp= wx.cloud.callFunction({
              // 云函数名称
              name: 'checkAuthority'
            })
            return tmp
  },


  getInfo(e){
    //console.log(e);
    //  wx.cloud.callFunction({
    //   // 云函数名称
    //   name: 'checkAuthority',
    //   success: function(res) {
    //     console.log(res.result);//true or false
    //   }
    // })
  

    if(e.detail.errMsg=="getUserInfo:ok"){
      //点击了授权，更新数据库信息
      wx.cloud.callFunction({
      // 云函数名称
      name: 'apply',
      data:{
        e:e
      },
      success: function(res) {
        //console.log(res.result);//true or false
      }
    })
    this.triggerEvent("traCheckedNum", {data:"yes"} );
    }else{
      //点击了拒绝
    this.triggerEvent("traCheckedNum", {data:"no"} );
    }

   

    this.setData({
      modalName: null
    })
  }


  }
})
