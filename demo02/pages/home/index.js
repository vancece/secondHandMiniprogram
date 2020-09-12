/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-12 20:54:51
 */
// pages/home/index.js
Page({
    /**
     * 页面的初始数据 分类
     */
    data: {
        menus: [
            {
                id: 1,
                value: '手机',
                count: 1//第几次触底
            },
            {
                id: 2,
                value: '衣服鞋包',
                count: 1
            },
            {
                id: 3,
                value: '票券',
                count: 1
            },
            {
                id: 4,
                value: '电器',
                count: 1
            },
            {
                id: 5,
                value: '外设',
                count: 1
            },
            {
                id: 6,
                value: '其他',
                count: 1
            },
        ],
        //定义推荐好物点击了哪一个
        showData: {
            target: 1,
            count: 1,
            search: false//是否搜索
        }
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        wx.getSetting({
            success(res) {
                if (res.authSetting['scope.userInfo']) {
                    // 已经授权，可以直接调用 getUserInfo 获取头像昵称
                    wx.getUserInfo({
                        success: function (res) {
                            //console.log(res.userInfo)
                        }
                    })
                }
            }
        })

    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {

    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {

    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {

    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {

    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {

    },
    // * @FileName: index
    // * @FilePath: I:\WeiXin\ershougou\demo02\pages\home\index.js
    // * @Author: vancece
    // * @Email: vancece@outlook.com
    // * @CreatedTime: 2020/8/16 16:21
    // * @LastChangeTime: 16:21
    // * @Declaration: 用户点击顶部导航分类栏的触发函数，由子组件nav-bar触发
    tap: function (e) {
        console.log(e);
        var target = e.detail.target;
        // this.setData({
        //   ["showData.target"]:target
        // })

        var tmp = {
            target: target,
            count: 1,
            search: false
        };
        //获取当前的次数
        for (var i = 0; i < this.data.menus.length; i++) {
            if (target == this.data.menus[i].id) {

                tmp.count = this.data.menus[i].count;
                if (tmp.count == 1) {
                    tmp.search = true;
                }//第一次点击的时候就加载
                else tmp.search = false;//不是第一次点击的时候就不加载
                this.setData({
                    showData: tmp
                })
                if (this.data.menus[i].count == 1) this.data.menus[i].count++;
                break;
            }
        }

        console.log(this.data.showData);
        if (!e.detail.target) {
            //console.log("und");
        } else {
            //console.log(target);
            //函数正文

        }
    },

    onReachBottom() {
        console.log("触底了");
        //修改当前的次数
        var target = this.data.showData.target;
        for (var i = 0; i < this.data.menus.length; i++) {
            if (target == this.data.menus[i].id) {
                let count = this.data.menus[i].count;
                this.setData({
                    ["showData.count"]: this.data.menus[i].count,
                    ["showData.search"]: true, //触底就加载
                    [count]: this.data.menus[i].count++,
                })
                break;
            }
        }

    }

})
