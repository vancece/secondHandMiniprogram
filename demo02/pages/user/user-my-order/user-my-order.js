// pages/user/user-my-order/user-my-order.js
const app = getApp();
Page({

    /**
     * 页面的初始数据
     */
    data: {
        //模态框数据
        // {
        modalName: '',      //模态框名字
        modalContent: '',   //模态框提示
        modalTitle: '',     //模态框标题
        // }

        ListTouchDirection: null,
        orderData: [],
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        wx.setNavigationBarTitle({
            title: '我发布的订单'
        });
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
        this.loadOrderData().then();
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

    //列表触摸事件
    // {
    // ListTouch触摸开始
    ListTouchStart(e) {
        this.setData({
            ListTouchStart: e.touches[0].pageX
        })
    },

    // ListTouch计算方向
    ListTouchMove(e) {
        //这里加上30是因为如果是0的话，很容易就能滑动，容易造成误滑动
        if (e.touches[0].pageX - this.data.ListTouchStart > 60) {
            this.setData({
                ListTouchDirection: 'right'
            });
        } else if (e.touches[0].pageX - this.data.ListTouchStart < -70) {
            this.setData({
                ListTouchDirection: 'left'
            });
        }
    },

    // ListTouch计算滚动
    ListTouchEnd(e) {
        if (this.data.ListTouchDirection === 'left') {
            this.setData({
                modalName: e.currentTarget.dataset.target
            })
        } else {
            this.setData({
                modalName: null
            })
        }
        this.setData({
            ListTouchDirection: null
        })
    },
    // }

    //模态框
    // {
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },

    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },
    // }

    //操纵order数组对象
    // {
    async loadOrderData() {
        const get = require("../../../moudles/database/order/get.js");
        let result = await get.getByOwnerOpenid(app.globalData.userData.openid, 10);
        console.log("结果是");
        console.log(result);
        if (result.status !== 'ok') {
            this.showModal('modal1', '错误', result.errMsg);
            this.hideLoadingModal();
            return;
        }
        this.data.orderData = result.content;
        this.setData({
            orderData: this.data.orderData
        });
    },
    // }

    //模态框
    // {
    showModal(modalName, title, content) {
        this.setData({
            modalName: modalName,
            modalContent: content,
            modalTitle: title,
        });
    },

    hideModal() {
        this.setData({
            modalName: ''
        });
    },
    // }

    //点击事件处理
    // {
    jumpToGoodsDetail(e) {
        wx.navigateTo({
            url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.goodsId
        });
    },

    jumpToOrderDetail(e) {
        wx.navigateTo({
            url: '/pages/user/user-my-order/order-detail/order-detail?orderData=' + JSON.stringify(e.currentTarget.dataset.orderData)
        });
    }
    // }
})
