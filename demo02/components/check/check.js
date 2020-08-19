/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-17 20:21:56
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-19 11:05:58
 */
// components/check/check.js
Component({
    options: {
        styleIsolation: "apply-shared"
    },
    /**
     * 组件的属性列表
     */
    properties: {},

    /**
     * 组件的初始数据
     */
    data: {
        modalName: "",
        user: {},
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

        //检查是否存在数据库
        async test() {
            var tmp = await wx.cloud.callFunction({
                // 云函数名称
                name: 'checkAuthority',
            })
            //console.log(tmp.result);
            if (tmp.result == true) {
                return true
            } else {

                this.setData({
                    modalName: "Modal"
                })

                return false
            }
        },


        getInfo(e) {
            //console.log(e);
            //  wx.cloud.callFunction({
            //   // 云函数名称
            //   name: 'checkAuthority',
            //   success: function(res) {
            //     console.log(res.result);//true or false
            //   }
            // })


            if (e.detail.errMsg == "getUserInfo:ok") {
                //点击了授权，更新数据库信息
                wx.cloud.callFunction({
                    // 云函数名称
                    name: 'apply',
                    data: {
                        e: e
                    },
                    success: function (res) {
                        //console.log(res.result);//true or false
                    }
                })
                this.triggerEvent("traCheckedNum", {data: true});
            } else {
                //点击了拒绝
                this.triggerEvent("traCheckedNum", {data: false});
            }


            this.setData({
                modalName: null
            })
        }


    }
})
